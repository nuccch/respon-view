import React from 'react';
import { useApp } from '@/context/AppContext';
import { Maximize2 } from 'lucide-react';

export const Toolbar: React.FC = () => {
  const { zoom, setZoom } = useApp();

  const handleZoomChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setZoom(parseFloat(e.target.value));
  };

  return (
    <div className="flex items-center justify-center px-4 py-2 bg-white border-b border-gray-200 shadow-sm">
      {/* 缩放控制 */}
      <div className="flex items-center gap-2">
        <Maximize2 className="text-gray-500" size={16} />
        <input
          type="range"
          min="0.3"
          max="2"
          step="0.1"
          value={zoom}
          onChange={handleZoomChange}
          className="w-32 h-1.5 bg-gray-200 rounded-full appearance-none cursor-pointer accent-blue-500"
        />
        <span className="text-sm text-gray-600 font-mono w-12 text-right">
          {Math.round(zoom * 100)}%
        </span>
      </div>
    </div>
  );
};
