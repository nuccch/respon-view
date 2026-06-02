export interface Device {
  id: string;
  name: string;
  width: number;
  height: number;
  dpr: number;
  userAgent: string;
  isLandscape: boolean;
}

export interface HistoryItem {
  id: string;
  url: string;
  title: string;
}

export interface AppState {
  currentUrl: string;
  devices: Device[];
  devicePresets: Device[];
  zoom: number;
  layoutMode: 'grid' | 'list';
  showBreakpoints: boolean;
  history: HistoryItem[];
  historyIndex: number;
}

export interface DevicePreset {
  name: string;
  width: number;
  height: number;
  dpr: number;
  userAgent: string;
}
