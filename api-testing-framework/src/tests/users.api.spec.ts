import { test, expect } from '@playwright/test';
import { ApiClient } from '../utils/ApiClient';
import { endpoints } from '../config/api.config';

let api: ApiClient;

test.beforeEach(async ({ request }) => {
  api = new ApiClient(request);
});

test.describe('Users API Tests', () => {
  test('GET /users — should return list of users', async () => {
    const { status, body } = await api.get<Array<{ id: number; name: string }>>(endpoints.users);

    expect(status).toBe(200);
    expect(Array.isArray(body)).toBeTruthy();
    expect(body.length).toBeGreaterThan(0);
  });

  test('GET /users/:id — should return a single user', async () => {
    const { status, body } = await api.get<{ id: number; name: string; email: string }>(
      `${endpoints.users}/1`
    );

    expect(status).toBe(200);
    expect(body.id).toBe(1);
    expect(body.name).toBeTruthy();
    expect(body.email).toBeTruthy();
  });

  test('GET /users/:id — should return 404 for non-existent user', async () => {
    const { status } = await api.get(`${endpoints.users}/99999`);
    expect(status).toBe(404);
  });

  test('POST /users — should create a new user', async () => {
    const newUser = {
      name: 'Diwakar Test',
      username: 'diwakar_test',
      email: 'diwakar@test.com',
    };

    const { status, body } = await api.post<{ id: number; name: string }>(endpoints.users, newUser);

    expect(status).toBe(201);
    expect(body.id).toBeTruthy();
    expect(body.name).toBe(newUser.name);
  });

  test('PUT /users/:id — should update an existing user', async () => {
    const updatedData = {
      name: 'Updated Name',
      username: 'updated_user',
      email: 'updated@test.com',
    };

    const { status, body } = await api.put<{ name: string }>(`${endpoints.users}/1`, updatedData);

    expect(status).toBe(200);
    expect(body.name).toBe(updatedData.name);
  });

  test('PATCH /users/:id — should partially update a user', async () => {
    const patchData = { name: 'Patched Name' };

    const { status, body } = await api.patch<{ name: string }>(`${endpoints.users}/1`, patchData);

    expect(status).toBe(200);
    expect(body.name).toBe(patchData.name);
  });

  test('DELETE /users/:id — should delete a user', async () => {
    const { status } = await api.delete(`${endpoints.users}/1`);
    expect(status).toBe(200);
  });
});

test.describe('Users API — Data-Driven Tests', () => {
  const testUsers = [
    { id: 1, expectedName: 'Leanne Graham' },
    { id: 2, expectedName: 'Ervin Howell' },
    { id: 3, expectedName: 'Clementine Bauch' },
  ];

  for (const { id, expectedName } of testUsers) {
    test(`GET /users/${id} — should return ${expectedName}`, async () => {
      const { status, body } = await api.get<{ name: string }>(`${endpoints.users}/${id}`);

      expect(status).toBe(200);
      expect(body.name).toBe(expectedName);
    });
  }
});
