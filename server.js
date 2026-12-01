const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = 5001;
const HISTORY_FILE = path.join(__dirname, 'historyCounter.json');

function readHistory() {
  if (!fs.existsSync(HISTORY_FILE)) {
    return { countHistory: [] };
  }
  return JSON.parse(fs.readFileSync(HISTORY_FILE, 'utf8'));
}

function sendJson(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(data));
}

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', 'http://localhost:3000');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    return res.end();
  }

  if (req.url !== '/api/history') {
    return sendJson(res, 404, { error: 'Not found' });
  }

  if (req.method === 'GET') {
    return sendJson(res, 200, readHistory());
  }

  if (req.method === 'POST') {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
    });
    req.on('end', () => {
      try {
        const { countHistory } = JSON.parse(body);
        if (!Array.isArray(countHistory)) {
          return sendJson(res, 400, { error: 'countHistory must be an array' });
        }
        const data = { countHistory };
        fs.writeFileSync(HISTORY_FILE, JSON.stringify(data, null, 2));
        sendJson(res, 200, data);
      } catch {
        sendJson(res, 400, { error: 'Invalid JSON' });
      }
    });
    return;
  }

  sendJson(res, 405, { error: 'Method not allowed' });
});

server.listen(PORT, () => {
  console.log(`History server running on http://localhost:${PORT}`);
});
