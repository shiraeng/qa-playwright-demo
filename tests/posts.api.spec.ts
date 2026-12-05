import { test, expect } from '@playwright/test';

test.describe('Posts API', () => {
  test('GET /posts returns a list of 100 posts', async ({ request }) => {
    const response = await request.get('/posts');
    expect(response.status()).toBe(200);

    const posts = await response.json();
    expect(Array.isArray(posts)).toBeTruthy();
    expect(posts).toHaveLength(100);
  });

  test('GET /posts/1 returns the expected fields', async ({ request }) => {
    const response = await request.get('/posts/1');
    expect(response.status()).toBe(200);

    const post = await response.json();
    expect(post).toMatchObject({ id: 1, userId: 1 });
    expect(typeof post.title).toBe('string');
    expect(typeof post.body).toBe('string');
  });

  test('GET /posts/99999 returns 404 for a missing post', async ({ request }) => {
    const response = await request.get('/posts/99999');
    expect(response.status()).toBe(404);
  });

  test('GET /posts?userId=1 returns only posts of that user', async ({ request }) => {
    const response = await request.get('/posts', { params: { userId: 1 } });
    expect(response.status()).toBe(200);

    const posts = await response.json();
    expect(posts.length).toBeGreaterThan(0);
    for (const post of posts) {
      expect(post.userId).toBe(1);
    }
  });

  test('POST /posts creates a new post', async ({ request }) => {
    const newPost = { title: 'QA test post', body: 'Created by an automated test', userId: 1 };
    const response = await request.post('/posts', { data: newPost });
    expect(response.status()).toBe(201);

    const created = await response.json();
    expect(created).toMatchObject(newPost);
    expect(created.id).toBeDefined();
  });
});
