import booksData from '../../../public/data/books.json';

// ============================================================
// TODO: Uncomment this block when the real API is ready,
//       and remove the static JSON import + mock below.
// ------------------------------------------------------------
// import { api } from '../../plugins/axios';
// import { endpoint } from '../../utils/constant';
//
// const listBooks = () => api.get(`${endpoint.books}`);
// ============================================================

/**
 * [MOCK] Serving books from local static JSON.
 * Returns in the same shape as the real API: { status, data }
 * → public/data/books.json
 */
const listBooks = () =>
  Promise.resolve({ status: true, data: booksData });

export { listBooks };
