import React, { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';
import type { Device, HistoryItem } from '@/types';
import { devicePresets } from '@/data/devicePresets';
import { generateId } from '@/utils/storageUtils';
import {
  saveDevices,
  loadDevices,
  saveCustomPresets,
  loadCustomPresets,
  saveZoom,
  loadZoom,
  saveLayoutMode,
  loadLayoutMode,
  saveShowBreakpoints,
  loadShowBreakpoints,
  saveCurrentUrl,
  loadCurrentUrl,
} from '@/utils/storageUtils';

interface AppContextType {
  currentUrl: string;
  setCurrentUrl: (url: string) => void;
  
  refreshKey: number;
  refreshAll: () => void;
  
  devices: Device[];
  addDevice: (preset: Omit<Device, 'id'>) => void;
  removeDevice: (id: string) => void;
  removeAllDevices: () => void;
  updateDevice: (id: string, updates: Partial<Device>) => void;
  reorderDevices: (fromIndex: number, toIndex: number) => void;
  
  devicePresets: Device[];
  addCustomPreset: (preset: Omit<Device, 'id'>) => void;
  removeCustomPreset: (id: string) => void;
  
  zoom: number;
  setZoom: (zoom: number) => void;
  
  layoutMode: 'grid' | 'list';
  setLayoutMode: (mode: 'grid' | 'list') => void;
  
  showBreakpoints: boolean;
  setShowBreakpoints: (show: boolean) => void;
  
  history: HistoryItem[];
  historyIndex: number;
  goBack: () => void;
  goForward: () => void;
  addToHistory: (url: string, title?: string) => void;
  canGoBack: boolean;
  canGoForward: boolean;
  
  singleDeviceId: string | null;
  setSingleDeviceId: (id: string | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentUrl, setCurrentUrlState] = useState<string>(loadCurrentUrl());
  
  const [devices, setDevices] = useState<Device[]>(() => {
    const saved = loadDevices();
    if (saved.length === 0) {
      return [];
    }
    return saved;
  });
  
  const [customPresets, setCustomPresets] = useState<Device[]>(loadCustomPresets());
  
  const [zoom, setZoomState] = useState<number>(loadZoom());
  const [layoutMode, setLayoutModeState] = useState<'grid' | 'list'>(loadLayoutMode());
  const [showBreakpoints, setShowBreakpointsState] = useState<boolean>(loadShowBreakpoints());
  
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  
  const [singleDeviceId, setSingleDeviceIdState] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState<number>(0);

  const refreshAll = useCallback(() => {
    setRefreshKey((prev) => prev + 1);
  }, []);

  const devicePresetsWithCustom: Device[] = [
    ...devicePresets.map((preset, index) => ({ ...preset, id: `preset-${index}-${preset.name}`, isLandscape: false })),
    ...customPresets,
  ];

  const setCurrentUrl = useCallback((url: string) => {
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      url = 'http://' + url;
    }
    setCurrentUrlState(url);
    saveCurrentUrl(url);
  }, []);

  const addDevice = useCallback((preset: Omit<Device, 'id'>) => {
    const newDevice: Device = { ...preset, id: generateId() };
    setDevices((prev) => [...prev, newDevice]);
    // 添加新设备时自动退出隔离模式，确保新设备可见
    setSingleDeviceIdState(null);
  }, []);

  const removeDevice = useCallback((id: string) => {
    setDevices((prev) => prev.filter((d) => d.id !== id));
    // 如果删除的是当前被隔离的设备，自动退出隔离模式
    setSingleDeviceIdState((prevId) => (prevId === id ? null : prevId));
  }, []);

  const removeAllDevices = useCallback(() => {
    setDevices([]);
    setSingleDeviceIdState(null);
  }, []);

  const updateDevice = useCallback((id: string, updates: Partial<Device>) => {
    setDevices((prev) => prev.map((d) => (d.id === id ? { ...d, ...updates } : d)));
  }, []);

  const reorderDevices = useCallback((fromIndex: number, toIndex: number) => {
    setDevices((prev) => {
      const newDevices = [...prev];
      const [removed] = newDevices.splice(fromIndex, 1);
      newDevices.splice(toIndex, 0, removed);
      return newDevices;
    });
  }, []);

  const addCustomPreset = useCallback((preset: Omit<Device, 'id'>) => {
    const newPreset: Device = { ...preset, id: generateId() };
    setCustomPresets((prev) => [...prev, newPreset]);
  }, []);

  const removeCustomPreset = useCallback((id: string) => {
    setCustomPresets((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const setZoom = useCallback((newZoom: number) => {
    const clamped = Math.max(0.3, Math.min(2, newZoom));
    setZoomState(clamped);
    saveZoom(clamped);
  }, []);

  const setLayoutMode = useCallback((mode: 'grid' | 'list') => {
    setLayoutModeState(mode);
    saveLayoutMode(mode);
  }, []);

  const setShowBreakpoints = useCallback((show: boolean) => {
    setShowBreakpointsState(show);
    saveShowBreakpoints(show);
  }, []);

  const setSingleDeviceId = useCallback((id: string | null) => {
    setSingleDeviceIdState(id);
  }, []);

  const addToHistory = useCallback((url: string, title = '') => {
    setHistory((prev) => {
      const newHistory = prev.slice(0, historyIndex + 1);
      newHistory.push({ id: generateId(), url, title });
      return newHistory;
    });
    setHistoryIndex((prev) => prev + 1);
  }, [historyIndex]);

  const goBack = useCallback(() => {
    if (historyIndex > 0) {
      setHistoryIndex((prev) => prev - 1);
      setCurrentUrl(history[historyIndex - 1]?.url || '');
    }
  }, [history, historyIndex, setCurrentUrl]);

  const goForward = useCallback(() => {
    if (historyIndex < history.length - 1) {
      setHistoryIndex((prev) => prev + 1);
      setCurrentUrl(history[historyIndex + 1]?.url || '');
    }
  }, [history, historyIndex, setCurrentUrl]);

  const canGoBack = historyIndex > 0;
  const canGoForward = historyIndex < history.length - 1;

  useEffect(() => {
    saveDevices(devices);
  }, [devices]);

  useEffect(() => {
    saveCustomPresets(customPresets);
  }, [customPresets]);

  return (
    <AppContext.Provider
      value={{
        currentUrl,
        setCurrentUrl,
        refreshKey,
        refreshAll,
        devices,
        addDevice,
        removeDevice,
        removeAllDevices,
        updateDevice,
        reorderDevices,
        devicePresets: devicePresetsWithCustom,
        addCustomPreset,
        removeCustomPreset,
        zoom,
        setZoom,
        layoutMode,
        setLayoutMode,
        showBreakpoints,
        setShowBreakpoints,
        history,
        historyIndex,
        goBack,
        goForward,
        addToHistory,
        canGoBack,
        canGoForward,
        singleDeviceId,
        setSingleDeviceId,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
