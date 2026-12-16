export const config = {
  runtime: 'edge',
};

export default async function handler(req) {
  const url = new URL(req.url);
  url.hostname = 'fvcemabzwunqzoqbizty.supabase.co';
  url.port = '';
  url.protocol = 'https:';

  const headers = new Headers(req.headers);
  headers.set('host', 'fvcemabzwunqzoqbizty.supabase.co');

  const res = await fetch(url.toString(), {
    method: req.method,
    headers,
    body: req.method === 'GET' || req.method === 'HEAD' ? undefined : req.body,
    redirect: 'manual',
  });

  const outHeaders = new Headers(res.headers);
  outHeaders.set('access-control-allow-origin', req.headers.get('origin') || '*');
  outHeaders.set('access-control-allow-credentials', 'true');
  outHeaders.set('access-control-allow-headers', '*');
  outHeaders.set('access-control-allow-methods', 'GET,POST,PUT,PATCH,DELETE,OPTIONS');

  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: outHeaders });
  }

  return new Response(res.body, {
    status: res.status,
    statusText: res.statusText,
    headers: outHeaders,
  });
}
