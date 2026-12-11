// Tạo mã QR (chạy: npm run qr) — dùng địa chỉ web trong src/config.js.
// - public/assets/qr-web.png          : QR hiện ở chân trang
// - tai-lieu-ban-giao/qr/*.png        : QR cỡ lớn để in poster (web + Hòm thư)
import QRCode from 'qrcode';
import fs from 'node:fs';
import path from 'node:path';
import { siteConfig } from '../src/config.js';

const ROOT = path.resolve(import.meta.dirname, '..');
const outPrint = path.join(ROOT, 'tai-lieu-ban-giao/qr');
fs.mkdirSync(outPrint, { recursive: true });

const color = { dark: '#4A3434', light: '#FFFFFF' };
const base = siteConfig.siteUrl;

const targets = [
  { file: path.join(ROOT, 'public/assets/qr-web.png'), url: base, width: 360 },
  { file: path.join(outPrint, 'qr-web-ulis-connect.png'), url: base, width: 1200 },
  { file: path.join(outPrint, 'qr-hom-thu-lang-nghe.png'), url: `${base}#voice-box`, width: 1200 },
  { file: path.join(outPrint, 'qr-cac-so-podcast.png'), url: `${base}#podcast`, width: 1200 },
];

for (const t of targets) {
  await QRCode.toFile(t.file, t.url, { width: t.width, margin: 2, color, errorCorrectionLevel: 'M' });
  console.log(`✓ ${path.relative(ROOT, t.file)}  →  ${t.url}`);
}
