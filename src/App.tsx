import React, { useState, useCallback } from 'react';
import { AppProvider, useApp } from '@/context/AppContext';
import { Header } from '@/components/Layout/Header';
import { Footer } from '@/components/Layout/Footer';

import { DeviceManager } from '@/components/DeviceManager/DeviceManager';
import { GridLayout } from '@/components/Layout/GridLayout';
import { ListLayout } from '@/components/Layout/ListLayout';
import { Plus } from 'lucide-react';

const MainContent: React.FC = () => {
  const { devices, layoutMode, reorderDevices } = useApp();
  const [showDeviceManager, setShowDeviceManager] = useState(false);

  const handleReorder = useCallback((fromIndex: number, toIndex: number) => {
    reorderDevices(fromIndex, toIndex);
  }, [reorderDevices]);

  return (
    <div className="h-full flex flex-col bg-gray-50">
      {/* Header */}
      <Header />

      {/* 主内容区域 */}
      <div className="flex-1 overflow-auto bg-gray-100">
        {devices.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-gray-500">
            <img src="/layout.svg" alt="设备图标" className="w-32 h-32 mb-4" />
            <button
              onClick={() => setShowDeviceManager(true)}
              className="flex items-center gap-2 px-4 py-2 text-white rounded-lg hover:bg-blue-700 transition-colors"
              style={{ backgroundColor: '#58a6ff' }}
            >
              <Plus size={18} />
              添加设备
            </button>
          </div>
        ) : layoutMode === 'grid' ? (
          <GridLayout devices={devices} onReorder={handleReorder} />
        ) : (
          <ListLayout devices={devices} onReorder={handleReorder} />
        )}
      </div>

      {/* Footer */}
      <Footer />

      {/* 添加设备浮动按钮 */}
      <button
        onClick={() => setShowDeviceManager(true)}
        className="fixed top-20 right-6 p-4 text-white rounded-full shadow-lg hover:bg-blue-700 transition-all hover:scale-110"
        style={{ backgroundColor: '#58a6ff' }}
        title="添加设备"
      >
        <Plus size={24} />
      </button>

      {/* 设备管理面板 */}
      <DeviceManager
        isOpen={showDeviceManager}
        onClose={() => setShowDeviceManager(false)}
      />
    </div>
  );
};

function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}

export default App;
