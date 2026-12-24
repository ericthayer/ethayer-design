// Adds accessible errors to every <form data-form-errors> on the page.
import { enhanceFormErrors } from './errors.js';

for (const form of document.querySelectorAll('form[data-form-errors]')) {
  enhanceFormErrors(/** @type {HTMLFormElement} */ (form));
}
