玻璃核取方塊：一個凹下去的方塊，上面蓋著一枚玻璃蓋子，按下去蓋子鼓起，勾在蓋子底下畫出來。

## 什麼時候用

- 可以多選的選項、或需要按「儲存」才生效的設定：通知偏好、同意條款。
- 設定立刻生效的二選一，用 `Switch`。
- 從一組互斥的選項選一個，用 `GlassTabs` 或 `GlassSelect`。

## 用法

```js
var h = Lumen.React.createElement, useState = Lumen.React.useState
function Notify() {
  var on = useState(true)
  return h(Lumen.Checkbox, {
    label: '日出時通知我',
    description: '每天早上 06:42',
    checked: on[0],
    onChange: on[1]
  })
}
```

| 屬性 | 型別 | 預設 | 說明 |
| --- | --- | --- | --- |
| `checked` | `boolean` | `false` | 是否勾選（受控） |
| `onChange` | `(checked) => void` | 無 | 切換時呼叫 |
| `label` | `string` | 無 | 標籤 |
| `description` | `string` | 無 | 標籤下方的次要說明 |
| `color` | `string` | kit 藍 | 勾選時方塊顏色，要 hex、rgb() 或顏色名，不能用 CSS 變數 |
| `shape` | `'rounded' \| 'circle'` | `'rounded'` | 圓角方形或圓形 |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 方塊 18／22／28 px |
| `disabled` | `boolean` | `false` | 停用 |
| `name` | `string` | 無 | 勾選時隨表單送出的欄位名稱 |
| `swell` | `number` | | 按下時玻璃蓋子的鼓起程度 |

另有 `theme`（`'light' \| 'dark'`）可指定外觀。

## Lumen 外觀

- 勾選色跟隨頁面光源：夜間月光的藍紫，白天日光的琥珀。
- 蓋子是玻璃透鏡，靜止時也輕微折射底下的方塊。

## 注意

- 標籤要用肯定句，說明勾選後會發生什麼（「日出時通知我」）。
- 一組選項放在一起時每個都要有自己的 `label`，並有群組名稱。
- 點標籤也能切換；鍵盤用 Space。
- 停用的選項在文字裡說明原因（「尚未開放」）。
- 圓形（`shape: 'circle'`）用起來像單選，只在不會誤導時使用；真正的單選請用 `GlassTabs`。
