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
    headers: ['Thời gian', 'Loại', 'Chủ đề', 'Nội dung', 'Danh tính', 'Nickname / Tên', 'Email (chỉ để phản hồi)', 'Cho kể trên podcast', 'Đã đọc'],
    fields: ['loai', 'chuDe', 'noiDung', 'danhTinh', 'ten', 'email', 'choKe'],
    valid: function (p) {
      var mail = trim_(p.email);
      return trim_(p.noiDung).length >= 10 && (!mail || isEmail_(mail));
    },
  },
  'dang-ky': {
    name: 'Đăng ký',
    headers: ['Thời gian', 'Họ tên', 'Khoa / Ngành', 'Email hoặc SĐT', 'Hoạt động', 'Ghi chú', 'Đã liên hệ'],
    fields: ['hoTen', 'khoa', 'lienHe', 'hoatDong', 'ghiChu'],
    valid: function (p) {
      var contact = trim_(p.lienHe);
      return !!trim_(p.hoTen) && (isEmail_(contact) || isPhone_(contact));
    },
  },
};

var MAX_LEN = 4000;

function doPost(e) {
  var lock = LockService.getScriptLock();
  var hasLock = false;
  try {
    var p = (e && e.parameter) || {};
    if (p.website) return text_('ok'); // bẫy máy spam: người thật không điền ô này

    var cfg = SHEETS[p.sheet];
    if (!cfg) return text_('unknown sheet');
    if (!cfg.valid(p)) return text_('invalid'); // sai định dạng: web báo người gửi xem lại

    hasLock = lock.tryLock(10000); // xếp hàng khi nhiều người gửi cùng lúc
    if (!hasLock) return text_('busy');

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
    if (hasLock) lock.releaseLock();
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

// Cắt độ dài + ép mọi ô thành CHỮ (dấu ' ở đầu, Sheet không hiện ra):
//  - số điện thoại giữ được số 0 đầu
//  - không ô nào bị hiểu thành công thức hay ngày tháng
function clean_(v) {
  var s = trim_(v).slice(0, MAX_LEN);
  return s ? "'" + s : '';
}

function trim_(v) {
  return String(v == null ? '' : v).trim();
}

// Hai hàm dưới phải khớp với src/lib/validate.js
function isEmail_(s) {
  return /^[^\s@,;]+@[^\s@.,;]+(\.[^\s@.,;]+)*\.[^\s@.,;]{2,}$/.test(s) && !/\.\.|^\.|\.@/.test(s);
}

function isPhone_(v) {
  var s = v.replace(/[\s.\-()]/g, '');
  return /^(?:\+?84|0)(?:[35789]\d{8}|2\d{9})$/.test(s) || /^\+(?!84)\d{8,15}$/.test(s);
}

function text_(s) {
  return ContentService.createTextOutput(s).setMimeType(ContentService.MimeType.TEXT);
}
