import { useEffect } from 'react';
import { useAppSelector } from '@/store/hooks';

// Resolve theme mode and apply dark class to document root
export function useTheme() {
  const { mode } = useAppSelector((state) => state.theme);

  useEffect(() => {
    const root = document.documentElement;

    const applyTheme = () => {
      const isDark =
        mode === 'dark' ||
        (mode === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);

      root.classList.toggle('dark', isDark);
    };

    applyTheme();

    // Re-apply when system preference changes
    if (mode === 'system') {
      const media = window.matchMedia('(prefers-color-scheme: dark)');
      media.addEventListener('change', applyTheme);
      return () => media.removeEventListener('change', applyTheme);
    }
  }, [mode]);

  return { mode };
}
