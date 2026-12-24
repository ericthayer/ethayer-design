// Accessible inline errors for a native form. The rules live in the HTML
// (required, type, pattern) and CSS shows each message with :user-invalid, so the
// form still validates without this script. This adds what neither can do:
// screen reader states and announcements, one error instead of two, and a guard
// against sending twice.
//
// A field's message is the element whose id is the field's id plus "-error".

const FIELDS = 'input, select, textarea';
const ANNOUNCE_AFTER = 500; // ms, so it doesn't talk over the field focus moves to
const RESEND_AFTER = 4000; // ms, so a send that was stopped can be tried again

/** @typedef {HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement} Field */

/**
 * The message element for a field, if it has one.
 * @param {Field} field
 * @returns {HTMLElement | null}
 */
const errorFor = (field) => (field.id ? document.getElementById(`${field.id}-error`) : null);

/**
 * Marks a field valid or invalid. Its message is only referenced while it shows:
 * screen readers read aria-describedby text even when it's hidden.
 * @param {Field} field
 * @param {boolean} invalid
 * @returns {void}
 */
function mark(field, invalid) {
  field.setAttribute('aria-invalid', String(invalid));
  const error = errorFor(field);
  if (invalid && error) field.setAttribute('aria-describedby', error.id);
  else field.removeAttribute('aria-describedby');
}

/**
 * Adds accessible errors to `form` until `signal` aborts.
 * @param {HTMLFormElement} form
 * @param {{ signal?: AbortSignal }} [options]
 * @returns {void}
 */
export function enhanceFormErrors(form, { signal } = {}) {
  const fields = /** @type {Field[]} */ (Array.from(form.querySelectorAll(FIELDS))).filter(errorFor);
  const status = document.createElement('p');
  status.className = 'sr-only';
  status.setAttribute('aria-live', 'polite');
  form.append(status);

  let timer = 0;
  let sending = false;

  /** @param {string} text @returns {void} */
  const announce = (text) => {
    clearTimeout(timer);
    status.textContent = '';
    if (text) timer = window.setTimeout(() => { status.textContent = text; }, ANNOUNCE_AFTER);
  };

  for (const field of fields) {
    mark(field, false);

    field.addEventListener('blur', () => {
      const invalid = field.matches(':user-invalid');
      const isNew = invalid && field.getAttribute('aria-invalid') !== 'true';
      mark(field, invalid);
      if (isNew) announce(errorFor(field)?.textContent ?? '');
    }, { signal });

    // While typing, only ever clear an error.
    field.addEventListener('input', () => {
      if (field.getAttribute('aria-invalid') !== 'true' || !field.validity.valid) return;
      mark(field, false);
      announce('');
    }, { signal });

    // Fires on every failing field when someone tries to send. Cancelling it drops
    // the browser's popup, which repeats our message, and its focus move with it.
    // Focus reads the message out, so there is nothing to announce.
    field.addEventListener('invalid', (event) => {
      event.preventDefault();
      mark(field, true);
      if (field === fields.find((f) => !f.validity.valid)) {
        announce('');
        field.focus();
      }
    }, { signal });
  }

  // "submit" fires only once every field is valid.
  form.addEventListener('submit', (event) => {
    if (sending) {
      event.preventDefault();
      event.stopPropagation(); // or analytics counts it again
      return;
    }
    sending = true;
    window.setTimeout(() => { sending = false; }, RESEND_AFTER);
  }, { signal });
}
