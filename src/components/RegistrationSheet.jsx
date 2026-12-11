// Form Đăng ký tham gia hoạt động — tiêu chí chấm điểm số 7 (SPEC §6.6b).
// Dữ liệu → Google Sheet, tab "Đăng ký". Không hỏi MSSV.
import React, { useEffect, useState } from 'react';
import { CalendarHeart, CheckCircle2, Info, Loader2, Send } from 'lucide-react';
import Sheet from './ui/Sheet';
import FieldError, { ErrorSummary } from './ui/FieldError';
import { useFormSheet } from '../lib/useFormSheet';
import { isEmail, isPhone } from '../lib/validate';
import { focusField } from '../lib/focusField';
import { trackEvent } from '../lib/analytics';
import { facultyOptions, registrationOptions } from '../data/projectData';

const empty = { fullName: '', faculty: facultyOptions[0], contact: '', activity: registrationOptions[0], note: '', consent: false, website: '' };

export default function RegistrationSheet({ open, onClose, defaultActivity }) {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const { status, errorText, finished, close, send } = useFormSheet({
    open,
    onClose,
    onReset: () => {
      setForm(empty);
      setErrors({});
    },
    sentToast: 'Nhóm đã nhận đăng ký của bạn và sẽ liên hệ xác nhận.',
  });

  // Mở từ thẻ Talkshow → chọn sẵn hoạt động tương ứng
  useEffect(() => {
    if (open && defaultActivity && !finished) setForm((f) => ({ ...f, activity: defaultActivity }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, defaultActivity]);

  const set = (k) => (e) => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm((f) => ({ ...f, [k]: value }));
    // điền lại ô nào thì báo lỗi của ô đó tắt ngay
    setErrors((prev) => {
      if (!prev[k]) return prev;
      const next = { ...prev };
      delete next[k];
      return next;
    });
  };

  const validate = () => {
    const e = {};
    if (!form.fullName.trim()) e.fullName = 'Bạn cho nhóm xin họ tên nhé.';
    if (!form.contact.trim()) e.contact = 'Cần email hoặc số điện thoại để nhóm liên hệ xác nhận.';
    else if (!isEmail(form.contact) && !isPhone(form.contact)) e.contact = 'Email hoặc số điện thoại chưa đúng. VD: ten@vnu.edu.vn hoặc 0912 345 678.';
    if (!form.consent) e.consent = 'Bạn cần đồng ý để nhóm liên hệ lại.';
    setErrors(e);
    if (!Object.keys(e).length) return true;
    focusField(e.fullName ? 'reg-name' : e.contact ? 'reg-contact' : 'reg-consent');
    return false;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (form.website) return; // chặn máy spam
    if (!validate()) return;
    const result = await send('dang-ky', {
      hoTen: form.fullName.trim(),
      khoa: form.faculty,
      lienHe: form.contact.trim(),
      hoatDong: form.activity,
      ghiChu: form.note.trim(),
    });
    if (result === 'sent') trackEvent('dang-ky-tham-gia', 'Gửi form đăng ký');
  };

  return (
    <Sheet scrollKey={finished} open={open} onClose={close} eyebrow="Đăng ký tham gia hoạt động" title="Ghé phòng thu cùng ULIS Connect" size="md">
      {status === 'demo' ? (
        <div className="py-4 text-center">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-sand text-rosy-deep">
            <Info className="h-8 w-8" />
          </span>
          <h4 className="mt-5 text-2xl font-bold">Bản xem thử: chưa gửi đăng ký</h4>
          <p className="mx-auto mt-2 max-w-sm text-[15px] leading-relaxed text-cocoa-muted" role="status">
            Web chưa nối Google Sheet nên thông tin vừa điền <strong className="text-cocoa">chưa được gửi đi đâu</strong>. Khi nối xong, người đăng ký sẽ thấy lời xác nhận ở đây.
          </p>
          <button type="button" onClick={close} className="btn-primary mt-6">
            Đóng
          </button>
        </div>
      ) : finished ? (
        <div className="py-4 text-center">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-blush text-rosy-deep">
            <CheckCircle2 className="h-8 w-8" />
          </span>
          <h4 className="mt-5 text-2xl font-bold">Đăng ký thành công!</h4>
          <p className="mx-auto mt-2 max-w-sm text-[15px] leading-relaxed text-cocoa-muted">
            Cảm ơn <strong className="text-cocoa">{form.fullName}</strong>. Nhóm 14 đã ghi nhận đăng ký <em>{form.activity}</em> và sẽ liên hệ xác nhận qua <strong className="text-cocoa">{form.contact}</strong>.
          </p>
          <button type="button" onClick={close} className="btn-primary mt-6">
            Hoàn tất
          </button>
        </div>
      ) : (
        <form onSubmit={onSubmit} noValidate className="space-y-4 lg:space-y-3.5">
          <p className="text-[15px] text-cocoa-muted">Trải nghiệm thu âm tại Tầng 3 – Tòa A6, tham dự talkshow, hoặc gửi câu chuyện của bạn lên sóng.</p>

          <div>
            <label htmlFor="reg-name" className="field-label">
              Họ và tên <span className="text-rosy-deep">*</span>
            </label>
            <input id="reg-name" className="field" value={form.fullName} onChange={set('fullName')} placeholder="VD: Nguyễn Minh Anh" autoComplete="name" aria-invalid={!!errors.fullName} />
            <FieldError>{errors.fullName}</FieldError>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="reg-faculty" className="field-label">
                Khoa / Ngành
              </label>
              <select id="reg-faculty" className="field" value={form.faculty} onChange={set('faculty')}>
                {facultyOptions.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="reg-contact" className="field-label">
                Email hoặc SĐT <span className="text-rosy-deep">*</span>
              </label>
              <input id="reg-contact" className="field" value={form.contact} onChange={set('contact')} placeholder="Email hoặc số điện thoại" autoComplete="email" aria-invalid={!!errors.contact} />
              <FieldError>{errors.contact}</FieldError>
            </div>
          </div>

          <div>
            <label htmlFor="reg-activity" className="field-label">
              Hoạt động muốn tham gia
            </label>
            <select id="reg-activity" className="field" value={form.activity} onChange={set('activity')}>
              {registrationOptions.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="reg-note" className="field-label">
              Ghi chú <span className="font-normal text-cocoa-muted">(không bắt buộc)</span>
            </label>
            <textarea id="reg-note" rows={3} className="field resize-y" value={form.note} onChange={set('note')} placeholder="Khung giờ bạn rảnh, chủ đề bạn muốn chia sẻ…" />
          </div>

          {/* Bẫy máy spam: người thật không thấy ô này */}
          <input type="text" name="website" value={form.website} onChange={set('website')} className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

          <label className={`flex cursor-pointer items-start gap-3 rounded-xl text-sm text-cocoa ${errors.consent ? '-mx-3 bg-danger-soft p-3 ring-1 ring-danger' : ''}`}>
            <input id="reg-consent" aria-invalid={!!errors.consent} type="checkbox" checked={form.consent} onChange={set('consent')} className="mt-0.5 h-5 w-5 shrink-0 accent-rosy-deep" />
            <span>Mình đồng ý để Nhóm 14 dùng thông tin trên <strong className="font-semibold">chỉ để liên hệ</strong> sắp xếp hoạt động. <span className="text-rosy-deep">*</span></span>
          </label>
          <FieldError className="!mt-1">{errors.consent}</FieldError>

          <div className="sheet-footer -mx-6 -mb-6 px-6 sm:-mx-8 sm:-mb-8 sm:px-8 lg:-mb-6">
            <ErrorSummary count={Object.keys(errors).length} />
            {status === 'error' && <p className="mb-2 rounded-xl bg-sand px-3 py-2 text-sm text-cocoa" role="alert">{errorText}</p>}
            <button type="submit" disabled={status === 'sending'} className="btn-primary w-full disabled:opacity-70 lg:!py-2.5">
              {status === 'sending' ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              {status === 'sending' ? 'Đang gửi…' : 'Xác nhận đăng ký'}
            </button>
            <p className="mt-2 flex items-center justify-center gap-1.5 text-xs text-cocoa-muted">
              <CalendarHeart className="h-3.5 w-3.5" />
              Nhóm sẽ liên hệ xác nhận lịch qua email hoặc số bạn để lại.
            </p>
          </div>
        </form>
      )}
    </Sheet>
  );
}
