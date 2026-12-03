玻璃下拉選單：一份動作清單，和打開它的按鈕是同一塊玻璃，從按鈕鼓出來、用一條細頸相連，頸斷了清單就自成一塊，關閉時反向收回。

## 什麼時候用

- 一個按鈕底下收納一串動作：重新命名、複製、分享、刪除。
- 想讓選單「從按鈕裡長出來」、按鈕保持可見時。
- 選項有核取、單選、分組、快捷鍵或子選單，用 `GlassMenu`（玻璃本身長成選單）。
- 要選「一個值」填進表單，用 `GlassSelect`。
- 選單裡要放說明與多個按鈕的小面板，用 `GlassPopover`。

## 用法

```js
var h = Lumen.React.createElement
h(Lumen.GlassDropdownMenu, null,
  h(Lumen.GlassDropdownMenuTrigger, null, '更多選項'),
  h(Lumen.GlassDropdownMenuContent, null,
    h(Lumen.GlassDropdownMenuItem, { onSelect: rename }, '重新命名'),
    h(Lumen.GlassDropdownMenuItem, null, '複製'),
    h(Lumen.GlassDropdownMenuSeparator),
    h(Lumen.GlassDropdownMenuItem, { destructive: true, onSelect: remove }, '刪除')
  )
)
```

| 部件／屬性 | 型別 | 預設 | 說明 |
| --- | --- | --- | --- |
| `GlassDropdownMenu` `over` | `'center' \| 'edge'` | 無 | 無：清單從按鈕鼓出；`center`：按鈕本身展開成選單、蓋在原處；`edge`：從按鈕邊緣往外長 |
| `from` | `'top' \| 'bottom'` | `'top'` | 搭配 `over`，選單從上方或下方進場 |
| `open` / `defaultOpen` / `onOpenChange` | | | 控制開關（底層為 UI SDK Menu） |
| `GlassDropdownMenuTrigger` `asChild` | `boolean` | `false` | 把觸發套在你自己的元素（例如 `GlassButtonGroupItem`），整個群組成為錨點 |
| `GlassDropdownMenuContent` `align` / `sideOffset` | | `'center'`／12 | 對齊與離按鈕的距離 |
| `GlassDropdownMenuItem` `onSelect` / `destructive` / `disabled` | | | 選取時執行並關閉；`destructive` 會變紅 |

另有 `GlassDropdownMenuSeparator`（細分隔線）。

## Lumen 外觀

- 邊緣亮光跟頁面光源（夜間月光左下、白天陽光右上），並稍轉向游標。
- 危險項目在夜間會用較亮的紅，白天用較深的紅。

## 注意

- 鍵盤：Enter／Space 或方向鍵開啟，上下移動，輸入字母可快速跳選，Esc 關閉。
- 項目文字要是動詞；刪除這類動作放最後並以分隔線隔開、標 `destructive`。
- 只有圖示的觸發器要加 `aria-label`。
- 項目不要超過 7 個左右，更多就考慮重新分組。
