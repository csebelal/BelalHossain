import { getPublicProjectBySlug } from '../../../src/shared/portfolioSeed';
import type { ApiRequest, ApiResponse } from '../../_utils/vercelTypes';
import { getQueryString, methodNotAllowed } from '../../_utils/vercelTypes';

export default function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method && req.method !== 'GET') {
    return methodNotAllowed(res, ['GET']);
  }
  const slug = getQueryString(req.query, 'slug');
  const result = getPublicProjectBySlug(slug);
  if (!result) {
    res.status(404).json({ error: 'Project not found' });
    return;
  }
  res.setHeader('Cache-Control', 'public, max-age=60, stale-while-revalidate=300');
  res.status(200).json(result);
}
