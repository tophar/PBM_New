import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { resolveRoute, type RouteMeta } from '../utils/router';

interface RouterContextValue {
  path: string;
  route: RouteMeta;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue | null>(null);

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [rawPath, setRawPath] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );

  const route = resolveRoute(rawPath);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (route.redirectedFrom && window.location.pathname !== route.canonicalPath) {
      window.history.replaceState({}, '', route.canonicalPath);
      setRawPath(route.canonicalPath);
    }
  }, [route.canonicalPath, route.redirectedFrom]);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.title = route.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) {
      desc.setAttribute('content', route.description);
    }
  }, [route.title, route.description]);

  useEffect(() => {
    const onPopState = () => {
      setRawPath(window.location.pathname);
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to: string) => {
    const resolved = resolveRoute(to);
    const target = resolved.canonicalPath;
    if (typeof window !== 'undefined') {
      if (window.location.pathname !== target) {
        window.history.pushState({}, '', target);
      }
      setRawPath(target);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  return (
    <RouterContext.Provider value={{ path: route.canonicalPath, route, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter(): RouterContextValue {
  const ctx = useContext(RouterContext);
  if (!ctx) {
    throw new Error('useRouter must be used inside RouterProvider');
  }
  return ctx;
}

interface LinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
  onNavigate?: () => void;
}

export function Link({ to, onClick, onNavigate, children, ...rest }: LinkProps) {
  const { navigate } = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(e);
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.altKey ||
      e.ctrlKey ||
      e.shiftKey ||
      rest.target === '_blank'
    ) {
      return;
    }
    e.preventDefault();
    navigate(to);
    if (onNavigate) onNavigate();
  };

  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
