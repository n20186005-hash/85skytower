/** Keep the static site intact; normalize its established public entrances. */
const APEX = '85skytower.org';

function redirect(url) {
  return new Response(null, {status: 308, headers: {
    location: url.toString(),
    'cache-control': 'no-store'
  }});
}

export async function route(request, env) {
  const url = new URL(request.url);
  // Cloudflare terminates TLS, so request.url may already be https: even when
  // the visitor arrived over http. Check the forwarded protocol as well.
  const forwardedProto = (request.headers.get('x-forwarded-proto') || '').toLowerCase();
  const insecure = url.protocol === 'http:' || forwardedProto === 'http';
  const isWww = url.hostname === `www.${APEX}`;

  if (isWww || (insecure && (url.hostname === APEX || isWww))) {
    const target = new URL(url.toString());
    target.hostname = APEX;
    target.protocol = 'https:';
    target.port = '';
    return redirect(target);
  }

  // Directory-style routes use a single trailing-slash form. Files with an
  // extension (favicon, sw.js, images, sitemap XML) are left untouched.
  const path = url.pathname;
  const lastSegment = path.split('/').pop() || '';
  if (path !== '/' && !path.endsWith('/') && !lastSegment.includes('.')) {
    const target = new URL(url.toString());
    target.pathname = `${path}/`;
    return redirect(target);
  }

  const response = await env.ASSETS.fetch(request);
  if (response.status !== 404) return response;
  const headers = new Headers(response.headers);
  headers.set('x-robots-tag', 'noindex');
  headers.set('cache-control', 'no-store');
  return new Response(request.method === 'HEAD' ? null : response.body, {
    status: 404, headers
  });
}
export default {fetch: route};
