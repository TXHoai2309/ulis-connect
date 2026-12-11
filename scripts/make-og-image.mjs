// Ảnh xem trước khi chia sẻ link (1200×630) → public/assets/og-image.jpg
// Chạy: node scripts/make-og-image.mjs
import sharp from 'sharp';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const W = 1200;
const H = 630;

const photo = await sharp(path.join(ROOT, 'public/assets/hero-studio.webp'))
  .resize(470, 560, { fit: 'cover', position: 'right' })
  .toBuffer();
const mask = Buffer.from(
  `<svg width="470" height="560"><path d="M0 235 A235 235 0 0 1 470 235 L470 520 Q470 560 430 560 L40 560 Q0 560 0 520 Z" fill="#fff"/></svg>`
);
const archPhoto = await sharp(photo).composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer();
const logo = await sharp(path.join(ROOT, 'public/assets/logo-rosy.svg'), { density: 200 }).resize({ height: 120 }).png().toBuffer();

const text = Buffer.from(`
<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <circle cx="1080" cy="40" r="260" fill="#F6E4DE"/>
  <circle cx="60" cy="640" r="230" fill="#F5E8D0"/>
  <rect x="70" y="200" width="200" height="44" rx="22" fill="#FFFBF8" stroke="#EAD6CF" stroke-width="2"/>
  <circle cx="98" cy="222" r="8" fill="#D9776A"/>
  <text x="116" y="230" font-family="Segoe UI, Arial, sans-serif" font-size="20" font-weight="700" letter-spacing="4" fill="#8A5A5A">ON AIR</text>
  <text x="70" y="300" font-family="Segoe UI, Arial, sans-serif" font-size="30" font-weight="800" letter-spacing="6" fill="#4A3434">ULIS CONNECT.</text>
  <text x="70" y="378" font-family="Georgia, serif" font-style="italic" font-size="68" fill="#8A5A5A">Your Voice,</text>
  <text x="70" y="452" font-family="Segoe UI, Arial, sans-serif" font-size="66" font-weight="800" fill="#4A3434">Our Connection.</text>
  <text x="70" y="512" font-family="Segoe UI, Arial, sans-serif" font-size="30" font-weight="700" fill="#8A5A5A">Mỗi tiếng nói, một kết nối.</text>
  <text x="70" y="562" font-family="Segoe UI, Arial, sans-serif" font-size="22" fill="#6E5454">Podcast lắng nghe &amp; sẻ chia cho sinh viên ULIS · Nhóm 14</text>
  <rect x="682" y="38" width="482" height="572" rx="40" fill="#FFFBF8"/>
</svg>`);

await sharp({ create: { width: W, height: H, channels: 3, background: '#FFF5EE' } })
  .composite([
    { input: text, left: 0, top: 0 },
    { input: archPhoto, left: 688, top: 44 },
    { input: logo, left: 70, top: 60 },
  ])
  .jpeg({ quality: 84, mozjpeg: true })
  .toFile(path.join(ROOT, 'public/assets/og-image.jpg'));

console.log('✓ public/assets/og-image.jpg');
