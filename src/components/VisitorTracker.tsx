import { useEffect, useRef, useState } from 'react';
import { useRouter } from './RouterContext';
import { trackPageview } from '../services/apiService';

export function VisitorTracker() {
  const { path } = useRouter();
  const [search, setSearch] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.search : ''
  );
  const lastUrlRef = useRef<string | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    setSearch(window.location.search);

    const onPopState = () => {
      setSearch(window.location.search);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, [path]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const currentUrl = window.location.href;
    if (lastUrlRef.current === currentUrl) return;
    lastUrlRef.current = currentUrl;

    const referrer =
      typeof document !== 'undefined' && document.referrer ? document.referrer : null;
    void trackPageview(currentUrl, referrer);
  }, [path, search]);

  return null;
}
