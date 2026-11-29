import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

test('consent actions fit their container at tablet and desktop widths', () => {
 const source = readFileSync('src/components/consent/cookie-consent-manager.tsx', 'utf8');
 assert.doesNotMatch(source, /lg:w-\[24rem\]/);
 assert.match(source, /grid grid-cols-2 gap-2/);
 assert.doesNotMatch(source, /sm:grid-cols-3/);
 assert.doesNotMatch(source, /sm:col-span-1/);
});
