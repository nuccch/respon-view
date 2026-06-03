import React, { useState, useMemo } from 'react';
import { useApp } from '@/context/AppContext';
import { DeviceList } from './DeviceList';
import { CustomDeviceForm } from './CustomDeviceForm';
import { X, Plus, Smartphone, Search } from 'lucide-react';

interface DeviceManagerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DeviceManager: React.FC<DeviceManagerProps> = ({ isOpen, onClose }) => {
  const { devicePresets, addDevice, removeCustomPreset } = useApp();
  const [showCustomForm, setShowCustomForm] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleAddDevice = (preset: Omit<import('@/types').Device, 'id'>) => {
    addDevice(preset);
    onClose();
  };

  const handleAddCustom = () => {
    setShowCustomForm(true);
  };

  const handleCloseCustomForm = () => {
    setShowCustomForm(false);
  };

  const filteredPresets = useMemo(() => {
    if (!searchQuery.trim()) {
      return devicePresets;
    }
    const query = searchQuery.toLowerCase();
    return devicePresets.filter((preset) =>
      preset.name.toLowerCase().includes(query)
    );
  }, [devicePresets, searchQuery]);

  const customPresets = filteredPresets.filter((p) => !p.id.startsWith('preset-'));

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/30 flex items-center justify-end z-40">
      <div className="bg-white w-full max-w-md h-full border-l border-gray-200 flex flex-col shadow-xl">
        <div className="flex items-center justify-between px-4 py-4 border-b border-gray-200">
          <div className="flex items-center gap-0">
            <Smartphone className="text-blue-500" size={20} />
            <h2 className="text-lg font-semibold text-gray-800">设备管理</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="px-4 py-4 border-b border-gray-100 bg-gray-50" style={{ paddingRight: '5px' }}>
          <div className="flex items-center gap-2">
            <div className="flex-1 flex items-center bg-white border border-gray-200 rounded-lg focus-within:border-blue-400 focus-within:ring-1 focus-within:ring-blue-400 transition-all">
              <Search className="ml-3 text-gray-400 shrink-0" size={16} />
              <input
                type="text"
                placeholder="搜索设备名称..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 px-3 py-2.5 bg-transparent text-sm focus:outline-none"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="mr-1.5 w-4 h-4 flex items-center justify-center rounded-full bg-gray-300 text-white hover:bg-gray-400 transition-colors shrink-0"
                  title="清除搜索"
                >
                  <X size={10} />
                </button>
              )}
            </div>
            <button
              onClick={handleAddCustom}
              className="flex items-center justify-center p-2 text-white rounded-lg hover:bg-blue-700 transition-colors shrink-0"
              style={{ backgroundColor: '#58a6ff' }}
              title="添加自定义设备"
            >
              <Plus size={18} />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-2 bg-gray-50">
          <DeviceList
            presets={filteredPresets}
            customPresets={customPresets}
            onAddDevice={handleAddDevice}
            onRemoveCustom={removeCustomPreset}
          />
        </div>

        <div className="p-4 border-t border-gray-200">
          <p className="text-xs text-gray-400 text-center">
            点击设备添加到预览区
          </p>
        </div>
      </div>

      {showCustomForm && <CustomDeviceForm onClose={handleCloseCustomForm} />}
    </div>
  );
};
