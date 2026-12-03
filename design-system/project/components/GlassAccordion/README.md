玻璃手風琴：一排玻璃膠囊，按下去膠囊長成一張帶內容的卡片，其他膠囊讓出位置。

## 什麼時候用

- 一組短內容、一次只看一則：問答、章節摘要、一天的光（日出、日落、月相）。
- 內容較長、需要常駐顯示時，不要藏起來，直接用 `GlassCard`。
- 在幾個檢視間切換而非展開內容，用 `GlassTabs`。

## 用法

```js
var h = Lumen.React.createElement
h(Lumen.GlassAccordion, null,
  h(Lumen.GlassAccordionPrevious, { 'aria-label': '上一則' }),
  h(Lumen.GlassAccordionNext, { 'aria-label': '下一則' }),
  h(Lumen.GlassAccordionList, { 'aria-label': '一天的光' },
    h(Lumen.GlassAccordionItem, { value: 'rise' },
      h(Lumen.GlassAccordionTrigger, null, '日出'),
      h(Lumen.GlassAccordionContent, null, h('p', null, '清晨 06:42，天色轉為琥珀。')))
  ),
  h(Lumen.GlassAccordionClose, { 'aria-label': '關閉' })
)
```

| 元件／屬性 | 型別 | 預設 | 說明 |
| --- | --- | --- | --- |
| `GlassAccordion` `variant` | `'pills' \| 'tiles'` | `'pills'` | 膠囊各自長成卡片；`tiles` 是一塊磚牆，磚分開讓一塊展開 |
| `bounce` | `boolean` | `true` | 僅 `tiles`：高度是否稍微過衝再停下 |
| `tint` | `number` | `0.6` | 玻璃染色濃度（0–1） |
| `blur` | `number` (px) | `10.25` | 玻璃對背景的霧化 |
| `optics` | `GlassOptics` | 無 | 進階玻璃微調 |
| `GlassAccordionItem` `value` | `string` | 必填 | 項目的值（底層是 UI SDK 的 Accordion，其餘 props 照其規格） |

其他部件：`GlassAccordionList`（清單容器）、`GlassAccordionTrigger`（膠囊）、`GlassAccordionContent`（卡片內容）、`GlassAccordionPrevious`／`GlassAccordionNext`（在卡片間逐則切換，不必先關閉）、`GlassAccordionClose`（把卡片還給膠囊，Esc 亦可）。

## Lumen 外觀

- 膠囊的加號、上下箭頭與關閉叉叉都換成點陣圖示（PixelIcon）。
- 邊緣亮光跟頁面光源（夜間月光左下、白天陽光右上）。

## 注意

- `Previous`／`Next`／`Close` 只在卡片展開時才出現，靜止的畫面看不到它們。
- 容器需要給定高度，展開時才有位置讓膠囊移動。
- 內容寫成短段落；長文會把卡片撐得很高。
- 觸發文字要簡短、可獨立理解。
