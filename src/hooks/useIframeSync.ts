import { useEffect, useRef, useCallback } from 'react';
import { getIframeContentWindow, calculateScrollPercentage, setIframeScrollPosition, injectClickListener } from '@/utils/iframeUtils';
import { useApp } from '@/context/AppContext';

interface UseIframeSyncProps {
  iframeRef: React.RefObject<HTMLIFrameElement | null>;
  deviceId: string;
}

export const useIframeSync = ({ iframeRef, deviceId }: UseIframeSyncProps) => {
  const { setCurrentUrl, addToHistory } = useApp();
  const syncScrollRef = useRef(true);

  const handleScroll = useCallback(() => {
    if (!syncScrollRef.current || !iframeRef.current) return;
    
    const percentage = calculateScrollPercentage(iframeRef.current);
    
    document.querySelectorAll('.device-iframe').forEach((iframe) => {
      const frame = iframe as HTMLIFrameElement;
      if (frame !== iframeRef.current) {
        setIframeScrollPosition(frame, percentage);
      }
    });
  }, [iframeRef]);

  const handleLinkClick = useCallback((href: string) => {
    setCurrentUrl(href);
    addToHistory(href);
  }, [setCurrentUrl, addToHistory]);

  useEffect(() => {
    const iframe = iframeRef.current;
    if (!iframe) return;

    const contentWindow = getIframeContentWindow(iframe);
    if (!contentWindow) {
      console.warn('无法访问 iframe 内容窗口，可能存在跨域限制');
      return;
    }

    try {
      contentWindow.addEventListener('scroll', handleScroll, true);
      injectClickListener(iframe, handleLinkClick);

      return () => {
        try {
          contentWindow.removeEventListener('scroll', handleScroll, true);
        } catch (e) {
          console.warn('无法移除 iframe 事件监听器（跨域限制）:', e);
        }
      };
    } catch (e) {
      console.warn('无法绑定 iframe 事件监听器（跨域限制）:', e);
      return;
    }
  }, [iframeRef, handleScroll, handleLinkClick, deviceId]);

  const enableScrollSync = useCallback(() => {
    syncScrollRef.current = true;
  }, []);

  const disableScrollSync = useCallback(() => {
    syncScrollRef.current = false;
  }, []);

  return {
    enableScrollSync,
    disableScrollSync,
  };
};
