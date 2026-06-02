import React from 'react';
import type { Device } from '@/types';
import { Plus, Trash2 } from 'lucide-react';

interface DeviceItemProps {
  device: Device;
  isCustom: boolean;
  onAdd: () => void;
  onRemove?: () => void;
}

export const DeviceItem: React.FC<DeviceItemProps> = ({ device, isCustom, onAdd, onRemove }) => {
  const width = device.isLandscape ? device.height : device.width;
  const height = device.isLandscape ? device.width : device.height;

  return (
    <div 
      className="relative p-2 hover:bg-gray-200 rounded-lg transition-colors cursor-pointer"
      onClick={onAdd}
    >
      {isCustom && onRemove && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          className="absolute top-1 right-1 p-1.5 text-gray-400 hover:text-red-500 hover:bg-gray-100 rounded transition-colors"
          title="删除设备"
        >
          <Trash2 size={14} />
        </button>
      )}

      <div className="flex items-center gap-3">
        <div className="w-12 h-16 flex items-center justify-center">
          <div
            className="bg-gray-300 rounded"
            style={{
              width: width > height ? '24px' : '16px',
              height: width > height ? '16px' : '24px',
            }}
          />
        </div>

        <div>
          <div className="text-sm font-medium text-gray-800">{device.name}</div>
          <div className="text-xs text-gray-500 font-mono">
            {width} × {height} · DPR: {device.dpr}
          </div>
        </div>
      </div>

      <div className="absolute bottom-1 right-1">
        <button
          onClick={(e) => {
            e.stopPropagation();
            onAdd();
          }}
          className="p-2 text-gray-500 hover:text-blue-500 hover:bg-gray-100 rounded transition-colors"
          title="添加到预览"
        >
          <Plus size={16} />
        </button>
      </div>
    </div>
  );
};
