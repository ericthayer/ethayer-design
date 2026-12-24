import { watchEvents } from './events.js';

// umami is missing when a blocker stops it or the visitor asks not to be tracked.
watchEvents(({ name, data }) => window.umami?.track(name, data));
