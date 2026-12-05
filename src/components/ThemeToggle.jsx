import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

function currentTheme() {
  if (typeof document === 'undefined') return 'light';
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

export default function ThemeToggle({ className = '' }) {
  const [theme, setTheme] = useState(currentTheme);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#12110F' : '#F5F0E6');
    try {
      localStorage.setItem('apa-theme', theme);
    } catch {
      /* private mode: theme just won't persist */
    }
  }, [theme]);

  const next = theme === 'dark' ? 'light' : 'dark';

  return (
    <button
      type="button"
      onClick={() => setTheme(next)}
      className={`w-10 h-10 inline-flex items-center justify-center rounded-full border border-line text-muted hover:text-ink hover:border-ink transition-colors ${className}`}
      aria-label={`Switch to ${next} mode`}
      title={`Switch to ${next} mode`}>
      {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
    </button>
  );
}
