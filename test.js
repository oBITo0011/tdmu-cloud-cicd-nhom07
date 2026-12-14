const assert = require('assert');
const { VERSION } = require('./server');
assert.ok(VERSION.startsWith('v'), 'VERSION phai bat dau bang chu v!');
console.log('ALL TESTS PASSED! Version:', VERSION);