Lumen Liquid Glass 以 liquid-glass 的玻璃元件為底，只在上面加兩件事：一道會隨夜晝換方向與顏色的光，和一套點陣語言。夜裡藍紫月光從左下照來，白天琥珀陽光從右上照來；圖示、數字與夜晝開關都是點陣。玻璃本身怎麼折射、怎麼彈、怎麼變形，全部照 liquid-glass 原樣；唯一的例外是 RangeSlider 按住時的玻璃縮小到約八成。

## 基礎：玻璃是 liquid-glass 的

- 所有玻璃都由 liquid-glass 的 WebGL 引擎畫：它把元件後面真正的畫面拿來折射、加色散與光邊，滑過會膨脹、按下會變大、拖曳會像凝膠一樣被拉長再彈回。不要用 CSS `backdrop-filter`、漸層或陰影去模仿它。
- 玻璃需要後面有東西才看得出來。把元件放在有內容的底上（文字、格線、圖片、Doto 大數字），不要放在純色的空白上；空白處的玻璃只剩光邊。
- Switch、RangeSlider、Checkbox 用的是第二套渲染器（three.js），光一樣跟著夜晝走。
- 元件清單只有 liquid 的 17 個加上 Lumen 的 3 個（PixelIcon、PixelDisplay、ThemeToggle）。需要別的元件時用這些組合，不要自己畫一塊假玻璃。

## 光

光是 Lumen 唯一加在玻璃上的東西：只換方向與顏色，不加光暈、光條或發光邊框。

| | 夜（dark） | 晝（light） |
| --- | --- | --- |
| 光從哪裡來 | 左下 200° | 右上 20° |
| 光色 | `lumen-moon` #8f8cff | `lumen-sun` #ffa50f |
| 對面的回光 | 0.2 | 0.2 |
| 強度 | 2 | 2 |
| 跟著游標轉的比例 | 0.5 | 0.5 |

- 角度是 Lumen 的慣例：0° 在正上方、順時針。光照到的那側邊緣最亮，對面留 0.2 的回光，讓玻璃讀得出厚度。
- 游標靠近時，光會往游標的方向偏一半（liquid 原本的「光看滑鼠」），游標離開就回到主題的方向。
- 光色同時出現在：玻璃的光邊、GlassCard 的 1px 亮線、Switch／RangeSlider／Checkbox 打開的顏色、PixelDisplay `lit` 的光暈。自己畫的東西要帶光時用 `lumen-rim`，它在夜是 `lumen-moon`、在晝是 `lumen-sun`；不要直接寫死 moon 或 sun。
- 光由 `<html>` 上的 CSS 變數決定（`--glass-light-angle`、`--glass-light-color`、`--glass-light-back`、`--glass-light-strength`、`--glass-light-follow`），lumen.css 已依主題設好，一般不用碰。要暫時接手（例如自己做轉場）用 `Lumen.setLight({ angle, color })`，用完 `Lumen.setLight(null)` 交還。
- ThemeToggle 是唯一會在畫面上移動光的元件：拖動時光逆時針從 200° 轉到 20°，停穩後交還給主題。

## 顏色

- 頁面底色用 `lumen-surface`，所有文字放在它或玻璃上。主要文字 `lumen-ink`，次要 `lumen-ink-muted`，需要帶品牌色的文字（連結）用 `lumen-accent-ink`。
- `lumen-moon` 與 `lumen-sun` 是品牌的兩個識別色，只當光與填色，不當文字色：晝的琥珀在淺底上只有 1.6:1。
- 壓在光色上的東西用 `lumen-on-rim`。錯誤與刪除用 `lumen-danger`，不當裝飾。
- 凹槽（ThemeToggle 的軌道）用 `lumen-surface-sunken` 加 `lumen-shadow-well`；three.js 控制項沒打開的軌道是 `lumen-track`。
- 夜晝不是互相反轉：夜是冷的近黑，晝是帶暖的石灰白。兩個主題的對比都已檢查（`lumen-ink` ≥ 12:1、`lumen-ink-muted` 夜 7.5:1／晝 5.6:1）。

## 字體

- 內文、按鈕、標籤用 Instrument Sans（`lumen-font-sans`，中文落到蘋方或微軟正黑體）：`body` 15/22、`label` 13/18、`caption` 12/16。
- Doto 點陣字（`lumen-font-display`）只用在數字與很短的英文：時間、溫度、百分比、NIGHT／DAY。一個畫面最多一處大的點陣字（`display-xl` 64px）。Doto 沒有中文，中文標題用 `title`（Instrument Sans 24/30）。
- 元件裡標了 `data-glass-num` 的數字（RangeSlider 的數值）會自動換成 Doto。
- 代碼、數值、時間戳用 Geist Mono（`lumen-font-mono`）。

## 點陣與圖示

- 圖示一律用 PixelIcon 的 26 個點陣圖示，不混用線條圖示。
- 元件內建的圖示（箭頭、打勾、下拉箭頭、子選單箭頭、放大鏡、關閉、轉圈）在 `Lumen.render` 裡會自動換成點陣；換別套用 `GlassIconContext`。
- 點陣的亮點是 `lumen-pixel-on`（夜是發光的白點，晝是墨色的點），沒亮的點是 `lumen-pixel-off`，只表現形狀。
- 點是帶一點圓角的方塊（`lumen-radius-xs`），點佔格子的 78%。圖示用 16、24、32、48px，點才對齊像素。
- 不用 emoji。

## 間距與版面

- 間距用 `lumen-space-1`～`lumen-space-7`（4、8、12、16、24、32、48px）。卡片內距 `lumen-space-5`，區塊之間 `lumen-space-6`。
- 主角元件四周留 `lumen-space-7`，讓玻璃有東西可以折射，也讓光邊不和別的玻璃擠在一起。
- 玻璃的圓角由元件自己決定（liquid 的按鈕是膠囊、卡片是大圓角），不要用 CSS 改成別的形狀。

## 動態

- 彈簧、膨脹、拖曳的手感全部是 liquid 的，不要另外加 CSS transition 在玻璃上。RangeSlider 按住時的玻璃是 197 × 98 設計單位（liquid 原本 245 × 120），其餘照原樣。
- Lumen 自己的動態只有兩個：ThemeToggle（旋鈕剛性 225／阻尼 21，光 110／13，點陣月亮散開再聚成太陽）與 PixelDisplay 換數字時的逐點換亮（每顆 14ms）。
- `prefers-reduced-motion` 時：點陣不閃、不逐點換亮，ThemeToggle 直接到位。

## 文字

- 介面文字用繁體中文、台灣用語，短而直接：按鈕寫動作（「套用主題」「繼續」），不寫「點此」。
- 數字與單位寫清楚：「距離日落還有 1 小時 05 分」，不要只給「1:05」。
- 只有圖示的按鈕一定要有 `aria-label`。

## 載入與使用

- 頁面只載入一支 `components/bundle.js`，它定義 `window.Lumen`，裡面已包好 React 19、所有元件、樣式與字體（Google Fonts 的 Doto、Geist Mono、Instrument Sans）。不需要也不要再載入 React 18。
- 元素一律用 `Lumen.React.createElement` 建，用 `Lumen.render(el, element)` 掛上去（它會順便套上點陣圖示）。不要用頁面上的 `window.React`：兩個版本的元素互相不認得。
- 打開 Lumen 外觀：`Lumen.enable()`（保留頁面現有的 `data-theme`）或 `Lumen.setTheme('night' | 'day')`。`<html data-theme="dark">` 是夜、`"light"` 是晝；沒開 Lumen 時元件就是 liquid 原本的樣子。
- 用 React 專案直接裝元件時：玻璃元件來自 liquid-glass 的 registry，Lumen 的部分（`lumen.css`、PixelIcon、PixelDisplay、ThemeToggle、點陣圖示對照表）在 fork 的 `src/components/lumen/`。

## 來源

玻璃元件與引擎來自 [bilalgursen/liquid-glass](https://github.com/bilalgursen/liquid-glass)（MIT License，© 2026 Bilal Abdullah Gürşen）。Lumen 的光、暖色主題、點陣圖示、PixelDisplay 與 ThemeToggle 是在它的 fork 上加的選用外觀。
