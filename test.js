const test = require('node:test');
const assert = require('node:assert');
const { pointToLineDistance, length } = require('./');

test('an endpoint sits on the line and the span is positive', () => {
  const line = [[0, 0], [1, 0]];
  assert.equal(pointToLineDistance([0, 0], line), 0);
  assert.ok(length({ type: 'LineString', coordinates: line }) > 0);
});
