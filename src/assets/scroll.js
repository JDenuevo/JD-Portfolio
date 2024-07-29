// src/scroll.js

import Lenis from '@studio-freight/lenis';

export default function setupLenis() {
  const lenis = new Lenis({
    duration: 0.8, // Duration of the scroll animation
    easing: (t) => t * (2 - t), // Smooth easing function
    smoothWheel: true, // Smooth scrolling with the mouse wheel
    smoothTouch: true, // Smooth scrolling with touch devices
  });

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }

  requestAnimationFrame(raf);

  return lenis;
}
