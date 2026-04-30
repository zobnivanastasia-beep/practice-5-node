const http = require('http');

const port = process.argv[2] || 3000;

const server = http.createServer((req, res) => {

  if (req.method === 'POST' && req.url === '/json-echo') {
    let raw = '';
    req.on('data', chunk => raw += chunk);
    req.on('end', () => {
      try {
        if (!raw) throw new Error();
        const parsed = JSON.parse(raw);
        res.statusCode = 200;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify(parsed));
      } catch {
        res.statusCode = 400;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ error: 'Invalid JSON' }));
      }
    });
    return;
  }

  else if (req.method === 'POST' && req.url === '/json-object') {
    let raw = '';
    req.on('data', chunk => raw += chunk);
    req.on('end', () => {
      try {
        const body = JSON.parse(raw);

        if (typeof body.name !== 'string' || typeof body.age !== 'number') {
          res.statusCode = 422;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'Invalid data' }));
          return;
        }

        res.statusCode = 200;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({
          greeting: 'Hello ' + body.name,
          isAdult: body.age >= 18
        }));

      } catch {
        res.statusCode = 400;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ error: 'Invalid JSON' }));
      }
    });
    return;
  }

  else if (req.method === 'POST' && req.url === '/json-array') {
    let raw = '';
    req.on('data', chunk => raw += chunk);
    req.on('end', () => {
      try {
        const body = JSON.parse(raw);

        if (
          !Array.isArray(body.numbers) ||
          !body.numbers.every(n => typeof n === 'number')
        ) {
          res.statusCode = 422;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'Invalid data' }));
          return;
        }

        const numbers = body.numbers;
        const count = numbers.length;
        const sum = numbers.reduce((a, b) => a + b, 0);
        const average = count === 0 ? 0 : sum / count;

        res.statusCode = 200;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ count, sum, average }));

      } catch {
        res.statusCode = 400;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ error: 'Invalid JSON' }));
      }
    });
    return;
  }

  else if (req.method === 'POST' && req.url === '/json-calc') {
    let raw = '';
    req.on('data', chunk => raw += chunk);
    req.on('end', () => {
      try {
        const body = JSON.parse(raw);
        const { a, b, operation } = body;

        if (typeof a !== 'number' || typeof b !== 'number' || typeof operation !== 'string') {
          res.statusCode = 422;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'Invalid data' }));
          return;
        }

        let result;

        switch (operation) {
          case 'add':
            result = a + b;
            break;
          case 'subtract':
            result = a - b;
            break;
          case 'multiply':
            result = a * b;
            break;
          case 'divide':
            if (b === 0) {
              res.statusCode = 400;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ error: 'Division by zero' }));
              return;
            }
            result = a / b;
            break;
          default:
            res.statusCode = 400;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: 'Unknown operation' }));
            return;
        }

        res.statusCode = 200;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ result }));

      } catch {
        res.statusCode = 400;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ error: 'Invalid JSON' }));
      }
    });
    return;
  }

  else if (req.method === 'POST' && req.url === '/json-nested') {
    let raw = '';
    req.on('data', chunk => raw += chunk);
    req.on('end', () => {
      try {
        const body = JSON.parse(raw);

        if (
          !body ||
          typeof body !== 'object' ||
          !body.user ||
          typeof body.user !== 'object' ||
          typeof body.user.name !== 'string' ||
          !Array.isArray(body.user.roles)
        ) {
          res.statusCode = 422;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ error: 'Invalid data' }));
          return;
        }

        const name = body.user.name;
        const roleCount = body.user.roles.length;
        const isAdmin = body.user.roles.includes('admin');

        res.statusCode = 200;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ name, roleCount, isAdmin }));

      } catch {
        res.statusCode = 400;
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ error: 'Invalid JSON' }));
      }
    });
    return;
  }

  else {
    res.statusCode = 404;
    res.end();
  }

});

server.listen(port);