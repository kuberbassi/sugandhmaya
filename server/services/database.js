const fallbackProducts = require('../data/catalog');

// Showcase runs purely from the local static catalogue (zero database dependency).
const isCatalogConfigured = () => true;
const isOrderStorageConfigured = () => false;

const getProducts = async () => ({ products: fallbackProducts, source: 'catalog-local' });
const saveOrder = async () => { throw new Error('Orders are unavailable on the showcase.'); };

module.exports = { getProducts, saveOrder, isCatalogConfigured, isOrderStorageConfigured };
