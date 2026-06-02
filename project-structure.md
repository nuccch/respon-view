
# Responsively Web 项目结构

## 项目概述
一个网页版响应式开发调试工具，支持多设备并排预览、交互同步、设备管理等功能。

## 文件结构

```
src/
├── components/                    # UI 组件
│   ├── DeviceCard/               # 设备预览卡片组件
│   │   ├── DeviceCard.tsx        # 设备卡片主组件
│   │   ├── DeviceFrame.tsx       # iframe 容器
│   │   ├── DeviceHeader.tsx      # 设备头部（名称、尺寸）
│   │   └── DeviceControls.tsx    # 设备控制按钮（旋转、截图等）
│   ├── DeviceManager/            # 设备管理面板
│   │   ├── DeviceManager.tsx     # 设备管理侧边栏
│   │   ├── DeviceList.tsx        # 预设设备列表
│   │   ├── CustomDeviceForm.tsx  # 自定义设备表单
│   │   └── DeviceItem.tsx        # 设备列表项
│   ├── AddressBar/               # 地址栏组件
│   │   └── AddressBar.tsx        # 全局地址栏
│   ├── Toolbar/                  # 工具栏组件
│   │   └── Toolbar.tsx           # 顶部工具栏
│   └── Layout/                   # 布局组件
│       ├── GridLayout.tsx        # 网格布局
│       └── ListLayout.tsx        # 列表布局
├── context/                      # 状态管理
│   ├── AppContext.tsx            # 全局应用状态
│   └── types.ts                  # 状态类型定义
├── hooks/                        # 自定义 Hooks
│   ├── useIframeSync.ts          # iframe 同步逻辑 Hook
│   ├── useLocalStorage.ts        # 本地存储 Hook
│   └── useKeyboardShortcuts.ts   # 键盘快捷键 Hook
├── data/                         # 预设数据
│   └── devicePresets.ts          # 内置设备预设列表
├── utils/                        # 工具函数
│   ├── iframeUtils.ts            # iframe 操作工具
│   └── storageUtils.ts           # 存储工具
├── types/                        # 类型定义
│   └── index.ts                  # 全局类型
├── App.tsx                       # 应用主组件
├── main.tsx                      # 入口文件
└── index.css                     # 全局样式
```

## 关键组件职责划分

### 1. DeviceCard 组件
- **职责**：渲染单个设备预览卡片
- **DeviceCard.tsx**：整合设备头部、iframe、控制按钮
- **DeviceFrame.tsx**：封装 iframe，处理加载状态和事件监听
- **DeviceHeader.tsx**：显示设备名称和当前尺寸
- **DeviceControls.tsx**：提供旋转、删除、截图按钮

### 2. DeviceManager 组件
- **职责**：管理设备列表和预设
- **DeviceManager.tsx**：侧边栏容器，切换显示预设/自定义
- **DeviceList.tsx**：展示预设设备列表，支持添加到预览区
- **CustomDeviceForm.tsx**：自定义设备表单，支持保存到本地存储

### 3. AddressBar 组件
- **职责**：全局地址输入和导航控制
- **AddressBar.tsx**：输入框 + 前进/后退/刷新按钮

### 4. Toolbar 组件
- **职责**：全局工具控制
- **Toolbar.tsx**：缩放滑块、布局切换、媒体查询断点开关

### 5. AppContext
- **职责**：管理全局状态
- 设备列表、当前 URL、缩放比例、布局模式等

### 6. useIframeSync Hook
- **职责**：处理 iframe 同步逻辑
- 滚动同步、点击同步、URL 同步

### 7. devicePresets.ts
- **职责**：提供内置设备预设数据

## 状态管理设计

```typescript
interface AppState {
  // 当前加载的 URL
  currentUrl: string;
  
  // 预览设备列表
  devices: Device[];
  
  // 设备预设（内置 + 自定义）
  devicePresets: Device[];
  
  // 全局缩放比例 (0.5 - 2.0)
  zoom: number;
  
  // 布局模式: 'grid' | 'list'
  layoutMode: 'grid' | 'list';
  
  // 是否显示媒体查询断点
  showBreakpoints: boolean;
  
  // 浏览器历史记录
  history: HistoryItem[];
  
  // 历史记录索引
  historyIndex: number;
}

interface Device {
  id: string;
  name: string;
  width: number;
  height: number;
  dpr: number;        // 设备像素比
  userAgent: string;  // 用户代理字符串
  isLandscape: boolean; // 是否横屏
}
```

## 核心交互流程

### 1. URL 导航流程
1. 用户在地址栏输入 URL 并回车
2. AppContext 更新 currentUrl
3. 所有 DeviceFrame 监听 currentUrl 变化，更新 iframe src
4. 记录到历史记录栈

### 2. 滚动同步流程
1. 某个 iframe 触发 scroll 事件
2. useIframeSync 计算滚动百分比
3. 同步设置其他所有 iframe 的 scrollTop

### 3. 点击同步流程
1. iframe 内部链接被点击
2. 事件监听器捕获点击事件
3. 阻止默认行为，提取 href
4. 更新全局 currentUrl，同步所有 iframe

### 4. 设备添加流程
1. 用户从设备管理面板选择设备
2. AppContext 将设备添加到 devices 数组
3. DeviceCard 组件重新渲染，显示新设备

## 本地存储持久化

- **保存内容**：自定义设备列表、当前设备列表、缩放比例、布局模式、显示断点设置
- **保存时机**：状态变化时自动保存
- **加载时机**：应用初始化时加载
