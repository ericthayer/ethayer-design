// Upgrades every <tab-set> on the page.
// ?v= gives this version its own address: older visits may hold the previous file,
// which doesn't set what the current styles need.
import { defineTabSet } from './element.js?v=2';

defineTabSet();
