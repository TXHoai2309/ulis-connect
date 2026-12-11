/**
 * ULIS Connect — nhận dữ liệu 2 form trên web và ghi vào Google Sheet này.
 *  - Tab "Tâm sự"  : form Hòm thư lắng nghe
 *  - Tab "Đăng ký" : form Đăng ký tham gia hoạt động
 *
 * Cách cài: xem tai-lieu-ban-giao/HUONG_DAN_NOI_FORM.md (4 bước, khoảng 5 phút).
 * Không cần sửa gì trong file này.
 */

var SHEETS = {
  'tam-su': {
    name: 'Tâm sự',
    headers: ['Thời gian', 'Loại', 'Chủ đề', 'Nội dung', 'Danh tính', 'Nickname / Tên', 'Email', 'Đã đọc'],
    fields: ['loai', 'chuDe', 'noiDung', 'danhTinh', 'ten', 'email'],
  },
  'dang-ky': {
    name: 'Đăng ký',
    headers: ['Thời gian', 'Họ tên', 'Khoa / Ngành', 'Email hoặc SĐT', 'Hoạt động', 'Ghi chú', 'Đã liên hệ'],
    fields: ['hoTen', 'khoa', 'lienHe', 'hoatDong', 'ghiChu'],
  },
};

var MAX_LEN = 4000;

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.tryLock(10000);
  try {
    var p = (e && e.parameter) || {};
    if (p.website) return text_('ok'); // bẫy máy spam: người thật không điền ô này

    var cfg = SHEETS[p.sheet];
    if (!cfg) return text_('unknown sheet');

    var sheet = getSheet_(cfg);
    var row = [new Date()];
    cfg.fields.forEach(function (f) {
      row.push(clean_(p[f]));
    });
    row.push(false); // ô đánh dấu "Đã đọc" / "Đã liên hệ"
    sheet.appendRow(row);
    sheet.getRange(sheet.getLastRow(), row.length).insertCheckboxes();
    return text_('ok');
  } catch (err) {
    return text_('error');
  } finally {
    lock.releaseLock();
  }
}

// Mở link web app trên trình duyệt sẽ thấy dòng này = đã cài đúng.
function doGet() {
  return text_('ULIS Connect form endpoint đang hoạt động.');
}

function getSheet_(cfg) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sheet = ss.getSheetByName(cfg.name);
  if (!sheet) {
    sheet = ss.insertSheet(cfg.name);
    sheet.appendRow(cfg.headers);
    sheet.setFrozenRows(1);
    sheet.getRange(1, 1, 1, cfg.headers.length).setFontWeight('bold').setBackground('#F6E4DE');
    sheet.setColumnWidth(1, 150);
  }
  return sheet;
}

// Cắt độ dài + chặn công thức độc hại (ô bắt đầu bằng = + - @)
function clean_(v) {
  var s = String(v == null ? '' : v).slice(0, MAX_LEN);
  if (/^[=+\-@]/.test(s)) s = "'" + s;
  return s;
}

function text_(s) {
  return ContentService.createTextOutput(s).setMimeType(ContentService.MimeType.TEXT);
}
