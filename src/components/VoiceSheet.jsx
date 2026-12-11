// Form "Gửi tâm sự" — đủ các trường theo file Ý kiến (SPEC §6.6a).
// Gửi xong: lá thư bay vào hòm thư → lời cảm ơn → khung hỗ trợ khẩn cấp.
import React, { useEffect, useState } from 'react';
import { Lock, Loader2, Send, Mail, Info } from 'lucide-react';
import Sheet from './ui/Sheet';
import SupportBox from './SupportBox';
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
        <rect x="70" y="52" width="70" height="9" rx="4.5" fill="#4A3434" />
        <rect x="150" y="44" width="5" height="38" rx="2" fill="#4A3434" />
        <path d="M155 44 L178 50 L155 58 Z" fill="#D9776A" />
        <text x="105" y="98" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFF5EE" fontFamily="Be Vietnam Pro, sans-serif">
          ULIS CONNECT
        </text>
      </svg>
    </div>
  );
}

export default function VoiceSheet({ open, onClose }) {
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
      focusField(errs.content ? 'voice-content' : errs.email ? 'voice-email' : 'voice-consent');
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

  return (
    <Sheet
      scrollKey={finished}
      open={open}
      onClose={close}
      eyebrow="Hòm thư lắng nghe"
      title={demo ? 'Bản xem thử: thư chưa được gửi' : finished ? 'Lá thư đã vào hòm thư' : 'Gửi tâm sự cùng ULIS Connect'}
      size="lg"
    >
      {finished ? (
        <div className="text-center">
          {demo && (
            <p className="mx-auto flex max-w-lg items-start gap-2.5 rounded-2xl bg-sand px-4 py-3 text-left text-sm text-cocoa" role="status">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-rosy-deep" />
              <span>Web chưa nối Google Sheet nên lá thư <strong>chưa được gửi đi đâu</strong>. Khi nối xong, người gửi sẽ thấy màn hình bên dưới.</span>
            </p>
          )}
          <Mailbox dropping={dropping} />
          <div className={`transition-opacity duration-500 ${dropping ? 'opacity-0' : 'opacity-100'}`}>
            <p className="mx-auto mt-4 max-w-lg font-accent text-2xl italic leading-snug text-cocoa">
              “Cảm ơn bạn đã tin tưởng ULIS CONNECT. Chúng mình trân trọng từng câu chuyện bạn gửi đến.”
            </p>
            <SupportBox className="mx-auto mt-6 max-w-lg text-left" />
            <button type="button" onClick={close} className="btn-primary mt-6">
              Quay lại trang
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={onSubmit} noValidate className="space-y-5 lg:space-y-4">
          <p className="text-[15px] leading-relaxed text-cocoa-muted">
            Nơi mọi tâm sự đều sẵn sàng được lắng nghe. Đừng ngần ngại chia sẻ bất cứ điều gì đang khiến mình băn khoăn, những câu hỏi chưa có lời giải đáp với chúng mình nhé!
          </p>

          <fieldset>
            <legend className="field-label">Bạn muốn gửi điều gì?</legend>
            <div className="grid grid-cols-3 gap-2">
              {voiceTypes.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => set('type', t)}
                  aria-pressed={form.type === t}
                  className={`min-h-[44px] rounded-2xl border text-sm font-semibold lg:min-h-[40px] transition-colors ${form.type === t ? 'border-rosy-deep bg-rosy-deep text-white' : 'border-line bg-white text-cocoa hover:border-rosy'}`}
                >
                  {t}
                </button>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend className="field-label">Chủ đề</legend>
            <div className="flex flex-wrap gap-2">
              {voiceTopics.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => set('topic', t)}
                  aria-pressed={form.topic === t}
                  className={`min-h-[40px] rounded-full border px-4 lg:min-h-[36px] text-sm font-medium transition-colors ${form.topic === t ? 'border-rosy-deep bg-blush text-cocoa' : 'border-line bg-white text-cocoa-muted hover:border-rosy'}`}
                >
                  {t}
                </button>
              ))}
            </div>
          </fieldset>

          <div>
            <div className="mb-1.5 flex items-baseline justify-between gap-3">
              <label htmlFor="voice-content" className="text-sm font-semibold text-cocoa">
                Nội dung <span className="text-rosy-deep">*</span>
              </label>
              <span className="text-xs text-cocoa-muted" data-tabular-nums>{form.content.length}/4000</span>
            </div>
            <textarea
              id="voice-content"
              rows={5}
              maxLength={4000}
              className="field resize-y lg:h-28"
              value={form.content}
              onChange={(e) => set('content', e.target.value)}
              placeholder="Hãy viết điều bạn muốn nói…"
              aria-invalid={!!errors.content}
            />
            <FieldError>{errors.content}</FieldError>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <fieldset>
              <legend className="field-label">Danh tính</legend>
              <div className="grid grid-cols-2 gap-2">
                {['Ẩn danh', 'Để lại tên'].map((o) => (
                  <button
                    key={o}
                    type="button"
                    onClick={() => set('identity', o)}
                    aria-pressed={form.identity === o}
                    className={`min-h-[44px] rounded-2xl border text-sm font-semibold lg:min-h-[40px] transition-colors ${form.identity === o ? 'border-rosy-deep bg-blush text-cocoa' : 'border-line bg-white text-cocoa-muted hover:border-rosy'}`}
                  >
                    {o}
                  </button>
                ))}
              </div>
            </fieldset>
            <div>
              <label htmlFor="voice-name" className="field-label">
                {form.identity === 'Ẩn danh' ? 'Nickname' : 'Tên của bạn'} <span className="font-normal text-cocoa-muted">(không bắt buộc)</span>
              </label>
              <input
                id="voice-name"
                className="field"
                value={form.name}
                onChange={(e) => set('name', e.target.value)}
                placeholder={form.identity === 'Ẩn danh' ? 'VD: Mây nhỏ K60' : 'VD: Minh Anh'}
              />
            </div>
          </div>

          <div>
            <label htmlFor="voice-email" className="field-label">
              Email <span className="font-normal text-cocoa-muted">(không bắt buộc)</span>
            </label>
            <input id="voice-email" type="email" className="field" value={form.email} onChange={(e) => set('email', e.target.value)} placeholder="ten@vnu.edu.vn" autoComplete="email" inputMode="email" aria-describedby="voice-email-note" aria-invalid={!!errors.email} />
            <FieldError>{errors.email}</FieldError>
            <p id="voice-email-note" className="mt-1 text-xs text-cocoa-muted">Chỉ để lại nếu bạn muốn nhóm trả lời. Nhóm dùng email này để phản hồi lá thư, không dùng vào việc khác.</p>
          </div>

          <input type="text" name="website" value={form.website} onChange={(e) => set('website', e.target.value)} className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

          <label className={`flex cursor-pointer items-start gap-3 rounded-xl text-sm text-cocoa ${errors.consent ? '-mx-3 bg-danger-soft p-3 ring-1 ring-danger' : ''}`}>
            <input id="voice-consent" aria-invalid={!!errors.consent} type="checkbox" checked={form.consent} onChange={(e) => set('consent', e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-rosy-deep" />
            <span>
              Mình đồng ý để nhóm ULIS Connect <strong className="font-semibold">đọc</strong> lá thư này. <span className="text-rosy-deep">*</span>
            </span>
          </label>
          <FieldError className="!mt-1">{errors.consent}</FieldError>
          <label className="!mt-3 flex cursor-pointer items-start gap-3 text-sm text-cocoa">
            <input id="voice-story" type="checkbox" checked={form.allowStory} onChange={(e) => set('allowStory', e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-rosy-deep" />
            <span>
              Cho phép nhóm <strong className="font-semibold">kể lại câu chuyện trên podcast</strong>, sau khi ẩn mọi thông tin cá nhân. <span className="text-cocoa-muted">(không bắt buộc)</span>
            </span>
          </label>

          {/* Nút gửi luôn trong tầm nhìn khi form dài */}
          <div className="sheet-footer -mx-6 px-6 sm:-mx-8 sm:px-8">
            <ErrorSummary count={Object.keys(errors).length} />
            {status === 'error' && <p className="mb-2 rounded-xl bg-sand px-3 py-2 text-sm text-cocoa" role="alert">{errorText}</p>}
            <button type="submit" disabled={status === 'sending'} className="btn-primary w-full disabled:opacity-70 lg:!py-2.5">
              {status === 'sending' ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              {status === 'sending' ? 'Đang gửi…' : 'Bỏ thư vào hòm'}
            </button>
            <p className="mt-2 flex items-center justify-center gap-1.5 text-xs text-cocoa-muted">
              <Lock className="h-3.5 w-3.5" />
              Có thể gửi ẩn danh, không cần tên hay email
            </p>
          </div>
          <SupportBox />
        </form>
      )}
    </Sheet>
  );
}
