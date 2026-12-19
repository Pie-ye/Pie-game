import { defineConfig } from 'vite';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
// 自簽憑證（certs/ 由 README 的指令產生）。瀏覽器只有在 HTTPS 下才允許使用麥克風。
const https = {
  key: fs.readFileSync(path.join(here, 'certs/key.pem')),
  cert: fs.readFileSync(path.join(here, 'certs/cert.pem')),
};
const PORT = Number(process.env.PORT || 5180);

export default defineConfig({
  server: { host: '0.0.0.0', port: PORT, strictPort: true, https },
  preview: { host: '0.0.0.0', port: PORT, strictPort: true, https, allowedHosts: true },
  build: { chunkSizeWarningLimit: 1500 },
});
