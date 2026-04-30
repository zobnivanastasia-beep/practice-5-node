const http = require('http');

const port = process.argv[2] || 3000;

const server = http.createServer((req, res) => {

  // ROOT (4.1)
  if (req.method === 'GET' && req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Welcome to Manual HTTP Router');
  }

  // TIME (4.2)
  else if (req.method === 'GET' && req.url === '/time') {
    const data = { now: new Date().toISOString() };

    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify(data));
  }

  // ECHO (4.3)
  else if (req.method === 'GET' && req.url.startsWith('/echo')) {
    const url = new URL(req.url, 'http://localhost');
    const msg = url.searchParams.get('msg') || '';

    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/plain');
    res.end(msg);
  }

  // SUM (4.4)
  else if (req.method === 'GET' && req.url.startsWith('/sum')) {
    const url = new URL(req.url, 'http://localhost');

    const aRaw = url.searchParams.get('a');
    const bRaw = url.searchParams.get('b');

    if (aRaw === null || bRaw === null) {
      res.statusCode = 400;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ error: 'Invalid numbers' }));
      return;
    }

    const a = Number(aRaw);
    const b = Number(bRaw);

    if (Number.isNaN(a) || Number.isNaN(b)) {
      res.statusCode = 400;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ error: 'Invalid numbers' }));
      return;
    }

    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ sum: a + b }));
  }

  // NOT FOUND (4.5)
  else {
    res.statusCode = 404;
    res.setHeader('Content-Type', 'application/json');
    res.end(JSON.stringify({ error: 'Not found' }));
  }

});

server.listen(port);