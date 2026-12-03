滑動確認：拖動玻璃透鏡狀的滑塊到終點，才會執行一個刻意的動作，中途放開會彈回起點。

## 什麼時候用

- 需要使用者明確表態、不能手滑的動作：切換模式、送出付款、解除鎖定、停止鬧鐘。
- 一般動作用 `GlassButton`；有進度顯示但不怕誤觸的，用 `GlassActionButton`。
- 不要在同一頁放很多條：它是刻意放慢的設計，濫用會讓人厭煩。

## 用法

```js
var h = Lumen.React.createElement
h(Lumen.GlassSlideToConfirm, {
  size: 'lg',
  pendingLabel: '切換中',
  successLabel: '已切換為夜間模式',
  resetAfter: 2600,
  onConfirm: function () { return switchToNight() } // 回傳 Promise
}, '滑動以切換夜間模式')
```

| 屬性 | 型別 | 預設 | 說明 |
| --- | --- | --- | --- |
| `children` | `string` | 必填 | 寫在軌道上的指示，也是滑桿的名稱 |
| `onConfirm` | `() => unknown` | 必填 | 滑到終點時執行；回傳 Promise 會維持進行中 |
| `onConfirmError` | `(error) => void` | 無 | 失敗時呼叫，滑塊彈回起點 |
| `pendingLabel` | `string` | 無 | 進行中，轉圈旁的文字 |
| `successLabel` | `string` | 無 | 成功後，勾旁的文字 |
| `errorLabel` | `string` | 無 | 失敗後暫時取代指示文字 |
| `threshold` | `number` | 內建 | 放開時要過軌道多少比例才算確認 |
| `resetAfter` | `number` (ms) | `0` | 成功後多久軌道重新打開；`0` 維持已確認 |
| `hint` | `boolean` | 無 | 沒被碰過時，每隔幾秒輕推滑塊提示可以滑 |
| `icon` | `ReactNode` | 箭頭 | 滑塊閒置時的圖示 |
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl'` | 內建 | 軌道大小 |
| `fillClassName` | `string` | 無 | 滑塊身後填色的 `bg-*`／`text-*` class |
| `fill` | `boolean` | 有填色 | `false` 軌道不填色，只有滑塊折射文字 |
| `mirror` | `boolean` | 無 | 按住時滑塊邊緣映出軌道周圍的顏色 |
| `disabled` | `boolean` | `false` | 停用 |

軌道寬度由外層容器決定，請給它一個有寬度的容器。

## Lumen 外觀

- 滑塊是玻璃透鏡，邊緣亮光跟頁面光源與游標方向。
- 滑塊上的圖示維持 kit 原本的線條；要點陣就用 `icon` 傳入 `Lumen.PixelIcon`（例如 `arrow-right`）。

## 注意

- 這是指標操作的元件，但它本身是 slider，鍵盤與螢幕閱讀器也能操作；指示文字要寫成完整動作（「滑動以切換夜間模式」）。
- `children` 必須是純字串。
- 不要把可復原的小事做成滑動確認。
