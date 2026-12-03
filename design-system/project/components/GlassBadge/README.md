玻璃徽章：一顆小小的染色玻璃水滴，文字（「新 ▪ 新 ▪ …」）從底下流過，邊緣會把經過的字折彎。

## 什麼時候用

- 釘在卡片、圖示一角的狀態標示：新、限時、Beta。
- 想讓使用者注意到某個東西，但不需要點擊的場合。
- 需要承載內容的面板用 `GlassCard`；可點擊的標籤用 `GlassButton`。

## 用法

```js
var h = Lumen.React.createElement
h('div', { style: { position: 'relative' } },
  h(CardContent),
  h(Lumen.GlassBadge, { className: 'tag' }, '新') // .tag 自訂定位與顏色
)
```

徽章本身不定位，由你的 CSS 放到卡片角落（`position: absolute; top: -10px; right: -10px`）。顏色來自徽章自己的 CSS 背景與文字色。

| 屬性 | 型別 | 預設 | 說明 |
| --- | --- | --- | --- |
| `children` | `string` | 必填 | 流動的文字，要純字串 |
| `dotColor` | `string` | 文字色 | 分隔點的顏色（CSS 顏色） |
| `speed` | `number` | `0.4` | 靜止時每秒循環幾圈 |
| `tint` | `number` | `0.82` | 染色蓋住背景的不透明度（0–1） |
| `className` | `string` | 無 | 定位與顏色用的 class |

滑過徽章的「有定位的父元素」時，流動會加快。

## Lumen 外觀

- 顏色用 Lumen 的光源色最合襯：白天 `var(--lumen-sun)` 琥珀、夜間 `var(--lumen-moon)` 藍紫，文字色可用 `var(--lumen-on-rim)`。
- 邊緣亮光與其他玻璃一樣跟頁面光源走。

## 注意

- 文字要極短（一到兩個字）；越長流動越快讀不完。
- 偏好減少動態時，徽章不再流動，改成靜止置中的文字。
- 徽章只是裝飾性標示，重要資訊不能只靠它傳達；螢幕閱讀器要看到的內容請在卡片本文裡也寫出來。
- 父元素要有 `position: relative`，否則徽章會跑到別處。
