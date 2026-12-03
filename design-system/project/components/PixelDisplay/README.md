點陣字顯示：把數字與短英文排成 5×7 的點陣，沒亮的點留成殘影，數值改變時點會一顆顆依序換亮，像一塊小小的 LED 面板。

## 什麼時候用

- 畫面上的主角數字：時間、溫度、倒數、百分比、步數。
- 很短的英文狀態字：NIGHT、DAY、ON、OFF。
- 一個畫面只放一處大的 PixelDisplay，其他數字用 Doto 字體（`lumen-font-display`）或一般文字。
- 中文不能用：字型只有 0–9、A–Z、`: . , - + / %` 與空白（沒有的字元會變空白）。

## 用法

```js
var h = Lumen.React.createElement
h(Lumen.PixelDisplay, { value: '06:42', size: 40, lit: true, label: '日出時間 6 點 42 分' })
```

| prop | 型別 | 預設 | 說明 |
| --- | --- | --- | --- |
| `value` | string \| number | （必填） | 要顯示的內容，小寫會轉大寫。 |
| `size` | number | `40` | 字高（px，7 個點的高度），寬度跟著字數算。 |
| `lit` | boolean | — | 亮點改用光色（`lumen-accent-ink`）並帶一點光暈，用在最重要的那個數字。 |
| `ghost` | boolean | `true` | `false` 時不畫沒亮的殘影點，適合放在很花的背景上。 |
| `label` | string | value | 螢幕閱讀器讀的文字；時間、單位要寫成讀得懂的句子。 |
| `className`、`style` | | — | |

## Lumen 外觀

- 亮點用 `lumen-pixel-on`，殘影用 `lumen-pixel-off`；`lit` 時亮點換成 `lumen-accent-ink`，光暈取 `lumen-rim`，夜是藍紫、晝是琥珀。
- 數值改變時每顆點依位置延遲 14ms 換色（`prefers-reduced-motion` 時直接換）。

## 注意

- 一定要給讀得懂的 `label`：螢幕閱讀器讀「06:42」不如讀「上午 6 點 42 分」。
- 不要用它排長句或段落，超過 8 個字元就改用一般文字。
- 文字色與背景的對比照 `lumen-pixel-on` 的規則（兩個主題都 ≥ 12:1），不要把它疊在光色上。
