# Voice Mage Arena（開發中原型）

用 three.js 與瀏覽器語音辨識（Web Speech API）做出的語音施法 3D 對戰遊戲原型，參考 Mage Arena。目前是早期骨架：只有法術資料、語音模糊比對（`src/spells.js`）和對應測試（`tests/match.test.mjs`），場景與施法邏輯尚未加入。

本目錄放在 `prototypes/`，不在 `site/games/community/`，所以不會上架到 Pie Game 平台，也不受投稿驗證影響。

## 開發

```bash
npm install
npm run test:match
npm run dev
```

瀏覽器只有在 HTTPS 下才允許使用麥克風。`vite.config.js` 會讀取 `certs/key.pem` 與 `certs/cert.pem`，這組自簽憑證不放進 repo，請在本機自行產生，例如：

```bash
mkdir -p certs
openssl req -x509 -newkey rsa:2048 -nodes -days 365 \
  -keyout certs/key.pem -out certs/cert.pem -subj "/CN=voice-mage-arena"
```
