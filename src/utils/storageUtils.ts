import type { Device } from '@/types';

const STORAGE_KEYS = {
  DEVICES: 'responview_devices',
  CUSTOM_PRESETS: 'responview_custom_presets',
  ZOOM: 'responview_zoom',
  LAYOUT_MODE: 'responview_layout_mode',
  SHOW_BREAKPOINTS: 'responview_show_breakpoints',
  CURRENT_URL: 'responview_current_url',
};

export const saveDevices = (devices: Device[]): void => {
  localStorage.setItem(STORAGE_KEYS.DEVICES, JSON.stringify(devices));
};

export const loadDevices = (): Device[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.DEVICES);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error('加载设备数据失败:', e);
    return [];
  }
};

export const saveCustomPresets = (presets: Device[]): void => {
  localStorage.setItem(STORAGE_KEYS.CUSTOM_PRESETS, JSON.stringify(presets));
};

export const loadCustomPresets = (): Device[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.CUSTOM_PRESETS);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error('加载自定义预设数据失败:', e);
    return [];
  }
};

export const saveZoom = (zoom: number): void => {
  localStorage.setItem(STORAGE_KEYS.ZOOM, String(zoom));
};

export const loadZoom = (): number => {
  const data = localStorage.getItem(STORAGE_KEYS.ZOOM);
  return data ? parseFloat(data) : 1;
};

export const saveLayoutMode = (mode: 'grid' | 'list'): void => {
  localStorage.setItem(STORAGE_KEYS.LAYOUT_MODE, mode);
};

export const loadLayoutMode = (): 'grid' | 'list' => {
  const data = localStorage.getItem(STORAGE_KEYS.LAYOUT_MODE);
  return data === 'list' ? 'list' : 'grid';
};

export const saveShowBreakpoints = (show: boolean): void => {
  localStorage.setItem(STORAGE_KEYS.SHOW_BREAKPOINTS, String(show));
};

export const loadShowBreakpoints = (): boolean => {
  const data = localStorage.getItem(STORAGE_KEYS.SHOW_BREAKPOINTS);
  return data === 'true';
};

export const saveCurrentUrl = (url: string): void => {
  localStorage.setItem(STORAGE_KEYS.CURRENT_URL, url);
};

export const loadCurrentUrl = (): string => {
  const data = localStorage.getItem(STORAGE_KEYS.CURRENT_URL);
  return data || 'https://toolhub.changhui.org.cn/';
};

export const generateId = (): string => {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};
