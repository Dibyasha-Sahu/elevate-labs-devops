
const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const { createServer } = require("../src/app");

let server;
let baseUrl;

before(async () => {
  server = createServer();

  await new Promise((resolve) => {
    server.listen(0, "127.0.0.1", resolve);
  });

  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  await new Promise((resolve, reject) => {
    server.close((error) => {
      if (error) reject(error);
      else resolve();
    });
  });
});

test("Homepage should return application information", async () => {
  const response = await fetch(baseUrl);
  const data = await response.json();

  assert.equal(response.status, 200);
  assert.equal(data.success, true);
  assert.equal(data.application, "Node.js Demo App");
});

test("Health endpoint should return healthy status", async () => {
  const response = await fetch(`${baseUrl}/health`);
  const data = await response.json();

  assert.equal(response.status, 200);
  assert.equal(data.status, "healthy");
});

test("Message endpoint should return a welcome message", async () => {
  const response = await fetch(`${baseUrl}/api/message`);
  const data = await response.json();

  assert.equal(response.status, 200);
  assert.ok(data.message.includes("CI/CD"));
});

test("Invalid route should return 404", async () => {
  const response = await fetch(`${baseUrl}/invalid`);

  assert.equal(response.status, 404);
});
