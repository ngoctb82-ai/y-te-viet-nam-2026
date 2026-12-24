import test from 'node:test';
import assert from 'node:assert/strict';
import {
  easeOutCubic,
  easeOutQuart,
  interpolateCountValue,
  formatAnimatedNumber,
} from './motion';

test('easeOutCubic and easeOutQuart stay within [0, 1] and decelerate monotonically', () => {
  assert.equal(easeOutCubic(0), 0);
  assert.equal(easeOutCubic(1), 1);
  assert.equal(easeOutCubic(-0.5), 0);
  assert.equal(easeOutCubic(1.5), 1);
  assert.ok(easeOutCubic(0.5) > 0.5, 'easeOutCubic should exceed linear midpoint');
  assert.ok(easeOutQuart(0.5) > easeOutCubic(0.5), 'easeOutQuart decelerates steeper');
});

test('interpolateCountValue returns exact start and end values matching dataset figures', () => {
  assert.equal(interpolateCountValue(50000, 0), 0);
  assert.equal(interpolateCountValue(50000, 1), 50000);
  assert.equal(interpolateCountValue(89.3, 1), 89.3);
  assert.equal(interpolateCountValue(350634, 1), 350634);
  assert.equal(interpolateCountValue(Number.NaN, 0.5), 0);
  const mid = interpolateCountValue(1000, 0.5);
  assert.ok(mid > 500 && mid < 1000);
});

test('formatAnimatedNumber formats integers and decimals in Vietnamese locale', () => {
  assert.equal(formatAnimatedNumber(50000, 0), '50.000');
  assert.equal(formatAnimatedNumber(1284, 0), '1.284');
  assert.equal(formatAnimatedNumber(350634, 0), '350.634');
  assert.equal(formatAnimatedNumber(89.3, 1), '89,3');
});
