import React from 'react';
import { Grid3X3, List } from 'lucide-react';
import { AddressBar } from '@/components/AddressBar/AddressBar';
import { useApp } from '@/context/AppContext';

export const Header: React.FC = () => {
  const { layoutMode, setLayoutMode } = useApp();

  return (
    <header className="shadow-sm flex items-center" style={{ backgroundColor: '#58a6ff', height: '50px' }}>
      <div className="flex items-center justify-between px-4 w-full">
        {/* Logo - 左侧 */}
        <div className="flex items-center gap-2">
          <img src="/logo.svg" alt="Logo" className="w-10 h-10" />
          <span className="text-lg font-bold text-white">ResponView</span>
        </div>

        {/* 地址输入框 - 中间 */}
        <div className="flex-1 max-w-3xl mx-8">
          <AddressBar />
        </div>

        {/* 右侧：布局切换 */}
        <div className="flex items-center gap-3 ml-8 mr-4" style={{ paddingRight: '10px' }}>
          <button
            onClick={() => setLayoutMode('grid')}
            className={`p-2.5 transition-colors ${
              layoutMode === 'grid'
                ? 'bg-white text-blue-600'
                : 'text-white hover:bg-white/20'
            }`}
            title="网格布局"
          >
            <Grid3X3 size={18} />
          </button>
          <button
            onClick={() => setLayoutMode('list')}
            className={`p-2.5 transition-colors ${
              layoutMode === 'list'
                ? 'bg-white text-blue-600'
                : 'text-white hover:bg-white/20'
            }`}
            title="列表布局"
          >
            <List size={18} />
          </button>
        </div>
      </div>
    </header>
  );
};
