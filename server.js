const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');

const PORT = process.env.PORT || 8080;
// Local only by default; set HOST=0.0.0.0 to share on your network.
const HOST = process.env.HOST || '127.0.0.1';
const PUBLIC_DIR = __dirname;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.wav': 'audio/wav',
  '.mp3': 'audio/mpeg'
};

const server = http.createServer((req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { 'Content-Type': 'text/plain', Allow: 'GET, HEAD' });
    res.end('405 Method Not Allowed');
    return;
  }

  // System Telemetry API
  if (req.url === '/api/sysinfo') {
    const memTotal = os.totalmem();
    const memFree = os.freemem();
    const memUsed = memTotal - memFree;
    const cpus = os.cpus();

    const payload = {
      status: 'ONLINE',
      hostname: os.hostname(),
      platform: os.platform(),
      arch: os.arch(),
      uptimeSeconds: Math.floor(os.uptime()),
      memory: {
        totalMB: Math.round(memTotal / (1024 * 1024)),
        usedMB: Math.round(memUsed / (1024 * 1024)),
        freeMB: Math.round(memFree / (1024 * 1024)),
        percentUsed: Math.round((memUsed / memTotal) * 100)
      },
      cpu: {
        model: cpus.length > 0 ? cpus[0].model : 'Quantum Processor Core',
        cores: cpus.length,
        speedMHz: cpus.length > 0 ? cpus[0].speed : 3400
      },
      timestamp: new Date().toISOString()
    };

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(payload, null, 2));
    return;
  }

  // Sanitize and resolve file path
  let reqPath;
  try {
    reqPath = decodeURIComponent(req.url.split('?')[0]);
  } catch {
    res.writeHead(400, { 'Content-Type': 'text/plain' });
    res.end('400 Bad Request');
    return;
  }
  if (reqPath === '/' || reqPath === '') {
    reqPath = '/index.html';
  }

  const safePath = path.normalize(reqPath).replace(/^(\.\.[\/\\])+/, '');
  const filePath = path.join(PUBLIC_DIR, safePath);

  // Stay inside PUBLIC_DIR, and never serve dotfiles such as .git
  const relative = path.relative(PUBLIC_DIR, filePath);
  if (relative.startsWith('..') || relative.split(path.sep).some(part => part.startsWith('.'))) {
    res.writeHead(403, { 'Content-Type': 'text/plain' });
    res.end('403 Forbidden');
    return;
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('404 Not Found: ' + reqPath);
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    res.writeHead(200, { 'Content-Type': contentType });
    const stream = fs.createReadStream(filePath);
    stream.pipe(res);
  });
});

if (require.main === module) {
  server.listen(PORT, HOST, () => {
    console.log(`OmniOS Cyberdeck 2088 online: http://localhost:${PORT}`);
    console.log(`Telemetry: http://localhost:${PORT}/api/sysinfo`);
  });
}

module.exports = server;
