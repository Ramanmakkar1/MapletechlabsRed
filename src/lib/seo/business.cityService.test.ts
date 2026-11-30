import assert from 'node:assert/strict';
import test from 'node:test';
import { citySoftwareServiceNode } from './business.ts';

test('citySoftwareServiceNode builds the Service JSON-LD for a city landing page', () => {
  const node = citySoftwareServiceNode({
    cityName: 'Vancouver',
    provinceName: 'British Columbia',
    url: 'https://mapletechlabs.ca/locations/software-development-company-in-vancouver',
    description: 'Custom software development in Vancouver.',
  });

  assert.equal(node['@type'], 'Service');
  assert.equal(node['@id'], 'https://mapletechlabs.ca/locations/software-development-company-in-vancouver#service');
  assert.equal(node.name, 'Software Development Company in Vancouver');
  assert.equal(node.provider['@id'], 'https://mapletechlabs.ca/#organization');
  assert.equal(node.areaServed.name, 'Vancouver');
});
