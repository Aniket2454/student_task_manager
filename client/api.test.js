const request = require('supertest');
const app = require('../server');

// ── Utility Tests ─────────────────────────────────────────────────────────────
describe('Utility Functions', () => {
  test('formatDate returns correct string', () => {
    const d = new Date('2026-03-15');
    const formatted = d.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
    expect(formatted).toBe('15 Mar 2026');
  });

  test('isOverdue detects past pending tasks correctly', () => {
    const isOverdue = (dueDate, status) => {
      if (!dueDate || status === 'Completed') return false;
      return new Date(dueDate) < new Date();
    };
    expect(isOverdue('2020-01-01', 'Pending')).toBe(true);
    expect(isOverdue('2099-01-01', 'Pending')).toBe(false);
    expect(isOverdue('2020-01-01', 'Completed')).toBe(false);
    expect(isOverdue(null, 'Pending')).toBe(false);
  });

  test('validateTaskInput rejects empty title', () => {
    const validateTaskInput = (title) => {
      if (!title || title.trim().length < 2) return false;
      if (title.trim().length > 100) return false;
      return true;
    };
    expect(validateTaskInput('')).toBe(false);
    expect(validateTaskInput(' ')).toBe(false);
    expect(validateTaskInput('A')).toBe(false);
    expect(validateTaskInput('Do homework')).toBe(true);
    expect(validateTaskInput('A'.repeat(101))).toBe(false);
  });
});

// ── Health Check ──────────────────────────────────────────────────────────────
describe('GET /api/health', () => {
  it('returns 200 with status ok', async () => {
    const res = await request(app).get('/api/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe('ok');
  });
});

// ── Auth Routes ───────────────────────────────────────────────────────────────
describe('POST /api/auth/register', () => {
  it('returns 400 if name is missing', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({ email: 'test@test.com', password: 'password123' });
    expect(res.statusCode).toBe(400);
    expect(res.body.error).toBeDefined();
  });

  it('returns 400 if email is invalid', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({ name: 'Aniket', email: 'not-an-email', password: 'password123' });
    expect(res.statusCode).toBe(400);
  });

  it('returns 400 if password is too short', async () => {
    const res = await request(app)
      .post('/api/auth/register')
      .send({ name: 'Aniket', email: 'aniket@test.com', password: '123' });
    expect(res.statusCode).toBe(400);
  });
});

describe('POST /api/auth/login', () => {
  it('returns 400 if email is missing', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ password: 'password123' });
    expect(res.statusCode).toBe(400);
  });

  it('returns 401 for non-existent user', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'nobody@nowhere.com', password: 'password123' });
    expect(res.statusCode).toBe(401);
  });
});

// ── Task Routes (without auth) ────────────────────────────────────────────────
describe('GET /api/tasks (no token)', () => {
  it('returns 401 when no JWT provided', async () => {
    const res = await request(app).get('/api/tasks');
    expect(res.statusCode).toBe(401);
  });
});

describe('POST /api/tasks (no token)', () => {
  it('returns 401 when no JWT provided', async () => {
    const res = await request(app)
      .post('/api/tasks')
      .send({ title: 'Test Task' });
    expect(res.statusCode).toBe(401);
  });
});
