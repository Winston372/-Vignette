Vignette - Professional photo editor (local copy)

How to run in Visual Studio:
1. Unzip the folder anywhere (for example C:\Projects\Vignette).
2. Open the folder in Visual Studio (File > Open > Folder) or in VS Code.
3. Double-click index.html, or serve it over HTTP (RAW files are then
   developed in the background). Keep index.html next to the lib folder.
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

v15
- 修膚去痘（新）：AI 在每張臉上找出痘痘與斑點並自動修補，不必一顆一顆刷。參數：去痘強度、偵測靈敏度、痘痘大小上限、保留痣、退紅、均勻膚色、磨皮、去油光、淡化黑眼圈；另有「一鍵修膚／輕微／加強／顯示位置」。
- 拍完再對焦（新）：AI 估算每個位置的遠近，點照片任何位置即可改變焦點。可調光圈、清楚範圍、光斑亮度，散景形狀有圓形、六角、甜甜圈、愛心、星形；可輸出焦點移動短片。第一次使用需載入 18 MB 模型。
- 證件照排版（新）：8 種尺寸，自動對準頭部比例，可換白／淡藍／藍／灰底，排在 4×6、5×7 或 A4，可 1 吋＋2 吋混排，附裁切線，輸出 JPEG／PNG／PDF。
- AI 遮罩改用較精細的多類別模型：主體、背景、頭髮、臉部、身體皮膚、全部皮膚、衣服、配件，加上眼睛、眉毛、嘴唇、牙齒，共 12 種。
- 自動調色：11 種算法（智慧、色調、對比、色彩、白平衡、人像膚色、均衡明暗、HDR、鮮明、清新、電影感），強度可調。
- 構圖輔助：三分法、黃金比例、黃金螺旋、對角線、黃金三角、中心十字、細格線、貼文安全區、限動安全區；「構圖建議」依主角位置給出多種裁切。
- 新增 22 種風格，共 74 種（含黑白與氛圍）。原本兩個風格共用代號 ektar100，後者已改為 ektarvivid。
- 專業匯出：JPEG、PNG、WebP、AVIF（瀏覽器支援時）、TIFF、PDF、BMP；PNG／TIFF 可 16 位元；DPI、sRGB 描述檔、社群與沖印尺寸、填滿／模糊邊／留邊、文字或 logo 浮水印、一次輸出多種比例（zip）、匯出預設。
- 手機：重新整理簡易模式的工具列與按鈕，偵測 LINE、Instagram、Facebook、Threads 等內建瀏覽器並引導改用系統瀏覽器，匯出後可分享、下載或長按儲存。範例照片改為需要時才下載。
- 測試：在 Chromium 以手機尺寸（390×844、360×640、760×360）與桌面（1024、1360）模擬測試；沒有在真實手機、真實的 App 內建瀏覽器或 WebGPU 顯示卡上測試。
  - 去痘：在一張人像上畫 16 顆模擬痘痘，找到並修掉 11 顆。漏掉的主要是半徑約 2 像素的小點。乾淨的原圖被多修 1 處。
  - 景深模型轉成 8 位元後，與官方執行環境的輸出相關係數為 0.9996 以上（3 張範例）。
  - 匯出檔以 Python Pillow 開啟檢查，16 位元 TIFF 與 PNG 的內容一致。
- 限制：痘痘很小或臉在畫面中很小時會漏；玻璃、細髮絲與鏡面的景深可能不準。各國證件照規格會變，送件前請以受理機關公告為準；許多機關不接受修過的照片，所以預設使用未修圖原圖。

v15.1
- 新圖示：太陽被修圖分割線切成兩半，左邊是原片、右邊是暮光。網頁版（favicon、手機主畫面）與桌面版（Windows 執行檔）都已更換。舊圖示仍保留在 icons/3。
- 使用教學分成兩種：簡單版 9 頁，只講先按哪裡；專業版電腦 21 頁、手機 20 頁，逐一說明每個面板的用途、操作方式與小技巧，並會自動打開對應面板。教學卡片上方可以隨時切換。
- 桌面版（Windows 64 位元）：原始碼在 desktop/，安裝檔請放在 GitHub Releases（超過單一檔案 100 MB 的上限，不能放進儲存庫）。
- 修正：照片還沒載入完成時移動滑鼠會產生錯誤；教學中按方向鍵不再同時切換照片。

v15.2
- 修正：直接點兩下 index.html 開啟時，AI 遮罩、修膚去痘、重新對焦與 RAW 解碼器無法載入。現在會改從 lib/offline 載入相同的模型，不需要架伺服器。
- 修正：AI 沒有載入成功時，誤報為「找不到人臉或皮膚」。現在會顯示真正的原因，並且可以再試一次。
- WebGPU 找不到人臉時，會先用 WebGL 再確認一次。
- lib/offline 只在直接點開檔案時使用，放在網站上時不會下載，訪客不會多花流量。
- 景深模型切成 4 MB 的小檔，可以直接用 GitHub 網頁上傳。

v15.3 跨年限定版（顯示到 2027 年 1 月 14 日，之後自動消失，原本的功能都沒有變）
- 一鍵通透煙火：在跨年版裡開啟夜晚的煙火照片會自動調整。會壓高光與白色、提亮地景、壓暗煙霧、去朦朧、只加鮮豔度、適度降噪。
- 多張疊成一張：同一個位置拍的 2 到 8 張，自動對齊後用「變亮」疊合。
- 演唱會：六款風格，加上只校正皮膚的「AI 救膚色」。
- 跨年文字、煙火拍攝小抄、零點與匯出後的新年彩蛋。
- 訪客統計（選用）：在 stats.js 填入 GoatCounter 代碼才會啟用。不使用 cookie，不傳送照片與檔名；訪客可在「⋯」選單的「隱私與統計」關閉。
- 語言：第一次來的訪客會依瀏覽器語言顯示中文或英文；網址加 ?lang=en 或 ?lang=zh 可以指定。歡迎畫面的名稱改回「暮光」。
