import { queryPublicProjects } from '../../src/shared/portfolioSeed';
import type { ApiRequest, ApiResponse } from '../_utils/vercelTypes';
import { getQueryString, methodNotAllowed } from '../_utils/vercelTypes';

export default function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method && req.method !== 'GET') {
    return methodNotAllowed(res, ['GET']);
  }
  res.setHeader('Cache-Control', 'public, max-age=60, stale-while-revalidate=300');
  res.status(200).json(
    queryPublicProjects({
      category: getQueryString(req.query, 'category', 'all'),
      search: getQueryString(req.query, 'search', ''),
      page: Number(getQueryString(req.query, 'page', '1')) || 1,
      limit: Number(getQueryString(req.query, 'limit', '12')) || 12,
    })
  );
}
