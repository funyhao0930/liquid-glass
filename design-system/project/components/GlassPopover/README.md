玻璃彈出面板：按鈕在原地展開成一張小面板，內容在玻璃裡浮現，關閉時面板縮回按鈕、按鈕的文字逐字回來。

## 什麼時候用

- 一個按鈕帶出一小塊補充操作：提醒我、篩選、分享選項。
- 面板有標題、說明與幾個按鈕，需要比選單更多的版面。
- 純粹一串動作清單，用 `GlassDropdownMenu` 或 `GlassMenu`。
- 要蓋住整個頁面、要使用者先回答，用 `GlassDialog`。

## 用法

```js
var h = Lumen.React.createElement
h(Lumen.GlassPopover, null,
  h(Lumen.GlassPopoverTrigger, null, '提醒我'),
  h(Lumen.GlassPopoverContent, null,
    h(Lumen.GlassPopoverTitle, null, '提醒我'),
    h(Lumen.GlassPopoverDescription, null, '只會通知一次，之後不再打擾。'),
    h(Lumen.GlassPopoverClose, { onClick: function () { remind('1h') } }, '一小時後'),
    h(Lumen.GlassPopoverClose, { variant: 'solid' }, '明早 06:42')
  )
)
```

| 部件／屬性 | 型別 | 預設 | 說明 |
| --- | --- | --- | --- |
| `GlassPopover` `from` | `'top' \| 'bottom'` | `'bottom'` | 面板從下方升起（按鈕被往上拋），或從上方降下 |
| `open` / `defaultOpen` / `onOpenChange` | | | 控制開關（底層為 UI SDK Popover） |
| `GlassPopoverContent` `over` | `'center' \| 'edge'` | `'center'` | `center` 圍在按鈕四周；`edge` 從按鈕邊緣往外長 |
| `side` | `'top' \| 'bottom'` | `'bottom'` | 配合 `over="edge"`，往上或往下長，沒空間會翻面 |
| `align` / `sideOffset` | | `'center'`／自動 | 對齊與自訂距離 |
| `GlassPopoverClose` `variant` | `'quiet' \| 'solid'` | `'quiet'` | 柔和的同色按鈕，或主要動作；`onClick` 照常執行並關閉面板 |

另有 `GlassPopoverTitle`（`h2`）與 `GlassPopoverDescription`（`p`）。面板預設寬 288px。

## Lumen 外觀

- 邊緣亮光跟頁面光源，夜間月光左下、白天陽光右上。
- 按下時光從按壓的位置灌進表面，和面板一起長大。

## 注意

- 一定放 `GlassPopoverTitle`，給面板一個名稱；Esc 與點面板外面都會關閉。
- 面板內的按鈕要是真正的「選擇」，選完就收起；需要多步驟的流程請改用 `GlassDialog`。
- 讓面板有足夠的空間展開，容器別太矮。
