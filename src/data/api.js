import data from './db.json';

export const getCollection = (collection) => {
  const value = data[collection];
  return Array.isArray(value) ? value : [];
};

export const getProduct = (category, id) => {
  const items = getCollection(category);
  return items.find((item) => String(item.id) === String(id)) || null;
};
