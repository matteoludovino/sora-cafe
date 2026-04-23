'use client';

import { useState, useEffect } from 'react';

export function useTheme() {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('sora-cafe-theme');
    if (stored === 'dark') {
      setIsDark(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  const toggleTheme = () => {
    setIsDark((prev) => {
      const next = !prev;
      if (next) {
        document.documentElement.classList.add('dark');
        localStorage.setItem('sora-cafe-theme', 'dark');
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('sora-cafe-theme', 'light');
      }
      return next;
    });
  };

  return { isDark, toggleTheme };
}
