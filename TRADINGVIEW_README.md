# TradingView 页面组件

这是一个完全模拟TradingView布局和功能的React页面组件，包含了TradingView截图中的所有主要元素。

## 功能特性

### 1. 顶部导航栏 (TopNavigation)
- **Logo**: TradingView的"TV"图标和文字
- **搜索栏**: 支持Ctrl+K快捷键的搜索输入框
- **主导航**: Products, Community, Markets, Brokers, More
- **折扣横幅**: 紫色渐变背景的80%折扣提示
- **操作按钮**: Watchlist下拉菜单、添加、菜单、聊天、通知等

### 2. 主内容区域 (MainContent)
- **US Stocks标题**: 带有美国国旗图标的大标题
- **二级导航标签**: Market summary, US stocks, Crypto, Futures, Forex, Economy, Brokers
- **社区趋势**: 水平滚动的股票卡片，显示AAPL、AMD、AMZN、COIN、GOOG等
- **交易观点**: 水平滚动的交易观点卡片，包含TSLA、BNC、Adobe等分析

### 3. 右侧边栏 (RightSidebar)
- **自选股表格**: 分类显示指数、股票、期货数据
  - INDICES: SPX, NDQ, DJI, VIX, DXY
  - STOCKS: AAPL, TSLA, NFLX
  - FUTURES: USOIL
- **股票详情面板**: 显示选中股票的详细信息
  - 公司信息和行业分类
  - 当前价格和涨跌幅
  - 市场状态和更新时间
  - 分析师观点
  - 关键统计数据

## 组件结构

```
TradingViewPage/
├── index.ts                 # 组件导出
├── TradingViewPage.tsx      # 主页面组件
├── TopNavigation.tsx        # 顶部导航组件
├── MainContent.tsx          # 主内容区域组件
├── RightSidebar.tsx         # 右侧边栏组件
├── TradingViewPage.css      # 主页面样式
├── TopNavigation.css        # 顶部导航样式
├── MainContent.css          # 主内容区域样式
└── RightSidebar.css         # 右侧边栏样式
```

## 使用方法

### 1. 导入组件
```tsx
import { TradingViewPage } from './components/TradingViewPage';
```

### 2. 在应用中使用
```tsx
function App() {
  return (
    <div className="App">
      <TradingViewPage />
    </div>
  );
}
```

### 3. 自定义数据
组件使用模拟数据，你可以通过修改`TradingViewPage.tsx`中的`mockIndices`、`mockStocks`、`mockTradeIdeas`等数据来定制内容。

## 样式特点

- **现代化设计**: 使用Tailwind CSS和自定义CSS
- **响应式布局**: 支持不同屏幕尺寸
- **交互效果**: 悬停、点击等状态变化
- **颜色系统**: 绿色表示上涨，红色表示下跌
- **图标系统**: 使用SVG图标，支持自定义

## 数据接口

### Stock接口
```typescript
interface Stock {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  avgVolume: number;
  marketCap: number;
  sector?: string;
  industry?: string;
}
```

### MarketIndex接口
```typescript
interface MarketIndex {
  symbol: string;
  name: string;
  value: number;
  change: number;
  changePercent: number;
  lastUpdate: string;
}
```

### TradeIdea接口
```typescript
interface TradeIdea {
  id: string;
  title: string;
  summary: string;
  author: string;
  publishTime: string;
  thumbnail?: string;
  isVideo?: boolean;
  videoDuration?: string;
  comments: number;
  likes: number;
  tags?: string[];
  stockSymbols?: string[];
}
```

## 开发说明

1. **组件复用**: 充分利用了项目中已有的组件结构
2. **类型安全**: 使用TypeScript确保类型安全
3. **模块化**: 每个功能区域都是独立的组件
4. **可扩展**: 易于添加新的功能和数据

## 浏览器兼容性

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 注意事项

- 组件依赖Tailwind CSS
- 需要React 18+环境
- 图片使用placeholder服务，生产环境需要替换为真实图片
- 数据为模拟数据，需要连接真实API 