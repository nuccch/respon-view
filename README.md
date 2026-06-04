# ResponView

一个现代化的响应式网页视图测试工具，帮助开发者在多种设备上快速预览和测试网页的响应式布局效果。

**🌐 在线使用**: [https://respon-view.changhui.org.cn/](https://respon-view.changhui.org.cn/)

## ✨ 功能特性

- **多设备预览**：支持 iPhone、iPad、MacBook、Android 手机、桌面等 30+ 种预设设备
- **布局模式切换**：支持网格布局和列表布局两种展示方式
- **设备旋转**：一键切换横向/纵向视图
- **独立显示**：单独显示某个设备进行专注测试
- **实时预览**：输入 URL 即可在所有设备上同步预览网页
- **自定义设备**：支持添加自定义尺寸的设备预设
- **拖拽排序**：支持拖拽调整设备显示顺序
- **本地存储**：自动保存设备配置和浏览历史

## 🛠️ 技术栈

- **框架**: React 19 + TypeScript
- **构建工具**: Vite 6
- **样式**: Tailwind CSS 4
- **图标**: Lucide React

## 🚀 快速开始

### 安装依赖

```bash
npm install
```

### 开发模式

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

### 预览生产版本

```bash
npm run preview
```

### 代码检查

```bash
npm run lint
```

## 📖 使用说明

1. **添加设备**：点击右上角的 "+" 按钮打开设备管理面板，选择要添加的设备
2. **输入网址**：在顶部地址栏输入要测试的网页 URL
3. **切换布局**：使用顶部的布局切换按钮在网格布局和列表布局之间切换
4. **旋转设备**：点击设备卡片右上角的旋转图标切换横竖屏
5. **独立显示**：点击设备卡片右上角的隔离图标单独显示该设备
6. **移除设备**：点击设备卡片右上角的删除图标移除设备
7. **自定义设备**：在设备管理面板点击 "+" 按钮添加自定义尺寸设备
8. **拖拽排序**：直接拖拽设备卡片调整显示顺序

## 📁 项目结构

```
src/
├── components/           # 组件目录
│   ├── AddressBar/       # 地址栏组件（URL输入、历史记录）
│   ├── DeviceCard/       # 设备卡片组件（DeviceCard、DeviceHeader、DeviceFrame、DeviceControls）
│   ├── DeviceManager/    # 设备管理面板（DeviceManager、DeviceList、DeviceItem、CustomDeviceForm）
│   ├── Layout/           # 布局组件（Header、Footer、GridLayout、ListLayout）
│   └── Toolbar/          # 工具栏组件
├── context/              # 全局状态管理（AppContext）
├── data/                 # 预设数据（devicePresets）
├── hooks/                # 自定义 hooks（useIframeSync、useKeyboardShortcuts、useLocalStorage）
├── types/                # TypeScript 类型定义
├── utils/                # 工具函数（iframeUtils、storageUtils）
├── App.tsx               # 主应用组件
├── main.tsx              # 入口文件
└── index.css             # 全局样式
```

## 📱 支持的设备预设

| 设备系列 | 具体型号 |
|---------|---------|
| **iPhone 系列** | iPhone 4/5/SE/6/7/8/X/XR/12/13/14/15/16/17 及各种 Pro/Max/Air 型号 |
| **iPad 系列** | iPad、iPad Air、iPad Mini、iPad Pro |
| **Mac 系列** | MacBook Pro、MacBook Air M3 |
| **Android 手机** | Samsung Galaxy S23/S23 Ultra、OnePlus 12、Xiaomi 14 |
| **桌面设备** | Desktop 720p/900p/1080p、Laptop 13" |

## 📝 自定义设备

您可以创建自定义尺寸的设备预设：

1. 在设备管理面板点击 "+" 按钮
2. 输入设备名称、宽度、高度
3. 可选：设置设备像素比 (DPR) 和自定义 User-Agent
4. 点击保存，自定义设备将出现在设备列表中

## 🆚 与 EverySize (everysize-app) 的对比

ResponView 是参考 [everysize-app](https://github.com/kibalabs/everysize-app) 开发的新一代响应式测试工具，在保留核心功能的基础上进行了全面升级和增强。

### 功能对比

| 功能特性 | ResponView | EverySize |
|---------|------------|-----------|
| **设备预设数量** | 30+ 种预设设备（含 iPhone 15/16 系列、MacBook M3 等最新设备） | 基础设备预设（iPhone、iPad、Android） |
| **布局模式** | 网格布局 + 列表布局，自由切换 | 单一网格布局 |
| **设备旋转** | 支持横向/纵向一键切换 | 不支持 |
| **独立显示** | 可单独隔离某个设备进行专注测试 | 不支持 |
| **拖拽排序** | 支持拖拽调整设备显示顺序 | 不支持 |
| **自定义设备** | 支持设置 DPR 和自定义 User-Agent | 仅支持宽度/高度设置 |
| **本地存储** | 自动保存设备配置、布局模式 | 仅保存设备配置 |
| **技术栈** | React 19 + TypeScript + Vite 6 + Tailwind CSS 4 | React + TypeScript + Vite |

### ResponView 核心优势

#### 1. 更丰富的设备覆盖
- 包含 iPhone 15/16 系列、MacBook M3 等最新设备预设
- 支持 30+ 种设备，覆盖手机、平板、笔记本、桌面全场景

#### 2. 更灵活的布局体验
- 网格布局适合多设备并行测试
- 列表布局适合线性浏览和比较
- 一键切换，适应不同测试场景

#### 3. 强大的设备控制能力
- **设备旋转**：一键切换横竖屏，测试响应式断点
- **独立显示**：隔离单个设备，专注测试特定场景
- **拖拽排序**：自定义设备排列顺序，按测试优先级调整

#### 4. 完善的用户体验
- 本地存储自动保存所有配置，刷新页面不丢失
- 现代化 UI 设计，操作直观流畅

#### 5. 更高的技术标准
- 基于 React 19 和 TypeScript 构建，类型安全
- 使用 Vite 6 构建，开发体验更流畅
- Tailwind CSS 4 实现响应式设计，样式更现代

### 适用场景建议

| 场景 | 推荐工具 |
|-----|---------|
| 快速验证基础响应式布局 | EverySize |
| 深度测试、多设备并行验证 | ResponView |
| 测试最新设备（iPhone 15/16、MacBook M3） | ResponView |
| 需要设备旋转、独立显示等高级功能 | ResponView |
| 追求更好的用户体验和可定制性 | ResponView |

## 🗄️ 数据持久化

ResponView 使用 localStorage 自动保存以下数据：

- 当前添加的设备列表
- 自定义设备配置
- 布局模式（网格/列表）
- 当前访问的 URL

## 📄 许可证

MIT License

## 🤝 贡献

欢迎提交 Issue 和 Pull Request！