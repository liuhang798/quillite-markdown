import {traditionalLabel} from './zh-TW.js';
// Labels only. Palette IDs and values embedded in Markdown never depend on locale.
const ids = 'green blue orange violet coral cyan slate clay'.split(' ');
const swatches = 'Red|Orange|Yellow|Green|Cyan|Blue|Purple|Pink|Ink black|Dark gray|Gray|Silver gray|Light gray|Mist gray|Off white'.split('|');
const accent = {
  'pt-BR':'Verde fresco|Azul-céu|Laranja vivo|Violeta|Coral|Azul-lago|Azul-ardósia|Marrom-argila',
  it:'Verde fresco|Azzurro cielo|Arancione vivo|Viola|Corallo|Blu lago|Blu ardesia|Marrone argilla',
  ru:'Свежая зелень|Небесно-голубой|Ярко-оранжевый|Фиолетовый|Коралловый|Озёрно-синий|Серо-синий|Глиняно-коричневый',
  ja:'フレッシュグリーン|スカイブルー|ブライトオレンジ|バイオレット|コーラル|レイクブルー|ブルーグレー|クレイブラウン',
  ko:'프레시 그린|스카이 블루|비비드 오렌지|바이올렛|코랄|레이크 블루|블루 그레이|클레이 브라운',
  es:'Verde fresco|Azul cielo|Naranja vivo|Violeta|Coral|Azul lago|Azul pizarra|Marrón arcilla',
  fr:'Vert frais|Bleu ciel|Orange vif|Violet|Corail|Bleu lac|Gris ardoise|Brun argile',
  de:'Frisches Grün|Himmelblau|Leuchtorange|Violett|Koralle|Seeblau|Schiefergrau|Lehmbraun',
};
const colors = {
  'pt-BR':'Vermelho|Laranja|Amarelo|Verde|Ciano|Azul|Roxo|Rosa|Preto-tinta|Cinza-escuro|Cinza|Cinza-prateado|Cinza-claro|Cinza-névoa|Branco suave',
  it:'Rosso|Arancione|Giallo|Verde|Ciano|Blu|Viola|Rosa|Nero inchiostro|Grigio scuro|Grigio|Grigio argento|Grigio chiaro|Grigio nebbia|Bianco avorio',
  ru:'Красный|Оранжевый|Жёлтый|Зелёный|Бирюзовый|Синий|Фиолетовый|Розовый|Чернильно-чёрный|Тёмно-серый|Серый|Серебристо-серый|Светло-серый|Дымчато-серый|Молочно-белый',
  ja:'赤|オレンジ|黄|緑|シアン|青|紫|ピンク|墨色|濃いグレー|グレー|シルバーグレー|薄いグレー|霧色|オフホワイト',
  ko:'빨강|주황|노랑|초록|청록|파랑|보라|분홍|먹색|짙은 회색|회색|은회색|연회색|안개 회색|미색',
  es:'Rojo|Naranja|Amarillo|Verde|Cian|Azul|Morado|Rosa|Negro tinta|Gris oscuro|Gris|Gris plata|Gris claro|Gris niebla|Blanco roto',
  fr:'Rouge|Orange|Jaune|Vert|Cyan|Bleu|Violet|Rose|Noir encre|Gris foncé|Gris|Gris argent|Gris clair|Gris brume|Blanc cassé',
  de:'Rot|Orange|Gelb|Grün|Cyan|Blau|Violett|Rosa|Tintenschwarz|Dunkelgrau|Grau|Silbergrau|Hellgrau|Nebelgrau|Gebrochenes Weiß',
};
const toMaps = (packs, names) => Object.fromEntries(Object.entries(packs).map(([locale,line])=>[locale,new Map(line.split('|').map((s,i)=>[names[i],s]))]));
const themes = toMaps(accent, ids), palette = toMaps(colors, swatches);
export function accentName(locale,id,theme) {
  if (!theme) return '';
  return locale==='zh-TW'?traditionalLabel(theme.zhCN):locale==='zh-CN'?theme.zhCN:themes[locale]?.get(id) || theme.en;
}
export function colorName(locale,zh,en) {
  if(locale==='zh-CN') return zh;
  if(locale==='zh-TW') return traditionalLabel(zh);
  const [name,level] = en.split(/ (?=\d+$)/);
  const label=palette[locale]?.get(name) || name;
  return level ? label+' '+level : label;
}
