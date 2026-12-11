import type { ApiRequest, ApiResponse } from './_utils/vercelTypes';
import { methodNotAllowed } from './_utils/vercelTypes';

export default function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method && req.method !== 'GET') {
    return methodNotAllowed(res, ['GET']);
  }
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).json({
    status: 'ok',
    runtime: 'vercel-serverless',
    timestamp: new Date().toISOString(),
  });
}
