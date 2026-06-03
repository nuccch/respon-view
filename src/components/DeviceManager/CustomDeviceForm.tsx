import React, { useState, useMemo } from 'react';
import { useApp } from '@/context/AppContext';
import { X, Monitor, MonitorSmartphone, TabletSmartphone, ArrowLeftRight, Check } from 'lucide-react';

interface CustomDeviceFormProps {
 onClose: () => void;
}

// 设备类型预设
type DeviceType = 'phone' | 'tablet' | 'desktop';

interface DeviceTypePreset {
 type: DeviceType;
 label: string;
 icon: React.ReactNode;
 width: number;
 height: number;
 dpr: number;
 ua: string;
}

const DEVICE_TYPE_PRESETS: DeviceTypePreset[] = [
 {
  type: 'phone',
  label: '手机',
  icon: <MonitorSmartphone size={18} />,
  width: 390,
  height: 844,
  dpr: 3,
  ua: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1',
 },
 {
  type: 'tablet',
  label: '平板',
  icon: <TabletSmartphone size={18} />,
  width: 820,
  height: 1180,
  dpr: 2,
  ua: 'Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1',
 },
 {
  type: 'desktop',
  label: '桌面',
  icon: <Monitor size={18} />,
  width: 1920,
  height: 1080,
  dpr: 1,
  ua: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36',
 },
];

const DPR_OPTIONS = [
 { value: 1, label: '1×' },
 { value: 2, label: '2×' },
 { value: 3, label: '3×' },
];

const UA_PRESETS: { label: string; value: string }[] = [
 {
  label: 'iOS Safari',
  value: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1',
 },
 {
  label: 'Android Chrome',
  value: 'Mozilla/5.0 (Linux; Android 14; Pixel 8 Pro) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.6422.146 Mobile Safari/537.36',
 },
 {
  label: 'Desktop Chrome',
  value: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36',
 },
];

const PREVIEW_CONTAINER = 112; // 预览区固定容器大小
const PREVIEW_PADDING = 12;  // 预览框内边距，保证始终有空间显示文字

export const CustomDeviceForm: React.FC<CustomDeviceFormProps> = ({ onClose }) => {
 const { addCustomPreset } = useApp();

 const [deviceType, setDeviceType] = useState<DeviceType>('phone');
 const [name, setName] = useState('');
 const [width, setWidth] = useState<string>('390');
 const [height, setHeight] = useState<string>('844');
 const [dpr, setDpr] = useState<string>('3');
 const [isCustomDpr, setIsCustomDpr] = useState(false);
 const [userAgent, setUserAgent] = useState(UA_PRESETS[0].value);
 const [error, setError] = useState<string>('');
 

 // 预览尺寸计算（在固定容器内等比缩放）
 const previewSize = useMemo(() => {
  const w = parseInt(width) || 390;
  const h = parseInt(height) || 844;
  const maxDim = Math.max(w, h);
  const maxInner = PREVIEW_CONTAINER - PREVIEW_PADDING * 2;
  const scale = maxInner / maxDim;
  return {
   width: Math.max(Math.round(w * scale), 28),
   height: Math.max(Math.round(h * scale), 28),
  };
 }, [width, height]);

 const handleDeviceTypeChange = (preset: DeviceTypePreset) => {
  setDeviceType(preset.type);
  setWidth(String(preset.width));
  setHeight(String(preset.height));
  setDpr(String(preset.dpr));
  setIsCustomDpr(false);
  if (preset.type === 'tablet') {
   setUserAgent('Mozilla/5.0 (Linux; Android 14; Pixel 8 Pro) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.6422.146 Mobile Safari/537.36');
  } else {
   setUserAgent(preset.ua);
  }
 };

 const handleSwapDimensions = () => {
  const w = width;
  setWidth(height);
  setHeight(w);
 };

 const handleDprSelect = (value: number) => {
  setDpr(String(value));
  setIsCustomDpr(false);
 };

 const handleDprCustom = () => {
  setIsCustomDpr(true);
 };

 const handleSubmit = (e: React.FormEvent) => {
  e.preventDefault();
  setError('');

  const w = parseInt(width);
  const h = parseInt(height);

  if (!width || !height || isNaN(w) || isNaN(h)) {
    setError('请输入有效的宽高数值');
    return;
  }

  if (w < 100 || h < 100) {
    setError('屏幕宽度和高度不能小于 100px');
    return;
  }

  const finalName = name.trim() || `${DEVICE_TYPE_PRESETS.find(p => p.type === deviceType)?.label || '自定义'} ${w}×${h}`;

  addCustomPreset({
   name: finalName,
   width: w,
   height: h,
   dpr: parseFloat(dpr) || 1,
   userAgent: userAgent || 'Mozilla/5.0 (Mobile) AppleWebKit/537.36',
   isLandscape: false,
  });

  onClose();
 };

 return (
  <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in">
   <div className="bg-white shadow-xl w-[480px] max-w-[calc(100vw-2rem)] border border-gray-100 overflow-y-auto max-h-[90vh] transform animate-scale-in">
    {/* 头部 */}
    <div className="flex items-center justify-between px-8 py-4 bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-gray-100">
     <div className="flex items-center gap-2.5">
      <div className="w-8 h-8 bg-blue-500 flex items-center justify-center">
       <MonitorSmartphone size={16} className="text-white" />
      </div>
      <h2 className="text-lg font-semibold text-gray-800">添加自定义设备</h2>
     </div>
     <button
      onClick={onClose}
      className="p-2 text-gray-400 hover:text-gray-600 hover:bg-white/60 transition-all duration-200"
     >
      <X size={20} />
     </button>
    </div>

    <form onSubmit={handleSubmit} className="p-8 space-y-6" style={{ margin: '20px' }}>
     {/* 设备类型选择 */}
     <div>
      <label className="block text-sm font-medium text-gray-600 mb-3">设备类型</label>
      <div className="grid grid-cols-3 gap-2">
       {DEVICE_TYPE_PRESETS.map((preset) => (
        <button
         key={preset.type}
         type="button"
         onClick={() => handleDeviceTypeChange(preset)}
         className={`flex flex-col items-center gap-1.5 py-3 px-3 border-2 transition-all duration-200 ${
          deviceType === preset.type
           ? 'border-blue-500 bg-blue-50 text-blue-700 shadow-sm'
           : 'border-gray-200 bg-white text-gray-500 hover:border-gray-300 hover:bg-gray-50'
         }`}
        >
         {preset.icon}
         <span className="text-xs font-medium">{preset.label}</span>
         <span className="text-[10px] opacity-60 font-mono">
          {preset.width}×{preset.height}
         </span>
        </button>
       ))}
      </div>
     </div>

     {/* 设备名称 */}
     <div>
      <label className="block text-sm font-medium text-gray-600 mb-2">
       设备名称 <span className="text-gray-400 font-normal">(选填，留空自动生成)</span>
      </label>
      <div className="relative">
       <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder={`例如: 我的 ${DEVICE_TYPE_PRESETS.find(p => p.type === deviceType)?.label} 设备`}
        className="w-full px-4 py-2.5 pr-9 bg-gray-50 border border-gray-200 text-gray-800 placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:bg-white transition-all duration-200 text-sm"
       />
       {name && (
        <button
         type="button"
         onClick={() => setName('')}
         className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 flex items-center justify-center rounded-full bg-gray-300 text-white hover:bg-gray-400 transition-colors z-10"
         style={{ border: 'none', cursor: 'pointer', padding: 0 }}
        >
         <X size={10} />
        </button>
       )}
      </div>
     </div>

     {/* 屏幕参数分区 */}
     <div className="bg-gray-50/70 p-4 space-y-4">
      <div className="flex items-center gap-2 text-sm font-medium text-gray-600">
       <div className="w-1 h-4 rounded-full bg-blue-500" />
       屏幕参数
      </div>

      {/* 宽高输入 + 交换 + 预览 */}
      <div className="flex items-start gap-3">
       <div className="flex-1 space-y-3">
        <div className="flex items-center gap-2">
         <div className="flex-1">
          <label className="block text-xs text-gray-500 mb-1">宽度 (px)</label>
          <input
           type="number"
           value={width}
           onChange={(e) => setWidth(e.target.value)}
           min="100"
           max="4000"
           className="w-full px-3 py-2 bg-white border border-gray-200 text-gray-800 text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all duration-200"
           required
          />
         </div>
         <button
          type="button"
          onClick={handleSwapDimensions}
          className="mt-5 p-2 bg-white border border-gray-200 text-gray-400 hover:text-blue-500 hover:border-blue-300 transition-all duration-200 shrink-0"
          title="交换宽高"
         >
          <ArrowLeftRight size={16} />
         </button>
         <div className="flex-1">
          <label className="block text-xs text-gray-500 mb-1">高度 (px)</label>
          <input
           type="number"
           value={height}
           onChange={(e) => setHeight(e.target.value)}
           min="100"
           max="4000"
           className="w-full px-3 py-2 bg-white border border-gray-200 text-gray-800 text-sm focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all duration-200"
           required
          />
         </div>
        </div>

        {/* DPR 选择 */}
        <div>
         <label className="block text-xs text-gray-500 mb-1.5">设备像素比 (DPR)</label>
         <div className="flex items-center gap-2">
          {DPR_OPTIONS.map((opt) => (
           <button
            key={opt.value}
            type="button"
            onClick={() => handleDprSelect(opt.value)}
            className={`flex-1 py-2 text-sm font-medium transition-all duration-200 ${
             !isCustomDpr && parseFloat(dpr) === opt.value
              ? 'bg-blue-500 text-white shadow-sm'
              : 'bg-white border border-gray-200 text-gray-600 hover:border-gray-300'
            }`}
           >
            {opt.label}
           </button>
          ))}
          <div className="flex-1 relative">
           <input
            type="number"
            value={isCustomDpr ? dpr : ''}
            onChange={(e) => { setDpr(e.target.value); setIsCustomDpr(true); }}
            onFocus={handleDprCustom}
            onClick={handleDprCustom}
            min="0.5"
            max="5"
            step="0.25"
            placeholder="自定义"
            className={`w-full py-2 px-3 text-sm text-center transition-all duration-200 ${
             isCustomDpr
              ? 'bg-white border-2 border-blue-500 ring-2 ring-blue-100 text-gray-800'
              : 'bg-white border border-gray-200 text-gray-400 hover:border-gray-300'
            } focus:outline-none`}
           />
          </div>
         </div>
        </div>
       </div>

       {/* 屏幕预览 — 固定容器，防止切换设备类型时弹窗大小变化 */}
       <div className="shrink-0 flex flex-col items-center gap-1.5" style={{ width: PREVIEW_CONTAINER }}>
        <span className="text-[10px] text-gray-400">预览</span>
        <div
         className="border-2 border-gray-200 bg-gray-100/50 flex items-center justify-center"
         style={{ width: PREVIEW_CONTAINER, height: PREVIEW_CONTAINER }}
        >
         <div
          className="border-2 border-gray-300 bg-white flex items-center justify-center transition-all duration-300"
          style={{
           width: previewSize.width,
           height: previewSize.height,
          }}
         >
          <span className="text-[9px] text-gray-400 font-mono leading-tight text-center">
           {width}×{height}
          </span>
         </div>
        </div>
       </div>
      </div>
     </div>

     {/* 高级设置 */}
     <div>
      <div className="flex items-center gap-2 text-sm font-medium text-gray-600 mb-3">
       <div className="w-1 h-4 rounded-full bg-blue-500" />
       <span className="text-xs text-gray-400">User Agent</span>
      </div>

       <div className="space-y-3">
        {/* UA 预设 */}
        <div className="flex flex-wrap gap-1.5">
         {UA_PRESETS.map((preset) => (
          <button
           key={preset.label}
           type="button"
           onClick={() => setUserAgent(preset.value)}
           className={`px-3 py-1.5 text-xs font-medium transition-all duration-200 ${
            userAgent === preset.value
             ? 'bg-blue-100 text-blue-700 border border-blue-300'
             : 'bg-gray-100 text-gray-500 border border-transparent hover:bg-gray-200 hover:text-gray-700'
           }`}
          >
           {preset.label}
          </button>
         ))}
        </div>

        {/* UA 文本域 */}
        <textarea
         value={userAgent}
         onChange={(e) => setUserAgent(e.target.value)}
         placeholder="或手动输入 User Agent..."
         rows={3}
         className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 text-gray-800 placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 focus:bg-white resize-none transition-all duration-200 text-xs font-mono"
        />
       </div>
     </div>

     {/* 错误提示 */}
     {error && (
      <div className="flex items-center gap-2 px-4 py-3 bg-red-50 border border-red-200 text-red-600 text-sm">
       <svg className="w-4 h-4 shrink-0" fill="currentColor" viewBox="0 0 20 20">
        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
       </svg>
       {error}
      </div>
     )}

     {/* 底部按钮 */}
     <div className="flex items-center gap-3 pt-2" style={{ paddingTop: '10px' }}>
      <button
       type="button"
       onClick={onClose}
       className="flex-1 bg-gray-100 text-gray-600 hover:bg-gray-200 transition-all duration-200 font-medium text-sm"
       style={{ padding: '10px' }}
      >
       取消
      </button>
      <button
       type="submit"
       className="flex-1 text-white bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 transition-all duration-200 font-medium text-sm shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2"
       style={{ padding: '10px' }}
      >
       <span>确定</span>
      </button>
     </div>
    </form>
   </div>
  </div>
 );
};
