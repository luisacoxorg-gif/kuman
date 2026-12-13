import { useEffect, useState } from 'react';

// Typing effect. Optional: use it inside Hero.jsx, for example:
//   <p className="hero__roles">I am a <Typing words={['MERN Developer', 'React Developer', 'Problem Solver']} /></p>
export default function Typing({ words = [], speed = 80, pause = 1400 }) {
  const [text, setText] = useState('');
  const [index, setIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (!words.length) return;
    const word = words[index % words.length];
    let timer;

    if (!deleting && text === word) {
      timer = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === '') {
      setDeleting(false);
      setIndex((i) => i + 1);
    } else {
      timer = setTimeout(
        () => setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)),
        deleting ? speed / 2 : speed
      );
    }
    return () => clearTimeout(timer);
  }, [text, deleting, index, speed, pause, words.length]); // eslint-disable-line react-hooks/exhaustive-deps

  return <span className="typing">{text}</span>;
}
