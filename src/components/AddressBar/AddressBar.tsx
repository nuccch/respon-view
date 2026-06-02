import React, { useState, useRef, useEffect } from 'react';
import { RefreshCw } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import { useKeyboardShortcuts } from '@/hooks/useKeyboardShortcuts';

export const AddressBar: React.FC = () => {
  const { currentUrl, setCurrentUrl, refreshAll } = useApp();
  const [inputValue, setInputValue] = useState(currentUrl);
  const inputRef = useRef<HTMLInputElement>(null);

  useKeyboardShortcuts(inputRef);

  useEffect(() => {
    setInputValue(currentUrl);
  }, [currentUrl]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCurrentUrl(inputValue);
  };

  return (
    <div className="flex items-center justify-center">
      {/* 地址输入框 */}
      <form onSubmit={handleSubmit} className="w-full max-w-2xl flex items-center gap-[10px]">
        <input
          ref={inputRef}
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="输入 URL 并回车..."
          className="flex-1 px-4 py-2.5 bg-white border border-blue-200 rounded-lg text-gray-800 placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 shadow-sm"
        />
        <button
          type="button"
          onClick={refreshAll}
          className="px-4 py-2.5 text-white rounded-r-lg hover:bg-white/10 focus:outline-none focus:bg-white/10 transition-colors"
          title="刷新所有设备页面"
        >
          <RefreshCw size={18} />
        </button>
      </form>
    </div>
  );
};
