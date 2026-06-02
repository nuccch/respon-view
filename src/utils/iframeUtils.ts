/**
 * iframe 工具函数
 */

/**
 * 获取 iframe 内容窗口
 */
export const getIframeContentWindow = (iframe: HTMLIFrameElement): Window | null => {
  try {
    return iframe.contentWindow;
  } catch (e) {
    console.warn('无法访问 iframe 内容窗口（可能存在跨域限制）:', e);
    return null;
  }
};

/**
 * 获取 iframe 内容文档
 */
export const getIframeContentDocument = (iframe: HTMLIFrameElement): Document | null => {
  const win = getIframeContentWindow(iframe);
  if (!win) return null;
  
  try {
    return win.document;
  } catch (e) {
    console.warn('无法访问 iframe 内容文档（跨域限制）:', e);
    return null;
  }
};

/**
 * 计算滚动百分比
 */
export const calculateScrollPercentage = (iframe: HTMLIFrameElement): number => {
  const doc = getIframeContentDocument(iframe);
  if (!doc) return 0;
  
  const scrollTop = doc.documentElement.scrollTop || doc.body.scrollTop;
  const scrollHeight = doc.documentElement.scrollHeight || doc.body.scrollHeight;
  const clientHeight = doc.documentElement.clientHeight || doc.body.clientHeight;
  
  if (scrollHeight - clientHeight === 0) return 0;
  return scrollTop / (scrollHeight - clientHeight);
};

/**
 * 设置 iframe 滚动位置
 */
export const setIframeScrollPosition = (iframe: HTMLIFrameElement, percentage: number): void => {
  const doc = getIframeContentDocument(iframe);
  if (!doc) return;
  
  const scrollHeight = doc.documentElement.scrollHeight || doc.body.scrollHeight;
  const clientHeight = doc.documentElement.clientHeight || doc.body.clientHeight;
  const scrollTop = percentage * (scrollHeight - clientHeight);
  
  doc.documentElement.scrollTop = scrollTop;
  doc.body.scrollTop = scrollTop;
};

/**
 * 注入点击事件监听器到 iframe
 */
export const injectClickListener = (
  iframe: HTMLIFrameElement,
  onClick: (href: string) => void
): void => {
  const win = getIframeContentWindow(iframe);
  if (!win) return;
  
  win.addEventListener('click', (event) => {
    const target = event.target as HTMLElement;
    const link = target.closest('a');
    
    if (link && link.href) {
      event.preventDefault();
      event.stopPropagation();
      onClick(link.href);
    }
  }, true);
};

/**
 * 注入键盘事件监听器到 iframe
 */
export const injectKeyboardListener = (
  iframe: HTMLIFrameElement,
  onKeyDown: (event: KeyboardEvent) => void
): void => {
  const win = getIframeContentWindow(iframe);
  if (!win) return;
  
  win.addEventListener('keydown', onKeyDown);
};

/**
 * 获取 iframe 标题
 */
export const getIframeTitle = (iframe: HTMLIFrameElement): string => {
  const doc = getIframeContentDocument(iframe);
  return doc?.title || '';
};

/**
 * 注入脚本覆盖 iframe 的 navigator.userAgent 并触发移动端重定向检测
 */
export const injectUserAgentOverride = (
  iframe: HTMLIFrameElement,
  userAgent: string
): void => {
  const win = getIframeContentWindow(iframe);
  if (!win) return;

  try {
    const isMobile = userAgent.includes('Mobile') || userAgent.includes('Android') || userAgent.includes('iPhone') || userAgent.includes('iPad');
    const platform = userAgent.includes('iPhone') ? 'iPhone' : userAgent.includes('Android') ? 'Android' : userAgent.includes('iPad') ? 'iPad' : 'MacIntel';
    const maxTouchPoints = isMobile ? 5 : 0;
    
    const script = `
      (function() {
        Object.defineProperty(navigator, 'userAgent', {
          get: function() { return '${userAgent.replace(/'/g, "\\'")}'; },
          configurable: true
        });
        Object.defineProperty(navigator, 'platform', {
          get: function() { return '${platform}'; },
          configurable: true
        });
        Object.defineProperty(navigator, 'maxTouchPoints', {
          get: function() { return ${maxTouchPoints}; },
          configurable: true
        });
        
        document.documentElement.classList.add('mobile');
      })();
    `;
    
    const scriptElement = win.document.createElement('script');
    scriptElement.textContent = script;
    win.document.head.appendChild(scriptElement);
  } catch (e) {
    console.warn('无法注入 User-Agent 覆盖脚本（跨域限制）:', e);
  }
};

/**
 * 根据设备类型转换为移动端 URL
 */
export const convertToMobileUrl = (url: string, userAgent: string): string => {
  if (!url) return url;
  
  const isMobile = userAgent.includes('Mobile') || userAgent.includes('Android') || userAgent.includes('iPhone') || userAgent.includes('iPad');
  if (!isMobile) return url;
  
  try {
    const parsedUrl = new URL(url);
    const hostname = parsedUrl.hostname;
    
    const mobileHostnameMap: Record<string, string> = {
      'www.baidu.com': 'm.baidu.com',
      'baidu.com': 'm.baidu.com',
      'www.google.com': 'm.google.com',
      'google.com': 'm.google.com',
      'www.yahoo.com': 'm.yahoo.com',
      'yahoo.com': 'm.yahoo.com',
      'www.bing.com': 'm.bing.com',
      'bing.com': 'm.bing.com',
      'www.twitter.com': 'mobile.twitter.com',
      'twitter.com': 'mobile.twitter.com',
      'www.facebook.com': 'm.facebook.com',
      'facebook.com': 'm.facebook.com',
      'www.youtube.com': 'm.youtube.com',
      'youtube.com': 'm.youtube.com',
      'www.taobao.com': 'm.taobao.com',
      'taobao.com': 'm.taobao.com',
      'www.jd.com': 'm.jd.com',
      'jd.com': 'm.jd.com',
      'www.qq.com': 'm.qq.com',
      'qq.com': 'm.qq.com',
      'www.sina.com.cn': 'm.sina.com.cn',
      'sina.com.cn': 'm.sina.com.cn',
      'www.sohu.com': 'm.sohu.com',
      'sohu.com': 'm.sohu.com',
      'www.netease.com': 'm.163.com',
      'netease.com': 'm.163.com',
    };
    
    const mobileHostname = mobileHostnameMap[hostname];
    if (mobileHostname) {
      parsedUrl.hostname = mobileHostname;
      return parsedUrl.toString();
    }
  } catch (e) {
    console.warn('URL 转换失败:', e);
  }
  
  return url;
};

/**
 * 检查 URL 是否为同源
 */
export const isSameOrigin = (url: string): boolean => {
  try {
    const parsed = new URL(url);
    return parsed.origin === window.location.origin;
  } catch {
    return false;
  }
};
