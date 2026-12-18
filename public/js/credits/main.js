// Mounts <credits-dialog> with the JSON Hugo writes into #credits-data.
import { defineCreditsDialog } from './element.js';

const source = document.getElementById('credits-data');
const host = document.querySelector('credits-dialog');
if (source && host) {
  defineCreditsDialog();
  host.content = JSON.parse(source.textContent || '{}');
}
