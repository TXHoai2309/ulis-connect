// Form "Gửi tâm sự", một bộ mã dùng ở hai nơi (anh chốt 11/12):
//  - <VoiceForm />        hiện sẵn trong phần HÒM THƯ LẮNG NGHE
//  - <VoiceForm popup …/> cửa sổ bật lên khi bấm các nút "Gửi tâm sự"
// Đủ các trường theo file Ý kiến (SPEC §6.6a). Gửi xong: lá thư rơi vào hòm → lời cảm ơn.
import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Lock, Loader2, Send, Mail, Info, PenLine } from 'lucide-react';
import Sheet from './ui/Sheet';
import FieldError, { ErrorSummary } from './ui/FieldError';
import { useFormSheet } from '../lib/useFormSheet';
import { isEmail } from '../lib/validate';
import { focusField } from '../lib/focusField';
import { trackEvent } from '../lib/analytics';
import { voiceTopics, voiceTypes } from '../data/projectData';

const empty = { type: voiceTypes[0], topic: voiceTopics[0], content: '', identity: 'Ẩn danh', name: '', email: '', consent: false, allowStory: false, website: '' };

function Mailbox({ dropping }) {
  return (
    <div className="relative mx-auto h-56 w-64" aria-hidden="true">
      {dropping && (
        <div className="absolute left-1/2 top-0 z-10 -ml-[2.25rem] animate-letterDrop">
          <div className="grid h-12 w-[4.5rem] place-items-center rounded-md border-2 border-rosy bg-paper shadow-soft">
            <Mail className="h-6 w-6 text-rosy-deep" />
          </div>
        </div>
      )}
      <svg viewBox="0 0 200 180" className="absolute bottom-0 left-0 h-48 w-64">
        <rect x="92" y="110" width="16" height="70" rx="3" fill="#8A5A5A" />
        <path d="M40 60 Q40 30 75 30 L135 30 Q170 30 170 60 L170 118 L40 118 Z" fill="#BC8F8F" />
        <path d="M40 60 Q40 30 75 30 L80 30 Q48 30 48 62 L48 118 L40 118 Z" fill="#8A5A5A" opacity="0.35" />
        <rect x="64" y="52" width="70" height="9" rx="4.5" fill="#4A3434" />
        <rect x="150" y="44" width="5" height="38" rx="2" fill="#4A3434" />
        <path d="M155 44 L178 50 L155 58 Z" fill="#D9776A" />
        <text x="99" y="98" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFF5EE" fontFamily="Be Vietnam Pro, sans-serif">
          ULIS CONNECT
        </text>
      </svg>
    </div>
  );
}

const noop = () => {};

export default function VoiceForm({ popup = false, open = true, defaultType, onClose = noop }) {
  const uid = popup ? 'voice-pop' : 'voice'; // hai form cùng có mặt trên trang nên id phải khác nhau
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [landed, setLanded] = useState(false); // lá thư đã rơi xong vào hòm
  const { status, errorText, finished, close, send } = useFormSheet({
    open,
    onClose,
    onReset: () => {
      setForm(empty);
      setErrors({});
    },
    sentToast: 'Lá thư của bạn đã vào hòm thư. Cảm ơn bạn đã tin tưởng ULIS Connect!',
  });
  const demo = status === 'demo';
  const dropping = finished && !landed;
  const anonymous = form.identity === 'Ẩn danh';
  const letterRef = useRef(null);

  // Mở từ nút "Viết cảm nhận" thì chọn sẵn loại thư tương ứng
  useEffect(() => {
    if (!open) return;
    // Mở bằng nút thường sau lần chọn sẵn: trả loại thư về mặc định
    setForm((f) => ({ ...f, type: defaultType || (f.type.startsWith('Cảm nhận Tập') ? voiceTypes[0] : f.type) }));
  }, [open, defaultType]);

  // Ô viết thư ngắn lúc đầu, viết tới đâu giãn tới đó (tối đa ~14 dòng, sau đó mới cuộn bên trong)
  useLayoutEffect(() => {
    const el = letterRef.current;
    if (!el) return;
    el.style.height = 'auto';
    const max = 360;
    el.style.height = Math.min(el.scrollHeight + 2, max) + 'px';
    el.style.overflowY = el.scrollHeight > max ? 'auto' : 'hidden';
  }, [form.content, finished, open]);

  useEffect(() => {
    if (!finished) return undefined;
    const t = setTimeout(() => setLanded(true), 1150);
    return () => {
      clearTimeout(t);
      setLanded(false);
    };
  }, [finished]);

  const set = (k, v) => {
    setForm((f) => ({ ...f, [k]: v }));
    // điền lại ô nào thì báo lỗi của ô đó tắt ngay
    setErrors((e) => {
      if (!e[k]) return e;
      const next = { ...e };
      delete next[k];
      return next;
    });
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (form.website) return; // chặn máy spam
    const errs = {};
    if (form.content.trim().length < 10) errs.content = 'Bạn viết thêm một chút nữa nhé (ít nhất 10 ký tự).';
    if (form.email.trim() && !isEmail(form.email)) errs.email = 'Email chưa đúng, bạn xem lại giúp nhóm nhé (VD: ten@vnu.edu.vn).';
    if (!form.consent) errs.consent = 'Bạn cần đồng ý thì nhóm mới đọc được lá thư.';
    setErrors(errs);
    if (Object.keys(errs).length) {
      focusField(`${uid}-${errs.content ? 'content' : errs.email ? 'email' : 'consent'}`);
      return;
    }

    const result = await send('tam-su', {
      loai: form.type,
      chuDe: form.topic,
      noiDung: form.content.trim(),
      danhTinh: form.identity,
      ten: form.name.trim(),
      email: form.email.trim(),
      choKe: form.allowStory ? 'Có' : 'Không',
    });
    if (result === 'sent') trackEvent('gui-tam-su', 'Gửi tâm sự');
  };

  const thanks = finished && (
      <div className="text-center" role="status" aria-live="polite">
        {demo && (
          <p className="mx-auto flex max-w-lg items-start gap-2.5 rounded-2xl bg-sand px-4 py-3 text-left text-sm text-cocoa">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-rosy-deep" />
            <span>Bản xem thử: web chưa nối Google Sheet nên lá thư <strong>chưa được gửi đi đâu</strong>. Khi nối xong, người gửi sẽ thấy màn hình bên dưới.</span>
          </p>
        )}
        <Mailbox dropping={dropping} />
        <div className={`transition-opacity duration-500 ${dropping ? 'opacity-0' : 'opacity-100'}`}>
          {!popup && <p className="text-lg font-bold text-cocoa">{demo ? 'Bản xem thử: thư chưa được gửi' : 'Lá thư đã vào hòm thư'}</p>}
          <p className="mx-auto mt-3 max-w-lg font-accent text-2xl italic leading-snug text-cocoa">
            “Cảm ơn bạn đã tin tưởng ULIS Connect. Chúng mình trân trọng từng câu chuyện bạn gửi đến.”
          </p>
          <button type="button" onClick={close} className="btn-primary mt-6">
            {!popup && <PenLine className="h-4 w-4" />}
            {popup ? 'Quay lại trang' : 'Viết thư khác'}
          </button>
        </div>
      </div>
  );

  // Nút gửi: form trong trang đặt cuối form; cửa sổ bật lên đặt ở chân cố định
  const submitBar = (
    <>
      <ErrorSummary count={Object.keys(errors).length} />
      {status === 'error' && <p className="mb-2 rounded-xl bg-sand px-3 py-2 text-sm text-cocoa" role="alert">{errorText}</p>}
      <button type="submit" form={`${uid}-form`} disabled={status === 'sending'} className="btn-primary w-full disabled:opacity-70">
        {status === 'sending' ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        {status === 'sending' ? 'Đang gửi…' : 'Bỏ thư vào hòm'}
      </button>
      <p className="mt-2 flex items-center justify-center gap-1.5 text-xs text-cocoa-muted">
        <Lock className="h-3.5 w-3.5" />
        Có thể gửi ẩn danh, không cần tên hay email
      </p>
    </>
  );

  const fields = (
      <form id={`${uid}-form`} onSubmit={onSubmit} noValidate className="space-y-5">
        {/* Loại thư và chủ đề: hai ô chọn cùng một hàng */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor={`${uid}-type`} className="field-label">Bạn muốn gửi</label>
            <select id={`${uid}-type`} className="field" value={form.type} onChange={(e) => set('type', e.target.value)}>
              {(defaultType && !voiceTypes.includes(defaultType) ? [...voiceTypes, defaultType] : voiceTypes).map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor={`${uid}-topic`} className="field-label">Chủ đề</label>
            <select id={`${uid}-topic`} className="field" value={form.topic} onChange={(e) => set('topic', e.target.value)}>
              {voiceTopics.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Lá thư: phần chính, đặt trước danh tính */}
        <div>
          <div className="mb-1.5 flex items-baseline justify-between gap-3">
            <label htmlFor={`${uid}-content`} className="text-sm font-semibold text-cocoa">
              Lá thư của bạn <span className="text-rosy-deep">*</span>
            </label>
            <span className="text-xs text-cocoa-muted" data-tabular-nums>{form.content.length}/4000</span>
          </div>
          <textarea
            id={`${uid}-content`}
            ref={letterRef}
            rows={4}
            maxLength={4000}
            className="field resize-none !leading-relaxed"
            value={form.content}
            onChange={(e) => set('content', e.target.value)}
            placeholder={
              form.type.startsWith('Cảm nhận Tập')
                ? `${form.type.replace('Cảm nhận ', '')} đọng lại trong bạn điều gì? Một câu chuyện, một cảm xúc hay một lời nhắn gửi đến nhóm đều được nhé.`
                : 'Cứ viết tự nhiên như đang kể với một người bạn. Điều gì đang khiến bạn bận lòng?'
            }
            aria-invalid={!!errors.content}
          />
          <FieldError>{errors.content}</FieldError>
        </div>

        {/* Danh tính: gom trong một khối nền hồng be; mặc định ẩn danh */}
        <div className="space-y-4 rounded-3xl bg-blush/60 p-4 sm:p-5">
          <div className="grid gap-4 sm:grid-cols-2 sm:items-end">
            <div role="group" aria-labelledby={`${uid}-identity-label`}>
              <p id={`${uid}-identity-label`} className="field-label">Gửi với tư cách</p>
              <div className="grid grid-cols-2 gap-1 rounded-full bg-paper/80 p-1">
                {['Ẩn danh', 'Để lại tên'].map((o) => (
                  <button
                    key={o}
                    type="button"
                    onClick={() => set('identity', o)}
                    aria-pressed={form.identity === o}
                    className={`min-h-[44px] rounded-full px-3 text-sm font-semibold transition-colors lg:min-h-[38px] ${form.identity === o ? 'bg-rosy-deep text-white' : 'text-cocoa-muted hover:text-cocoa'}`}
                  >
                    {o}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label htmlFor={`${uid}-name`} className="field-label">
                {anonymous ? 'Nickname' : 'Tên của bạn'} <span className="font-normal text-cocoa-muted">(không bắt buộc)</span>
              </label>
              <input
                id={`${uid}-name`}
                className="field"
                value={form.name}
                onChange={(e) => set('name', e.target.value)}
                placeholder={anonymous ? 'VD: Mây nhỏ K60' : 'VD: Minh Anh'}
              />
            </div>
          </div>

          <div>
            <label htmlFor={`${uid}-email`} className="field-label">
              Email nhận phản hồi <span className="font-normal text-cocoa-muted">(không bắt buộc)</span>
            </label>
            <input id={`${uid}-email`} type="email" className="field" value={form.email} onChange={(e) => set('email', e.target.value)} placeholder="ten@vnu.edu.vn" autoComplete="email" inputMode="email" aria-describedby={`${uid}-email-note`} aria-invalid={!!errors.email} />
            <FieldError>{errors.email}</FieldError>
            <p id={`${uid}-email-note`} className="mt-1.5 text-xs leading-relaxed text-cocoa-muted">
              Chỉ điền nếu muốn nhóm trả lời. Khi để lại email, nhóm sẽ thấy địa chỉ này nên thư không còn ẩn danh với nhóm.
            </p>
          </div>
        </div>

        <input type="text" name="website" value={form.website} onChange={(e) => set('website', e.target.value)} className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

        {/* Hai quyền tách riêng: đọc thư (bắt buộc) và kể lại công khai (tùy chọn) */}
        <div className="space-y-3">
          <div>
            <label className={`flex cursor-pointer items-start gap-3 rounded-xl text-sm text-cocoa ${errors.consent ? '-mx-3 bg-danger-soft p-3 ring-1 ring-danger' : ''}`}>
              <input id={`${uid}-consent`} type="checkbox" className="check" aria-invalid={!!errors.consent} checked={form.consent} onChange={(e) => set('consent', e.target.checked)} />
              <span>
                Mình đồng ý để nhóm ULIS Connect <strong className="font-semibold">đọc</strong> lá thư này. <span className="text-rosy-deep">*</span>
              </span>
            </label>
            <FieldError className="!mt-1">{errors.consent}</FieldError>
          </div>
          <label className="flex cursor-pointer items-start gap-3 text-sm text-cocoa">
            <input id={`${uid}-story`} type="checkbox" className="check" checked={form.allowStory} onChange={(e) => set('allowStory', e.target.checked)} />
            <span>
              Cho phép nhóm <strong className="font-semibold">kể lại câu chuyện trên podcast</strong>, sau khi ẩn mọi thông tin cá nhân. <span className="text-cocoa-muted">(không bắt buộc)</span>
            </span>
          </label>
        </div>
        {!popup && <div className="pt-1">{submitBar}</div>}
      </form>
  );

  if (!popup) return thanks || fields;

  return (
    <Sheet
      open={open}
      onClose={close}
      scrollKey={finished}
      icon={Mail}
      eyebrow="Hòm thư lắng nghe"
      title={demo ? 'Bản xem thử: thư chưa được gửi' : finished ? 'Lá thư đã vào hòm thư' : 'Gửi tâm sự cùng ULIS Connect'}
      subtitle={finished ? undefined : 'Viết ra điều bạn đang mang trong lòng. Nhóm đọc kỹ từng lá thư và không phán xét.'}
      footer={finished ? undefined : submitBar}
      size="letter"
    >
      {thanks || fields}
    </Sheet>
  );
}
