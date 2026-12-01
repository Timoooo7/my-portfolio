// v-reveal: the element rises and fades in once, when it enters the screen.
// Optional delay in ms: v-reveal="120". With reduced motion, the CSS shows it at once.
let io;
const observer = () => io ??= new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
}, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });

export const reveal = {
  mounted(el, { value }) {
    el.classList.add('nz-reveal');
    if (value) el.style.transitionDelay = `${value}ms`;
    if (typeof IntersectionObserver === 'undefined') { el.classList.add('is-in'); return; }
    observer().observe(el);
  },
  unmounted(el) { io?.unobserve(el); },
};
