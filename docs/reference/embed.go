// Package reference embeds the checked-in examples that the editor generates.
// Each document has a single source for both GitHub readers and the desktop app.
package reference

import _ "embed"

//go:embed 图表案例.MD
var Charts string

//go:embed 科学公式案例.MD
var Formulas string

//go:embed 常规内容案例.MD
var Formatting string
