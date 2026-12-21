const handleRequest = require('./app');

function get(url) {
  const res = { writeHead: jest.fn(), end: jest.fn() };
  handleRequest({ method: 'GET', url }, res);
  return res;
}

test('GET / возвращает название приложения', () => {
  const res = get('/');
  expect(res.writeHead).toHaveBeenCalledWith(200, { 'Content-Type': 'text/plain' });
  expect(res.end).toHaveBeenCalledWith('KT3 Wrong');
});

test('GET /health возвращает статус в JSON', () => {
  const res = get('/health');
  expect(res.writeHead).toHaveBeenCalledWith(200, { 'Content-Type': 'application/json' });
  expect(JSON.parse(res.end.mock.calls[0][0])).toEqual({ status: 'ok' });
});

test('Несуществующий адрес возвращает 404', () => {
  expect(get('/missing').writeHead).toHaveBeenCalledWith(404);
});

if (process.env.PGHOST) {
  test('PostgreSQL принимает запросы', async () => {
    const { Client } = require('pg');
    const db = new Client();
    await db.connect();
    try {
      const result = await db.query('SELECT 1 AS value');
      expect(result.rows[0].value).toBe(1);
    } finally {
      await db.end();
    }
  });
}
