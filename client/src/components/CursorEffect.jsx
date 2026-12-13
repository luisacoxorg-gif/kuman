import { useEffect } from 'react';

const COLORS = ['#ff3d9a', '#8b5cf6', '#22d3ee', '#ffb020'];

export default function CursorEffect() {
  useEffect(() => {
    // Skip on phones and when "reduce motion" is on
    if (!window.matchMedia('(pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ring = document.createElement('div');
    ring.style.cssText =
      'position:fixed;left:0;top:0;width:36px;height:36px;border-radius:50%;' +
      'border:2px solid #22d3ee;box-shadow:0 0 18px #22d3ee,inset 0 0 12px #ff3d9a;' +
      'pointer-events:none;z-index:9999;opacity:0;transition:width .2s,height .2s,border-color .2s;';
    document.body.appendChild(ring);

    let x = 0, y = 0, ringX = 0, ringY = 0, last = 0, frame;

    const move = (e) => {
      x = e.clientX;
      y = e.clientY;
      ring.style.opacity = '1';

      const big = e.target.closest('a, button');
      ring.style.width = ring.style.height = big ? '60px' : '36px';
      ring.style.borderColor = big ? '#ff3d9a' : '#22d3ee';

      if (Date.now() - last < 40) return;
      last = Date.now();

      const dot = document.createElement('span');
      const color = COLORS[Math.floor(Math.random() * COLORS.length)];
      dot.style.cssText =
        `position:fixed;left:${x}px;top:${y}px;width:8px;height:8px;border-radius:50%;` +
        `background:${color};box-shadow:0 0 10px ${color};pointer-events:none;z-index:9998;`;
      document.body.appendChild(dot);
      dot.animate(
        [
          { transform: 'translate(-50%, -50%) scale(1)', opacity: 1 },
          { transform: `translate(${Math.random() * 40 - 20}px, 30px) scale(0)`, opacity: 0 },
        ],
        { duration: 700, easing: 'ease-out' }
      ).onfinish = () => dot.remove();
    };

    const follow = () => {
      ringX += (x - ringX) * 0.18;
      ringY += (y - ringY) * 0.18;
      ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
      frame = requestAnimationFrame(follow);
    };

    window.addEventListener('mousemove', move);
    follow();

    return () => {
      window.removeEventListener('mousemove', move);
      cancelAnimationFrame(frame);
      ring.remove();
    };
  }, []);

  return null;
}




// import { useEffect } from 'react';

// // Choose: 'stars', 'bubbles', 'fire' or 'comet'
// const STYLE = 'stars';

// const STYLES = {
//   stars:   { colors: ['#ff3d9a', '#ffb020', '#22d3ee'], move: () => [Math.random() * 60 - 30, 40] },
//   bubbles: { colors: ['#22d3ee', '#3b82f6', '#a5f3fc'], move: () => [Math.random() * 40 - 20, -70] },
//   fire:    { colors: ['#ff3b00', '#ff8a00', '#ffd000'], move: () => [Math.random() * 24 - 12, -50] },
//   comet:   { colors: ['#8b5cf6', '#ff3d9a'],            move: () => [0, 0] },
// };

// export default function CursorEffect() {
//   useEffect(() => {
//     // Skip on phones and when "reduce motion" is on
//     if (!window.matchMedia('(pointer: fine)').matches) return;
//     if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

//     const { colors, move } = STYLES[STYLE];
//     let last = 0;

//     const onMove = (e) => {
//       if (Date.now() - last < 30) return;
//       last = Date.now();

//       const color = colors[Math.floor(Math.random() * colors.length)];
//       const [dx, dy] = move();
//       const bit = document.createElement('span');
//       bit.style.cssText =
//         `position:fixed;left:${e.clientX}px;top:${e.clientY}px;pointer-events:none;z-index:9999;`;

//       if (STYLE === 'stars') {
//         bit.textContent = '★';
//         bit.style.cssText += `color:${color};font-size:18px;text-shadow:0 0 10px ${color};`;
//       } else if (STYLE === 'bubbles') {
//         bit.style.cssText += `width:14px;height:14px;border-radius:50%;border:2px solid ${color};`;
//       } else {
//         bit.style.cssText +=
//           `width:12px;height:12px;border-radius:50%;background:${color};box-shadow:0 0 16px ${color};`;
//       }

//       document.body.appendChild(bit);
//       bit.animate(
//         [
//           { transform: 'translate(-50%, -50%) scale(1)', opacity: 1 },
//           { transform: `translate(${dx}px, ${dy}px) scale(0.2)`, opacity: 0 },
//         ],
//         { duration: 800, easing: 'ease-out' }
//       ).onfinish = () => bit.remove();
//     };

//     window.addEventListener('mousemove', onMove);
//     return () => window.removeEventListener('mousemove', onMove);
//   }, []);

//   return null;
// }