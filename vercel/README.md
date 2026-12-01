# 森林餐桌 Vercel 版本

在 Vercel 匯入 Asd0955350301/forest-table，Root Directory 選 vercel，Framework 選 Next.js，其他設定沿用預設。

使用標準 Next.js。Vercel 提供前端與同網域 API 代理；資料庫、照片與 AI 分析仍使用原本的 Cloudflare/Sites 服務，原服務需保持公開且運作。無需 ChatGPT 登入。新網域會建立獨立訪客 Cookie，需以房間代碼加入；原網址的瀏覽器身分不會自動跨網域轉移。

可選的伺服器環境變數：FOREST_BACKEND_ORIGIN，預設原資料服務網址。不得設定成不受信任的服務，訪客 Cookie 只會傳給此服務。API 代理不會轉送 ChatGPT 登入 Cookie、任意網址或任意路徑，並檢查寫入操作的 Origin。

照片 AI 辨識使用原資料服務的 OPENAI_API_KEY 加密設定，不應放在 GitHub、前端或 NEXT_PUBLIC 變數中。後端金鑰已設定；仍需有效金鑰與可用的 API 額度才能完成分析。ChatGPT 訂閱與 API 額度分開計算。

更新後端金鑰時，先在 Sites 更新加密環境變數，再重新部署後端。Vercel 會直接使用更新後的同一服務，不需複製金鑰，也不需為環境變數更新建立新 Vercel 專案。若 API 回報 insufficient_quota 或 credit_balance_exhausted，請至 OpenAI Platform 帳務頁新增額度；更換金鑰無法解決額度不足。有限期的金鑰需在到期前更新。

本機：npm ci、npm run build、npm start。
