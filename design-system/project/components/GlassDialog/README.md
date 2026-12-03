玻璃對話框：浮在整個頁面之上的一塊玻璃，頁面變暗等在後面，面板從中央稍微過衝後落定，邊緣折射它蓋住的內容。

## 什麼時候用

- 需要使用者先處理才能繼續：確認刪除、重新命名、分享設定。
- 內容短、有明確的取消與確認。
- 輕量、不阻斷的補充，用 `GlassPopover`；單純的動作清單用選單。
- 高風險動作用 `alert` 版本；更需要刻意放慢的，用 `GlassSlideToConfirm`。

## 用法

```js
var h = Lumen.React.createElement
h(Lumen.GlassDialog, null,
  h(Lumen.GlassDialogTrigger, { size: 'lg' }, '刪除鬧鐘'),
  h(Lumen.GlassDialogContent, null,
    h(Lumen.GlassDialogTitle, null, '刪除 06:42 的鬧鐘？'),
    h(Lumen.GlassDialogDescription, null, '刪除後明天不會再被叫醒，這個動作無法復原。'),
    h(Lumen.GlassDialogFooter, null,
      h(Lumen.GlassDialogClose, null, '保留'),
      h(Lumen.GlassDialogClose, { variant: 'destructive', onClick: remove }, '刪除')))
)
```

| 部件／屬性 | 型別 | 預設 | 說明 |
| --- | --- | --- | --- |
| `GlassDialog` `open`／`defaultOpen`／`onOpenChange` | | | 控制開關 |
| `modal` | `boolean \| 'trap-focus'` | `true` | `inline` 時搭配 `'trap-focus'` 讓外面頁面仍可操作 |
| `alert` | `boolean` | `false` | 改成 alert dialog：點外面不關閉，焦點先落在第一個 Close |
| `GlassDialogTrigger` | 同 `GlassButton` 的 `material`／`size`／`icon`／`tint`／`asChild` | | 預設是 GlassButton |
| `GlassDialogContent` `dim` | `number` | `0.3` | 背景變暗程度（0–1） |
| `tint` / `blur` | `number` | `0.6`／`10.25` | 玻璃染色與霧化 |
| `inline` | `boolean` | `false` | 把對話框與暗層限制在最近的定位容器內（預覽、應用內框） |
| `GlassDialogClose` `variant` | `'quiet' \| 'solid' \| 'destructive'` | `'quiet'` | 柔和／主要動作／刪除型主要動作 |

另有 `GlassDialogTitle`、`GlassDialogDescription`、`GlassDialogFooter`。也可用 `createDialogController`、`createConfirm`（`if (await ask()) remove()`）從程式碼開啟。

## Lumen 外觀

- 邊緣亮光跟頁面光源（夜間月光左下、白天陽光右上）。
- 刪除用紅色按鈕，沿用 kit 的紅，不隨光源改變。

## 注意

- 一定放 `GlassDialogTitle`；焦點被困在對話框內，Esc 關閉；一般對話框點外面也會關閉，`alert` 不會。
- 按鈕文字用動詞，「保留／刪除」勝過「是／否」。
- 取消放左、主要動作放右；破壞性動作才用 `destructive`。
- 預覽用的 `inline` 需要父層是 `position: relative` 並 `overflow: clip`。
