import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

const RouterContext = createContext();

const KNOWN_ANCHORS = ['services', 'process', 'insights', 'about'];

function normalizePath(rawPath) {
  let path = rawPath || '/';
  if (!path.startsWith('/')) path = '/' + path;
  if (path.length > 1 && path.endsWith('/')) {
    path = path.replace(/\/+$/, '');
  }
  return path;
}

function getRouteFromLocation() {
  const { pathname, hash } = window.location;

  // One-time seamless support for legacy hash URLs (e.g. /#/work or /#/insights/...)
  if (hash && hash.startsWith('#/')) {
    const legacyRaw = hash.slice(1);
    const [legacyPathRaw, legacyAnchor] = legacyRaw.split('#');
    const legacyPath = normalizePath(legacyPathRaw || '/');
    const cleanUrl = legacyAnchor ? `${legacyPath}#${legacyAnchor}` : legacyPath;
    window.history.replaceState({}, '', cleanUrl);
    return { path: legacyPath, anchor: legacyAnchor || null };
  }

  const cleanHash = hash ? hash.replace(/^#/, '') : null;

  // Handle legacy standalone anchors like /#services when pathname is '/'
  if (cleanHash && KNOWN_ANCHORS.includes(cleanHash)) {
    return { path: normalizePath(pathname), anchor: cleanHash };
  }

  return {
    path: normalizePath(pathname),
    anchor: cleanHash || null
  };
}

function scrollToAnchor(anchor) {
  if (!anchor) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  setTimeout(() => {
    const el = document.getElementById(anchor);
    if (el) {
      const navOffset = 84;
      const top = el.getBoundingClientRect().top + window.pageYOffset - navOffset;
      window.scrollTo({ top, behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, 100);
}

export function RouterProvider({ children }) {
  const [route, setRoute] = useState(() => getRouteFromLocation());
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  // Scroll to anchor on initial load if one was in the URL
  useEffect(() => {
    if (route.anchor) {
      scrollToAnchor(route.anchor);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    function handlePopState() {
      const newRoute = getRouteFromLocation();
      setRoute(newRoute);
      scrollToAnchor(newRoute.anchor);
    }

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((rawPath, anchor = null) => {
    const path = normalizePath(rawPath);
    const nextUrl = anchor ? `${path}#${anchor}` : path;

    if (window.location.pathname !== path || (window.location.hash.replace(/^#/, '') || null) !== (anchor || null)) {
      window.history.pushState({}, '', nextUrl);
    }

    setRoute({ path, anchor: anchor || null });
    setMobileDrawerOpen(false);
    scrollToAnchor(anchor);
  }, []);

  return (
    <RouterContext.Provider
      value={{
        currentPath: route.path,
        currentAnchor: route.anchor,
        navigate,
        mobileDrawerOpen,
        setMobileDrawerOpen
      }}
    >
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  return useContext(RouterContext);
}
