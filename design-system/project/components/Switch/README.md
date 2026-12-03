玻璃開關：開或關兩種狀態，旋鈕按下去會放大成一枚玻璃透鏡，彈性地滑到另一端。

## 什麼時候用

- 立即生效的二選一設定：夜間模式、通知、鬧鐘。
- 設定需要按「儲存」才生效，或同時選多個，用 `Checkbox`。
- 從三個以上選項選一個，用 `GlassTabs` 或 `GlassSelect`。

## 用法

```js
var h = Lumen.React.createElement, useState = Lumen.React.useState
function NightMode() {
  var on = useState(true)
  return h(Lumen.Switch, {
    label: '夜間模式',
    description: '日落後自動開啟',
    checked: on[0],
    onChange: on[1]
  })
}
```

| 屬性 | 型別 | 預設 | 說明 |
| --- | --- | --- | --- |
| `checked` | `boolean` | `false` | 是否開啟（受控） |
| `onChange` | `(checked) => void` | 無 | 切換時呼叫 |
| `label` | `string` | 無 | 標籤 |
| `description` | `string` | 無 | 標籤下方的次要說明 |
| `color` | `string` | kit 藍 | 開啟時軌道顏色，要 hex、rgb() 或顏色名，不能用 CSS 變數 |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 軌道高 22／28／36 px |
| `labelSide` | `'left' \| 'right'` | `'right'` | 標籤在開關的左或右 |
| `disabled` | `boolean` | `false` | 停用 |
| `name` | `string` | 無 | 開啟時隨表單送出的欄位名稱 |
| `lensScale` / `refraction` / `knobBounce` | `number` | | 進階的玻璃與彈性手感 |

另有 `theme`（`'light' \| 'dark'`）可指定外觀。

## Lumen 外觀

- 開啟時軌道色跟隨頁面光源：夜間月光的藍紫，白天日光的琥珀。
- 旋鈕是玻璃透鏡，按下去時才折射背後的軌道。

## 注意

- 標籤寫成「它控制的東西」（「夜間模式」），不要寫動作（「開啟夜間模式」），開關本身已表達開／關。
- 鍵盤：Space 切換；一定要給 `label`，沒有可見文字也要有 `aria-label` 等價的名稱。
- 開關是即時生效的，不要把它放在需要按「確定」才套用的表單裡。
- 停用時說明原因，因為它看起來幾乎消失。
