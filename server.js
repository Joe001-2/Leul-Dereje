const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.resolve(__dirname);
const PUBLIC_SITE_URL = process.env.PUBLIC_SITE_URL || 'https://leuldreje.com';
const CANONICAL_HOST = 'leuldreje.com';

const MIME_TYPES = {
  '.html': 'text/html; charset=UTF-8',
  '.css': 'text/css; charset=UTF-8',
  '.js': 'application/javascript; charset=UTF-8',
  '.json': 'application/json; charset=UTF-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.webp': 'image/webp',
  '.mp4': 'video/mp4',
  '.xml': 'application/xml; charset=UTF-8',
  '.txt': 'text/plain; charset=UTF-8',
  '.webmanifest': 'application/manifest+json; charset=UTF-8'
};

const BLOCKED_EXTENSIONS = new Set([
  '.env', '.yml', '.yaml', '.bat', '.cmd', '.sh', '.ps1',
  '.exe', '.dll', '.so', '.md', '.bak', '.config', '.ini',
  '.lock', '.log', '.map', '.jsonl'
]);

const BLOCKED_FILES = new Set([
  'server.js',
  'package.json',
  'package-lock.json',
  'render.yaml',
  'open-site.bat',
  'design.md',
  'readme.md',
  '.gitignore',
  'leads.jsonl'
]);

const ipRateLimits = new Map();
const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const MAX_GLOBAL_PER_MIN = 300;
const MAX_API_PER_15MIN = 15;

function getClientIp(req) {
  const forwarded = req.headers['x-forwarded-for'];
  if (forwarded) {
    const ip = forwarded.split(',')[0].trim();
    if (ip) return ip;
  }
  return req.socket.remoteAddress || '127.0.0.1';
}

function checkRateLimit(ip, isApi = false) {
  const now = Date.now();
  let client = ipRateLimits.get(ip);
  if (!client) {
    client = { 
      globalCount: 0, 
      globalReset: now + RATE_LIMIT_WINDOW_MS, 
      apiCount: 0, 
      apiReset: now + (15 * 60 * 1000) 
    };
    ipRateLimits.set(ip, client);
  }

  if (now > client.globalReset) {
    client.globalCount = 0;
    client.globalReset = now + RATE_LIMIT_WINDOW_MS;
  }
  client.globalCount++;
  if (client.globalCount > MAX_GLOBAL_PER_MIN) {
    return false;
  }

  if (isApi) {
    if (now > client.apiReset) {
      client.apiCount = 0;
      client.apiReset = now + (15 * 60 * 1000);
    }
    client.apiCount++;
    if (client.apiCount > MAX_API_PER_15MIN) {
      return false;
    }
  }

  return true;
}

setInterval(() => {
  const now = Date.now();
  for (const [ip, data] of ipRateLimits.entries()) {
    if (now > data.globalReset && now > data.apiReset) {
      ipRateLimits.delete(ip);
    }
  }
}, 5 * 60 * 1000).unref();

function applySecurityHeaders(res) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'SAMEORIGIN');
  res.setHeader('X-XSS-Protection', '1; mode=block');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains; preload');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=()');
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
  res.setHeader('Cross-Origin-Resource-Policy', 'same-origin');
  res.setHeader('Server', 'WebCore');

  const csp = [
    "default-src 'self'",
    "script-src 'self' 'unsafe-inline'",
    "style-src 'self' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com data:",
    "img-src 'self' data:",
    "media-src 'self'",
    "connect-src 'self'",
    "frame-ancestors 'self'",
    "base-uri 'self'",
    "form-action 'self' https://wa.me mailto:",
    "object-src 'none'",
    "upgrade-insecure-requests"
  ].join('; ');
  res.setHeader('Content-Security-Policy', csp);
}

function sanitizeInputString(str, maxLen = 500) {
  if (typeof str !== 'string') return '';
  let safe = str.slice(0, maxLen);
  safe = safe.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '');
  return safe.replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function sanitizeForLog(str) {
  if (!str) return '';
  return String(str).replace(/[\r\n\t]/g, ' ').slice(0, 200);
}

const server = http.createServer((req, res) => {
  applySecurityHeaders(res);
  const clientIp = getClientIp(req);

  const isProduction = process.env.NODE_ENV === 'production' || process.env.RENDER === 'true';
  const hostHeader = (req.headers['host'] || '').toLowerCase();
  const hostName = hostHeader.split(':')[0];
  const isLocal = hostName === 'localhost' || hostName === '127.0.0.1';

  if (isProduction && !isLocal) {
    const proto = req.headers['x-forwarded-proto'];
    const isHttp = proto === 'http';
    const isWww = hostName === 'www.leuldreje.com';
    const isPreview = hostName.endsWith('.onrender.com');

    if (isHttp || isWww || isPreview) {
      res.writeHead(301, {
        'Location': `https://${CANONICAL_HOST}${req.url}`,
        'Cache-Control': 'public, max-age=3600'
      });
      return res.end();
    }
  }

  if (!checkRateLimit(clientIp, false)) {
    res.writeHead(429, { 'Content-Type': 'text/plain; charset=UTF-8' });
    return res.end('429 Too Many Requests: Rate limit exceeded.');
  }

  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Allow': 'GET, HEAD, POST, OPTIONS',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, HEAD, POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type'
    });
    return res.end();
  }

  let rawPathname = '';
  let searchParams = '';
  try {
    const parsedUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    rawPathname = decodeURI(parsedUrl.pathname);
    searchParams = parsedUrl.search || '';
  } catch (err) {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=UTF-8' });
    return res.end('400 Bad Request: Malformed URI');
  }

  if (rawPathname.includes('\0') || rawPathname.includes('\\') || rawPathname.includes('..')) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=UTF-8' });
    return res.end('403 Forbidden: Path traversal detected.');
  }

  if (req.method === 'POST' && rawPathname === '/api/consultation') {
    if (!checkRateLimit(clientIp, true)) {
      res.writeHead(429, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ success: false, error: 'Too many requests. Please try again later.' }));
    }

    const contentType = req.headers['content-type'] || '';
    const isJson = contentType.includes('application/json');
    const isUrlEncoded = contentType.includes('application/x-www-form-urlencoded');

    if (!isJson && !isUrlEncoded) {
      res.writeHead(415, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ success: false, error: 'Unsupported Media Type.' }));
    }

    let body = '';
    let size = 0;
    const MAX_PAYLOAD_BYTES = 50 * 1024;
    let exceeded = false;

    req.on('data', chunk => {
      size += chunk.length;
      if (size > MAX_PAYLOAD_BYTES && !exceeded) {
        exceeded = true;
        req.destroy();
        res.writeHead(413, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, error: 'Payload too large. Maximum allowed size is 50KB.' }));
      }
      if (!exceeded) {
        body += chunk;
      }
    });

    req.on('end', () => {
      if (exceeded) return;

      try {
        if (body.includes('__proto__') || body.includes('constructor') || body.includes('prototype')) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          return res.end(JSON.stringify({ success: false, error: 'Invalid input attributes detected.' }));
        }

        let rawData = {};
        if (isJson) {
          rawData = JSON.parse(body);
        } else if (isUrlEncoded) {
          const params = new URLSearchParams(body);
          for (const [key, value] of params.entries()) {
            rawData[key] = value;
          }
        }

        if (typeof rawData !== 'object' || rawData === null || Array.isArray(rawData)) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          return res.end(JSON.stringify({ success: false, error: 'Invalid payload structure.' }));
        }

        const contactVal = sanitizeInputString(rawData.contact, 120);
        const sanitized = {
          name: sanitizeInputString(rawData.name, 100),
          phone: sanitizeInputString(rawData.phone, 50) || (contactVal && !contactVal.includes('@') ? contactVal : ''),
          email: sanitizeInputString(rawData.email, 120) || (contactVal && contactVal.includes('@') ? contactVal : ''),
          scope: sanitizeInputString(rawData.scope, 100),
          mode: sanitizeInputString(rawData.mode, 100),
          location: sanitizeInputString(rawData.location, 150),
          summary: sanitizeInputString(rawData.summary, 5000),
          channel: sanitizeInputString(rawData.channel, 50)
        };

        if (!sanitized.name || !sanitized.summary || (!sanitized.phone && !sanitized.email)) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          return res.end(JSON.stringify({ success: false, error: 'Name, email or phone, and project summary are required.' }));
        }

        const todayStr = new Date().toISOString().slice(0, 10).replace(/-/g, '');
        const randCode = crypto.randomBytes(2).toString('hex').toUpperCase();
        const reference_id = 'LD-' + todayStr + '-' + randCode;

        const leadRecord = {
          reference_id,
          timestamp: new Date().toISOString(),
          name: sanitized.name,
          phone: sanitized.phone,
          email: sanitized.email,
          scope: sanitized.scope,
          mode: sanitized.mode,
          location: sanitized.location,
          summary: sanitized.summary,
          channel: sanitized.channel || (isUrlEncoded ? 'web_form_nojs' : 'web_direct'),
          ip: clientIp
        };

        try {
          fs.appendFileSync(path.join(PUBLIC_DIR, 'leads.jsonl'), JSON.stringify(leadRecord) + '\n', 'utf8');
        } catch (err) {
          res.writeHead(500, { 'Content-Type': 'application/json' });
          return res.end(JSON.stringify({ success: false, error: 'Failed to record consultation request.' }));
        }

        console.log('====================================================');
        console.log('📬 NEW CONSULTATION REQUEST RECORDED');
        console.log('Reference ID    :', reference_id);
        console.log('Principal Name  :', sanitizeForLog(sanitized.name));
        console.log('Phone / WhatsApp:', sanitizeForLog(sanitized.phone));
        console.log('Email           :', sanitizeForLog(sanitized.email));
        console.log('Advisory Scope  :', sanitizeForLog(sanitized.scope));
        console.log('Preferred Mode  :', sanitizeForLog(sanitized.mode));
        console.log('Location / Scale:', sanitizeForLog(sanitized.location));
        console.log('Channel         :', sanitizeForLog(sanitized.channel || (isUrlEncoded ? 'web_form_nojs' : 'web_direct')));
        console.log('Summary Preview :', sanitizeForLog(sanitized.summary));
        console.log('====================================================');

        if (isUrlEncoded) {
          res.writeHead(200, { 'Content-Type': 'text/html; charset=UTF-8' });
          res.end(`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><title>Brief Received — Leul Dereje Advisory</title><meta name="viewport" content="width=device-width,initial-scale=1"><link rel="stylesheet" href="/assets/css/main.css"></head><body><main class="section"><div class="container"><div class="form-panel" style="max-width:560px;margin:48px auto;"><h1>Consultation brief recorded</h1><p class="lead" style="margin-top:12px;">Reference ID: <strong>${reference_id}</strong></p><p style="margin-top:12px;">Your submission has been recorded for Leul Dereje. All inquiries are reviewed personally and answered within 24 business hours.</p><p style="margin-top:24px;"><a class="btn btn--primary" href="/booking">Return to booking page</a></p></div></div></main></body></html>`);
          return;
        }

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({
          success: true,
          reference_id: reference_id,
          referenceId: reference_id,
          message: 'Consultation request received successfully.'
        }));
      } catch (err) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, error: 'Malformed payload.' }));
      }
    });

    return;
  }

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { 'Content-Type': 'text/plain; charset=UTF-8', 'Allow': 'GET, HEAD, POST, OPTIONS' });
    return res.end('405 Method Not Allowed');
  }

  let reqPath = path.posix.normalize(rawPathname);

  const segments = reqPath.split('/').filter(Boolean);
  if (segments.some(seg => seg.startsWith('.'))) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=UTF-8' });
    return res.end('403 Forbidden');
  }

  if (reqPath.endsWith('.html') && !reqPath.startsWith('/google')) {
    let clean = reqPath.slice(0, -5);
    if (clean === '/index') clean = '/';
    const target = clean + searchParams;
    res.writeHead(301, {
      'Location': target,
      'Cache-Control': 'public, max-age=3600'
    });
    return res.end();
  }

  if (reqPath === '/' || reqPath === '') {
    reqPath = '/index.html';
  } else if (!path.posix.extname(reqPath)) {
    if (reqPath === '/projects' && fs.existsSync(path.join(PUBLIC_DIR, 'projects-showcase.html'))) {
      reqPath = '/projects-showcase.html';
    } else if ((reqPath === '/privacy' || reqPath === '/privacy-policy') && fs.existsSync(path.join(PUBLIC_DIR, 'privacy-policy.html'))) {
      reqPath = '/privacy-policy.html';
    } else if (fs.existsSync(path.join(PUBLIC_DIR, reqPath + '.html'))) {
      reqPath = reqPath + '.html';
    }
  }

  const requestedBaseName = path.basename(reqPath).toLowerCase();
  const ext = path.extname(reqPath).toLowerCase();

  if (BLOCKED_FILES.has(requestedBaseName)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=UTF-8' });
    return res.end('403 Forbidden: Restricted system file.');
  }

  if (BLOCKED_EXTENSIONS.has(ext)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=UTF-8' });
    return res.end('403 Forbidden');
  }

  if (ext === '.js' && !reqPath.startsWith('/assets/js/')) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=UTF-8' });
    return res.end('403 Forbidden: Scripts outside /assets/js/ are restricted.');
  }

  if (ext && !MIME_TYPES[ext]) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=UTF-8' });
    return res.end('403 Forbidden: Unsupported media type.');
  }

  const filePath = path.resolve(PUBLIC_DIR, '.' + reqPath);

  if (!filePath.startsWith(PUBLIC_DIR + path.sep) && filePath !== PUBLIC_DIR) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=UTF-8' });
    return res.end('403 Forbidden');
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=UTF-8' });
      return res.end('404 Not Found');
    }

    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    if (ext === '.html') {
      res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
    } else {
      res.setHeader('Cache-Control', 'public, max-age=86400');
    }

    res.writeHead(200, { 'Content-Type': contentType });
    if (req.method === 'HEAD') {
      return res.end();
    }
    fs.createReadStream(filePath).pipe(res);
  });
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running at http://0.0.0.0:${PORT}/ with full security hardening active.`);
});
