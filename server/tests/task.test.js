import { expect } from 'chai';
import request from 'supertest';
import app from '../index.js';
import Task from '../src/models/Task.model.js';
import mongoose from 'mongoose';

const TEST_MONGODB_URI = process.env.TEST_MONGODB_URI || 'mongodb://localhost:27017/taskflow_test';

// Ensure clean connection state before each test
before(async () => {
  // If already connected, disconnect first
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
  await mongoose.connect(TEST_MONGODB_URI);
});

// After all tests, drop the database and disconnect
after(async () => {
  await mongoose.connection.db.dropDatabase();
  await mongoose.disconnect();
});

describe('Task CRUD', () => {
  it('GET /api/health should return success', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).to.equal(200);
    expect(res.body.success).to.be.true;
  });

  it('POST /api/tasks – create a valid task', async () => {
    const res = await request(app)
      .post('/api/tasks')
      .send({ title: 'Study', description: 'Read a chapter' });
    expect(res.status).to.equal(201);
    expect(res.body.success).to.be.true;
    expect(res.body.data.title).to.equal('Study');
  });

  it('POST /api/tasks – reject missing title', async () => {
    const res = await request(app).post('/api/tasks').send({ description: 'no title' });
    expect(res.status).to.equal(400);
    expect(res.body.success).to.be.false;
  });

  it('GET /api/tasks – fetch all tasks', async () => {
    const res = await request(app).get('/api/tasks');
    expect(res.status).to.equal(200);
    expect(Array.isArray(res.body.data)).to.be.true;
  });

  it('GET /api/tasks/:id – fetch one task', async () => {
    const created = await Task.create({ title: 'Temp', description: 'temp' });
    const res = await request(app).get(`/api/tasks/${created._id}`);
    expect(res.status).to.equal(200);
    expect(res.body.data.title).to.equal('Temp');
  });

  it('PUT /api/tasks/:id – update a task', async () => {
    const created = await Task.create({ title: 'Old', description: 'old' });
    const res = await request(app)
      .put(`/api/tasks/${created._id}`)
      .send({ title: 'New' });
    expect(res.status).to.equal(200);
    expect(res.body.data.title).to.equal('New');
  });

  it('DELETE /api/tasks/:id – delete a task', async () => {
    const created = await Task.create({ title: 'ToDelete' });
    const res = await request(app).delete(`/api/tasks/${created._id}`);
    expect(res.status).to.equal(200);
    expect(res.body.message).to.equal('Task deleted successfully');
  });

  it('DELETE /api/tasks/:id – 404 when ID does not exist', async () => {
    const res = await request(app).delete('/api/tasks/5f0000000000000000000000');
    expect(res.status).to.equal(404);
    expect(res.body.success).to.be.false;
  });

  it('PUT /api/tasks/:id – invalid ID format', async () => {
    const res = await request(app).put('/api/tasks/invalid').send({ title: 'x' });
    expect(res.status).to.equal(400);
  });
});