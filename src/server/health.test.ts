const request = require('supertest');
const express = require('express');
const { healthCheck } = require('../server/health');

const app = express();
app.get('/health', healthCheck);

describe('Health Check Endpoint', () => {
  it('should return "ok" with status code 200', async () => {
    const response = await request(app).get('/health');
    expect(response.status).toBe(200);
    expect(response.text).toBe('ok');
  });
});