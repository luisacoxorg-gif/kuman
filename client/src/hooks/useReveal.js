// import { useEffect } from 'react';

// // Fades elements in as they scroll into view. Also picks up elements added later (e.g. after API loads).
// const SELECTOR = '.section h2, .card, .stat, .timeline__item, .post-card';

// export default function useReveal() {
//   useEffect(() => {
//     const root = document.getElementById('root');
//     if (!root || !('IntersectionObserver' in window)) return;

//     const io = new IntersectionObserver(
//       (entries) =>
//         entries.forEach((e) => {
//           if (e.isIntersecting) {
//             e.target.classList.add('reveal--in');
//             io.unobserve(e.target);
//           }
//         }),
//       { threshold: 0.12 }
//     );

//     const scan = () =>
//       root.querySelectorAll(SELECTOR).forEach((el) => {
//         if (el.dataset.rv) return;
//         el.dataset.rv = '1';
//         el.classList.add('reveal');
//         io.observe(el);
//       });

//     scan();
//     const mo = new MutationObserver(scan);
//     mo.observe(root, { childList: true, subtree: true });

//     return () => {
//       io.disconnect();
//       mo.disconnect();
//     };
//   }, []);
// }
import { useEffect } from 'react';

// Fades elements in as they scroll into view. Also picks up elements added later (e.g. after API loads).
const SELECTOR = '.section h2, .card, .stat, .timeline__item, .post-card';

export default function useReveal() {
  useEffect(() => {
    const root = document.getElementById('root');
    if (!root || !('IntersectionObserver' in window)) return;

    // Tracked per effect run (not on the element), so React StrictMode's
    // double-run in development re-observes everything correctly.
    const seen = new WeakSet();

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('reveal--in');
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.1 }
    );

    const scan = () =>
      root.querySelectorAll(SELECTOR).forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        el.classList.add('reveal');
        io.observe(el);
      });

    scan();
    const mo = new MutationObserver(scan);
    mo.observe(root, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
}