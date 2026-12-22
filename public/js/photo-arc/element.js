// <photo-arc>: an endless strip of photos, or of quote cards, that swells toward you as it moves.
// Light DOM, framework-free. A native port of the "Arc Gallery" React component.
//
// It wraps a server-rendered list of <figure>s and draws them on a WebGL2 canvas.
// Drag, swipe, scroll sideways or use the buttons to move it; scrolling the page
// nudges it along too, but a vertical scroll is never captured. The faster it
// goes, the more the middle photo swells and the colours split; at rest it is flat.
//
// The list stays as it is (a sideways scroller, with the same buttons) when the
// visitor prefers reduced motion or WebGL2 is missing or lost.
// Nothing is loaded or drawn until the strip is near the screen.
//
// An item with a <blockquote> in place of an <img> becomes a quote card, painted
// from its text and the --card and --ring colours on its <li>.

const RATIO = 1.5; // picture width / height
const RADIUS = 10; // px, matches --radius-lg
const CURVE = 1; // how far it swells at speed; 0 keeps it flat
const SPLIT = 1; // how far the colours split at speed
const PARALLAX = 1; // how far photos drift inside their frames
const PAGE_SCROLL = 0.35; // strip travel per pixel of page scroll
const GRID_X = 48;
const GRID_Y = 6;

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

const VERT = `#version 300 es
in vec2 aPos;
uniform vec2 uView, uCenter, uSize;
uniform float uBend, uDist, uReveal;
out vec2 vUv;
out float vBack;
void main() {
  // The panel in screen pixels from the middle, y down. While it reveals it rises into place.
  vec2 p = uCenter + aPos * uSize + vec2(0.0, (1.0 - uReveal) * uSize.y * 0.22);
  // A soft bump in the middle of the screen; the rest of the strip sinks back a little.
  float nx = p.x / (uView.x * 0.5);
  float g = exp(-pow(nx / 0.5, 2.0));
  float z = uBend * uDist * (0.2 * g - 0.1);
  float s = uDist / (uDist - z);
  gl_Position = vec4(p.x * s / (uView.x * 0.5), -p.y * s / (uView.y * 0.5), 0.0, 1.0);
  vUv = aPos + 0.5;
  vBack = clamp(-z / (uDist * 0.2), 0.0, 1.0);
}`;

const FRAG = `#version 300 es
precision highp float;
uniform sampler2D uText, uPhoto;
uniform vec2 uSize;
uniform vec4 uImg;
uniform float uRadius, uPhotoAspect, uZoom, uPar, uSplit, uReveal;
in vec2 vUv;
in float vBack;
out vec4 o;

// Cropped to fill its frame with a little room to spare, slid sideways by the parallax.
vec2 photoUv(vec2 local) {
  float rect = uImg.z / uImg.w;
  vec2 fit = rect > uPhotoAspect ? vec2(1.0, uPhotoAspect / rect) : vec2(rect / uPhotoAspect, 1.0);
  fit /= uZoom;
  return (local - 0.5) * fit + 0.5 + vec2(uPar * (1.0 - fit.x) * 0.5, 0.0);
}

void main() {
  // The reveal wipes the panel in from the bottom up, with a soft edge.
  float edge = 1.0 - uReveal * 1.12;
  float shown = smoothstep(edge - 0.06, edge + 0.06, vUv.y);
  if (shown <= 0.0) discard;
  vec2 split = vec2(uSplit, 0.0);

  vec4 tc = texture(uText, vUv);
  vec4 text = vec4(texture(uText, vUv + split).r, tc.g, texture(uText, vUv - split).b, tc.a);
  text.a = max(text.a, max(text.r, text.b));

  vec2 px = vUv * uSize;
  vec2 hs = uImg.zw * 0.5;
  vec2 q = abs(px - (uImg.xy + hs)) - hs + uRadius;
  float d = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - uRadius;
  float inside = 1.0 - smoothstep(-0.75, 0.75, d);
  vec2 puv = photoUv((px - uImg.xy) / uImg.zw);
  vec3 photo = vec3(texture(uPhoto, puv + split * 1.4).r, texture(uPhoto, puv).g, texture(uPhoto, puv - split * 1.4).b);

  vec4 col = vec4(photo, 1.0) * inside + text * (1.0 - inside);
  col.rgb *= 1.0 - vBack * 0.3; // the far sides fall a little into shade
  o = col * shown;
}`;

/** Builds the program and one finely divided plane that every panel shares. */
function createScene(gl) {
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;

  const points = [];
  const index = [];
  for (let j = 0; j <= GRID_Y; j++) {
    for (let i = 0; i <= GRID_X; i++) {
      points.push(i / GRID_X - 0.5, j / GRID_Y - 0.5);
      if (i === GRID_X || j === GRID_Y) continue;
      const a = j * (GRID_X + 1) + i;
      const below = a + GRID_X + 1;
      index.push(a, a + 1, below, a + 1, below + 1, below);
    }
  }
  gl.bindVertexArray(gl.createVertexArray());
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(points), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, 'aPos');
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(index), gl.STATIC_DRAW);

  gl.useProgram(program);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.clearColor(0, 0, 0, 0);
  const uniforms = {};
  for (let i = 0; i < gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS); i++) {
    const { name } = gl.getActiveUniform(program, i);
    uniforms[name] = gl.getUniformLocation(program, name);
  }
  gl.uniform1i(uniforms.uText, 0);
  gl.uniform1i(uniforms.uPhoto, 1);
  return { uniforms, count: index.length };
}

function fillTexture(gl, texture, source, { premultiply, mipmap }) {
  gl.bindTexture(gl.TEXTURE_2D, texture);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, premultiply);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
  if (mipmap) gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mipmap ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
}

/** Breaks text into lines no wider than `width` in the context's current font. */
function wrapText(g, text, width) {
  const lines = [];
  let line = '';
  for (const word of text.split(/\s+/)) {
    const next = line ? `${line} ${word}` : word;
    if (line && g.measureText(next).width > width) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  return [...lines, line];
}

export class PhotoArc extends HTMLElement {
  /** @type {AbortController | null} */ #abort = null;
  /** Moves the strip by whole photos; replaced once the canvas is live. */
  #step = (direction) => this.#scrollList(direction);

  connectedCallback() {
    this.#abort = new AbortController();
    const { signal } = this.#abort;
    const controls = this.querySelector('.photo-arc__controls');
    if (controls) {
      controls.hidden = false;
      controls.addEventListener('click', (event) => {
        const button = event.target.closest('[data-step]');
        if (button) this.#step(Number(button.dataset.step));
      }, { signal });
    }
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const near = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      near.disconnect();
      this.#start(signal);
    }, { rootMargin: '600px' });
    near.observe(this);
    signal.addEventListener('abort', () => near.disconnect());
  }

  disconnectedCallback() {
    this.#abort?.abort();
  }

  #scrollList(direction) {
    const list = this.querySelector('.photo-arc__list');
    const item = list?.querySelector('li');
    if (!item) return;
    const gap = parseFloat(getComputedStyle(list).columnGap) || 0;
    list.scrollBy({ left: direction * (item.offsetWidth + gap) });
  }

  /** @param {AbortSignal} signal */
  async #start(signal) {
    const stage = this.querySelector('.photo-arc__stage');
    const status = this.querySelector('[data-status]');
    const items = [...this.querySelectorAll('.photo-arc__list li')].map((li) => ({
      li,
      image: li.querySelector('img'),
      quote: li.querySelector('blockquote')?.textContent.trim(),
      title: li.querySelector('strong').textContent,
      caption: li.querySelector('span').textContent,
    }));
    const canvas = document.createElement('canvas');
    canvas.setAttribute('aria-hidden', 'true');
    const gl = items.length ? canvas.getContext('webgl2', { premultipliedAlpha: true, antialias: true }) : null;
    const scene = gl && createScene(gl);
    if (!scene) return;

    const style = getComputedStyle(stage);
    const family = style.fontFamily;
    const ink = { title: style.getPropertyValue('--arc-title'), caption: style.getPropertyValue('--arc-caption') };

    // Swap over only once everything can be drawn, so nothing pops in half made.
    items.forEach(({ image }) => { if (image) image.loading = 'eager'; });
    await Promise.all([
      ...[600, 500, 425].map((weight) => document.fonts.load(`${weight} 20px ${family}`).catch(() => {})),
      ...items.map(({ image }) => image?.decode().catch(() => {})),
    ]);
    if (signal.aborted || gl.isContextLost()) return;
    const shown = items.filter(({ image, quote }) => quote || image?.naturalWidth);
    if (!shown.length) return;
    const quotes = shown.every(({ quote }) => quote);
    for (const item of shown) {
      item.photo = gl.createTexture();
      item.text = gl.createTexture();
      if (item.quote) continue; // painted to size in layout()
      item.aspect = item.image.naturalWidth / item.image.naturalHeight;
      fillTexture(gl, item.photo, item.image, { premultiply: false, mipmap: true });
    }

    const cursor = document.createElement('div');
    cursor.className = 'photo-arc__cursor';
    cursor.setAttribute('aria-hidden', 'true');
    cursor.textContent = 'Drag';
    stage.append(canvas, cursor);
    this.setAttribute('data-live', '');
    const list = this.querySelector('.photo-arc__list');
    list.removeAttribute('tabindex'); // nothing to scroll any more

    const { uniforms: U, count } = scene;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let gap = 0;
    let size = { w: 1, h: 1, img: 1, top: 0, name: 0, cap: 0 };

    const paintText = ({ title, caption, text }) => {
      const sheet = document.createElement('canvas');
      sheet.width = Math.round(size.w * dpr);
      sheet.height = Math.round(size.h * dpr);
      const g = sheet.getContext('2d');
      g.scale(dpr, dpr);
      g.textBaseline = 'top';
      g.font = `600 ${size.name}px ${family}`;
      g.fillStyle = ink.title;
      g.fillText(title, 0, 0);
      g.font = `425 ${size.cap}px ${family}`;
      g.fillStyle = ink.caption;
      let line = '';
      let y = size.top + size.img + size.cap * 0.9;
      for (const word of caption.split(' ')) {
        const next = line ? `${line} ${word}` : word;
        if (line && g.measureText(next).width > size.w * 0.92) {
          g.fillText(line, 0, y);
          line = word;
          y += size.cap * 1.35;
        } else line = next;
      }
      g.fillText(line, 0, y);
      fillTexture(gl, text, sheet, { premultiply: true, mipmap: false });
    };

    // A quote card fills its panel, so it has no title or caption outside the frame.
    const paintQuote = (item) => {
      const { w, img: h } = size;
      const sheet = document.createElement('canvas');
      sheet.width = Math.round(w * dpr);
      sheet.height = Math.round(h * dpr);
      const g = sheet.getContext('2d');
      const colors = getComputedStyle(item.li);
      const pad = w * 0.08;
      g.scale(dpr, dpr);
      g.fillStyle = colors.getPropertyValue('--card');
      g.fillRect(0, 0, w, h);
      // Rings in the bottom corner, as on the project covers (and in _photo-arc.scss).
      g.strokeStyle = colors.getPropertyValue('--ring');
      g.lineWidth = w * 0.02;
      for (let r = 0.03; r < 0.22; r += 0.04) {
        g.beginPath();
        g.arc(w, h, w * r, 0, Math.PI * 2);
        g.stroke();
      }
      g.fillStyle = colors.color;
      g.textBaseline = 'alphabetic';
      const name = Math.max(w * 0.036, 16);
      const role = Math.max(w * 0.03, 14);
      g.font = `425 ${role}px ${family}`;
      const roles = wrapText(g, item.caption, w * 0.63); // clear of the rings
      const foot = roles.length * role * 1.35;
      const room = h - pad * 2.4 - name - foot;
      let type = Math.max(w * (h > w * 0.9 ? 0.078 : 0.062), 19);
      let lines;
      do { // a long quote steps down until it fits
        g.font = `500 ${type}px ${family}`;
        lines = wrapText(g, item.quote, w - pad * 2);
      } while (lines.length * type * 1.25 > room && (type -= 1) > 14);
      const hang = g.measureText('“').width; // the opening mark sits outside the text edge
      lines.forEach((line, i) => g.fillText(line, i ? pad : pad - hang, pad + type * (0.8 + i * 1.25)));
      g.font = `600 ${name}px ${family}`;
      g.fillText(item.title, pad, h - pad - foot);
      g.font = `425 ${role}px ${family}`;
      roles.forEach((line, i) => g.fillText(line, pad, h - pad - (roles.length - 1 - i) * role * 1.35));
      item.aspect = w / h;
      fillTexture(gl, item.photo, sheet, { premultiply: false, mipmap: false });
      fillTexture(gl, item.text, document.createElement('canvas'), { premultiply: true, mipmap: false });
    };

    const layout = () => {
      width = stage.clientWidth;
      height = stage.clientHeight;
      if (!width || !height) return;
      dpr = Math.min(2, devicePixelRatio || 1);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      // One large photo on phones and upright tablets, a row on wider screens.
      const share = width < 640 ? 0.8 : width < 1024 && innerHeight > width ? 0.64 : 0.36;
      if (quotes) {
        const ratio = width < 640 ? 1 : RATIO;
        const w = Math.round(Math.min(width * share, 620, height * 0.86 * ratio));
        size = { w, h: w / ratio, img: w / ratio, top: 0, name: 0, cap: 0 };
        gap = width < 640 ? 14 : 22;
        shown.forEach(paintQuote);
        return;
      }
      // Photo, title above and up to two caption lines below, with room to swell.
      const tallest = (height * 0.86 - 60) * RATIO;
      const w = Math.round(Math.min(width * share, 620, tallest));
      const name = Math.max(w * 0.044, 17);
      const cap = Math.max(w * 0.033, 15);
      const top = name * 1.7;
      const img = w / RATIO;
      size = { w, h: top + img + cap * 3.7, img, top, name, cap };
      gap = width < 640 ? 14 : 22;
      shown.forEach(paintText);
    };

    let frameId = 0;
    let running = false;
    let visible = true;
    let then = 0;
    let born = 0;
    const pos = { x: 0, v: 0 }; // where the strip is, in photos, on a soft spring
    const bend = { x: 0, v: 0 }; // the swell follows the speed on its own spring
    const drag = { goal: 0, throw: 0, down: false, id: -1, x: 0, t: 0, v: 0 };
    const pointer = { x: 0, y: 0, tx: 0, ty: 0, scale: 0, inside: false };

    const frame = (now) => {
      const dt = clamp((now - then) / 1000, 0, 0.05);
      then = now;
      const stride = size.w + gap;
      if (!drag.down) {
        drag.goal += drag.throw * dt;
        drag.throw *= Math.exp(-dt * 2.2);
      }
      const steps = Math.ceil(dt / 0.008);
      for (let i = 0; i < steps; i++) {
        const h = dt / steps;
        pos.v += (34 * (drag.goal - pos.x) - 2 * Math.sqrt(34) * 0.95 * pos.v) * h;
        pos.x += pos.v * h;
        const target = Math.min(1.4, Math.abs(pos.v) * 0.55) * CURVE;
        bend.v += (28 * (target - bend.x) - 2 * Math.sqrt(28) * 0.8 * bend.v) * h;
        bend.x += bend.v * h;
      }

      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform2f(U.uView, width, height);
      gl.uniform2f(U.uSize, size.w, size.h);
      gl.uniform1f(U.uBend, bend.x);
      gl.uniform1f(U.uDist, Math.max(900, width * 1.1));
      gl.uniform1f(U.uSplit, clamp(pos.v * 0.0022, -0.008, 0.008) * SPLIT);
      gl.uniform4f(U.uImg, 0, size.top, size.w, size.img);
      gl.uniform1f(U.uRadius, RADIUS);
      gl.uniform1f(U.uZoom, quotes ? 1 : 1.1); // spare photo for the parallax; a card shows whole

      // The strip loops: each photo is drawn wherever its turn falls on screen,
      // so even a short list fills the width.
      const age = (performance.now() - born) / 1000;
      const base = Math.floor(pos.x);
      const reach = Math.ceil((width / 2 + size.w) / stride) + 1;
      let hovered = false;
      for (let k = base - reach; k <= base + reach; k++) {
        const x = (k - pos.x) * stride;
        if (Math.abs(x) > width / 2 + size.w) continue;
        const t = clamp((age - ((x + width / 2) / width) * 0.45) / 1.1);
        if (!t) continue;
        const item = shown[((k % shown.length) + shown.length) % shown.length];
        gl.uniform1f(U.uReveal, 1 - (1 - t) ** 3);
        gl.uniform1f(U.uPar, clamp(x / (width * 0.5), -1, 1) * PARALLAX);
        gl.uniform1f(U.uPhotoAspect, item.aspect);
        gl.uniform2f(U.uCenter, x, 0);
        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, item.photo);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, item.text);
        gl.drawElements(gl.TRIANGLES, count, gl.UNSIGNED_SHORT, 0);
        const top = size.top - size.h / 2;
        if (Math.abs(pointer.tx - x) < size.w / 2 && pointer.ty > top && pointer.ty < top + size.img) hovered = true;
      }

      // The badge eases after the mouse and grows in over a photo.
      const goal = hovered && pointer.inside && !drag.down ? 1 : 0;
      const ease = 1 - Math.exp(-dt * 10);
      pointer.x += (pointer.tx - pointer.x) * ease;
      pointer.y += (pointer.ty - pointer.y) * ease;
      pointer.scale += (goal - pointer.scale) * ease;
      cursor.style.transform = `translate(${(width / 2 + pointer.x).toFixed(1)}px, ${(height / 2 + pointer.y).toFixed(1)}px) translate(-50%, -50%) scale(${pointer.scale.toFixed(3)})`;

      // Rest once everything has settled, or when off screen; any input wakes it.
      const moving = age < 2 || drag.down || Math.abs(drag.throw) > 1e-3
        || Math.abs(drag.goal - pos.x) > 1e-4 || Math.abs(pos.v) > 1e-3
        || Math.abs(bend.x) > 1e-3 || Math.abs(bend.v) > 1e-3
        || Math.abs(goal - pointer.scale) > 1e-3
        || Math.abs(pointer.tx - pointer.x) + Math.abs(pointer.ty - pointer.y) > 0.3;
      running = visible && moving;
      if (running) frameId = requestAnimationFrame(frame);
    };
    const wake = () => {
      if (running || !visible) return;
      running = true;
      then = performance.now();
      frameId = requestAnimationFrame(frame);
    };

    this.#step = (direction) => {
      drag.throw = 0;
      drag.goal = Math.round(drag.goal) + direction;
      const item = shown[((drag.goal % shown.length) + shown.length) % shown.length];
      status.textContent = item.quote ? `${item.quote} ${item.title}, ${item.caption}` : `${item.title}. ${item.caption}`;
      wake();
    };

    const on = (target, type, handler, options) => target.addEventListener(type, handler, { signal, ...options });
    const track = (event) => {
      if (event.pointerType === 'touch') return;
      const box = stage.getBoundingClientRect();
      pointer.tx = event.clientX - box.left - box.width / 2;
      pointer.ty = event.clientY - box.top - box.height / 2;
      if (!pointer.inside) {
        pointer.x = pointer.tx;
        pointer.y = pointer.ty;
      }
      pointer.inside = true;
      wake();
    };
    on(stage, 'pointermove', (event) => {
      track(event);
      if (!drag.down || event.pointerId !== drag.id) return;
      const now = performance.now();
      const moved = -(event.clientX - drag.x) / (size.w + gap);
      drag.goal += moved;
      drag.v += (moved / Math.max(0.008, (now - drag.t) / 1000) - drag.v) * 0.35;
      drag.x = event.clientX;
      drag.t = now;
    });
    on(stage, 'pointerleave', () => { pointer.inside = false; wake(); });
    on(stage, 'pointerdown', (event) => {
      if (event.button !== 0) return;
      stage.setPointerCapture(event.pointerId);
      Object.assign(drag, { down: true, id: event.pointerId, x: event.clientX, t: performance.now(), v: 0, throw: 0 });
      wake();
    });
    const release = (event) => {
      if (!drag.down || event.pointerId !== drag.id) return;
      drag.down = false;
      // A pause before letting go means "stop here", not "throw".
      drag.throw = performance.now() - drag.t > 80 ? 0 : clamp(drag.v, -6, 6);
      wake();
    };
    on(stage, 'pointerup', release);
    on(stage, 'pointercancel', release);

    // Sideways wheel or trackpad moves the strip. Vertical scrolling belongs to
    // the page, which carries the strip along a little as it passes.
    on(stage, 'wheel', (event) => {
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      event.preventDefault();
      drag.throw = 0;
      drag.goal += (event.deltaX * (event.deltaMode === 1 ? 16 : 1) * 0.9) / (size.w + gap);
      wake();
    }, { passive: false });
    let scrolled = scrollY;
    on(window, 'scroll', () => {
      const moved = scrollY - scrolled;
      scrolled = scrollY;
      if (!visible || drag.down) return;
      drag.goal += (moved * PAGE_SCROLL) / (size.w + gap);
      wake();
    }, { passive: true });

    layout();
    visible = false;
    const seen = new IntersectionObserver((entries) => {
      // A quick jump can queue "off screen" and "on screen" together; the last one is current.
      visible = entries.at(-1).isIntersecting;
      if (visible && !born) born = performance.now(); // reveal when first seen
      wake();
    }, { threshold: 0.05 });
    seen.observe(stage);
    let resizeTimer = 0;
    const resized = new ResizeObserver(() => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (stage.clientWidth === width && stage.clientHeight === height) return;
        layout();
        wake();
      }, 80);
    });
    resized.observe(stage);

    const stop = () => {
      cancelAnimationFrame(frameId);
      clearTimeout(resizeTimer);
      seen.disconnect();
      resized.disconnect();
      visible = false;
      canvas.remove();
      cursor.remove();
      this.removeAttribute('data-live');
      list.tabIndex = 0;
      this.#step = (direction) => this.#scrollList(direction);
    };
    signal.addEventListener('abort', stop);
    // The GPU can drop the context at any time; the list takes over again.
    on(canvas, 'webglcontextlost', stop);
  }
}

/** Registers <photo-arc> once. @returns {void} */
export function definePhotoArc() {
  if (!customElements.get('photo-arc')) customElements.define('photo-arc', PhotoArc);
}
