const fallbackProducts = require('../data/catalog');

// The showcase catalogue is public; Firestore rules deny all client writes and
// access to any other collections. No service-account key is sent to browsers.
const projectId = process.env.FIREBASE_PROJECT_ID || 'sugandhmaya-kuber';
const catalogueUrl = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/databases/(default)/documents/products`;
const isCatalogConfigured = () => Boolean(projectId);
const isOrderStorageConfigured = () => false;

const decodeValue = value => {
    if ('nullValue' in value) return null;
    if ('stringValue' in value) return value.stringValue;
    if ('booleanValue' in value) return value.booleanValue;
    if ('integerValue' in value) return Number(value.integerValue);
    if ('doubleValue' in value) return value.doubleValue;
    if ('timestampValue' in value) return value.timestampValue;
    if ('arrayValue' in value) return (value.arrayValue.values || []).map(decodeValue);
    if ('mapValue' in value) return decodeFields(value.mapValue.fields || {});
    throw new Error('Unsupported Firestore field type');
};
const decodeFields = fields => Object.fromEntries(Object.entries(fields).map(([key, value]) => [key, decodeValue(value)]));

const getProducts = async () => {
    try {
        const documents = [];
        let pageToken;
        do {
            const query = new URLSearchParams({ pageSize: '100' });
            if (pageToken) query.set('pageToken', pageToken);
            const response = await fetch(`${catalogueUrl}?${query}`, { signal: AbortSignal.timeout(10000) });
            if (!response.ok) throw new Error(`Firestore returned ${response.status}`);
            const page = await response.json();
            documents.push(...(page.documents || []));
            pageToken = page.nextPageToken;
        } while (pageToken);
        const products = documents.map(doc => decodeFields(doc.fields || {}))
            .sort((a, b) => (a.sort_order || 0) - (b.sort_order || 0))
            .map(product => ({ id: product.id, name: product.name, category: product.category, scents: product.scents, variants: product.variants, description: product.description, featuredImage: product.featured_image }));
        if (!products.length || products.some(product => !product.id || !Array.isArray(product.variants))) throw new Error('Invalid catalogue');
        return { products, source: 'firestore' };
    } catch (error) {
        console.warn(`Firestore catalogue unavailable (${error.message}); serving local catalogue.`);
        return { products: fallbackProducts, source: 'catalog-fallback' };
    }
};
const saveOrder = async () => { throw new Error('Orders are unavailable on the showcase.'); };
module.exports = { getProducts, saveOrder, isCatalogConfigured, isOrderStorageConfigured };
