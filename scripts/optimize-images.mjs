// Nén & cắt ảnh cho web (chạy: npm run images).
// - Ảnh gốc của khách nằm trong tai-lieu-khach/ (không đưa lên GitHub).
// - Ảnh gốc cũ của web được cất ở tai-lieu-khach/anh-goc/.
// - Kết quả ghi vào public/assets/ dạng .webp, nhẹ hơn nhiều so với .jpg/.png.
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const SRC_MEMBERS = path.join(ROOT, 'tai-lieu-khach/anh-thanh-vien/ca-nhan');
const SRC_GROUP = path.join(ROOT, 'tai-lieu-khach/anh-thanh-vien/nhom');
const SRC_OLD = path.join(ROOT, 'tai-lieu-khach/anh-goc');
const OUT = path.join(ROOT, 'public/assets');
const OUT_TEAM = path.join(OUT, 'team');

fs.mkdirSync(OUT_TEAM, { recursive: true });

const kb = (file) => `${Math.round(fs.statSync(file).size / 1024)} KB`;

// Ảnh thành viên: cắt vuông quanh khuôn mặt (toạ độ trên ảnh gốc), xuất 480×480.
// Thêm thành viên mới: thêm 1 dòng { file, out, box: [x, y, cạnh] }.
const members = [
  { file: 'pham-tu-anh.jpg', out: 'pham-tu-anh.webp', box: [110, 150, 740] },
  { file: 'phan-bao-phuong-anh.jpg', out: 'phan-bao-phuong-anh.webp', box: [392, 400, 960] },
  { file: 'phung-le-hien-anh.jpg', out: 'phung-le-hien-anh.webp', box: [486, 400, 380] },
  { file: 'tran-duong-viet-anh.jpg', out: 'tran-duong-viet-anh.webp', box: [0, 320, 530] },
];

// Ảnh cũ của web: chỉ nén lại (giữ tỉ lệ), giới hạn chiều rộng.
const oldImages = [
  ['hero_studio.jpg', 'hero-studio.webp', 1600],
  ['ulis_ep1.jpg', 'ep1.webp', 1100],
  ['ulis_ep2.jpg', 'ep2.webp', 1100],
  ['ulis_ep3.jpg', 'ep3.webp', 1100],
  ['ulis_ep4.jpg', 'ep4.webp', 1100],
  ['ulis_moment_3.jpg', 'moment-3.webp', 900],
  ['ulis_talkshow.jpg', 'talkshow.webp', 1000],
  ['survey_pressure.png', 'survey-pressure.webp', 1200],
  ['survey_causes.png', 'survey-causes.webp', 1200],
  ['survey_listening_need.png', 'survey-listening-need.webp', 1400],
  ['survey_podcast_readiness.png', 'survey-podcast-readiness.webp', 1400],
];

async function run() {
  for (const m of members) {
    const src = path.join(SRC_MEMBERS, m.file);
    if (!fs.existsSync(src)) {
      console.warn(`⚠ thiếu ảnh ${m.file}`);
      continue;
    }
    const [left, top, size] = m.box;
    const out = path.join(OUT_TEAM, m.out);
    await sharp(src)
      .rotate() // theo hướng EXIF
      .extract({ left, top, width: size, height: size })
      .resize(480, 480)
      .modulate({ brightness: 1.03 })
      .webp({ quality: 80 })
      .toFile(out);
    console.log(`✓ team/${m.out}  ${kb(out)}`);
  }

  // Ảnh tập thể: cắt bỏ phần sân trống phía dưới, giữ 7 bạn + chữ ULIS (tỉ lệ 4:3)
  const group = path.join(SRC_GROUP, 'anh-tap-the.jpg');
  if (fs.existsSync(group)) {
    const out = path.join(OUT, 'team-group.webp');
    await sharp(group)
      .rotate()
      .extract({ left: 560, top: 330, width: 1480, height: 1110 })
      .resize(1200, 900)
      .webp({ quality: 80 })
      .toFile(out);
    console.log(`✓ team-group.webp  ${kb(out)}`);
  }

  for (const [file, outName, maxW] of oldImages) {
    const src = fs.existsSync(path.join(SRC_OLD, file))
      ? path.join(SRC_OLD, file)
      : path.join(OUT, file);
    if (!fs.existsSync(src)) {
      console.warn(`⚠ thiếu ảnh ${file}`);
      continue;
    }
    const out = path.join(OUT, outName);
    await sharp(src)
      .rotate()
      .resize({ width: maxW, withoutEnlargement: true })
      .webp({ quality: outName.startsWith('survey') ? 90 : 78 })
      .toFile(out);
    console.log(`✓ ${outName}  ${kb(out)}`);
  }
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
