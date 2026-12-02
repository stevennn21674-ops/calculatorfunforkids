// Cloudflare Pages: every /api/... request runs the UnStevened Social server.
// It also answers the copy of the site hosted on GitHub Pages (*.github.io), which calls this server from another address.
import handler from '../../server/api.mjs';
const allowed = (o) => /^https:\/\/[a-z0-9-]+\.github\.io$/i.test(o || '');
export const onRequest = async (ctx) => {
  const req = ctx.request, origin = req.headers.get('Origin');
  const cors = allowed(origin) ? { 'Access-Control-Allow-Origin': origin, 'Vary': 'Origin', 'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS', 'Access-Control-Allow-Headers': req.headers.get('Access-Control-Request-Headers') || '*', 'Access-Control-Max-Age': '86400', 'Access-Control-Expose-Headers': 'Content-Range, Content-Length, Accept-Ranges' } : null;
  if (req.method === 'OPTIONS') return new Response(null, { status: cors ? 204 : 403, headers: cors || {} });
  const res = await handler(req, { ip: req.headers.get('CF-Connecting-IP'), env: ctx.env });
  if (!cors) return res;
  const out = new Response(res.body, res); for (const [k, v] of Object.entries(cors)) out.headers.set(k, v); return out;
};
