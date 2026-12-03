點陣圖示：17×17 或 16×16 的方格，每個點是帶一點圓角的小方塊，沒亮的點留成淡淡的殘影，和 Doto 點陣字是同一套語言。

## 什麼時候用

- 介面上需要小圖示的地方：設定列、分頁、按鈕裡的圖示、狀態提示。
- 元件內建的圖示（GlassActionButton 的箭頭與打勾、GlassSelect 的下拉箭頭、GlassMenu 的勾與子選單箭頭、GlassSearch 的放大鏡、GlassAccordion 的箭頭與關閉）不用自己換：`Lumen.render` 掛上去的內容已經自動換成點陣。
- 需要大面積插圖或照片時不要用它，點陣只適合 16～48px 的符號。

## 用法

```js
var h = Lumen.React.createElement
h(Lumen.PixelIcon, { name: 'moon', size: 24, title: '夜間' })
```

| prop | 型別 | 預設 | 說明 |
| --- | --- | --- | --- |
| `name` | 圖示名稱 | （必填） | 26 個：moon sun spark close check plus bell home search settings user clock pin calendar arrow-left arrow-right play pause volume chevron-down chevron-right alert info more trash edit |
| `size` | number | `32` | 邊長（px）。建議 16、24、32、48，點才會對齊像素。 |
| `animated` | boolean | `true` | 月亮旁的星星這類會閃的點要不要閃。 |
| `title` | string | — | 無障礙名稱；不給就是裝飾圖示（`aria-hidden`）。 |
| `className`、`style` | | — | 顏色用 `color` 設定，亮起的點吃 `currentColor`。 |

元件自己的圖示要換成別套時，用 `GlassIconContext.Provider`（`Lumen.GlassIconContext`），`Lumen.LUMEN_ICONS` 是 Lumen 這套的對照表。

## Lumen 外觀

- 亮起的點用 `currentColor`；放在文字旁邊時跟著文字色走，單獨出現時設成 `lumen-pixel-on`。
- 沒亮的點用 `lumen-pixel-off`，只表現形狀（例如月亮的暗面），不承載意義。
- 會閃的點在 `prefers-reduced-motion` 下停住；高對比模式（forced colors）只畫亮的點，用系統文字色。

## 注意

- 只有圖示、沒有文字的按鈕要給 `title` 或按鈕自己的 `aria-label`。
- 不要把點陣圖示放大到 64px 以上當插圖，點會變成格子。
- 不要和線條圖示混用在同一排。
