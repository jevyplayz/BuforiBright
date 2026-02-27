const http = require('http');
const fs = require('fs');
const path = require('path');

const port = 3000;
const host = 'localhost';

const mimeTypes = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.wav': 'audio/wav',
  '.mp4': 'video/mp4',
  '.woff': 'application/font-woff',
  '.ttf': 'application/font-ttf',
  '.eot': 'application/vnd.ms-fontobject',
  '.otf': 'application/font-otf',
  '.wasm': 'application/wasm'
};

const server = http.createServer((req, res) => {
  console.log(`${req.method} ${req.url}`);

  // Handle root request
  let filePath = '.' + req.url;
  if (filePath === './') {
    filePath = './index.html';
  }

  const extname = String(path.extname(filePath)).toLowerCase();
  const mimeType = mimeTypes[extname] || 'application/octet-stream';

  fs.readFile(filePath, (error, content) => {
    if (error) {
      if (error.code === 'ENOENT') {
        // File not found, try to serve index.html for SPA routing
        fs.readFile('./index.html', (error, content) => {
          if (error) {
            res.writeHead(404, { 'Content-Type': 'text/html' });
            res.end('<h1>404 Not Found</h1><p>The requested resource was not found.</p>', 'utf-8');
          } else {
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(content, 'utf-8');
          }
        });
      } else {
        // Some other server error
        res.writeHead(500);
        res.end(`Server Error: ${error.code}`, 'utf-8');
      }
    } else {
      // Serve the file
      res.writeHead(200, { 'Content-Type': mimeType });
      res.end(content, 'utf-8');
    }
  });
});

server.listen(port, host, () => {
  console.log(`\n🏁 Bufori Bright website is running!`);
  console.log(`📍 URL: http://${host}:${port}`);
  console.log(`🌐 Open your browser and navigate to the URL above`);
  console.log(`\n📱 Pages available:`);
  console.log(`   • Home: http://${host}:${port}/`);
  console.log(`   • Team: http://${host}:${port}/team.html`);
  console.log(`   • Fundraising: http://${host}:${port}/fundraising.html`);
  console.log(`   • Money Management: http://${host}:${port}/money-management.html`);
  console.log(`   • Social Media: http://${host}:${port}/social.html`);
  console.log(`   • Progress: http://${host}:${port}/progress.html`);
  console.log(`   • Contact: http://${host}:${port}/contact.html`);
  console.log(`\n💡 Press Ctrl+C to stop the server\n`);
});
