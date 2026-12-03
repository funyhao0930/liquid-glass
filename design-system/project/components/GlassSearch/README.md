玻璃搜尋欄：一條會分層的搜尋欄，等一下它的「圖層」會像水滴般從尾端冒出，輸入後水滴融回去，欄位向下長成結果清單。

## 什麼時候用

- 全域搜尋或命令面板：同時找應用程式、檔案、人與動作，並可限定在某一層內找。
- 部分結果來自慢速來源（遠端搜尋），要讓它們晚一點加進清單。
- 只是過濾一小串清單，直接在頁面上做；從固定選項中挑一個值，用 `GlassSelect`。

## 用法

```js
var h = Lumen.React.createElement
var layers = [
  { value: 'apps', label: '應用程式', items: [
    { value: 'clock', label: '時鐘', keywords: ['鬧鐘'] },
    { value: 'weather', label: '天氣' }
  ] },
  { value: 'actions', label: '動作', items: [
    { value: 'night', label: '切換夜間模式', description: '月光模式' }
  ] }
]
h(Lumen.GlassSearch, {
  label: '搜尋',
  placeholder: '搜尋應用程式或動作',
  layers: layers,
  limit: 3,
  onAction: function (item, layer) { open(item.value) }
})
```

| 屬性 | 型別 | 預設 | 說明 |
| --- | --- | --- | --- |
| `layers` | `GlassSearchLayer[]` | 必填 | 每層有 `value`、`label`、`icon`（必填：欄位旁的水滴裡畫的就是它，沒給水滴會是空的），以及 `items` 或非同步的 `search(query, signal)` |
| `label` | `string` | 必填 | 欄位的無障礙名稱 |
| `placeholder` | `string` | 無 | 提示文字 |
| `onAction` | `(item, layer) => unknown` | 無 | 選取結果時執行；回傳 Promise 會維持進行中，完成後欄位清空 |
| `onQueryChange` | `(query) => void` | 無 | 輸入改變 |
| `defaultLayer` / `onLayerChange` | | 全部層 | 預設只找哪一層、層切換時通知 |
| `layersAfter` | `number` (ms) | `2000` | 空欄位等多久才冒出圖層 |
| `arrive` | `boolean` | `false` | 掛載時播放進場（用於召喚出來的搜尋欄） |
| `empty` | `ReactNode` | 無 | 沒有結果時顯示 |
| `limit` | `number` | `50` | 一次最多列幾筆 |
| `material` / `tint` / `blur` / `optics` | | `clear`／0.74／3.5 | 玻璃樣式 |

結果項目：`{ value, label, description?, icon?, keywords?, disabled? }`；`keywords` 是額外可被比對的字。寬度由外層容器決定。

## Lumen 外觀

- 搜尋欄的放大鏡換成點陣圖示（PixelIcon）；層與結果的圖示也用 PixelIcon（`h(L.PixelIcon, { name: 'home', size: 16 })`），不要混線條圖示。
- 邊緣亮光跟頁面光源（夜間月光左下、白天陽光右上）。

## 注意

- 欄位要有 `label`；Enter 選取目前高亮的結果、方向鍵移動、Esc 清除。
- `limit` 控制清單高度，確保結果不會撐出容器。
- 圖層名稱用名詞、控制在 3 到 4 層（引擎最多畫 4 顆水滴）。
- 慢速來源務必處理 `AbortSignal`，輸入改變時才不會留下過期結果。
