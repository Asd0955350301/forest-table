# 森林餐桌 Vercel 版本

在 Vercel 匯入 Asd0955350301/forest-table，Root Directory 選 vercel，Framework 選 Next.js，其他設定沿用預設。

使用標準 Next.js。Vercel 提供前端與同網域 API 代理；資料庫、照片與 AI 分析仍使用原本的 Cloudflare/Sites 服務，原服務需保持公開且運作。無需 ChatGPT 登入。新網域會建立獨立訪客 Cookie，需以房間代碼加入；原網址的瀏覽器身分不會自動跨網域轉移。

可選的伺服器環境變數：FOREST_BACKEND_ORIGIN，預設原資料服務網址。不得設定成不受信任的服務，訪客 Cookie 只會傳給此服務。API 代理不會轉送 ChatGPT 登入 Cookie、任意網址或任意路徑，並檢查寫入操作的 Origin。

照片 AI 辨識仍需在原資料服務設定 OPENAI_API_KEY，不應放在前端或 NEXT_PUBLIC 變數中。

本機：npm ci、npm run build、npm start。
