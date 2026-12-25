# Beyond360 ONE PWA

四語（繁中、簡中、英文、泰文）靜態 PWA，沒有第三方套件，也沒有後端。

- 修改文字、電話、連結：編輯 `pwa/content.mjs`
- 會員接送次數與加價：`content.mjs` 的 `MEMBER`
- JGB 登入與租屋網址：`content.mjs` 的 `JGB`（只是連結，沒有 API 串接）
- 重新產生網站：`node pwa/build.mjs`，輸出到 `one/`。不要直接修改 `one/`
- 每次內容變更會自動產生新的快取版本，使用者會看到「有新版本」

## 上線到 app.beyond360group.com

1. 在 Cloudflare 建立免費帳號，新增一個 Pages 專案，上傳 `one/` 的內容。
2. 用專案的 `*.pages.dev` 網址驗收。
3. 在該專案的 Custom domains 加入 `app.beyond360group.com`。
4. 在 beyond360group.com 的 DNS 管理處新增一筆：類型 `CNAME`，主機 `app`，值為 `<專案名稱>.pages.dev`。

不要更動既有的 `www`、根網域、MX 或 TXT 紀錄。必須先完成第 3 步再做第 4 步。
要退回時，刪除 `app` 這筆 CNAME 即可，官網與 Email 不受影響。

## 限制

- 需求、滿意度與客訴表單只在使用者裝置上組成訊息，再交給 WhatsApp、LINE、微信或 Email；沒有任何資料送到本網站。
- `sw.js` 只快取公開的同網域檔案。日後加入會員或 API 時，不可把客戶資料放進這個快取。
- 不要把金鑰、帳密放進此資料夾；所有內容都會公開。
