const request = require('supertest');
const app = require('../src/server');
require('dotenv').config();

describe('NexaFlow MVP API Tests', () => {
  it('POST /api/auth/register should return successful registration', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({
        email: 'testuser@example.com',
        password: 'TestPass123!',
        name: 'Test User'
      });
    
    expect(res.statusCode).toBe(201);
    expect(res.body.token).toBeDefined();
  });

  it('GET /api/health should return OK', async () => {
    const res = await request(app).get('/api/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('ok');
  });
});
