玻璃動作按鈕：負責單一非同步動作的按鈕，箭頭是一顆獨立的玻璃水滴，按下後融進按鈕本體，依序顯示進行中與完成。

## 什麼時候用

- 一次按下會跑一段時間的動作：同步、部署、上傳、儲存。
- 需要讓使用者清楚看到「進行中、完成」兩個階段。
- 只是普通的即時動作，用 `GlassButton`；要刻意放慢、防誤觸的動作，用 `GlassSlideToConfirm`。

## 用法

```js
var h = Lumen.React.createElement
h(Lumen.GlassActionButton, {
  size: 'lg',
  material: 'tinted',
  style: { background: 'var(--lumen-ink)', color: 'var(--lumen-surface)' },
  pendingLabel: '同步中',
  successLabel: '已同步',
  onAction: function () { return syncSunset() } // 回傳 Promise
}, '同步日落時間')
```

| 屬性 | 型別 | 預設 | 說明 |
| --- | --- | --- | --- |
| `children` | `ReactNode` | 必填 | 閒置時的文字，同時是無障礙名稱 |
| `onAction` | `() => unknown` | 必填 | 按下時執行；回傳 Promise，進行中狀態就維持到它結束 |
| `onActionError` | `(error) => void` | 無 | 動作丟出錯誤或 reject 時呼叫，按鈕回到閒置 |
| `pendingLabel` | `ReactNode` | 同閒置文字 | 進行中的文字 |
| `successLabel` | `ReactNode` | 同閒置文字 | 成功後的文字 |
| `resetAfter` | `number` (ms) | `0` | 成功後多久水滴再分開；`0` 表示維持融合 |
| `resetKey` | `unknown` | 無 | 改變這個值就回到閒置（水滴彈出、文字變回去） |
| `icon` | `ReactNode` | 箭頭 | 閒置時水滴裡的圖示 |
| `material` | `'clear' \| 'tinted'` | `'clear'` | 玻璃樣式 |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 32／40／48 px |
| `tint` | `number` | 依主題 | `clear` 玻璃的染色濃度（0–1） |

## Lumen 外觀

- 邊緣亮光跟頁面光源（夜間月光、白天陽光），並稍微轉向游標。
- 閒置時的箭頭、進行中的轉圈與成功的勾，在 `Lumen.render` 裡都換成點陣圖示（轉圈是八顆依序變亮的點）。
- `tinted` 取自己的背景色，用 `style` 指定。

## 注意

- 文字換成新標籤時會逐字浮現，標籤保持純文字效果最好。
- 動作失敗要提供 `onActionError`，否則使用者只看到按鈕默默彈回。
- 想讓使用者「重來」，改變 `resetKey`；按鈕不會重新掛載，動畫才連貫。
- 進行中不要再讓同一個動作被觸發，元件已擋住重複按壓，但你的邏輯也要冪等。
- 沒有 WebGL2 時會退成普通按鈕加分隔線，功能不變。
