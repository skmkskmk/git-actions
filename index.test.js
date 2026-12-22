const request = require('supertest');
const { app, server } = require('./index');

afterAll((done) => {
  server.close(done);
});

describe('GET /', () => {
  test('returns Hello World', async () => {
    const response = await request(app).get('/');

    expect(response.status).toBe(200);
    expect(response.text).toBe('Hello World');
  });
});

describe('GET /classify/:value', () => {
  test.each([
    ['invalid', 'invalid'],
    ['0', 'none'],
    ['20', 'low'],
    ['40', 'medium'],
    ['100', 'high']
  ])('classifies %s as %s', async (value, classification) => {
    const response = await request(app).get(`/classify/${value}`);

    expect(response.status).toBe(200);
    expect(response.body).toEqual({ classification });
  });
});
