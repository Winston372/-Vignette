# 暮光 · Vignette

**在瀏覽器裡修 RAW，從第一版還原到最後一點色調，都由你決定。**

Your photos. Your colours.

[![Open Web Editor](https://img.shields.io/badge/▶_Open_Web_Editor-181818?style=for-the-badge)](https://winston372.github.io/-Vignette/)
[![Download for Windows](https://img.shields.io/badge/Download_for_Windows-0078D4?style=for-the-badge&logo=windows&logoColor=white)](https://github.com/Winston372/-Vignette/releases)

**直接在瀏覽器中開始修圖，無需安裝。**

Edit your photos directly in your browser. No installation required.

Develop RAW photos, fine-tune a portrait and compare edits side by side in your browser.

[快速開始](#快速開始) · [跟著修一張](#跟著修一張) · [English](#english) · [Quick start](#quick-start)

![暮光人像調色示意圖，左側是原圖與調色後的分割對照，右側是曲線、風格與強度控制](thumb.png)

想讓紅衣更鮮明，又怕膚色也跟著變紅？打開內建的「人像」，試試「星期六 64」。把分割線拖過臉頰和衣領，看看在哪個強度，紅色剛好、膚色也自然。

## 快速開始

準備支援 **WebGL 2** 的瀏覽器（建議新版 Chrome、Edge 或 Safari）。介面右上角可切換繁體中文與英文。

**最簡單：** 把 zip **完整解壓縮**，點兩下 `index.html`。AI、景深和 RAW 都能用（這時改由 `lib/offline/` 載入模型）。不要在壓縮檔視窗裡直接開。

**用本機伺服器（RAW 在背景處理，畫面不會卡住）：**

1. 在同時看得到 `index.html` 和 `lib/` 的資料夾開啟終端機。
2. 如果電腦有 Python 3，依系統執行下方其中一行。也可以用 VS Code 的 Live Server 開啟 `index.html`，直接使用它提供的網址。
3. 使用 Python 時，開啟 [暮光本機版](http://127.0.0.1:8765/index.html)。使用期間保留終端機，結束時按 `Ctrl+C`。

| 系統 | 在專案資料夾執行 |
| --- | --- |
| Windows | `py -3 -m http.server 8765 --bind 127.0.0.1` |
| macOS / Linux | `python3 -m http.server 8765 --bind 127.0.0.1` |

> **出現「找不到 lib 資料夾裡的檔案」？** `index.html` 必須和 `lib/` 放在同一個資料夾，請把 zip 完整解壓縮後再開。

## 跟著修一張

1. **選照片。** 點「人像」就能試用，無須先匯入檔案。第一次開啟照片會出現導覽，日後可按「教學」重看。
2. **試色調。** 選「星期六 64」，把「風格強度」從低慢慢往上拉。先看紅衣的飽和度，再看臉頰是否偏紅。
3. **比一比。** 按 `Y` 開啟前後分割，左右拖動分割線。再按一次 `Y` 關閉。想快速看原圖，按住空白鍵即可。
4. **存下來。** 按 `E` 開啟匯出，選擇 JPEG、PNG 或 WebP。想分享至社群，也能加上相框和文字，製作貼文或限時動態。

### 換張照片，試試局部調整

| ![曼哈頓街景](docs/skyline.jpg) | ![森林中的雙瀑布](docs/waterfall.jpg) | ![海灘與陽傘](docs/beach.jpg) |
| --- | --- | --- |
| **曼哈頓** · 試試高反差黑白，看看磚牆與玻璃的紋理。 | **瀑布** · 用筆刷選取水流，單獨提亮，保留森林的暗部。 | **海灘** · 用天空遮罩稍微壓暗天空，留住陽傘的亮度。 |

*上圖為內建範例的裁切縮圖，尚未套用上述調整。*

### 手機上最快上手的三件事

- **去痘痘。** 點「修膚」→「一鍵修膚」。AI 會自己找位置，拖曳轉盤就能調強度；「顯示位置」可以看它修了哪裡。
- **拍完再對焦。** 點「對焦」，再點照片上想清楚的地方。背景虛化程度、散景形狀都能改。第一次會下載 18 MB 模型。
- **證件照。** 點「裁切」→「證件照」，選尺寸與底色，直接輸出一張可沖印的 4×6。

### 使用教學有兩種

打開「教學」（手機在「⋯」選單裡），卡片上方可以切換。

- **簡單版（9 頁）** 只告訴你先按哪裡：風格、自動調色、修膚、對焦、裁切、儲存。
- **專業版（20 多頁）** 逐一說明每個面板在做什麼、怎麼操作、要注意什麼，從白平衡、曲線、遮罩一路講到匯出格式，並自動打開對應面板。

### 放上 GitHub

**網頁版：** 把這個資料夾的全部內容放進儲存庫，到 Settings → Pages，Source 選 *Deploy from a branch*，分支選 `main`、資料夾選 `/ (root)`。幾分鐘後就有 `https://` 網址。

**桌面版：** 到 Actions → *Build desktop app* → *Run workflow*，GitHub 會在 Windows 上打包、試開一次，再把安裝檔放進 Releases 的草稿。自己安裝試過後，再按 *Publish release* 公開。安裝檔沒有程式碼簽章，Windows 可能顯示「已保護您的電腦」。

要自己重新打包桌面版：安裝 Node.js 後，在 `desktop/` 執行 `npm install`，再執行 `npm run dist`。

### 開始修自己的照片

- **拍了 RAW？** 匯入 CR3 等支援的 RAW 檔後，暮光會依曝光、色彩、ISO 與場景先做一版還原。預設不套濾鏡。可按「智能還原」重做，也可從 74 款風格中挑選膠片、電影青橙或黑白色調。內建範例不會觸發 RAW 還原。
- **逆光人像臉太暗？** 用 AI 主體遮罩單獨提亮人物。臉部、眼睛、嘴唇、眉毛可分開調整，也能用線性、徑向或筆刷遮罩。AI 美顏可修補瑕疵、柔化膚質。
- **兩版都喜歡？** 先留一張快照再改色，之後可回看歷程。一次開啟多張照片時，用下方照片列切換。

**照片在哪裡處理？** RAW 解碼和內建 AI 遮罩在本機執行。網頁會向 Google Fonts 請求字型。選用 Claude 文字修圖時，宿主服務可能收到提示詞和照片預覽。沒有 Claude 時，按鈕會改為本機「自動修正」。

<details>
<summary>進階設定與效能排查</summary>

從「更多」選單或指令面板開啟以下設定。

- **自動還原設定**可分別調整數值還原強度（0% 保留原值，100% 完整還原）和風格強度。匯入時可不套風格、使用第一個推薦風格，或固定套用指定風格。
- **自動遮罩建議**會列出適合漸層的亮度差與主要同色區。百分比代表畫面占比。可看縮圖後單獨加入或全部加入，並可復原。
- **效能設定**可查看 GPU、WebGL、WebGPU、核心數與記憶體。拖動滑桿不順時，選「流暢」或用「校正這台電腦」依目前照片測試預覽等級。人臉模型預設在可用時比較 WebGL 與 WebGPU，記住較快的選項，也可手動指定。
- **回報問題**時請附上瀏覽器版本、相機型號、檔案格式與重現步驟。按 `Alt+Shift+P` 可查看畫面間隔、渲染時間與 GPU 名稱。

</details>

<details>
<summary>支援範圍與已知限制</summary>

目前的機型專屬色彩與降噪起始值適用於 Canon EOS RP。自動白平衡採用 Shades of Grey（Minkowski p=6）。

- 色彩校正是依 LibRaw 的 EOS RP 色彩矩陣與合成色卡調整的，還沒有用實拍色卡校準。
- 白平衡的死區與強度門檻是用合成色卡調的，還沒有用大量實拍照片驗證。
- 新濾鏡（Ektar、Fuji 400H、CineStill、Bleach Bypass、Cross Process、Rose Dusk）只用一張實拍照片目視檢查，沒有和原廠樣張比對。
- 修膚是近似效果。很小的痘痘可能漏掉，請放大到 100% 檢查。
- 景深由單張照片估算，玻璃、鏡面與細髮絲可能不準。
- 證件照規格請以受理機關公告為準；許多機關不接受修過或換過背景的照片。
- 手機版只在模擬環境測試過，沒有在真實手機與 App 內建瀏覽器上測試。
- Claude 面板的功能只用模擬宿主測試過，還沒有在真實宿主中測試。
- 自動遮罩建議是用演算法（亮度分區與 k-means 同色區）找出的建議，只在 3 張實拍 CR3 照片上檢查過，不保證每張都有好的建議；同色區的數字是畫面比例，不是色彩判斷。
- 自動比較的測試只涵蓋：沒有 WebGPU 時直接用 WebGL、WebGPU 無法啟動時退回 WebGL、依計時選擇並記住結果。真正的 WebGPU 速度差異，需要在有 WebGPU 卡的電腦上確認。比較時只量人臉模型（@vladmandic/human），人像分割由 MediaPipe 自己的執行環境負責，不受這個設定影響。
- NPU 目前只會偵測與顯示，不會用來跑 AI 遮罩。WebNN 的 NPU 支援仍在預覽階段，而 AI 模型也不是 WebNN 格式。
- 範例照片開啟時不會自動執行 RAW 預處理，只有匯入時才會。
- AI 模型合計約 38 MB，用到時才載入，已放在 `lib/`，不需要另外下載；只有 Claude 功能需要宿主服務。

</details>

---

## English

**Try a film look on a portrait without losing natural skin tones.** Open the built-in portrait, choose Saturday 64 and drag the split across the model’s cheek and collar. Watch how the same adjustment changes two very different shades of red.

### Quick start

Use a WebGL 2 browser such as a recent version of Chrome, Edge or Safari. Switch languages in the top-right corner.

The simplest way: extract the whole zip and double-click `index.html`. AI, refocus and RAW all work. For a local server:

1. Open a terminal in the folder containing both `index.html` and `lib/`.
2. With Python 3 installed, run the command below for your system. Alternatively, open `index.html` with Live Server in VS Code and use the URL it provides.
3. For Python, visit [Vignette on your computer](http://127.0.0.1:8765/index.html). Keep the terminal open until you finish, then press `Ctrl+C`.

| System | Command |
| --- | --- |
| Windows | `py -3 -m http.server 8765 --bind 127.0.0.1` |
| macOS / Linux | `python3 -m http.server 8765 --bind 127.0.0.1` |

If a file in `lib` is reported missing, extract the whole zip and keep `index.html` next to `lib/`.

### Your first edit

1. **Open Portrait.** The guide starts with your first photo. Replay it anytime with Guide.
2. **Pick Saturday 64.** Slowly increase Look intensity until the shirt looks vivid and the skin still looks natural.
3. **Press `Y`** and drag the divider to compare the two versions. Press `Y` again to close the split or hold Space to peek at the original.
4. **Press `E`** to export a JPEG, PNG or WebP. Add a frame and text for a post or story.

Try high-contrast monochrome on **Manhattan**, brush a little light onto the water in **Waterfall**, or use a sky mask to darken the sky in **Beach** without changing the umbrella.

### New on the phone

- **Clear skin.** Retouch → One-tap retouch. The AI finds the blemishes; no brushing.
- **Refocus.** Focus, then tap what should be sharp. The first use downloads an 18 MB model.
- **ID photos.** Crop → ID photo gives you a print-ready 4×6 sheet.

### Two guides

Open Guide (in the ⋯ menu on a phone) and switch at the top of the card. **Simple** (9 pages) says what to tap first. **Pro** (20+ pages) explains every panel: what it is for, how to work it and what to watch.

### Hosting

**Web:** put everything in this folder in a repository and turn on Settings → Pages (branch `main`, folder `/ (root)`). **Desktop:** run Actions → *Build desktop app*. GitHub builds the installer on Windows and puts it in a draft release for you to try and publish. It is not code-signed, so Windows may warn. To rebuild it, run `npm install` and `npm run dist` in `desktop/`.

### Working with your own photos

- **RAW development.** Import a supported RAW file such as a CR3. Vignette uses exposure, colour, ISO and scene information for a first pass. Smart restore repeats it. No look is applied by default. Explore 74 looks, including film, teal and orange, and monochrome.
- **Local edits.** Lift a backlit subject with an AI mask. Adjust skin, eyes, lips and brows separately, heal blemishes, or make your own linear, radial and brush masks.
- **Versions.** Take a snapshot before trying another look. Revisit earlier edits in History and switch photos in the filmstrip.

**Privacy.** RAW decoding and built-in AI masks run locally. The page requests fonts from Google Fonts. Optional Claude editing may send your prompt and an image preview to the host service. Without Claude, the button switches to the local Fix it tool.

<details>
<summary>Advanced settings and performance</summary>

Open More or the command palette.

- **Auto restore** controls adjustment strength (0% leaves values unchanged, 100% applies the full correction) separately from look intensity. Apply no look, the first recommendation or a fixed favourite on import.
- **Mask suggestions** preview gradients and colour regions. Percentages show frame coverage. Add one or all, then undo if needed.
- **Performance** shows GPU, WebGL, WebGPU, CPU cores and memory. Try Smooth if the preview lags, or calibrate using the current photo. When available, automatic mode times WebGL and WebGPU for face detection and remembers the faster option. Manual selection is available.
- **Reporting a problem?** Include your browser version, camera, file format and steps to reproduce it. Press `Alt+Shift+P` for frame interval, render time and GPU name.

</details>

<details>
<summary>Compatibility and known limits</summary>

Camera-specific colour and noise defaults currently cover the Canon EOS RP. Auto white balance uses Shades of Grey (Minkowski p=6).

- Colour starting points for the EOS RP follow the LibRaw colour matrix and synthetic colour charts. They have not been calibrated against a real colour-chart photo.
- The white-balance dead zone and strength limits were tuned on synthetic charts. They have not been checked on a large set of real photos.
- The six newest looks (Ektar, Fuji 400H, CineStill, Bleach Bypass, Cross Process, Rose Dusk) were checked by eye on one real photo only. They have not been compared with the manufacturers' reference samples.
- Skin retouch is an approximation. Very small blemishes can be missed; check at 100%.
- Refocus estimates depth from one photo. Glass, mirrors and fine hair can be wrong.
- Check ID photo rules with the authority you apply to. Many do not accept edited photos or replaced backgrounds.
- The phone version was tested in emulation only, not on real phones or in real in-app browsers.
- The Claude panel was tested with a simulated host only. It has not been tested in a real host.
- Mask suggestions come from simple analysis (brightness bands and k-means colour clusters). They were checked on three CR3 photos and are not guaranteed to be useful on every frame. A zone's percentage is its share of the frame, not a colour judgement.
- The automatic comparison was tested only for: no WebGPU (WebGL used directly), WebGPU failing to start (falls back to WebGL), and choosing and remembering by timing. The real WebGPU speed difference needs a computer with a WebGPU card to confirm. Only the face models (@vladmandic/human) are timed; person segmentation runs on MediaPipe's own runtime and is not affected by this setting.
- The NPU is only detected and shown. It is not used for the AI masks: WebNN NPU support is still in preview, and the models are not WebNN graphs.
- Sample photos do not run RAW auto prep when opened. Only imports do.
- The AI models (about 38 MB in total, loaded only when used) ship in `lib/`, so nothing extra needs downloading. Only the Claude features need a host service.

</details>

## 專案資訊 · Project notes

- `index.html` — 編輯器與 WebGL 著色器 · Editor and WebGL shaders
- `lib/flashraw/` — RAW 解碼 · FlashRaw WASM
- `lib/human/` — 人臉偵測與 468 點網格 · Face detection and mesh (MIT)
- `lib/segment/` — 頭髮、皮膚、衣服分割 · Hair, skin and clothes segmentation (Apache-2.0)
- `lib/depth/` — 景深估算 · Depth estimation, MiDaS v2.1 small (MIT)
- `samples/` — 範例照片 · Sample photos
- `desktop/` — Windows 桌面版外殼 · Windows desktop shell (Electron)
- `lib/selfie/` — 人像分割 · MediaPipe person segmentation (Apache-2.0)
- [更新紀錄 · Changelog](README.txt) · [第三方授權 · Third-party licences](lib/THIRD_PARTY.txt)

專案尚未指定授權條款。No project licence has been specified.

範例照片 · Sample photos via Unsplash — Manhattan © Getty Images, Beach © Luigi Comba, Camera © Natalia Blauth. Portrait and Waterfall via Unsplash.
