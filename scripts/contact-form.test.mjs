import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { tags } from './lib-html.mjs';

const html = readFileSync('public/contact/index.html', 'utf8');
const field = name => tags(html, 'input').find(input => input.name === name);
// Browsers match the whole value and compile patterns with the v flag.
const accepts = (name, value) => new RegExp(`^(?:${field(name).pattern})$`, 'v').test(value);

test('contact fields carry the autofill tokens browsers look for', () => {
  assert.deepEqual(['Name', 'Email', 'Phone'].map(name => field(name).autocomplete), ['name', 'email', 'tel']);
});

test('a name needs more than spaces, in any script', () => {
  for (const name of ['Li', 'José Núñez', '山田太郎', "O'Neil-Smith Jr."]) assert.ok(accepts('Name', name), name);
  assert.ok(!accepts('Name', '   '));
});

test('an email needs a full domain', () => {
  for (const email of ['a@b.co', 'first.last+tag@mail.example.org']) assert.ok(accepts('Email', email), email);
  for (const email of ['a@b', 'a@b.', 'a@b.c', 'a b@c.com']) assert.ok(!accepts('Email', email), email);
});

test('a phone number needs seven digits, in any format', () => {
  for (const phone of ['3035550100', '(303) 555-0100', '+44 20 7946 0958', '303.555.0100 ext. 12']) assert.ok(accepts('Phone', phone), phone);
  for (const phone of ['xyz', '555']) assert.ok(!accepts('Phone', phone), phone);
});
