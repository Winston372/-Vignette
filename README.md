# 暮光 · Vignette

一個在瀏覽器裡執行的專業修圖工具。單一頁面，不需要安裝，RAW 與 AI 功能都在你自己的電腦上處理。
A photo editor that runs in the browser. One page, nothing to install. RAW decoding and the AI features run on your own computer.

---

## 中文

### 功能
- **RAW 支援**：直接開啟 CR3 等 RAW 檔（內建 FlashRaw 解碼）。
- **RAW 自動預處理**：匯入時分析每張照片的明暗、色彩、ISO 與場景，做出第一版還原，省下先恢復的時間。「智能還原」可隨時重做。
- **機型色彩配置**：依相機機型套用色彩與降噪的起始值（目前有 Canon EOS RP）。
- **自動白平衡**：以 Shades of Grey（Minkowski p=6）推算色偏，已經中性的照片不會被誤修。
- **濾鏡**：超過 30 組，包含膠片風（Portra、Velvia、Gold、Instant）、復古褪色、電影青橙、黑白高反差與柔和、冷藍夜景、晨霧、日落、苔蘚等。還原時會依照片推薦合適的風格。
- **遮罩**：AI 主體、天空、人物部位（臉、眼、唇、眉），以及線性、徑向與筆刷。每個遮罩都有自己的滑桿。
- **AI 美顏**：找出臉部與五官，自動偵測瑕疵並修補，再分別柔化膚質、提亮眼睛、增色嘴唇。
- **Claude 文字修圖**：用文字描述想要的效果，例如「更溫暖、膚色自然」。需要宿主提供 Claude 服務，沒有時按鈕會變成「自動修正」。
- **分割對比、歷程、快照、多照片列**。
- **自動還原設定**（「更多」選單或指令面板）：匯入時是否套用風格（不套用、套用照片建議的第一個風格、或固定使用指定風格）、風格強度，以及數值還原強度（0% 不改數值，100% 為完整自動還原）。預設不套用風格，保留你自己的風格。
- **自動遮罩建議**（「更多」選單或指令面板）：分析照片，找出適合用線性漸層的亮度差（例如上方比下方亮很多），以及整張畫面的主要同色區（會列出佔畫面的比例）。每個建議附縮圖，可單獨加入或全部加入，加入後仍可用復原。只是建議，不會自動套用；同色區的範圍與色彩遮罩的判斷值一致。
- **效能設定**（「更多」選單或指令面板）：顯示這台電腦的顯示卡、WebGL、WebGPU、核心數與記憶體；預覽等級（流暢、平衡、高畫質）可自動或手動選；「校正這台電腦」會用目前照片量測這台電腦的實際畫面間隔，選出它跑得動的最高等級；AI 遮罩後端預設為自動：這台電腦有 WebGPU 時，第一次使用 AI 會自動比較 WebGL 與 WebGPU 的速度，選快的並記住；沒有 WebGPU 就直接用 WebGL。也可以手動固定。
- **相框與文字排版**，匯出為貼文、限時動態或完整尺寸。
- **繁體中文與英文介面**，右上角可切換。
- **首次使用導覽**：第一次開啟照片時會自動帶你走過主要功能，「教學」按鈕可重看。
- **效能顯示**：按 Alt+Shift+P 顯示畫面間隔、渲染時間與 GPU 名稱，方便回報效能。

### 執行方式
需要支援 WebGL 2 的瀏覽器（Chrome、Edge、Safari 新版）。

1. 下載並解壓縮。
2. 用 HTTP 伺服器開啟，不要直接雙擊 `index.html`（WASM 與 AI 模型需要透過 HTTP 載入）。
   - Visual Studio：用 Live Server 或 IIS Express 開啟資料夾。
   - 命令列：在資料夾裡執行 `python -m http.server 8765`，再開啟 `http://localhost:8765/index.html`。
3. 第一次開啟照片時會出現導覽。

### 檔案結構
- `index.html`：整個應用程式（HTML、CSS、JavaScript、WebGL 著色器）。
- `lib/flashraw/`：RAW 解碼器（WASM）。
- `lib/human/`：人臉偵測與 468 點臉部網格（@vladmandic/human，MIT）。
- `lib/selfie/`：人像分割（@mediapipe/selfie_segmentation，Apache-2.0）。
- `lib/THIRD_PARTY.txt`：第三方授權資訊。

### 已知限制
- 色彩校正是依 LibRaw 的 EOS RP 色彩矩陣與合成色卡調整的，還沒有用實拍色卡校準。
- 白平衡的死區與強度門檻是用合成色卡調的，還沒有用大量實拍照片驗證。
- 新濾鏡（Ektar、Fuji 400H、CineStill、Bleach Bypass、Cross Process、Rose Dusk）只用一張實拍照片目視檢查，沒有和原廠樣張比對。
- 美顏是近似效果，不是專業磨皮。目前沒有頭髮、牙齒、衣物遮罩。
- Claude 面板的功能只用模擬宿主測試過，還沒有在真實宿主中測試。
- 自動遮罩建議是用演算法（亮度分區與 k-means 同色區）找出的建議，只在 3 張實拍 CR3 照片上檢查過，不保證每張都有好的建議；同色區的數字是畫面比例，不是色彩判斷。
- 自動比較的測試只涵蓋：沒有 WebGPU 時直接用 WebGL、WebGPU 無法啟動時退回 WebGL、依計時選擇並記住結果。真正的 WebGPU 速度差異，需要在有 WebGPU 卡的電腦上確認。比較時只量人臉模型（@vladmandic/human），人像分割由 MediaPipe 自己的執行環境負責，不受這個設定影響。
- NPU 目前只會偵測與顯示，不會用來跑 AI 遮罩。WebNN 的 NPU 支援仍在預覽階段，而 AI 模型也不是 WebNN 格式。
- 範例照片開啟時不會自動執行 RAW 預處理，只有匯入時才會。
- AI 模型約 16 MB，已放在 `lib/`，不需要另外下載；只有 Claude 功能需要宿主服務。

### 授權
尚未指定。第三方函式庫的授權見 `lib/THIRD_PARTY.txt`。

### 更新紀錄
見 `README.txt`。

---

## English

### Features
- **RAW support**: open CR3 and other RAW files directly (FlashRaw decoder, built in).
- **RAW auto prep**: on import, each photo is analysed for exposure, colour, ISO and scene, and gets a first develop so you skip the initial recovery. Smart restore re-runs it at any time.
- **Camera profiles**: starting values for colour and noise per camera body (Canon EOS RP for now).
- **Auto white balance**: estimates the cast with Shades of Grey (Minkowski p=6). Photos that are already neutral are left alone.
- **Looks**: more than 30, including film styles (Portra, Velvia, Gold, Instant), retro fade, cinema teal and orange, high-contrast and soft B&W, cold blue night, morning mist, sunset, moss. The restore suggests looks that fit the photo.
- **Masks**: AI subject, sky, face parts (skin, eyes, lips, brows), plus linear, radial and brush. Each mask has its own sliders.
- **AI beauty**: finds the face and features, detects blemishes and heals them, then softens skin, lifts the eyes and adds lip colour.
- **Text editing with Claude**: describe the look you want, for example "warmer, natural skin". This needs a host that provides Claude. Without one, the button becomes automatic fix.
- **Split view, history, snapshots, filmstrip** with several photos open.
- **Auto restore settings** (More menu or command palette): whether a look is applied on import (none, the first look the analysis suggests, or a fixed look), look strength, and restore strength (0% changes no numbers, 100% is the full auto restore). The default applies no look, so your own style stays in charge.
- **Mask suggestions** (More menu or command palette): analyses the photo and finds brightness falloff that suits a linear gradient (for example, a top much brighter than the bottom), and the main same-colour zones across the frame, with the share each covers. Each suggestion has a thumbnail; add one or all. Added masks can be undone. It only suggests and never applies anything on its own; each zone's colour range uses the same threshold as the colour mask.
- **Performance settings** (More menu or command palette): shows this computer's graphics card, WebGL, WebGPU, CPU cores and memory. The preview tier (Smooth, Balanced, Quality) can be automatic or set by hand. "Calibrate this computer" measures the frame interval on the open photo and keeps the highest tier this machine can hold. The AI mask backend is automatic by default: on a computer with WebGPU, the first AI use times WebGL against WebGPU, keeps the faster one and remembers it. Without WebGPU, WebGL is used directly. It can also be fixed by hand.
- **Frames and text layouts**, exported as a post, a story or full size.
- **Traditional Chinese and English** interface, switched at the top right.
- **First-run guide**: walks through the main features the first time you open a photo. The Guide button replays it.
- **Performance readout**: press Alt+Shift+P to show frame interval, render time and the GPU name.

### Running it
Needs a browser with WebGL 2 (current Chrome, Edge or Safari).

1. Download and unzip.
2. Serve the folder over HTTP. Do not double-click `index.html`, because the WASM decoder and the AI models must load over HTTP.
   - Visual Studio: open the folder with Live Server or IIS Express.
   - Command line: run `python -m http.server 8765` in the folder, then open `http://localhost:8765/index.html`.
3. The guide appears the first time you open a photo.

### Layout
- `index.html`: the whole application (HTML, CSS, JavaScript, WebGL shaders).
- `lib/flashraw/`: RAW decoder (WASM).
- `lib/human/`: face detection and the 468-point face mesh (@vladmandic/human, MIT).
- `lib/selfie/`: person segmentation (@mediapipe/selfie_segmentation, Apache-2.0).
- `lib/THIRD_PARTY.txt`: third-party licence notes.

### Known limits
- Colour starting points for the EOS RP follow the LibRaw colour matrix and synthetic colour charts. They have not been calibrated against a real colour-chart photo.
- The white-balance dead zone and strength limits were tuned on synthetic charts. They have not been checked on a large set of real photos.
- The six newest looks (Ektar, Fuji 400H, CineStill, Bleach Bypass, Cross Process, Rose Dusk) were checked by eye on one real photo only. They have not been compared with the manufacturers' reference samples.
- Beauty is an approximation, not professional retouching. There are no hair, teeth or clothing masks yet.
- The Claude panel was tested with a simulated host only. It has not been tested in a real host.
- Mask suggestions come from simple analysis (brightness bands and k-means colour clusters). They were checked on a few development photos and are not guaranteed to be useful on every frame. A zone's percentage is its share of the frame, not a colour judgement.
- The automatic comparison was tested only for: no WebGPU (WebGL used directly), WebGPU failing to start (falls back to WebGL), and choosing and remembering by timing. The real WebGPU speed difference needs a computer with a WebGPU card to confirm. Only the face models (@vladmandic/human) are timed; person segmentation runs on MediaPipe's own runtime and is not affected by this setting.
- The NPU is only detected and shown. It is not used for the AI masks: WebNN NPU support is still in preview, and the models are not WebNN graphs.
- Sample photos do not run RAW auto prep when opened. Only imports do.
- The AI models (about 16 MB) ship in `lib/`, so nothing extra needs downloading. Only the Claude features need a host service.

### Licence
Not decided yet. Third-party licences are listed in `lib/THIRD_PARTY.txt`.

### Changelog
See `README.txt`.
