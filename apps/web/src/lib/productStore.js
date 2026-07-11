import { PRODUCTS } from '@/data/products';

const KEY = 'phuc-long-products';
const EVENT = 'products-updated';

const read = () => {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || 'null');
    return Array.isArray(saved) ? saved : PRODUCTS;
  } catch {
    return PRODUCTS;
  }
};

const write = (products) => {
  localStorage.setItem(KEY, JSON.stringify(products));
  window.dispatchEvent(new CustomEvent(EVENT));
};

export const productStore = {
  event: EVENT,
  list: async () => read(),
  create: async (payload) => {
    const record = { ...payload, id: `product-${Date.now()}`, created: new Date().toISOString() };
    write([record, ...read()]);
    return record;
  },
  update: async (id, payload) => {
    const record = { ...payload, id, updated: new Date().toISOString() };
    write(read().map((item) => item.id === id ? { ...item, ...record } : item));
    return record;
  },
  delete: async (id) => write(read().filter((item) => item.id !== id)),
};
