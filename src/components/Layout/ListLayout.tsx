import React, { useCallback } from 'react';
import type { Device } from '@/types';
import { DeviceCard } from '../DeviceCard/DeviceCard';
import { useApp } from '@/context/AppContext';

interface ListLayoutProps {
  devices: Device[];
  onReorder: (fromIndex: number, toIndex: number) => void;
}

export const ListLayout: React.FC<ListLayoutProps> = ({ devices, onReorder }) => {
  const { singleDeviceId } = useApp();

  const handleDragEnd = useCallback((fromIndex: number, toIndex: number) => {
    onReorder(fromIndex, toIndex);
  }, [onReorder]);

  const filteredDevices = singleDeviceId
    ? devices.filter((device) => device.id === singleDeviceId)
    : devices;

  return (
    <div className="flex flex-col items-center gap-6 p-6 overflow-auto">
      {filteredDevices.map((device, index) => (
        <DeviceCard
          key={device.id}
          device={device}
          index={index}
          onDragEnd={handleDragEnd}
          isIsolated={singleDeviceId === device.id}
        />
      ))}
    </div>
  );
};
