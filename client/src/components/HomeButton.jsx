import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export default function HomeButton() {
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 400);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  const onHomePage = pathname === '/';

  // On the home page, show only after scrolling down
  if (onHomePage && !scrolled) return null;

  const goHome = () => {
    if (!onHomePage) navigate('/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      className="btn btn--primary"
      onClick={goHome}
      style={{ position: 'fixed', right: 24, bottom: 24, zIndex: 200 }}
    >
      {onHomePage ? '↑ Top' : '⌂ Home'}
    </button>
  );
}