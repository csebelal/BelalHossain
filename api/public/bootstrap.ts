import { getPublicBootstrapPayload } from '../../src/shared/portfolioSeed';
import type { ApiRequest, ApiResponse } from '../_utils/vercelTypes';
import { methodNotAllowed } from '../_utils/vercelTypes';

export default function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method && req.method !== 'GET') {
    return methodNotAllowed(res, ['GET']);
  }
  res.setHeader('Cache-Control', 'public, max-age=60, stale-while-revalidate=300');
  res.status(200).json(getPublicBootstrapPayload());
}
