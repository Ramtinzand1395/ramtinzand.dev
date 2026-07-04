import { useEffect, useState } from 'react';

export const useActiveSection = (ids: string[]) => {
  const [active, setActive] = useState(ids[0] ?? '');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.1 },
    );

    ids.forEach((id) => {
      const element = document.getElementById(id.replace('#', ''));
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [ids]);

  return active;
};
