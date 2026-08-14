/* 七夕大转盘 - 本地静态服务器（Node.js）
 * 启动: node server.js  或双击 start_server.bat
 * 浏览器打开: http://localhost:8000/
 * 手机(同一WiFi)打开: http://<本机局域网IP>:8000/  （用微信扫码下方二维码）
 */
const http = require('http');
const fs = require('fs');
const path = require('path');
const os = require('os');

const ROOT = __dirname;
const PORT = process.env.PORT || 8000;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js':   'application/javascript; charset=utf-8',
  '.css':  'text/css; charset=utf-8',
  '.png':  'image/png',
  '.jpg':  'image/jpeg',
  '.svg':  'image/svg+xml',
  '.ico':  'image/x-icon'
};

http.createServer((req, res) => {
  let url = decodeURIComponent(req.url.split('?')[0]);
  if (url === '/') url = '/index.html';
  const file = path.normalize(path.join(ROOT, url));
  if (!file.startsWith(ROOT)) { res.writeHead(403); return res.end('Forbidden'); }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404, {'Content-Type':'text/plain; charset=utf-8'}); return res.end('Not Found'); }
    const ext = path.extname(file).toLowerCase();
    res.writeHead(200, {'Content-Type': MIME[ext] || 'application/octet-stream', 'Cache-Control':'no-cache'});
    res.end(data);
  });
}).listen(PORT, '0.0.0.0', () => {
  let ip = '';
  Object.keys(os.networkInterfaces()).forEach(k => {
    os.networkInterfaces()[k].forEach(a => { if (a.family === 'IPv4' && !a.internal) ip = a.address; });
  });
  console.log('-------------------------------------------------');
  console.log('  七夕大转盘已启动');
  console.log('  本机预览:   http://localhost:' + PORT + '/');
  if (ip) console.log('  手机访问:   http://' + ip + ':' + PORT + '/   (微信扫二维码)');
  console.log('  按 Ctrl+C 停止');
  console.log('-------------------------------------------------');
});
