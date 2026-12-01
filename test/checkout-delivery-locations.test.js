'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const checkout = fs.readFileSync(
  path.join(__dirname, '..', 'check-out-page', 'rrhscoop-checkout.js'),
  'utf8'
);

test('delivery dropdown is limited to approved main-building locations', () => {
  const allowedPrefixes = [...checkout.matchAll(/allowedPrefixes: Object\.freeze\(\[([^\]]*)\]\)/g)]
    .map(([, values]) => values.split(',').map((value) => Number(value.trim())));
  assert.deepEqual(allowedPrefixes, [
    [11, 13, 14, 15, 23, 24, 25],
    [11, 13, 14, 15, 23, 24, 25],
  ]);

  const specialLocations = checkout.match(
    /const RRHS_SPECIAL_DELIVERY = Object\.freeze\(\{([\s\S]*?)\n  \}\);/
  );
  assert.ok(specialLocations, 'special delivery configuration exists');
  assert.match(specialLocations[1], /alphaOffice: Object\.freeze\(\{\s*enabled: false/);
  assert.match(specialLocations[1], /rooms: Object\.freeze\(\[\]\)/);

  const locations = specialLocations[1].match(
    /locations: Object\.freeze\(\[([\s\S]*?)\n    \]\)/
  );
  assert.ok(locations, 'special delivery locations exist');
  assert.deepEqual(
    [...locations[1].matchAll(/id: "([^"]+)"/g)].map(([, id]) => id),
    ['gym', 'main_office']
  );
  assert.match(specialLocations[1], /groups: Object\.freeze\(\[\]\)/);
  assert.doesNotMatch(specialLocations[1], /front_desk|library|career_fair/i);
});
