玻璃下拉選擇：整顆按鈕鼓出一份清單，與觸發按鈕是同一塊玻璃，用細頸相連，頸斷後自成一塊，選項一個接一個出現。

## 什麼時候用

- 從固定的幾個選項中選一個值，並在表單中送出：外觀、配送方式、角色。
- 選項 4 個以上、放不進分段切換時。
- 2 到 4 個且要立刻看到全部，用 `GlassTabs`；要的是一串動作而不是「值」，用 `GlassDropdownMenu`。

## 用法

```js
var h = Lumen.React.createElement, useState = Lumen.React.useState
function Appearance() {
  var v = useState(null)
  return h(Lumen.GlassSelect, {
    label: '外觀',
    placeholder: '選擇外觀',
    value: v[0],
    onValueChange: v[1],
    options: [
      { value: 'night', label: '夜間' },
      { value: 'day', label: '白晝' },
      { value: 'sch', label: '排程（尚未開放）', disabled: true }
    ]
  })
}
```

| 屬性 | 型別 | 預設 | 說明 |
| --- | --- | --- | --- |
| `label` | `ReactNode` | 必填 | 欄位標籤，同時是無障礙名稱 |
| `options` | `{ value, label, disabled? }[]` | 必填 | 選項；`value` 為字串 |
| `value` | `string \| null` | 無 | 受控的值 |
| `defaultValue` | `string \| null` | 無 | 非受控的初始值 |
| `onValueChange` | `(value \| null) => void` | 無 | 選取改變時呼叫 |
| `placeholder` | `string` | 無 | 沒有選取時的提示文字 |
| `disabled` | `boolean` | `false` | 停用 |
| `name` | `string` | 無 | 在表單中送出時的欄位名稱 |
| `className` | `string` | 無 | 寬度預設 256px（`w-64`），可覆蓋 |

## Lumen 外觀

- 右側的下箭頭是點陣圖示（PixelIcon）。
- 邊緣亮光跟頁面光源（夜間月光左下、白天陽光右上）。
- 清單的玻璃與按鈕同色調，選項高亮是柔和的同色底。

## 注意

- 它沒有 `defaultOpen`，靜態預覽只能看到收合狀態，需要點一下才會展開。
- 鍵盤：Enter／Space／方向鍵開啟，上下移動，輸入字母快速跳選，Esc 關閉。
- 標籤用名詞（「外觀」），placeholder 用動作（「選擇外觀」）。
- 停用的選項要在文字裡說明原因（「尚未開放」）。
- 預留向下展開的空間，否則可能被容器裁掉。
