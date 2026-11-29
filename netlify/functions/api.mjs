import { getStore } from '@netlify/blobs';
import { createHandler } from '../../lib/api-core.mjs';
export const config = { path: '/api/start' };
export default createHandler(() => getStore({ name: 'start-ma-requests-v2', consistency: 'strong' }));
