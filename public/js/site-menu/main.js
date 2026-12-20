import { defineSiteMenu } from './element.js';

defineSiteMenu();

const menu = document.querySelector('site-menu');
if (menu) {
  const sheet = document.createElement('link');
  sheet.rel = 'stylesheet';
  sheet.href = new URL('./desktop.css', import.meta.url).href;
  sheet.onload = async () => {
    const { mountDesktopMenu } = await import('./desktop.js');
    mountDesktopMenu(menu);
  };
  document.head.append(sheet);
}
