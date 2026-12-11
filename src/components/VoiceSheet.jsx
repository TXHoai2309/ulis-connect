// Form "Gửi tâm sự" — đủ các trường theo file Ý kiến (SPEC §6.6a).
// Gửi xong: lá thư bay vào hòm thư → lời cảm ơn → khung hỗ trợ khẩn cấp.
import React, { useState } from 'react';
import { Lock, Loader2, Send, Mail } from 'lucide-react';
import Sheet from './ui/Sheet';
import SupportBox from './SupportBox';
import { submitForm } from '../lib/forms';
import { focusField } from '../lib/focusField';
import { trackEvent } from '../lib/analytics';
import { voiceTopics, voiceTypes } from '../data/projectData';

const empty = { type: voiceTypes[0], topic: voiceTopics[0], content: '', identity: 'Ẩn danh', name: '', email: '', consent: false, website: '' };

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
  const [status, setStatus] = useState('idle'); // idle | sending | dropping | done | error
  const [demo, setDemo] = useState(false);
  const [errors, setErrors] = useState({});

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const close = () => {
    onClose();
    setTimeout(() => {
      setStatus('idle');
      setErrors({});
      setForm(empty);
    }, 300);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (form.website) return; // chặn máy spam
    const errs = {};
    if (form.content.trim().length < 10) errs.content = 'Bạn viết thêm một chút nữa nhé (ít nhất 10 ký tự).';
    if (form.email && !/^\S+@\S+\.\S+$/.test(form.email.trim())) errs.email = 'Email chưa đúng định dạng.';
    if (!form.consent) errs.consent = 'Bạn cần đồng ý để nhóm được đọc và xử lý nội dung.';
    setErrors(errs);
    if (Object.keys(errs).length) {
      focusField(errs.content ? 'voice-content' : errs.email ? 'voice-email' : 'voice-consent');
      return;
    }

    setStatus('sending');
    const res = await submitForm('tam-su', {
      loai: form.type,
      chuDe: form.topic,
      noiDung: form.content.trim(),
      danhTinh: form.identity,
      ten: form.name.trim(),
      email: form.email.trim(),
    });
    if (!res.ok) {
      setStatus('error');
      return;
    }
    setDemo(!!res.demo);
    trackEvent('gui-tam-su', 'Gửi tâm sự');
    setStatus('dropping');
    setTimeout(() => setStatus('done'), 1150);
  };

  const sent = status === 'dropping' || status === 'done';

  return (
    <Sheet scrollKey={sent} open={open} onClose={close} eyebrow="Hòm thư lắng nghe" title={sent ? 'Lá thư đã vào hòm thư' : 'Gửi tâm sự cùng ULIS Connect'} size="lg">
      {sent ? (
        <div className="text-center">
          <Mailbox dropping={status === 'dropping'} />
          <div className={`transition-opacity duration-500 ${status === 'done' ? 'opacity-100' : 'opacity-0'}`}>
            <p className="mx-auto mt-4 max-w-lg font-accent text-2xl italic leading-snug text-cocoa">
              “Cảm ơn bạn đã tin tưởng ULIS CONNECT. Chúng mình trân trọng từng câu chuyện bạn gửi đến.”
            </p>
            {demo && <p className="mx-auto mt-4 max-w-sm rounded-xl bg-sand px-3 py-2 text-xs text-cocoa">Bản demo: form chưa nối Google Sheet nên lá thư chưa được gửi đi.</p>}
            <SupportBox className="mx-auto mt-6 max-w-lg text-left" />
            <button type="button" onClick={close} className="btn-primary mt-6">
              Quay lại trang
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={onSubmit} noValidate className="space-y-5">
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
                  className={`min-h-[44px] rounded-2xl border text-sm font-semibold transition-colors ${form.type === t ? 'border-rosy-deep bg-rosy-deep text-white' : 'border-line bg-white text-cocoa hover:border-rosy'}`}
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
                  className={`min-h-[40px] rounded-full border px-4 text-sm font-medium transition-colors ${form.topic === t ? 'border-rosy-deep bg-blush text-cocoa' : 'border-line bg-white text-cocoa-muted hover:border-rosy'}`}
                >
                  {t}
                </button>
              ))}
            </div>
          </fieldset>

          <div>
            <label htmlFor="voice-content" className="field-label">
              Nội dung <span className="text-rosy-deep">*</span>
            </label>
            <textarea
              id="voice-content"
              rows={5}
              maxLength={4000}
              className="field resize-y"
              value={form.content}
              onChange={(e) => set('content', e.target.value)}
              placeholder="Hãy viết điều bạn muốn nói…"
              aria-invalid={!!errors.content}
            />
            <div className="mt-1 flex justify-between text-xs text-cocoa-muted">
              <span className="text-rosy-deep">{errors.content}</span>
              <span data-tabular-nums>{form.content.length}/4000</span>
            </div>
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
                    className={`min-h-[44px] rounded-2xl border text-sm font-semibold transition-colors ${form.identity === o ? 'border-rosy-deep bg-blush text-cocoa' : 'border-line bg-white text-cocoa-muted hover:border-rosy'}`}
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
              Email <span className="font-normal text-cocoa-muted">(không bắt buộc, nếu bạn cần phản hồi)</span>
            </label>
            <input id="voice-email" type="email" className="field" value={form.email} onChange={(e) => set('email', e.target.value)} placeholder="ten@vnu.edu.vn" autoComplete="email" aria-invalid={!!errors.email} />
            {errors.email && <p className="mt-1 text-sm text-rosy-deep">{errors.email}</p>}
          </div>

          <input type="text" name="website" value={form.website} onChange={(e) => set('website', e.target.value)} className="hidden" tabIndex={-1} autoComplete="off" aria-hidden="true" />

          <label className="flex cursor-pointer items-start gap-3 text-sm text-cocoa">
            <input id="voice-consent" type="checkbox" checked={form.consent} onChange={(e) => set('consent', e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-rosy-deep" />
            <span>
              Mình đồng ý để nhóm ULIS Connect đọc và xử lý nội dung này. Nếu chọn ẩn danh, danh tính của mình được giữ bí mật; câu chuyện chỉ được nhắc tới trên sóng khi đã ẩn mọi thông tin cá nhân.
            </span>
          </label>
          {errors.consent && <p className="-mt-3 text-sm text-rosy-deep">{errors.consent}</p>}

          {/* Nút gửi luôn trong tầm nhìn khi form dài */}
          <div className="sticky bottom-0 z-10 -mx-6 border-t border-line bg-shell/95 px-6 py-3 backdrop-blur sm:-mx-8 sm:px-8">
            {status === 'error' && <p className="mb-2 rounded-xl bg-sand px-3 py-2 text-sm text-cocoa" role="alert">Chưa gửi được nên lá thư chưa tới hòm. Nội dung bạn viết vẫn còn đây, bạn thử lại sau ít phút nhé.</p>}
            <button type="submit" disabled={status === 'sending'} className="btn-primary w-full disabled:opacity-70">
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
