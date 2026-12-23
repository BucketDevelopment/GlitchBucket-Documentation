// bản tiếng Anh bán giá ngoại tệ: khoảng 2.5 lần giá VN, quy ra euro (1 EUR ≈ 28.200đ ngày 19/11/2026) rồi làm tròn về .99
const PRICES = {
  plus: { month: { vi: 36000, en: 2.99 }, lifetime: { vi: 250000, en: 21.99 } },
  extended: { month: { vi: 59000, en: 4.99 }, lifetime: { vi: 500000, en: 43.99 } },
};

// giá đang sale, khớp SALE trong backend/src/pricing.ts của dashboard, hết sale thì để null
const SALE = {
  plus: { month: { vi: 27000, en: 2.24 }, lifetime: { vi: 169000, en: 14.99 } },
  extended: { month: { vi: 44250, en: 3.74 }, lifetime: { vi: 269000, en: 23.99 } },
};

export const listPrice = (plan, term, locale) => PRICES[plan][term][locale];
export const salePrice = (plan, term, locale) => (SALE ?? PRICES)[plan][term][locale];
export const salePercent = (plan, term, locale) => Math.round((1 - salePrice(plan, term, locale) / listPrice(plan, term, locale)) * 100);

export const money = (amount, locale) => (locale === 'vi' ? `${amount.toLocaleString('vi-VN')}đ` : `€${amount.toFixed(2)}`);
