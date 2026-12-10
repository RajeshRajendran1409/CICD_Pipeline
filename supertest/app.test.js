const request = require('supertest');
const app = require('./app');

test ("Check Welcome API", async () => {
    const response = await request(app).get('/welcome');
    expect (response.statusCode).toBe(404);
    expect (response.body.message).toBe("Welcome to the SuperTest");
});

test ("Check Welcome API", async () => {
    const response = await request(app).get('/hello');
    expect (response.statusCode).toBe(200);
    expect (response.body.message).toBe("Hello to the SuperTest");
});