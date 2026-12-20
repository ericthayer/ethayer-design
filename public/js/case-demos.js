/** Play silent walkthroughs only while visible. Respect manual pause. */
export function observeDemos(root = document) {
  if (!('IntersectionObserver' in window)) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const demos = root.querySelectorAll('.case-study__plate video');
  for (const video of demos) {
    let visible = false;
    let pausedByViewer = false;
    let stopping = false;
    const stop = () => {
      if (!video.paused) {
        stopping = true;
        video.pause();
      }
    };
    function sync() {
      if (!visible || document.hidden) stop();
      else if (!reduce.matches && !pausedByViewer && !navigator.connection?.saveData) {
        video.play().catch(() => {}); // Native controls remain available.
      }
    }
    video.addEventListener('pause', () => {
      if (!stopping) pausedByViewer = true;
      stopping = false;
    });
    video.addEventListener('play', () => { pausedByViewer = false; });
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= .4;
      sync();
    }, { threshold: [0, .4] });
    observer.observe(video);
    document.addEventListener('visibilitychange', sync);
    reduce.addEventListener('change', () => reduce.matches ? stop() : sync());
  }
}
observeDemos();
