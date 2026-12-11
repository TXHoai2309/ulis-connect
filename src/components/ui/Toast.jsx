import React from 'react';
import { Info } from 'lucide-react';
import { usePlayer } from '../../lib/player';

// Thông báo ngắn (ví dụ: "Số 02 sẽ sớm lên sóng", "Đã sao chép liên kết").
export default function Toast() {
  const { toast } = usePlayer();
  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 top-20 z-[70] flex justify-center px-4">
      {toast && (
        <div className="pointer-events-auto flex max-w-md animate-fadeIn items-start gap-2.5 rounded-2xl border border-rosy/40 bg-paper px-4 py-3 text-sm font-medium text-cocoa shadow-lift">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-rosy-deep" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
