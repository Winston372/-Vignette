Vignette - Professional photo editor (local copy)

How to run in Visual Studio:
1. Unzip the folder anywhere (for example C:\Projects\Vignette).
2. Open the folder in Visual Studio (File > Open > Folder) or in VS Code.
3. Serve it over HTTP. Do NOT double-click index.html: the WebAssembly
   RAW decoder (lib/flashraw) will not load from file://.
   - Visual Studio 2022: right-click index.html > "Open with" > Browser,
     or install the "Web Live Preview" / "Live Server" extension.
   - Or in a terminal inside the folder:  python -m http.server 8080
     then open http://localhost:8080
4. Use a current Chrome, Edge or Firefox.

Contents
- index.html          the application (single file)
- lib/flashraw/       RAW decoder (WebAssembly + JS, MIT licence, see LICENSE-MIT.txt)
- thumb.png           preview thumbnail

Changes in this version
- Language: 繁中 / EN button in the top bar (the page remembers the choice).
  The main interface is translated; the Claude chat and some dialogs remain English.
- New looks: Kodak Portra 400, Ektar 100, Fuji Velvia 50, Fuji Superia 400,
  Kodachrome 64, Retro Fade 1978, Cinema Teal Orange, Tri-X High Contrast,
  Soft Mono 100, Blue Hour Night.
- RAW prep: when a RAW file is opened, the page analyses the histogram, scene and
  ISO, and applies a first develop (exposure, white balance, tone, noise, sharpening).
  It is one history step: Undo returns to the untouched RAW. Toggle with the
  "RAW 預處理" button in the top bar.
- Camera profiles: src in index.html, CAMERA_PROFILES. Canon EOS RP has starting
  values for colour and noise; calibrate them with a colour-chart shot.
- Frames: six new styles in the Frame panel: Thin (極細框), Deckle (毛邊紙),
  Stamp (郵票 perforations), Cabinet (古典厚框), Gold (金線框), Sticker (貼紙圓角).

v4 changes
- Full Traditional Chinese UI path expanded; language toggle 繁中/EN kept.
- RAW/auto restore now runs on every import (RAW and JPEG). It reads the photo's colours and sets a first develop, recorded as "自動還原" in history.
- Colour recommendation per photo: measures skin, foliage, sky, warm and neutral pixels and saturation, then sets vibrance/saturation, colour-band (HSL) adjustments and look suggestions. Rules are based on memory-colour and colour-preference research (sky preferred slightly more saturated; skin and grass remembered as yellower; viewers favour richer colour, with greens kept slightly muted).
- Smart restore button (智能還原) reapplies the same analysis to the open photo as one undoable step.
- Canon EOS RP profile (starting values): white balance, tone, colour, noise and sharpening per ISO. Treat as a starting point until calibrated with a ColorChecker shot.
- Note: the colour recommendation is rule-based, not a trained model. Thresholds can be tuned with real images.

v5 changes
- Traditional Chinese: about 260 more interface strings translated (tools, masks, frames, templates, looks, sample names, export). Only "RGB" remains in English.
- Export: when the app runs without the host download service (for example from a local folder in Visual Studio), Save photo / Save post now downloads the file directly. Before, it only showed a preview.
- Test sweep: every visible button, tab, tile and option was clicked in Chinese and English modes with no page errors. Brush masks, curve clicks and export were checked as well.
- Not tested here: the Claude panel and "Ask Claude" features, which call the host's Claude service and need a connection.
- Favicon error removed.

v6 changes
- AI masks (Masks panel): AI subject (person, from MediaPipe selfie segmentation), AI face, AI eyes, AI lips and AI brows (from the face mesh). Each creates an editable mask.
- AI beauty (美顏): finds the skin on the face (without eyes, brows and lips), removes small blemishes with the heal tool, and adds three masks: skin (less texture and clarity, a little noise reduction), eyes (a little brighter, sharper) and lips (a little more colour). Tune them in the Masks panel.
- The models load on first use from lib/ (about 16 MB). They run in the browser; nothing is uploaded.
- Canon EOS RP profile: colour offsets checked against LibRaw's EOS RP colour matrix (saturation 0, vibrance +4). Canon publishes no colour-accuracy file for this camera, so this is the reference used.
- Not included: hair, teeth and clothing masks (the models used here do not provide them).
- Beauty is an approximation. It is not a trained retouching model. Check results at 100%.

v7
- 自動白平衡改用 Shades of Grey（Minkowski p=6，Finlayson & Trezzi 2004），取代固定色度門檻。
  在四張合成色卡上：螢光燈（FL11）灰階色度 23.6 → 19.3、整體色差 ΔE2000 11.4 → 8.3；鎢絲燈（A）部分修正，灰階幾乎無變化、膚色 ΔE 變差（待確認）。
- 死區由 2.5 調為 25：避免已中性的色卡（D65）被誤修（先前會 temp -17 / tint -16）。死區與強度門檻只用四張合成色卡調過，尚未用您的照片庫驗證。
- 已知限制：強色偏超過 ±40 的範圍會被夾住，只能部分修正，需用滑桿補足。海灘範例現在得到 temp +25，尚未目視確認。
- Claude 面板測試：以模擬宿主（window.claude）測試 6 個情境，全部通過：無宿主、JSON 模式套用、速率限制訊息、中止（Stop）、依描述選取、宿主丟錯後仍可用。真實宿主仍未測試。

v8
- 自動還原的 vibrance 總和上限 15（先前疊加可達 21–44）；對比上限 20。量測：三張 CR3 的 vibrance 由 21–33 降為 15；天空照片平均飽和度 0.268 → 0.253（原圖 0.180）。剩餘的飽和度主要來自天空規則的藍色飽和 +8，尚未調整。
- 效能顯示：按 Alt+Shift+P 開關，顯示 GPU、畫面間隔、渲染時間、預覽尺寸、拖曳狀態、匯入時間。
- 匯入時間（無 GPU 的 SwiftShader 量測）：約 3.4–3.9 秒，實際速度取決於你的顯卡。

v9
- 首次使用動畫導覽（12 步）：第一次開啟照片時自動開始，按「教學」可重看；Esc 跳過，左右鍵移動。
  聚光燈框出畫面重點，功能步驟（多種遮罩、AI 美顏、機型色彩配置、膠片風格、分割對比、Claude 文字修圖、相框與匯出）以循環動畫示範。
- 文字依 Claude 的 512 像素縮圖規則與本機執行的 AI 模型描述，與程式行為一致。

v10
- 中文名稱改為「暮光」（英文名稱 Vignette 不變）。
- 新增 7 組濾鏡：人像柔光 160、陽光金 200、拍立得方框、晨霧青、日落公路、粉彩午後、苔蘚綠。
- 圓角統一為較小的一組數值（8 / 10 / 12 / 14 / 18 / 22 px），並在支援 corner-shape 的瀏覽器中使用連續曲率圓角。
- 新增 README.md（中英對照）。
- 測試：全部按鈕點擊 160 次（中文與英文各一輪），零錯誤；Claude 面板模擬測試 6/6；導覽 12 步；自動還原上限測試。

v11
- 新增「自動還原設定」（「更多」選單與指令面板皆可開啟）：
  - 風格模式：不套用（預設，保留你自己的風格）、套用照片建議的第一個風格、固定使用指定風格。
  - 風格強度（0–100%）與數值還原強度（0% 不改數值，100% 為完整自動還原）。降噪與銳利化不受數值還原強度影響。
  - 設定只存在這個瀏覽器（localStorage），匯入照片與智能還原時套用。
- 修正：自動還原先前只把建議風格寫在說明文字中，沒有真正套用；現在「套用照片建議的第一個風格」模式會實際套用。
- 新增 6 組濾鏡：Ektar 100 Vivid（鮮豔暖調）、Fuji 400H Pastel（粉彩青綠）、CineStill 800T（鎢絲夜光）、Bleach Bypass（漂白沖洗）、Cross Process（交叉沖洗）、Rose Dusk（玫瑰黃昏）。
- 調整：Bleach Bypass 的膚色偏青綠，已加入暖色修正並降低飽和；Cross Process 的黃色偏重已降低。
- 測試：設定對話框開啟與儲存、固定風格與建議風格匯入、風格強度與還原強度 0% 的數值、中英各 160 次點擊零錯誤、新濾鏡目視檢查。

v12
- 新增「效能設定」（「更多」選單與指令面板皆可開啟）：
  - 這台電腦的硬體資訊：顯示卡、WebGL 2、最大貼圖、CPU 核心、記憶體、WebGPU。
  - 預覽效能等級：流暢（1280 px）、平衡（1680 px）、高畫質（2240 px），可自動或手動選；自動時依這台電腦的校正結果，沒有校正時依硬體判斷（軟體繪圖、4 GB 以下記憶體、4 核心以下視為流暢）。
  - 「校正這台電腦」：用目前照片，依序測高畫質、平衡，選出畫面間隔達約 30 fps 的最高等級，結果只存在這個瀏覽器。校正完成後等級會改回自動。
  - AI 遮罩後端：自動（有 WebGPU 就用，否則 WebGL）、WebGL、WebGPU。WebGPU 無法載入 AI 模型時自動退回 WebGL。
  - NPU：只偵測與顯示。WebNN 的 NPU 支援仍在預覽階段，且 AI 模型不是 WebNN 格式，因此目前不會用 NPU 執行 AI 遮罩。
- 效能顯示（Alt+Shift+P）新增：效能等級、預覽上限、AI 後端、NPU 狀態。
- 修正：校正初版量的是 JavaScript 送出渲染指令的時間，不反映 GPU 實際耗時；已改為量測畫面間隔。
- 測試：效能設定開啟與儲存、等級套用（預覽上限 1280 → 2240）、校正寫入與改回自動、AI 遮罩實際載入（退回 WebGL）、效能顯示零錯誤；回歸測試（設定、濾鏡、中英各 160 次點擊、導覽、Claude 面板模擬 6/6）全部通過。
- 限制：WebGPU 的實際速度需在有 WebGPU 的電腦上比較；NPU 不用於 AI 遮罩。

v13
- AI 遮罩後端改為自動比較：這台電腦有 WebGPU 時，第一次使用 AI 會在目前照片上各量 WebGL 與 WebGPU（一次暖機，再取三次中位數），選快的並記住（依顯示卡區分）。沒有 WebGPU 時直接使用 WebGL，不做比較。
- 修正：TensorFlow.js 在後端啟動失敗時會靜默改用其他後端，先前的比較可能把它記成 WebGPU。現在會檢查實際啟用的後端，不符即視為失敗。
- 修正：記住的後端若載入失敗，會改記為 WebGL，之後不再每次重試失敗的後端。
- 效能設定：AI 區塊顯示上次比較的數字，並可「重新比較 AI 後端」。「校正這台電腦」也會一併清除 AI 比較結果，下次使用時重測。
- 效能顯示（Alt+Shift+P）：AI 後端旁顯示上次比較的毫秒數。
- 測試：排序路徑（模擬計時選 WebGPU，載入失敗退回 WebGL，記憶更新）、真實計時路徑（WebGPU 無法啟動，選 WebGL）、沒有 WebGPU 的電腦、對話框與清除、效能顯示；回歸測試（效能設定與校正、自動還原與 6 組新濾鏡、中英各 160 次點擊、導覽、Claude 面板模擬 6/6）全部通過。
- 限制：真正的 WebGPU 速度差異，需在有 WebGPU 卡的電腦上確認。

v14
- 新增「自動遮罩建議」（「更多」選單或指令面板）：分析目前照片，列出最多 5 個建議。
  - 線性漸層：上下或左右亮度差明顯時（約 12 級以上，0–100 刻度），建議壓暗亮的那一側的線性遮罩，並預設輕微降曝光與降高光。
  - 同色區：用縮小後的照片做 Oklab 色彩分群，列出佔畫面 5% 以上的主要顏色，名稱為色系（紅、橘、黃、綠、青、藍、洋紅）或亮度段（暗部、中間調、亮部中性），並顯示佔畫面的百分比。
  - 每個建議附縮圖（紅色標出範圍），可單獨「加入遮罩」或「全部加入」；加入後是一次可復原的操作，最多 10 個遮罩。
  - 同色區的遮罩寬度（容差）會挑到和該區佔比最接近的值，所以遮罩大致選出的就是建議所描述的那塊區域。
- 修正：建議分群時，相近的顏色會合併，避免同一個色系出現兩次；中性色改依亮度分段命名。
- 測試：三張實拍 CR3 的分析結果、對話框開啟與截圖、單獨加入、全部加入（遮罩上限 10）、同色區容差與佔比核對（69.7% 對 69.2%、16.5% 對 17%）、選單與指令面板入口、中英各文字、零頁面錯誤；回歸測試（效能、自動還原、導覽）通過。
- 限制：建議是簡單的演算法結果，不保證每張照片都有好的建議；測試樣本只有 3 張實拍照片。
