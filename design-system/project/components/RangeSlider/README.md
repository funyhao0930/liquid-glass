玻璃滑桿：連續調整一個數值，按住時滑塊會放大成一枚玻璃透鏡，折射它下面的軌道。

## 什麼時候用

- 亮度、音量、強度這類連續、可預覽的數值。
- 只有開關兩種狀態，用 `Switch`；從離散選項挑一個，用 `GlassTabs` 或 `GlassSelect`。
- 需要精確數字時，另外搭配文字輸入，不要只靠滑桿。

## 用法

```js
var h = Lumen.React.createElement, useState = Lumen.React.useState
function Brightness() {
  var v = useState(40)
  return h(Lumen.RangeSlider, {
    label: '亮度', value: v[0], onChange: v[1], startIcon: 'moon', endIcon: 'sun'
  })
}
```

| 屬性 | 型別 | 預設 | 說明 |
| --- | --- | --- | --- |
| `value` | `number` | `50` | 目前值（受控） |
| `onChange` | `(value) => void` | 無 | 值改變 |
| `min` / `max` / `step` | `number` | `0`／`100`／`1` | 範圍與步進 |
| `label` | `string` | `'Volume'` | 標籤，請一定自己指定成中文 |
| `name` | `string` | 無 | 在表單中送出的欄位名稱 |
| `color` | `string` | kit 藍 | 已填滿部分的顏色，要 hex、rgb() 或顏色名，不能用 CSS 變數 |
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | 軌道粗細 8／12／18／26 |
| `startIcon` / `endIcon` | `'sun' \| 'moon' \| 'plus' \| 'minus' \| 'check' \| 'close' \| 'search' \| 'arrow-right' \| 'chevron-down' \| 'settings' \| 'bell' \| 'volume' \| 'sparkle' \| 'none'` | | 兩端的圖示 |
| `showValue` | `boolean` | 顯示 | 是否在右上顯示數值 |
| `restFrost` | `number` | `1` | 靜止時：1 是平的白色膠囊，0 是透明玻璃 |
| `pressedSize` | `{ w, h }` | `{ w: 197, h: 98 }` | 按住時玻璃的大小，單位是滑桿的設計單位（軌道高 32；md 1 單位 = 0.375px）。Lumen 預設約是 liquid 原本 245 × 120 的八成 |

另有 `theme`、`refraction`、`dispersion`、`rimIntensity`、`magnification`、`motionStretch`、`motionSmoothing`、`pressSpeed`、`pressBounce`，是進階的玻璃手感微調。寬度由外層容器決定。

## Lumen 外觀

- 填滿色跟隨頁面光源：夜間是月光的藍紫，白天是日光的琥珀。
- 數值用 Doto 點陣字（標了 `data-glass-num`）。
- 按住時的玻璃比 liquid 原本小一點（197 × 98，原本 245 × 120），`Lumen.LUMEN_SLIDER_PRESSED` 是這組數字。在 React 專案直接用 liquid 的 `RangeSlider` 時，自己傳 `pressedSize={{ w: 197, h: 98 }}`。
- 兩端的 `startIcon`／`endIcon` 維持控制項原本的圖示，不會換成點陣。

## 注意

- 鍵盤：方向鍵調整，Home／End 到兩端；有螢幕閱讀器手勢。
- 數值的顏色在 Lumen 下是中性灰，夜間對比偏低，重要數字建議另外在旁邊用 `var(--lumen-ink)` 顯示。
- `color` 不能傳 CSS 變數；要自訂顏色請傳實際色碼。
- 拖曳時才變成玻璃，靜止時是不透明膠囊，所以不需要背後放東西。
