import test from 'node:test';
import assert from 'node:assert/strict';
import { savings, rupiah } from './savings.js';

test('transfer di dalam kuota dihitung semua', () => {
  assert.deepEqual(savings(5, 10), { free: 5, paid: 0, month: 32500, year: 390000 });
});
test('penghematan berhenti di kuota', () => {
  assert.deepEqual(savings(30, 10), { free: 10, paid: 20, month: 65000, year: 780000 });
});
test('format rupiah Indonesia', () => {
  assert.equal(rupiah(11862500), 'Rp11.862.500');
});
