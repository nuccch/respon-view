import React, { useCallback, useState } from 'react';
import type { Device } from '@/types';
import { DeviceHeader } from './DeviceHeader';
import { DeviceFrame } from './DeviceFrame';
import { useApp } from '@/context/AppContext';

interface DeviceCardProps {
  device: Device;
  index: number;
  onDragEnd: (fromIndex: number, toIndex: number) => void;
  isIsolated: boolean;
}

export const DeviceCard: React.FC<DeviceCardProps> = ({ device, index, onDragEnd, isIsolated }) => {
  const { updateDevice, removeDevice, zoom, setSingleDeviceId } = useApp();
  const [isDragging, setIsDragging] = useState(false);
  const [deviceRefreshKey, setDeviceRefreshKey] = useState(0);

  const handleIsolate = useCallback(() => {
    setSingleDeviceId(isIsolated ? null : device.id);
  }, [device.id, isIsolated, setSingleDeviceId]);

  const handleRotate = useCallback(() => {
    updateDevice(device.id, { isLandscape: !device.isLandscape });
  }, [device.id, device.isLandscape, updateDevice]);

  const handleRemove = useCallback(() => {
    removeDevice(device.id);
  }, [device.id, removeDevice]);

  const handleRefresh = useCallback(() => {
    setDeviceRefreshKey((prev) => prev + 1);
  }, []);

  const handleDragStart = (e: React.DragEvent) => {
    e.dataTransfer.setData('text/plain', String(index));
    e.dataTransfer.effectAllowed = 'move';
    setIsDragging(true);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const fromIndex = parseInt(e.dataTransfer.getData('text/plain'));
    if (!isNaN(fromIndex) && fromIndex !== index) {
      onDragEnd(fromIndex, index);
    }
  };

  const handleDragEnd = () => {
    setIsDragging(false);
  };

  return (
    <div
      className={`device-card-wrapper transition-all duration-200 ${isDragging ? 'opacity-50 scale-95' : ''}`}
      style={{
        width: `${Math.max(device.isLandscape ? device.height : device.width, 100)}px`,
        height: `${Math.max(device.isLandscape ? device.width : device.height, 100)}px`,
        zoom: zoom,
      }}
      draggable
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onDragEnd={handleDragEnd}
    >
      <div className="device-card bg-white shadow-lg overflow-hidden border border-gray-200 transition-all duration-200 relative h-full w-full">
        <div className="relative px-1 pt-1 h-full flex flex-col">
          <DeviceHeader
            device={device}
            onRotate={handleRotate}
            onRemove={handleRemove}
            onIsolate={handleIsolate}
            onRefresh={handleRefresh}
            isIsolated={isIsolated}
          />

          <div className="bg-gray-900 flex-1 overflow-hidden">
            <DeviceFrame device={device} deviceRefreshKey={deviceRefreshKey} />
          </div>
        </div>
      </div>
    </div>
  );
};
