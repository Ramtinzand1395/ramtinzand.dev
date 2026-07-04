import { useEffect, useState } from 'react';

type MousePosition = {
  x: number;
  y: number;
};

export const useMouseGlow = () => {
  const [position, setPosition] = useState<MousePosition>({ x: 50, y: 50 });

  useEffect(() => {
    const handleMove = (event: MouseEvent) => {
      setPosition({
        x: (event.clientX / window.innerWidth) * 100,
        y: (event.clientY / window.innerHeight) * 100,
      });
    };

    window.addEventListener('mousemove', handleMove);
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  return position;
};
