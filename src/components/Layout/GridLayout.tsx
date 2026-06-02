import React, { useCallback } from 'react';
import type { Device } from '@/types';
import { DeviceCard } from '../DeviceCard/DeviceCard';
import { useApp } from '@/context/AppContext';

interface GridLayoutProps {
  devices: Device[];
  onReorder: (fromIndex: number, toIndex: number) => void;
}

export const GridLayout: React.FC<GridLayoutProps> = ({ devices, onReorder }) => {
  const { singleDeviceId } = useApp();

  const handleDragEnd = useCallback((fromIndex: number, toIndex: number) => {
    onReorder(fromIndex, toIndex);
  }, [onReorder]);

  const filteredDevices = singleDeviceId
    ? devices.filter((device) => device.id === singleDeviceId)
    : devices;

  const isIsolatedMode = singleDeviceId && filteredDevices.length === 1;

  return (
    <div className={`flex gap-6 p-6 overflow-auto ${isIsolatedMode ? 'flex-col items-center' : 'flex-wrap'}`}>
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
