import assert from 'node:assert/strict';
import { test } from 'node:test';
import { formatDateRange } from './dates.ts';

test('formats a range without shifting months', () => {
  assert.equal(
    formatDateRange(new Date('2025-06-01'), new Date('2025-08-01')),
    'Jun 2025 – Aug 2025',
  );
});

test('shows Present when there is no end date', () => {
  assert.equal(formatDateRange(new Date('2025-06-01')), 'Jun 2025 – Present');
});
