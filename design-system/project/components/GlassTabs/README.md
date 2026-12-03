玻璃分段切換：選取的項目是一枚滑動的玻璃透鏡，會一邊滑過、一邊折射經過的文字。

## 什麼時候用

- 在 2 到 5 個彼此對等的檢視之間切換：日／週／月、日出／日落。
- 切換後只改變下方資料或呈現方式，不換頁。
- 要切到完全不同的內容區塊並顯示面板，可自己搭配狀態；要摺疊展開段落用 `GlassAccordion`；選項很多改用 `GlassSelect`。

## 用法

```js
var h = Lumen.React.createElement, useState = Lumen.React.useState
function App() {
  var s = useState('rise')
  return h(Lumen.GlassTabs, {
    'aria-label': '時段',
    size: 'lg',
    value: s[0],
    onValueChange: s[1],
    options: [
      { value: 'rise', label: '日出' },
      { value: 'noon', label: '正午' },
      { value: 'set', label: '日落' }
    ]
  })
}
```

| 屬性 | 型別 | 預設 | 說明 |
| --- | --- | --- | --- |
| `options` | `{ value, label, icon?, 'aria-label'? }[]` | 必填 | 項目；`label` 可為節點，`icon` 為圖示元素 |
| `value` | `string \| null` | 必填 | 目前選取的值 |
| `onValueChange` | `(value) => void` | 必填 | 選取改變時呼叫 |
| `aria-label` | `string` | 必填 | 整組的名稱 |
| `name` | `string` | 無 | 在表單中以此名稱送出選取值 |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 高度 28／32／40 px |
| `highlightClassName` | `string` | `bg-white dark:bg-neutral-700` | 靜止時選取膠囊的 class，其背景色就是透鏡顏色 |

這是受控元件，需要自己持有 `value` 的狀態。

## Lumen 外觀

- 透鏡邊緣的亮光跟頁面光源（夜間月光、白天陽光）。
- 配合 Doto 點陣字：切換時下方顯示的數字標上 `data-glass-num`，就會以點陣字呈現。

## 注意

- 是 radiogroup：只有一個 Tab 停靠點，方向鍵移動選取。
- 標籤要短，一到兩個字最好；每個項目文字長度相近看起來更整齊。
- 只有圖示的項目要在 option 上加 `aria-label`。
- 可以拖曳透鏡，也可以點選。
