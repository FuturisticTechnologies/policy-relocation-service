const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = Number(process.env.MOCK_API_PORT || 7005);
const file = path.join(__dirname, 'data.json');
let db = JSON.parse(fs.readFileSync(file, 'utf8'));

function send(res, status, body) {
  const out = JSON.stringify(body);
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': '*',
    'Access-Control-Allow-Methods': 'GET,POST,PUT,DELETE,OPTIONS'
  });
  res.end(out);
}
function emptyOrArray(items) {
  return items.length ? items : [];
}
function body(req) {
  return new Promise(resolve => {
    let raw = '';
    req.on('data', c => raw += c);
    req.on('end', () => {
      try { resolve(raw ? JSON.parse(raw) : {}); } catch { resolve({}); }
    });
  });
}
function idFrom(pathname, marker) {
  const m = pathname.match(new RegExp(marker + '\\/(\\d+)'));
  return m ? Number(m[1]) : null;
}

const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') return send(res, 204, {});
  const u = new URL(req.url, `http://${req.headers.host}`);
  const p = u.pathname.replace(/\/+/g, '/');
  const method = req.method;

  // Health check
  if (p === '/' || p === '/health' || p === '/actuator/health') {
    return send(res, 200, { status: 'UP', mock: true });
  }

  // Companies
  if (/\/companies\/?$/i.test(p) && method === 'GET') {
    return send(res, 200, db.companies);
  }

  // Policy list/detail
  if (/\/policies\/?$/i.test(p) && method === 'GET') {
    return send(res, 200, db.policies);
  }
  const policyId = idFrom(p, 'policies');
  if (policyId !== null && method === 'GET') {
    const policy = db.policies.find(x => Number(x.id) === policyId || Number(x.policyId) === policyId);
    return send(res, policy ? 200 : 404, policy || { message: 'Policy not found' });
  }

  // Policy benefits
  const pb = p.match(/\/policies\/(\d+)\/benefits\/?$/i);
  if (pb && method === 'GET') {
    const id = Number(pb[1]);
    return send(res, 200, db.benefits.filter(x => Number(x.policyId) === id));
  }

  // Group benefits
  if (/\/benefits\/group-benefits-list\/?$/i.test(p) && method === 'GET') {
    return send(res, 200, db.benefits);
  }

  // Benefit detail and known sub-resources
  const benefitId = idFrom(p, 'benefits');
  if (benefitId !== null) {
    const benefit = db.benefits.find(x => Number(x.id) === benefitId || Number(x.benefitId) === benefitId);
    if (/\/pre-acceptance\/?$/i.test(p) && method === 'GET')
      return send(res, 200, { benefitId, enabled: true, required: false, questions: [] });
    if (/\/us-rental-assistance-benefits\/?$/i.test(p) && method === 'GET')
      return send(res, 200, { benefitId, enabled: true, options: [] });
    if (/\/menus\/?$/i.test(p) && method === 'GET')
      return send(res, 200, db.menus);
    if (method === 'GET')
      return send(res, benefit ? 200 : 404, benefit || { message: 'Benefit not found' });
  }

  // Alternate singular benefit route
  const singular = p.match(/\/benefit\/(\d+)\/menus\/?$/i);
  if (singular && method === 'GET')
    return send(res, 200, db.menus);

  // Mutating endpoints: preserve enough of the submitted object for UI workflows.
  if (/\/save-policy\/?$/i.test(p) && ['POST','PUT'].includes(method)) {
    const b = await body(req);
    const id = Number(b.id || b.policyId || (Math.max(...db.policies.map(x => x.id), 1000) + 1));
    const item = { ...b, id, policyId: id };
    const idx = db.policies.findIndex(x => Number(x.id) === id);
    if (idx >= 0) db.policies[idx] = { ...db.policies[idx], ...item };
    else db.policies.push(item);
    return send(res, 200, db.policies.find(x => Number(x.id) === id));
  }

  const clone = p.match(/\/clone-policy\/from\/(\d+)\/to\/(\d+)\/?$/i);
  if (clone && ['POST','PUT'].includes(method)) {
    const from = db.policies.find(x => Number(x.id) === Number(clone[1]));
    if (!from) return send(res, 404, { message: 'Source policy not found' });
    const copy = JSON.parse(JSON.stringify(from));
    copy.id = Number(clone[2]); copy.policyId = Number(clone[2]);
    copy.name = `${copy.name || 'Policy'} (Copy)`;
    db.policies.push(copy);
    return send(res, 200, copy);
  }

  const del = p.match(/\/delete-policy\/(\d+)\/?$/i);
  if (del && method === 'DELETE') {
    db.policies = db.policies.filter(x => Number(x.id) !== Number(del[1]));
    return send(res, 200, { success: true, id: Number(del[1]) });
  }

  // Generic fallback prevents endless Angular loading states for unimplemented read endpoints.
  if (method === 'GET') return send(res, 200, []);
  if (['POST','PUT','PATCH'].includes(method)) return send(res, 200, { success: true, data: {} });
  if (method === 'DELETE') return send(res, 200, { success: true });

  return send(res, 404, { message: 'Mock endpoint not found' });
});

server.listen(PORT, '0.0.0.0', () =>
  console.log(`Aires mock API listening on http://localhost:${PORT}`)
);
