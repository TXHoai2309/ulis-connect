// Vòng đời gửi form trong cửa sổ, dùng chung cho Gửi tâm sự và Đăng ký.
//  - Đóng cửa sổ khi CHƯA gửi: giữ nguyên nội dung đang viết (lỡ chạm ra ngoài không mất thư).
//  - Đóng cửa sổ khi ĐANG gửi: vẫn gửi tiếp, có kết quả thì báo bằng thông báo ngắn.
//  - Gửi xong (hoặc xem thử xong) rồi đóng: xoá sạch form.
import { useEffect, useRef, useState } from 'react';
import { submitForm } from './forms';
import { usePlayer } from './player';

const ERROR_TEXT = {
  invalid: 'Thông tin chưa hợp lệ nên nhóm chưa nhận được. Bạn xem lại các ô rồi gửi lại nhé.',
  timeout: 'Mạng đang chậm nên chưa chắc nhóm đã nhận được. Nội dung vẫn còn đây, bạn thử lại sau ít phút nhé.',
  error: 'Chưa gửi được, nhóm chưa nhận được gì. Nội dung vẫn còn đây, bạn thử lại sau ít phút nhé.',
};

export function useFormSheet({ open, onClose, onReset, sentToast }) {
  const { notify } = usePlayer();
  const [status, setStatus] = useState('idle'); // idle | sending | sent | demo | error
  const [errorText, setErrorText] = useState('');
  const openRef = useRef(open);
  const resetTimer = useRef(null);

  useEffect(() => {
    openRef.current = open;
  }, [open]);
  useEffect(() => () => clearTimeout(resetTimer.current), []);

  const finished = status === 'sent' || status === 'demo';

  const close = () => {
    onClose();
    if (!finished) return;
    resetTimer.current = setTimeout(() => {
      setStatus('idle');
      onReset();
    }, 300); // chờ cửa sổ đóng hẳn
  };

  const send = async (sheet, data) => {
    if (status === 'sending') return null;
    setStatus('sending');
    const result = await submitForm(sheet, data);
    const ok = result === 'sent' || result === 'demo';
    if (!ok) {
      setErrorText(ERROR_TEXT[result]);
      setStatus('error');
      if (!openRef.current) notify(ERROR_TEXT[result]);
    } else if (openRef.current) {
      setStatus(result);
    } else {
      setStatus('idle');
      onReset();
      notify(result === 'sent' ? sentToast : 'Bản xem thử: web chưa nối Google Sheet nên chưa gửi đi đâu.');
    }
    return result;
  };

  return { status, errorText, finished, close, send };
}
