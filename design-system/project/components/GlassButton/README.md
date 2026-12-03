玻璃按鈕：一顆會折射背後頁面的膠囊按鈕，滑過會微微鼓起，按下去會長大，按住拖曳還會像果凍一樣被拉出去。

## 什麼時候用

- 頁面上單一、獨立的動作：套用、繼續、略過。
- 需要主要／次要之分時，主要動作用 `material: 'tinted'`，次要動作用預設的 `clear`。
- 同一件事要並排好幾個相關動作，改用 `GlassButtonGroup`（共用一塊玻璃）。
- 會跑一段非同步流程、要顯示進行中與完成的，改用 `GlassActionButton`。
- 不可逆或高風險的動作，改用 `GlassSlideToConfirm`，不要只靠一次點擊。

## 用法

```js
var h = Lumen.React.createElement
h(Lumen.GlassButton, { size: 'lg', onClick: apply }, '套用主題')
h(Lumen.GlassButton, {
  size: 'lg',
  material: 'tinted',
  style: { background: 'var(--lumen-ink)', color: 'var(--lumen-surface)' }
}, '繼續')
```

| 屬性 | 型別 | 預設 | 說明 |
| --- | --- | --- | --- |
| `material` | `'clear' \| 'tinted'` | `'clear'` | `clear` 折射背後的頁面；`tinted` 取按鈕自己的 CSS 背景色當玻璃色 |
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | 高度 32／40／48／64 px |
| `icon` | `ReactNode` | 無 | 圖示元素 |
| `iconPosition` | `'start' \| 'end'` | `'end'` | 圖示在文字前或後 |
| `tint` | `number` | 依主題 | `clear` 玻璃上的染色濃度（0–1） |
| `pull` | `boolean` | `true` | 按住拖曳時按鈕是否跟著被拉走；`false` 讓它留在原地 |
| `asChild` | `boolean` | `false` | 把玻璃套在唯一的子元素上（例如路由連結 `<a>`） |
| `onClick` | `function` | 無 | 回傳 Promise 時，按鈕在完成前維持進行中、不能再按 |

其餘 `disabled`、`type`、`aria-*` 等原生按鈕屬性都會傳下去，`type` 預設 `'button'`。

## Lumen 外觀

- 邊緣的亮光跟著頁面光源：夜間月光從左下方來，白天陽光從右上方來，並會稍微轉向游標。
- `tinted` 的顏色來自按鈕自己的背景：用 `style` 或你自己的 class 設定，沒設就會是透明（看不見）。Lumen 裡建議用 `var(--lumen-ink)` 配 `var(--lumen-surface)`，兩個主題都讀得到。

## 注意

- 玻璃需要背後有東西可折射；放在純色背景上只會看到邊緣光。
- 文字寫成動詞，講清楚會發生什麼（「套用主題」），不要只寫「確定」。
- 只有圖示的按鈕一定要加 `aria-label`。
- 一個區塊只放一顆 `tinted` 主要按鈕，其餘用 `clear`。
- 不要把 `GlassButton` 放進 `GlassButtonGroup`，群組裡用 `GlassButtonGroupItem`。
