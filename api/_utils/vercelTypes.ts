export interface ApiRequest {
  method?: string;
  query: Record<string, string | string[] | undefined>;
  body?: unknown;
  headers: Record<string, string | string[] | undefined>;
}

export interface ApiResponse {
  status: (code: number) => ApiResponse;
  json: (body: unknown) => void;
  setHeader: (name: string, value: string) => void;
  end: (chunk?: string) => void;
}

export function getQueryString(
  query: Record<string, string | string[] | undefined>,
  key: string,
  fallback = ''
): string {
  const val = query[key];
  if (Array.isArray(val)) return val[0] ?? fallback;
  return typeof val === 'string' ? val : fallback;
}

export function methodNotAllowed(res: ApiResponse, allowed: string[]) {
  res.setHeader('Allow', allowed.join(', '));
  return res.status(405).json({ error: 'Method not allowed' });
}
