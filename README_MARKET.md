# 美股金融信息平台前端组件系统

基于需求文档和TradingView页面截图分析，开发的一套完整的美股金融信息平台前端组件系统。

## 🚀 功能特性

- **完整的设计系统**: 基于CSS变量的主题系统，支持明暗主题切换
- **国际化支持**: 支持中文和英文双语切换
- **响应式设计**: 完美适配桌面端、平板端和移动端
- **实时数据**: 模拟实时数据更新，支持WebSocket集成
- **组件化架构**: 高度可复用的组件设计

## 🎯 核心组件

### 1. 板块标题 (SectionHeader)
- 用于划分页面内容区域
- 支持可折叠/展开功能
- 响应式字体大小调整

### 2. 股票条目卡片 (StockCard)
- 紧凑展示股票核心信息
- 支持点击交互和悬停效果
- 动态涨跌颜色显示

### 3. 市场指数组件 (MarketIndexTicker)
- 实时显示关键市场指数
- 自动数据更新（可配置间隔）
- 响应式网格布局

### 4. 交易观点卡片 (TradeIdeaCard)
- 展示分析师观点和社区内容
- 支持图片、视频等多种媒体类型
- 显示互动数据（评论、点赞）

### 5. 股票详情面板 (StockDetailPanel)
- 完整的股票详细信息展示
- 实时价格更新动画
- 关键统计数据网格布局

### 6. 主题切换器 (ThemeToggle)
- 支持浅色、深色、自动三种模式
- 自动检测系统主题偏好
- 本地存储主题设置

### 7. 语言切换器 (LanguageToggle)
- 支持中文和英文切换
- 基于上下文的国际化系统

## 🎨 设计系统

### 色彩系统
- `--color-text-primary`: 主要文字颜色
- `--color-text-secondary`: 次要文字颜色
- `--color-positive`: 上涨/积极状态色
- `--color-negative`: 下跌/消极状态色
- `--color-background-primary`: 主要背景色
- `--color-background-secondary`: 次要背景色

### 字体系统
- `--font-size-h1`: 一级标题 (32px)
- `--font-size-h2`: 二级标题 (24px)
- `--font-size-h3`: 三级标题 (20px)
- `--font-size-body`: 正文 (16px)
- `--font-size-caption`: 辅助文字 (14px)

### 间距系统
- 基于4px和8px的倍数定义
- `--spacing-xs`: 4px
- `--spacing-s`: 8px
- `--spacing-m`: 16px
- `--spacing-l`: 24px

### 响应式断点
- `mobile`: < 768px
- `tablet`: 768px - 1024px
- `desktop`: > 1024px

## 🛠️ 技术栈

- **React 18**: 现代化的React框架
- **TypeScript**: 类型安全的JavaScript超集
- **CSS Modules**: 组件级样式隔离
- **CSS Variables**: 动态主题系统
- **响应式设计**: 移动优先的设计理念

## 📱 响应式特性

- **桌面端**: 双列布局，侧边栏固定
- **平板端**: 单列布局，侧边栏前置
- **移动端**: 垂直堆叠，优化触摸交互

## 🌍 国际化支持

- **中文简体**: 默认语言
- **英文**: 完整翻译支持
- **动态切换**: 无需刷新页面
- **上下文管理**: 基于React Context

## 🎭 主题系统

- **浅色主题**: 明亮清晰的界面
- **深色主题**: 护眼的暗色界面
- **自动模式**: 跟随系统设置
- **平滑过渡**: 优雅的主题切换动画

## 📊 数据集成

- **模拟数据**: 内置完整的示例数据
- **API就绪**: 设计支持真实API集成
- **WebSocket**: 支持实时数据更新
- **类型安全**: 完整的TypeScript类型定义

## 🚀 快速开始

### 安装依赖
```bash
npm install
```

### 启动开发服务器
```bash
npm run dev
```

### 构建生产版本
```bash
npm run build
```

## 📁 项目结构

```
src/
├── components/           # 组件目录
│   ├── SectionHeader/   # 板块标题组件
│   ├── StockCard/       # 股票卡片组件
│   ├── MarketIndexTicker/ # 市场指数组件
│   ├── TradeIdeaCard/   # 交易观点卡片
│   ├── StockDetailPanel/ # 股票详情面板
│   ├── ThemeToggle/      # 主题切换器
│   ├── LanguageToggle/   # 语言切换器
│   └── MarketPage/       # 主页面组件
├── contexts/             # React上下文
│   └── ThemeContext.tsx # 主题上下文
├── i18n/                 # 国际化
│   ├── zh-CN.ts         # 中文翻译
│   ├── en-US.ts         # 英文翻译
│   └── I18nContext.tsx  # 国际化上下文
├── types/                # 类型定义
│   └── market.ts        # 市场数据类型
├── utils/                # 工具函数
│   └── formatters.ts    # 数据格式化工具
└── styles/               # 样式文件
    └── design-system.css # 设计系统样式
```

## 🔧 自定义配置

### 主题定制
在 `src/styles/design-system.css` 中修改CSS变量：

```css
:root {
  --color-accent: #your-color;
  --font-family-base: your-font-family;
}
```

### 国际化扩展
在 `src/i18n/` 目录下添加新的语言文件。

### 组件样式
每个组件都有独立的CSS文件，支持完全自定义。

## 📈 性能优化

- **懒加载**: 组件按需加载
- **CSS优化**: 最小化重绘和回流
- **动画优化**: 使用CSS transform和opacity
- **响应式图片**: 支持不同屏幕密度

## 🧪 测试

```bash
# 运行单元测试
npm run test

# 运行测试UI
npm run test:ui
```

## 📝 开发规范

- **组件命名**: 使用PascalCase
- **文件命名**: 使用kebab-case
- **CSS类名**: 使用BEM方法论
- **TypeScript**: 严格的类型检查
- **响应式**: 移动优先的设计原则

## 🤝 贡献指南

1. Fork 项目
2. 创建功能分支
3. 提交更改
4. 推送到分支
5. 创建Pull Request

## 📄 许可证

MIT License

## 🙏 致谢

- 基于TradingView页面设计灵感
- 参考现代金融应用的最佳实践
- 感谢开源社区的贡献

---

**注意**: 这是一个演示项目，包含模拟数据。在生产环境中使用时，请替换为真实的API数据源。 