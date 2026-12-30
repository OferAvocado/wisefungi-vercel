import { useEffect, useRef, useCallback } from 'react';

// Safe client-side UUID generator
function generateUUID() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0, v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
}

export function useAnalytics() {
  const activeIntervalRef = useRef(null);
  const currentPathRef = useRef(null);

  // Clear tracking interval on unmount
  useEffect(() => {
    return () => {
      if (activeIntervalRef.current) {
        clearInterval(activeIntervalRef.current);
      }
    };
  }, []);

  const trackPage = useCallback((customPath) => {
    // 1. Strict Exclusion: DO NOT TRACK if user is admin, if analytics is disabled for device, or if path is admin
    if (typeof window !== 'undefined') {
      const isAdminToken = !!localStorage.getItem('adminToken');
      const isAnalyticsDisabled = localStorage.getItem('disableAnalytics') === 'true';
      const isPathAdmin = window.location.pathname.includes('/admin');
      
      if (isAdminToken || isAnalyticsDisabled || isPathAdmin) {
        return; // Silent abort for admin / personal devices
      }
    }

    const currentPath = customPath || window.location.pathname;
    if (currentPath.includes('/admin')) return;
    
    // If we are already tracking this exact path, don't restart tracking
    if (currentPathRef.current === currentPath) return;
    currentPathRef.current = currentPath;

    // Clear any existing heartbeat interval
    if (activeIntervalRef.current) {
      clearInterval(activeIntervalRef.current);
      activeIntervalRef.current = null;
    }

    // Generate a new unique ID for this page view
    const pageViewId = generateUUID();
    let elapsedSeconds = 0;

    const sendTrack = (durationVal) => {
      try {
        fetch('/api/analytics_track', {
          method: 'POST',
          headers: { 
            'Content-Type': 'application/json',
            'X-Admin-Ignore': localStorage.getItem('adminToken') ? 'true' : 'false'
          },
          body: JSON.stringify({
            id: pageViewId,
            path: currentPath,
            duration: durationVal
          }),
          keepalive: true
        }).catch(() => {});
      } catch (err) {
        // Silent fail
      }
    };

    // Send initial page view pulse
    sendTrack(0);

    // Setup heartbeat interval to update duration every 10 seconds, only while the page is on screen
    activeIntervalRef.current = setInterval(() => {
      if (document.hidden) return;
      elapsedSeconds += 10;
      sendTrack(elapsedSeconds);
    }, 10000);

  }, []);

  return { trackPage };
}
