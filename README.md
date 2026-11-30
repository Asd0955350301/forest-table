# 森林餐桌

三人共享的水彩森林飲食紀錄網站。Next.js-compatible Vinext + React + Cloudflare D1/R2，使用 Sites 的 ChatGPT 登入。

## 已實作

- 水彩森林橫幅及透明動物角色，桌面與手機介面。
- 小熊／兔子／狐狸選角、暱稱、建立／加入三人房間、邀請碼更新及離開房間。
- 原子 SQL 人數限制；每位使用者同時只能加入一個房間。
- 每餐三張照片；前端縮放並重新編碼 JPEG 以移除 EXIF；私有 R2 存取。
- 食物參考資料、手動輸入、份量縮放、營養修改、編輯及刪除。
- 伺服器 AI 分析端點、結構化輸出驗證、55 秒逾時、每人每日 20 次限制、相同照片與說明的分析快取。
- 每 12 秒取得房間更新。無金鑰時顯示未啟用，不產生假辨識。
- 每餐皇冠、三餐完成確認、每日動物 3／2／1 頒獎台、並列及未完成排除。
- 日期切換、歷史日期入口、JSON 匯出。
- 明確標示瀏覽器本機示範資料；真實資料使用 D1。

## 本機執行

需要 Node.js 22.13+；本次驗證使用 Node.js 26。

```sh
npm install
npm run build
node --import ./scripts/sites-env.mjs ./node_modules/wrangler/bin/wrangler.js d1 execute DB --local --config dist/server/wrangler.json --persist-to .wrangler/state --file drizzle/0000_optimal_the_renegades.sql
npm run dev -- --host 127.0.0.1
```

`npm run dev` 顯示本機網址；開發環境使用 starter 既有模擬身分 `local_seedy`，正式部署只使用平台提供的登入身分。本機身分不應作為正式網站的登入機制。

## AI 設定

網站可以先不設 API 金鑰，以手動記錄方式使用。要開啟照片辨識，在 Sites 的伺服器環境變數設定 `OPENAI_API_KEY`，可設定 `OPENAI_MODEL`；預設為支援圖片及結構化輸出的 `gpt-4.1-mini`。請依帳戶實際模型權限調整。金鑰不出現在前端、原始碼或 hosting manifest。

本機使用被 Git 忽略的 `.dev.vars`；僅將環境變數名稱放進 `.env.example`。正式金鑰需透過平台的秘密管理工具設定。

API 參考：
- https://developers.openai.com/api/reference/resources/responses/methods/create
- https://developers.openai.com/api/docs/guides/structured-outputs?api-mode=responses

因未提供 API 金鑰，未執行會產生費用的真實模型辨識測試。非食物照片、拒絕、格式錯誤與未完成回應均有錯誤處理；需在啟用金鑰後做實際照片驗收。

## 排名規則 v1

分項各 25 分：蛋白質達 20g 得滿分；蔬菜達 100g 得滿分；蛋白質／乳品、蔬果、主食三組各 8 分，加全穀 1 分；搭配蛋白質 9、蔬菜 8、主食 8 分。

每餐達標需至少 15g 蛋白質、80g 蔬菜、有主食且總分至少 70 分。至少兩人記錄才比較，達標者最低熱量獲勝，相差 30 kcal 內並列。每日需三餐記錄及使用者確認點心飲料皆補登；三餐皆達標者優先，按全天熱量排序，其餘按三餐平均分數排序。規則為產品參考，尚未經營養專業審閱。

每日結算為依 Asia/Taipei 日期即時計算的結果；隔日顯示結算狀態，補登仍會更新。目前沒有背景排程、不可變歷史快照或推播。角色更新會同步反映歷史頁面。營養分數與排名由共用前端規則即時計算，沒有獨立儲存的排名紀錄。

## 權限與已知限制

- 新網站依 Sites 規範私人發布，只有擁有者可開啟。要邀請朋友需另外設定網站存取權，房間邀請碼本身不會開放網站。
- 後端驗證每次寫入身分、餐點所有權與房間資格；照片只允許擁有者或有權查看餐點的房間成員存取。
- 離開房間後餐點仍在資料庫，但不再提供原房間成員查看。目前尚未提供離開房間後的個人封存紀錄入口。
- 尚未實作房主移除成員、帳號刪除、邀請碼到期及歷史角色快照。
- 未儲存的上傳照片可能留下孤立檔案；正式長期使用應增加生命週期清理。
- 內建食物為一般參考值，實際營養隨品牌及烹調不同；目前沒有外部營養資料庫配對。
- HEIC 需使用者先轉換成 JPEG／PNG／WebP。
- 房間更新採輪詢，非 websocket。

## 驗證

```sh
npx tsc --noEmit
node --test tests/*.test.mjs
npm run build
```

測試包含份量換算、低熱量不直接達標、非法營養數據及資料庫三人容量限制。瀏覽器驗證桌面、390px 手機、新增與份量修改流程。

## 素材

`public/assets/forest.png` 與 `animals.png` 使用內建 ImageGen 產生，最終提示與生成方式見 `ASSETS.md`。皇冠與示範餐盤為程式繪製 SVG。

## 2026-11-30 更新：免登入與房間代碼

網站已公開，現在不需要 ChatGPT 帳號。首頁按「輸入房間代碼」，填暱稱、選動物及輸入 12 碼代碼即可加入。以下更新取代前文的強制登入及私人網站說明。

首次載入呼叫 `/api/session` 建立 256 位元隨機訪客憑證，Cookie 為 HttpOnly、SameSite=Lax，HTTPS 加上 Secure。D1 僅儲存憑證 SHA-256 雜湊，期限 180 天。已登入的舊成員建立訪客身分時沿用原 ID，保留原房間；之後不需再次登入。清除 Cookie 或更換裝置會建立新身分，目前沒有跨裝置復原功能。

本機需額外執行新遷移：

```sh
node --import ./scripts/sites-env.mjs ./node_modules/wrangler/bin/wrangler.js d1 execute DB --local --config dist/server/wrangler.json --persist-to .wrangler/state --file drizzle/0001_conscious_quasimodo.sql
```

啟動本機預覽後，以 `node tests/guest-api-local.mjs` 驗證免登入工作階段、Cookie、穩定身分、代碼加入、三人上限、資料隔離與房主權限。測試僅操作本機資料。

## Vercel 部署

請將 Vercel 的 Root Directory 設為 `vercel`，Framework 選 Next.js。根目錄原本的 Cloudflare/Vinext 建置不會產生 `.next/routes-manifest.json`，不能直接作為 Vercel Next.js 專案部署。完整說明見 `vercel/README.md`。
