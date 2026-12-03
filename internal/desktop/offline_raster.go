package desktop

import (
	"bytes"
	"encoding/binary"
	"image"
	"image/gif"
	_ "image/jpeg"
	_ "image/png"
	"io"

	_ "golang.org/x/image/bmp"
	"golang.org/x/image/webp"
)

const offlineMaxPixels = 16 << 20
const offlineMaxFrames = 256

func offlineDimensions(w, h int) bool {
	return w > 0 && h > 0 && w <= 16384 && h <= 16384 && w <= offlineMaxPixels/h
}

// Validate only at the explicit network-to-asset boundary. Rendering and
// opening existing packages must not decode every attachment as a side effect.
func validatedOfflineRaster(data []byte) string {
	ext := map[string]string{"image/png": "png", "image/jpeg": "jpg", "image/gif": "gif", "image/webp": "webp", "image/bmp": "bmp"}[textPackRasterType(data)]
	if ext == "" {
		return ""
	}
	cfg, _, err := image.DecodeConfig(bytes.NewReader(data))
	if err != nil || !offlineDimensions(cfg.Width, cfg.Height) {
		return ""
	}
	switch ext {
	case "gif":
		if !offlineGIFWithinBudget(data) {
			return ""
		}
		_, err = gif.DecodeAll(bytes.NewReader(data))
	case "webp":
		if !validOfflineWebP(data, cfg) {
			return ""
		}
	default:
		_, _, err = image.Decode(bytes.NewReader(data))
	}
	if err != nil {
		return ""
	}
	return ext
}

// DecodeAll retains each GIF frame. Bound the sum of descriptor rectangles
// before passing the original stream to the standard library for LZW decoding.
func offlineGIFWithinBudget(b []byte) bool {
	if len(b) < 13 {
		return false
	}
	table := func(flags byte) int {
		if flags&0x80 == 0 {
			return 0
		}
		return 3 << (1 + (flags & 7))
	}
	i := 13 + table(b[10])
	frames, left := 0, offlineMaxPixels
	for i < len(b) {
		switch b[i] {
		case 0x3b:
			return frames > 0
		case 0x21:
			i += 2 // extension introducer and label
		case 0x2c:
			if len(b)-i < 10 {
				return false
			}
			w := int(binary.LittleEndian.Uint16(b[i+5:]))
			h := int(binary.LittleEndian.Uint16(b[i+7:]))
			frames++
			if frames > offlineMaxFrames || !offlineDimensions(w, h) || w > left/h {
				return false
			}
			left -= w * h
			i += 11 + table(b[i+9]) // includes the LZW minimum code size
		default:
			return false
		}
		for {
			if i >= len(b) {
				return false
			}
			size := int(b[i])
			i += 1 + size
			if size == 0 {
				break
			}
		}
	}
	return false
}

// webp.Decode handles still images. For animations decode each ANMF payload
// as a still frame, including its alpha plane; keep the original bytes intact.
func validOfflineWebP(b []byte, cfg image.Config) bool {
	if len(b) < 12 || uint64(binary.LittleEndian.Uint32(b[4:])) != uint64(len(b)-8) {
		return false
	}
	animated, control, still := false, false, false
	frames, left := 0, offlineMaxPixels
	u24 := func(b []byte) int { return int(b[0]) | int(b[1])<<8 | int(b[2])<<16 }
	for i := 12; i < len(b); {
		if len(b)-i < 8 {
			return false
		}
		kind := string(b[i : i+4])
		n := uint64(binary.LittleEndian.Uint32(b[i+4:]))
		pad := n + n%2
		if pad > uint64(len(b)-i-8) {
			return false
		}
		ch := b[i+8 : i+8+int(n)]
		switch kind {
		case "VP8X":
			if i != 12 || n != 10 {
				return false
			}
			animated = ch[0]&2 != 0
		case "ANIM":
			if !animated || control || n != 6 {
				return false
			}
			control = true
		case "VP8 ", "VP8L":
			if animated || still {
				return false
			}
			still = true
		case "ANMF":
			if !control || n < 24 {
				return false
			}
			w, h := 1+u24(ch[6:]), 1+u24(ch[9:])
			frames++
			if frames > offlineMaxFrames || !offlineDimensions(w, h) || w > left/h ||
				2*u24(ch)+w > cfg.Width || 2*u24(ch[3:])+h > cfg.Height {
				return false
			}
			left -= w * h
			// A static VP8X header binds the inner bitstream dimensions before
			// decoding and supplies canvas dimensions for an optional ALPH.
			payload := ch[16:]
			if !validOfflineFrameChunks(payload) {
				return false
			}
			var header [30]byte
			copy(header[:], "RIFF")
			binary.LittleEndian.PutUint32(header[4:], uint32(22+len(payload)))
			copy(header[8:], "WEBPVP8X")
			header[16] = 10
			if string(payload[:4]) == "ALPH" {
				header[20] = 0x10
			}
			copy(header[24:], ch[6:12])
			img, err := webp.Decode(io.MultiReader(bytes.NewReader(header[:]), bytes.NewReader(payload)))
			if err != nil || img.Bounds().Dx() != w || img.Bounds().Dy() != h {
				return false
			}
		}
		i += 8 + int(pad)
	}
	if animated {
		return control && frames > 0
	}
	if !still {
		return false
	}
	_, err := webp.Decode(bytes.NewReader(b))
	return err == nil
}

func validOfflineFrameChunks(b []byte) bool {
	for i := 0; i < len(b); {
		if len(b)-i < 8 {
			return false
		}
		kind := string(b[i : i+4])
		n := uint64(binary.LittleEndian.Uint32(b[i+4:]))
		if n+n%2 > uint64(len(b)-i-8) {
			return false
		}
		next := i + 8 + int(n+n%2)
		if kind == "VP8 " || kind == "VP8L" {
			return next == len(b)
		}
		if i != 0 || kind != "ALPH" {
			return false
		}
		i = next
	}
	return false
}
