import request from 'supertest';
import { describe, expect, it } from '@jest/globals';
import app from '../src/app.js';

describe('GET /api/health', () => {
  it('returns service health response', async () => {
    const response = await request(app).get('/api/health');

    expect(response.status).toBe(200);
    expect(response.body.status).toBe('ok');
    expect(response.body.service).toBe('backend');
    expect(response.body.timestamp).toBeDefined();
  });
});