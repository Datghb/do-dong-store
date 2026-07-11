import { CATEGORIES } from '@/data/products';

const KEY = 'phuc-long-categories';
const EVENT = 'categories-updated';

const defaults = CATEGORIES.filter((item) => item.id !== 'all');
const read = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || 'null');
    return Array.isArray(saved) ? saved : defaults;
  } catch {
    return defaults;
  }
};

const slugify = (text) => text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export const categoryStore = {
  event: EVENT,
  list: async () => read(),
  create: async (label) => {
    const clean = label.trim();
    if (!clean) throw new Error('Tên loại không hợp lệ');
    const categories = read();
    const existing = categories.find((item) => item.label.toLowerCase() === clean.toLowerCase());
    if (existing) return existing;
    const base = slugify(clean) || 'loai-san-pham';
    const category = { id: categories.some((item) => item.id === base) ? `${base}-${Date.now()}` : base, label: clean };
    localStorage.setItem(KEY, JSON.stringify([...categories, category]));
    window.dispatchEvent(new CustomEvent(EVENT));
    return category;
  },
};
