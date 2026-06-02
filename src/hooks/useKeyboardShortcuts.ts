import { useEffect, useCallback } from 'react';
import { useApp } from '@/context/AppContext';

export const useKeyboardShortcuts = (addressBarRef: React.RefObject<HTMLInputElement | null>) => {
  const { goBack, goForward, canGoBack, canGoForward, setShowBreakpoints, showBreakpoints } = useApp();

  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    // Ctrl/Cmd + L 聚焦地址栏
    if ((event.ctrlKey || event.metaKey) && event.key === 'l') {
      event.preventDefault();
      addressBarRef.current?.focus();
      addressBarRef.current?.select();
      return;
    }

    // 回车键聚焦地址栏（没有聚焦在输入框时）
    if (event.key === 'Enter' && document.activeElement?.tagName !== 'INPUT') {
      event.preventDefault();
      addressBarRef.current?.focus();
      return;
    }

    // Ctrl/Cmd + [ 后退
    if ((event.ctrlKey || event.metaKey) && event.key === '[') {
      event.preventDefault();
      if (canGoBack) {
        goBack();
      }
      return;
    }

    // Ctrl/Cmd + ] 前进
    if ((event.ctrlKey || event.metaKey) && event.key === ']') {
      event.preventDefault();
      if (canGoForward) {
        goForward();
      }
      return;
    }

    // Ctrl/Cmd + B 切换断点显示
    if ((event.ctrlKey || event.metaKey) && event.key === 'b') {
      event.preventDefault();
      setShowBreakpoints(!showBreakpoints);
      return;
    }
  }, [addressBarRef, goBack, goForward, canGoBack, canGoForward, setShowBreakpoints, showBreakpoints]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);
};
