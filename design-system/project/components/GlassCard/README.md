玻璃卡片：把內容放在一塊玻璃上，表面會霧化並染上背後的顏色，所以文字清楚可讀，邊緣再把背景輕輕往中心拉。

## 什麼時候用

- 天氣、日出日落、播放中這類小型資訊小工具（widget）。
- 內容疊在照片、色塊或動態背景上，需要一個可讀的底。
- 卡片是用來裝內容的，不會對游標反應；可按的東西用 `GlassButton`。
- 要一塊會展開的卡片，用 `GlassAccordion`；要蓋住整頁的，用 `GlassDialog`。

## 用法

```js
var h = Lumen.React.createElement
h(Lumen.GlassCard, { style: { width: 176, height: 176, padding: 16, color: 'var(--lumen-ink)' } },
  h('div', null, '台北'),
  h('div', { 'data-glass-num': '' }, '23°')
)
```

| 屬性 | 型別 | 預設 | 說明 |
| --- | --- | --- | --- |
| `material` | `'clear' \| 'tinted'` | `'clear'` | `clear` 霧化並折射背景；`tinted` 取卡片自己的背景色 |
| `tint` | `number` | 亮 0.85／暗 0.62 | 染色濃度（0–1），你給的值兩種主題都適用 |
| `blur` | `number` (px) | `3` | 背景霧化；`0` 讓背景保持銳利 |
| `live` | `boolean` | `false` | 每一幀重畫背景，用於背後有東西在動；會持續繪製 |
| `optics` | `GlassOptics` | 無 | 進階玻璃微調（染色、邊線、折射、光影） |

大小與內距由你決定，用 `style` 或 class。圓角預設 28px，加任何 `rounded-*` class 就會取代。其餘 `div` 屬性會傳下去。

## Lumen 外觀

- 邊緣亮光跟頁面光源：夜間月光自左下，白天陽光自右上。
- 數字標上 `data-glass-num` 就以 Doto 點陣字呈現，適合溫度、時間、日期。
- 卡片本身不設文字色，請自己指定 `var(--lumen-ink)`，次要文字用 `var(--lumen-ink-muted)`。

## 注意

- 背後有東西動才加 `live`，靜態背景不需要，省效能。
- 卡片疊在卡片上會看到兩層折射，避免嵌套。
- 一張卡只放一件事；資訊塞太多，玻璃的好處就看不出來了。
- 卡片是容器，不要靠它傳達可點擊；整張可點的要用 `asChild` 的按鈕或連結包起來。
