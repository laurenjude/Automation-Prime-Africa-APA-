import { useEffect, useState } from 'react';
import { useInView } from '../hooks/useInView';

export default function AnimatedCounter({ target, suffix = '', duration = 2000 }) {
  const [count, setCount] = useState(0);
  const [ref, isInView] = useInView();

  useEffect(() => {
    if (!isInView) return;

    // Only pure numbers count up; values like "24/7" display as written
    const isNumeric = /^\d+$/.test(String(target));
    if (!isNumeric) {
      setCount(target);
      return;
    }

    const end = parseInt(target);
    const startTime = performance.now();

    const animate = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));
      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }, [isInView, target, duration]);

  const displayValue = /^\d+$/.test(String(target)) ? count : target;

  return (
    <span ref={ref} className="tabular-nums">
      {displayValue}{suffix}
    </span>
  );
}
