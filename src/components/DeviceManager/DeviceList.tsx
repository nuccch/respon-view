import React from 'react';
import type { Device } from '@/types';
import { DeviceItem } from './DeviceItem';
import { SearchX } from 'lucide-react';

interface DeviceListProps {
  presets: Device[];
  customPresets: Device[];
  onAddDevice: (preset: Omit<Device, 'id'>) => void;
  onRemoveCustom: (id: string) => void;
}

export const DeviceList: React.FC<DeviceListProps> = ({
  presets,
  customPresets,
  onAddDevice,
  onRemoveCustom,
}) => {
  const builtinPresets = presets.filter((p) => p.id.startsWith('preset-'));

  if (builtinPresets.length === 0 && customPresets.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-gray-400">
        <SearchX size={48} className="mb-3 opacity-50" />
        <p className="text-sm">未找到匹配的设备</p>
        <p className="text-xs mt-1">请尝试其他搜索关键词</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {builtinPresets.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold text-gray-500 mb-2 px-2">内置设备</h3>
          <div className="space-y-1">
            {builtinPresets.map((preset) => (
              <DeviceItem
                key={preset.id}
                device={preset}
                isCustom={false}
                onAdd={() => onAddDevice({ name: preset.name, width: preset.width, height: preset.height, dpr: preset.dpr, userAgent: preset.userAgent, isLandscape: preset.isLandscape })}
              />
            ))}
          </div>
        </div>
      )}

      {customPresets.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold text-gray-500 mb-2 px-2">自定义设备</h3>
          <div className="space-y-1">
            {customPresets.map((preset) => (
              <DeviceItem
                key={preset.id}
                device={preset}
                isCustom={true}
                onAdd={() => onAddDevice({ name: preset.name, width: preset.width, height: preset.height, dpr: preset.dpr, userAgent: preset.userAgent, isLandscape: preset.isLandscape })}
                onRemove={() => onRemoveCustom(preset.id)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
