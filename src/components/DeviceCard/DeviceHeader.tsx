import React from 'react';
import { Trash2, Smartphone, Monitor, Maximize2, Minimize2, GripVertical, RefreshCw } from 'lucide-react';
import type { Device } from '@/types';

interface DeviceHeaderProps {
  device: Device;
  onRotate: () => void;
  onRemove: () => void;
  onIsolate: () => void;
  onRefresh: () => void;
  isIsolated: boolean;
}

export const DeviceHeader: React.FC<DeviceHeaderProps> = ({ device, onRotate, onRemove, onIsolate, onRefresh, isIsolated }) => {
  const width = device.isLandscape ? device.height : device.width;
  const height = device.isLandscape ? device.width : device.height;

  return (
    <div className="flex items-center justify-between px-3 py-2 bg-gray-50 border-b border-gray-200">
      <div className="flex items-center gap-2">
        <GripVertical size={14} className="text-gray-400 cursor-grab hover:text-gray-600" />
        <span className="text-xs font-medium text-gray-700 truncate max-w-[120px]">
          {device.name}
        </span>
      </div>
      <span className="text-xs text-gray-500 font-mono">
        {width} × {height}
      </span>
      <div className="flex items-center gap-1">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onRefresh();
          }}
          className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
          title="刷新此设备页面"
        >
          <RefreshCw size={14} />
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onIsolate();
          }}
          className={`p-1 transition-colors ${isIsolated ? 'text-blue-500' : 'text-gray-400 hover:text-gray-600'}`}
          title={isIsolated ? '恢复所有设备' : '独立展示此设备'}
        >
          {isIsolated ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onRotate();
          }}
          className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
          title={device.isLandscape ? '切换为竖屏' : '切换为横屏'}
        >
          {device.isLandscape ? <Smartphone size={14} /> : <Monitor size={14} />}
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          className="p-1 text-gray-400 hover:text-red-500 transition-colors"
          title="删除设备"
        >
          <Trash2 size={14} />
        </button>
      </div>
    </div>
  );
};
