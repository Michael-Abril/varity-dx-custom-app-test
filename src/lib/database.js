import { db } from '@varity-labs/sdk';

export { db };
export const products = () => db.collection('products');
