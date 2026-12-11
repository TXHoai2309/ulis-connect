// Kiểm tra email / số điện thoại. Phải khớp với phần kiểm tra trong apps-script/Code.gs.

export const isEmail = (v) => /^[^\s@,;]+@[^\s@.,;]+(\.[^\s@.,;]+)*\.[^\s@.,;]{2,}$/.test(v.trim()) && !/\.\.|^\.|\.@/.test(v.trim());

// Số Việt Nam (di động 10 số, máy bàn 11 số; viết 0… hoặc +84…) hoặc số quốc tế bắt đầu bằng "+".
export const isPhone = (v) => {
  const s = v.replace(/[\s.\-()]/g, '');
  return /^(?:\+?84|0)(?:[35789]\d{8}|2\d{9})$/.test(s) || /^\+(?!84)\d{8,15}$/.test(s);
};
