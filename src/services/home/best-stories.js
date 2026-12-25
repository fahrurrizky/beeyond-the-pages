// ============================================================
// TODO: Uncomment this block when the real API is ready,
//       and remove the static JSON import + mock below.
// ------------------------------------------------------------
// import { api } from '../../plugins/axios';
// import { endpoint } from '../../utils/constant';
//
// const url = endpoint.mocki; // ganti dengan endpoint real nanti
//
// const listBestStories = () => api.get(`${url}`);
// ============================================================

import storiesData from '../../../public/data/stories.json';

/**
 * [MOCK] Serving stories from local static JSON.
 * Returns in the same shape as the real API: { status, data }
 * → public/data/stories.json
 */
const listBestStories = () =>
  Promise.resolve({ status: true, data: storiesData });

export {
  listBestStories,
};
