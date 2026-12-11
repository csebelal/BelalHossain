import crypto from 'crypto';
import { buildContactMailtoUrl, contactSubmissionSchema } from '../src/shared/contactSchema';
import { createPublicSeedDataset } from '../src/shared/portfolioSeed';
import type { ApiRequest, ApiResponse } from './_utils/vercelTypes';
import { methodNotAllowed } from './_utils/vercelTypes';

export default function handler(req: ApiRequest, res: ApiResponse) {
  if (req.method !== 'POST') {
    return methodNotAllowed(res, ['POST']);
  }

  let bodyObj: unknown = req.body;
  if (typeof req.body === 'string') {
    try {
      bodyObj = JSON.parse(req.body);
    } catch {
      res.status(400).json({ error: 'Invalid JSON payload' });
      return;
    }
  }

  const parsed = contactSubmissionSchema.safeParse(bodyObj);
  if (!parsed.success) {
    res.status(400).json({
      error: parsed.error.issues[0]?.message || 'Validation failed',
      fieldErrors: parsed.error.flatten().fieldErrors,
    });
    return;
  }

  const data = parsed.data;
  if (data.website && data.website.trim().length > 0) {
    res.status(201).json({
      status: 'received',
      id: 'filtered',
      deliveryMode: 'serverless-mailto',
      message: 'Your inquiry has been processed.',
    });
    return;
  }

  const recipient = createPublicSeedDataset().siteSettings.contactEmail;
  const referenceId = `inq-${crypto.randomUUID().slice(0, 8)}`;
  const mailtoUrl = buildContactMailtoUrl(recipient, data);

  res.setHeader('Cache-Control', 'no-store');
  res.status(201).json({
    status: 'received',
    id: referenceId,
    deliveryMode: 'serverless-mailto',
    mailtoUrl,
    message: `Your inquiry (${referenceId}) is validated. Click "Open in Email App" to send directly to ${recipient}.`,
  });
}
