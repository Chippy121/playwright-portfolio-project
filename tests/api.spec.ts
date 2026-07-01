import { expect, test } from '@playwright/test';

test.describe('Public API contract checks', () => {
  test('GET posts returns expected schema', async ({ request }) => {
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');
    const body = await response.json();

    expect(response.ok()).toBeTruthy();
    expect(body).toEqual(expect.objectContaining({
      userId: expect.any(Number),
      id: 1,
      title: expect.any(String),
      body: expect.any(String)
    }));
  });

  test('POST creates a resource-like response', async ({ request }) => {
    const response = await request.post('https://jsonplaceholder.typicode.com/posts', {
      data: { title: 'portfolio test', body: 'created by Playwright API test', userId: 101 }
    });
    const body = await response.json();

    expect(response.status()).toBe(201);
    expect(body.title).toBe('portfolio test');
    expect(body.id).toBeDefined();
  });
});
