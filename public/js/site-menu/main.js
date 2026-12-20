import { mountPanelMenu } from './desktop.js';

// Leave the native disclosure intact if either asset fails to load.
const sheet = document.createElement('link');
sheet.rel = 'stylesheet';
sheet.href = new URL('./desktop.css', import.meta.url).href;
sheet.onload = () => document.querySelectorAll('site-menu').forEach(mountPanelMenu);
document.head.append(sheet);
