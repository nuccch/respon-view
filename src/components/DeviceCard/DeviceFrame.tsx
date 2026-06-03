import React, { useRef, useEffect, useState } from 'react';
import type { Device } from '@/types';
import { useIframeSync } from '@/hooks/useIframeSync';
import { getIframeTitle, injectUserAgentOverride, convertToMobileUrl } from '@/utils/iframeUtils';
import { useApp } from '@/context/AppContext';

interface DeviceFrameProps {
  device: Device;
  onLoad?: () => void;
  deviceRefreshKey?: number;
}

export const DeviceFrame: React.FC<DeviceFrameProps> = ({ device, onLoad, deviceRefreshKey = 0 }) => {
  const { currentUrl, addToHistory, refreshKey } = useApp();
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isLoading, setIsLoading] = useState(true);

  useIframeSync({ iframeRef, deviceId: device.id });

  const mobileUrl = convertToMobileUrl(currentUrl, device.userAgent);

  const handleLoad = () => {
    setIsLoading(false);
    if (iframeRef.current) {
      injectUserAgentOverride(iframeRef.current, device.userAgent);
      const title = getIframeTitle(iframeRef.current);
      addToHistory(currentUrl, title);
    }
    onLoad?.();
  };

  useEffect(() => {
    setIsLoading(true);
  }, [currentUrl, device.userAgent, refreshKey, deviceRefreshKey]);

  return (
    <div className="relative bg-white w-full h-full">
      {isLoading && (
        <div className="absolute inset-0 bg-gray-900/80 flex items-center justify-center z-10">
          <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
        </div>
      )}

      <iframe
        ref={iframeRef}
        src={mobileUrl}
        key={`${device.id}-${refreshKey}-${deviceRefreshKey}`}
        className="device-iframe"
        title={device.name}
        style={{
          width: '100%',
          height: '100%',
          display: 'block',
          border: 'none',
        }}
        onLoad={handleLoad}
        sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
      />

      <div className="absolute top-0 left-0 right-0 h-1 z-20 bg-gradient-to-r from-blue-500 to-purple-500 opacity-0 hover:opacity-100 transition-opacity pointer-events-none" />
    </div>
  );
};
