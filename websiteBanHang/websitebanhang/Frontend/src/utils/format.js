export const toVND = (n) =>
  new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' })
    .format(typeof n === 'string' ? Number((n + '').replace(/[^\d]/g, '')) : n);