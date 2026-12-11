import { createPublicSeedDataset } from '../../src/shared/portfolioSeed';
import type { ApiRequest, ApiResponse } from '../_utils/vercelTypes';
import { methodNotAllowed } from '../_utils/vercelTypes';

export default function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method && req.method !== 'GET') {
    return methodNotAllowed(res, ['GET']);
  }
  const settings = createPublicSeedDataset().siteSettings;
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).json({
    initialized: true,
    envConfigured: false,
    readOnlyMode: true,
    defaultEmail: settings.contactEmail,
  });
}
