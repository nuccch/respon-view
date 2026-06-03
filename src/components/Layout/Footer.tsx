import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="py-4 px-6" style={{ backgroundColor: '#58a6ff',padding:'10px 0' }}>
      <div className="flex flex-col items-center justify-center gap-1.5 text-sm text-white/80">
        {/* 第一行：备案及版权信息 */}
        <div className="flex items-center gap-1">
          <span>© {new Date().getFullYear()}</span>
          <span className="text-white/70"><a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer">京ICP备2022020231号-1</a></span>
          <span className="text-white/70">All rights reserved</span>
        </div>

        {/* 第二行：浏览器支持信息 */}
        <div className="flex items-center gap-1">
          <span className="text-white/70">推荐使用 Chrome 90+、Firefox 88+、Safari 14+、Edge 90+ 浏览器访问</span>
        </div>
      </div>
    </footer>
  );
};
