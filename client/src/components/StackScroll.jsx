import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function StackScroll() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (pathname !== '/') return;
    // Phones and tablets: skip the stacking effect, it makes scrolling slow
    if (window.matchMedia('(max-width: 800px), (pointer: coarse)').matches) return;

    const getPages = () => [...document.querySelectorAll('.hero, .section')];
    const headerHeight = () => document.querySelector('.nav')?.offsetHeight || 70;

    const onScroll = () => {
      const pages = getPages();
      pages.forEach((page, i) => {
        const next = pages[i + 1];
        const top = next ? next.getBoundingClientRect().top : window.innerHeight;
        const cover = Math.min(1, Math.max(0, 1 - top / window.innerHeight));
        page.style.setProperty('--cover', cover.toFixed(3));
      });
    };

    const update = () => {
      getPages().forEach((page) => {
        page.classList.add('stack');
        const stopAt = page.classList.contains('hero') ? 0 : headerHeight();
        page.style.top = `${Math.min(stopAt, window.innerHeight - page.offsetHeight)}px`;
      });
      onScroll();
    };

    const onClick = (e) => {
      const link = e.target.closest('a[href*="#"]');
      if (!link) return;
      const target = document.getElementById(link.getAttribute('href').split('#')[1]);
      if (!target) return;
      e.preventDefault();
      e.stopPropagation();
      getPages().forEach((p) => p.classList.remove('stack'));
      const y = target.getBoundingClientRect().top + window.scrollY;
      update();
      window.scrollTo({ top: y - headerHeight(), behavior: 'smooth' });
    };

    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', update);
    document.addEventListener('click', onClick, true);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', update);
      document.removeEventListener('click', onClick, true);
    };
  }, [pathname]);

  return null;
}
