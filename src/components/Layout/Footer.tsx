import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="py-4 px-6" style={{ backgroundColor: '#58a6ff',padding:'10px 0' }}>
      <div className="flex flex-col items-center justify-center gap-1.5 text-sm text-white/80">
        {/* 第一行：版权信息 */}
        <div className="flex items-center gap-6">
          <span>© 2024 ResponView. All rights reserved.</span>
        </div>

        {/* 第二行：备案信息 */}
        <div className="flex items-center gap-2">
          <span className="text-white/70">京ICP备2024XXXXXX号</span>
          <span className="text-white/50">|</span>
          <span className="text-white/70">京公网安备110105XXXXXXXXX号</span>
        </div>

      </div>
    </footer>
  );
};
