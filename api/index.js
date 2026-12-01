const app = require('../backend/server');

module.exports = (req, res) => {
  // Restore original /api/... path when routed via Vercel rewrite (?__path=...)
  const parsed = new URL(req.url, 'http://localhost');
  if (parsed.searchParams.has('__path')) {
    const subPath = parsed.searchParams.get('__path') || '';
    parsed.searchParams.delete('__path');
    const qs = parsed.searchParams.toString();
    req.url = `/api/${subPath}${qs ? `?${qs}` : ''}`;
  } else if (parsed.pathname === '/api/index.js') {
    const qs = parsed.searchParams.toString();
    req.url = `/api${qs ? `?${qs}` : ''}`;
  }

  return app(req, res);
};
