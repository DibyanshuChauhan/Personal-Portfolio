import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import { createApp } from '../app.js';

describe('Portfolio Backend API', () => {
  let server;
  let baseUrl;

  before(async () => {
    const app = createApp();
    server = http.createServer(app);
    await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
    const { port } = server.address();
    baseUrl = `http://127.0.0.1:${port}`;
  });

  after(async () => {
    if (server) {
      await new Promise((resolve) => server.close(resolve));
    }
  });

  it('GET /api/health returns 200 with service metadata', async () => {
    const res = await fetch(`${baseUrl}/api/health`);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.success, true);
    assert.equal(body.status, 'ok');
    assert.ok(typeof body.uptimeSeconds === 'number');
    assert.ok(body.database);
  });

  it('POST /api/contact rejects invalid payload with 400 and field errors', async () => {
    const res = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'A',
        email: 'not-an-email',
        subject: 'Hi',
        message: 'Short',
      }),
    });
    assert.equal(res.status, 400);
    const body = await res.json();
    assert.equal(body.success, false);
    assert.ok(body.errors.name);
    assert.ok(body.errors.email);
    assert.ok(body.errors.subject);
    assert.ok(body.errors.message);
  });

  it('POST /api/contact rejects honeypot spam submissions with 400', async () => {
    const res = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Valid Sender',
        email: 'sender@example.com',
        subject: 'Project Inquiry',
        message: 'Hello, I would like to discuss a full-stack collaboration.',
        honeyRef: 'https://spam-link.example',
      }),
    });
    assert.equal(res.status, 400);
    const body = await res.json();
    assert.equal(body.success, false);
  });

  it('POST /api/contact returns 503 when MongoDB is not connected', async () => {
    const res = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Valid Sender',
        email: 'sender@example.com',
        subject: 'Full-Stack Opportunity',
        message: 'Hello Dibyanshu, reaching out regarding a MERN stack developer role.',
        honeyRef: '',
      }),
    });
    assert.equal(res.status, 503);
    const body = await res.json();
    assert.equal(body.success, false);
  });

  it('POST /api/contact rejects unsupported attachment file types with 400', async () => {
    const formData = new FormData();
    formData.append('name', 'Valid Sender');
    formData.append('email', 'sender@example.com');
    formData.append('subject', 'Attachment Test');
    formData.append('message', 'Testing unsupported file extension rejection.');
    formData.append('attachment', new Blob(['hello'], { type: 'text/plain' }), 'notes.txt');

    const res = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      body: formData,
    });
    assert.equal(res.status, 400);
    const body = await res.json();
    assert.equal(body.success, false);
    assert.ok(body.errors?.attachment);
  });

  it('POST /api/contact accepts valid PDF multipart submission up to DB check', async () => {
    const formData = new FormData();
    formData.append('name', 'Valid Sender');
    formData.append('email', 'sender@example.com');
    formData.append('subject', 'PDF Attachment Test');
    formData.append('message', 'Sending a valid PDF document with my inquiry.');
    formData.append(
      'attachment',
      new Blob(['%PDF-1.4\n1 0 obj\n<<>>\nendobj\n'], { type: 'application/pdf' }),
      'resume.pdf'
    );

    const res = await fetch(`${baseUrl}/api/contact`, {
      method: 'POST',
      body: formData,
    });
    // Reaches controller DB check (503 because test suite does not connect MongoDB)
    assert.equal(res.status, 503);
    const body = await res.json();
    assert.equal(body.success, false);
  });

  it('GET /api/resume returns PDF download headers', async () => {
    const res = await fetch(`${baseUrl}/api/resume`);
    assert.equal(res.status, 200);
    assert.match(res.headers.get('content-disposition') || '', /Dibyanshu_Chauhan_Resume\.pdf/);
  });

  it('GET /api/unknown returns 404 JSON', async () => {
    const res = await fetch(`${baseUrl}/api/unknown`);
    assert.equal(res.status, 404);
    const body = await res.json();
    assert.equal(body.success, false);
  });
});
