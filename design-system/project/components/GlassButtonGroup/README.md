玻璃按鈕組：把相關的動作放進同一塊玻璃，一個鏡頭共用，指向任何一顆整塊就鼓起，按下哪顆哪顆長大。

## 什麼時候用

- 一組彼此相關、同層級的動作：上一首／播放／下一首、剪下／複製／貼上。
- 分裂按鈕：主要動作加一個選項箭頭。
- 單一動作用 `GlassButton`；要切換「選一個」的狀態用 `GlassTabs`；要展開更多選項用 `GlassMenu` 或 `GlassDropdownMenu`。

## 用法

```js
var h = Lumen.React.createElement
h(Lumen.GlassButtonGroup, { 'aria-label': '播放控制', size: 'lg' },
  h(Lumen.GlassButtonGroupItem, null, '上一首'),
  h(Lumen.GlassButtonGroupItem, null, '播放'),
  h(Lumen.GlassButtonGroupSeparator),
  h(Lumen.GlassButtonGroupItem, null, '下一首')
)
```

`GlassButtonGroup` 的屬性：

| 屬性 | 型別 | 預設 | 說明 |
| --- | --- | --- | --- |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | 並排或直排 |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 橫向群組高度 32／40／48 px，子項跟著 |
| `material` | `'clear' \| 'tinted'` | `'tinted'` | `tinted` 是白色或你自己的背景色；`clear` 折射背後頁面 |
| `tint` | `number` | 依主題 | `clear` 的染色濃度（0–1） |
| `disabled` | `boolean` | `false` | 全組停用，仍可用方向鍵到達 |
| `loop` | `boolean` | `true` | 方向鍵到頭是否繞回，設在最外層 |

子元件：`GlassButtonGroupItem`（按鈕，支援 `asChild`）、`GlassButtonGroupSeparator`（細分隔線）、`GlassButtonGroupText`（不是按鈕的文字）。群組可以巢狀：外層只負責留間距，內層各自一塊玻璃。

## Lumen 外觀

- 邊緣亮光跟頁面光源，夜間月光自左下、白天陽光自右上，並稍微轉向游標。
- 整塊玻璃共用一道亮光，不是每顆按鈕各一道。

## 注意

- 群組是一個 toolbar：整組只有一個 Tab 停靠點，用方向鍵（含 Home、End）在項目間移動。要給整組一個 `aria-label`。
- 只有圖示的項目要加 `aria-label`。
- 群組裡放 `GlassButtonGroupItem`，不要放 `GlassButton`。
- 項目不要太多，超過四、五個改用選單。
