// Báo thiếu / sai thông tin trong form: chữ đỏ đất có biểu tượng, đủ nổi để không bị bỏ qua.
import React from 'react';
import { AlertCircle } from 'lucide-react';

export default function FieldError({ children, className = '' }) {
  if (!children) return null;
  return (
    <p className={`mt-1.5 flex items-start gap-1.5 text-sm font-semibold text-danger ${className}`}>
      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
      {children}
    </p>
  );
}

/** Dòng tóm tắt ngay trên nút gửi: "Còn 2 mục cần điền hoặc sửa lại". */
export function ErrorSummary({ count }) {
  if (!count) return null;
  return (
    <p role="alert" className="mb-2 flex items-center justify-center gap-2 rounded-xl bg-danger-soft px-3 py-2 text-sm font-semibold text-danger">
      <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      Còn {count} mục cần điền hoặc sửa lại
    </p>
  );
}
