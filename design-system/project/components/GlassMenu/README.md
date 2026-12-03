玻璃選單：按鈕本身的玻璃就是選單，按下去邊緣向選單的方向流開、文字退場、選項在玻璃裡浮現。

## 什麼時候用

- 選項有核取、單選、分組標題、快捷鍵或子選單的功能選單：檢視、排序、更多。
- 想讓「按鈕變成選單」，按鈕不再另外留著。
- 只是幾個簡單動作、希望按鈕保持可見，用 `GlassDropdownMenu`。
- 要選一個值填進表單，用 `GlassSelect`。

## 用法

```js
var h = Lumen.React.createElement, useState = Lumen.React.useState
function ViewMenu() {
  var side = useState(true), sort = useState('time')
  return h(Lumen.GlassMenu, null,
    h(Lumen.GlassMenuTrigger, null, '檢視'),
    h(Lumen.GlassMenuContent, { align: 'center' },
      h(Lumen.GlassMenuGroup, null,
        h(Lumen.GlassMenuLabel, null, '顯示'),
        h(Lumen.GlassMenuCheckboxItem, { value: 'side', checked: side[0], onCheckedChange: side[1] }, '側邊欄')),
      h(Lumen.GlassMenuSeparator),
      h(Lumen.GlassMenuRadioGroup, { value: sort[0], onValueChange: sort[1] },
        h(Lumen.GlassMenuRadioItem, { value: 'time' }, '時間'),
        h(Lumen.GlassMenuRadioItem, { value: 'name' }, '名稱')))
  )
}
```

| 部件 | 重點屬性 | 說明 |
| --- | --- | --- |
| `GlassMenu` | `open`／`defaultOpen`／`onOpenChange` | 底層為 UI SDK Menu |
| `GlassMenuTrigger` | `asChild`、`className` | 變成選單的按鈕；只有圖示時加 `aria-label` 並加 `className="w-12 px-0"` 變圓；`asChild` 可放在 `GlassButtonGroupItem` 上，整個群組的玻璃長成選單 |
| `GlassMenuContent` | `side`、`align` | 選單出現的位置 |
| `GlassMenuItem` | `onSelect`、`destructive`、`disabled`、`shortcut` | 動作，選取後關閉 |
| `GlassMenuCheckboxItem` | `value`、`checked`、`onCheckedChange` | 開關型選項，選了不關閉 |
| `GlassMenuRadioGroup` / `GlassMenuRadioItem` | `value`、`onValueChange` | 單選 |
| `GlassMenuGroup` / `GlassMenuLabel` | | 分組與標題 |
| `GlassMenuShortcut` | | 放在 Item 裡顯示快捷鍵 |
| `GlassMenuSeparator` | | 分隔線 |
| `GlassMenuSub` / `SubTrigger` / `SubContent` | | 子選單 |

## Lumen 外觀

- 核取與單選的標記是點陣圖示（PixelIcon），不是 kit 原本的描邊圖示。
- 邊緣亮光跟頁面光源，夜間月光左下、白天陽光右上。

## 注意

- 鍵盤：方向鍵移動、輸入字母跳選、Esc 關閉、右方向鍵進入子選單。
- 預設會依空間決定方向；預覽時選單比按鈕大很多，請給容器足夠高度。
- 選單項目文字要短；刪除這類動作標 `destructive` 並放最後。
- 單純動作清單用 `GlassDropdownMenu` 即可，不用為了好看用最複雜的選單。
