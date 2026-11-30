const assert = require('node:assert/strict');
const { changedServices } = require('./changed-services.cjs');

const frontend = changedServices(['client/public/llms.txt', 'client/src/views/HomeView.vue']);
assert.equal(frontend.frontend, true);
assert.ok(Object.entries(frontend).every(([key, value]) => key === 'frontend' || !value));
const backend = changedServices(['Backend/Auth-Service/src/main/java/example/Auth.java']);
assert.equal(backend.auth, true);
assert.ok(Object.entries(backend).every(([key, value]) => key === 'auth' || !value));
assert.ok(Object.values(changedServices(['README.md', '.github/workflows/main.yml'])).every(value => !value));
assert.ok(Object.values(changedServices(null)).every(Boolean));
console.log('PASS: frontend changes do not republish backend images; unknown bases build every service');
