export const apiConfig = {
  baseUrl: process.env.API_BASE_URL || 'https://jsonplaceholder.typicode.com',
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
};

export const endpoints = {
  users: '/users',
  posts: '/posts',
  comments: '/comments',
  todos: '/todos',
};
