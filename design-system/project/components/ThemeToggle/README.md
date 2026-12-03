夜／晝切換開關：凹槽裡一顆玻璃旋鈕，上面的點陣月亮會散開再聚成太陽；拖動時整頁玻璃的光也跟著逆時針轉，從左下的藍紫月光轉到右上的琥珀陽光。

## 什麼時候用

- 整個介面切換夜（dark）與晝（light）的那一個開關，一個畫面最多一個，通常放在頁首或設定頁最上方。
- 一般的開／關設定用 Switch，不要用 ThemeToggle。

## 用法

```js
var h = Lumen.React.createElement
function Header() {
  var s = Lumen.React.useState(Lumen.theme() === 'day')
  return h(Lumen.ThemeToggle, {
    checked: s[0],
    onChange: function (day) { s[1](day); Lumen.setTheme(day ? 'day' : 'night') },
  })
}
```

| prop | 型別 | 預設 | 說明 |
| --- | --- | --- | --- |
| `checked` | boolean | — | `true` = 晝。受控用法；不給就用 `defaultChecked`。 |
| `defaultChecked` | boolean | `false` | 不受控時的初始值。 |
| `onChange` | `(day: boolean) => void` | — | 旋鈕停到一端時呼叫。**在這裡切換頁面主題**（`Lumen.setTheme`），光才會在停穩後交還給主題。 |
| `onProgress` | `(p: number) => void` | — | 移動中的進度，0 = 夜、1 = 晝，可拿來同步別的動畫。 |
| `size` | `'md' \| 'sm'` | `'md'` | md 200×104、sm 120×62。 |
| `label` | string | `淺色模式` | 無障礙名稱（`role="switch"`，`aria-checked` 是「是否為晝」）。 |
| `drivesLight` | boolean | `true` | 移動時要不要帶著整頁的光轉；同一頁有兩個開關時只讓一個帶光。 |
| `disabled`、`className`、`style` | | — | |

## 手感

- 點一下切換；按住拖動時旋鈕緊跟手指，超過兩端有橡皮筋阻力；放開時依甩動速度預測停在哪一端（投射 0.12 秒）。
- 旋鈕的彈簧和 liquid 的 Switch 一樣（剛性 225、阻尼 21）；光有自己較軟的彈簧（110／13），所以會慢半拍、甩過頭一點再停。
- 光永遠逆時針轉：夜 200° → 晝 20°，再切回夜時從 20° 繼續逆時針轉到 −160°（即 200°）。顏色在進度 0.22～0.78 之間從 `lumen-moon` 混到 `lumen-sun`，中段帶一點白光。
- 拖到一半停住，光就停在半路。
- 鍵盤：Tab 聚焦，Enter／Space 切換，← 回夜、→ 去晝。

## Lumen 外觀

- 凹槽是 `lumen-surface-sunken` 加 `lumen-shadow-well`，夜晝之間跟著進度混色。
- 旋鈕是 liquid 的 GlassLayer（`pull={false}`，不會被拖離原位），滑過膨脹、按下變大都是引擎的。
- 點陣的亮點與殘影用 `lumen-pixel-on`／`lumen-pixel-off`；高對比模式只畫亮點，用系統文字色。
- `prefers-reduced-motion` 時旋鈕與光直接到位，不跑彈簧。

## 注意

- 一定要在 `onChange` 裡切換主題；沒切的話，光會一直停在開關給的位置。
- 不要同時放兩個 `drivesLight` 的開關。
- 焦點框用 `lumen-focus`（2px，距離 4px）。
