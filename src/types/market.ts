// 股票基本信息
export interface Stock {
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

// 市场指数
export interface MarketIndex {
  symbol: string;
  name: string;
  value: number;
  change: number;
  changePercent: number;
  lastUpdate: string;
}

// 交易观点
export interface TradeIdea {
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

// 社区趋势股票
export interface TrendingStock {
  symbol: string;
  name: string;
  price: number;
  changePercent: number;
  volume: number;
  mentions: number;
}

// 股票详情
export interface StockDetail extends Stock {
  pe: number;
  eps: number;
  dividend: number;
  dividendYield: number;
  nextEarnings: string;
  analystRating: number;
  priceTarget: number;
  high52Week: number;
  low52Week: number;
  beta: number;
  description: string;
  lastUpdate: string;
}

// 自选股
export interface WatchlistItem {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  lastUpdate: string;
  isFavorite: boolean;
}

// 市场状态
export interface MarketStatus {
  isOpen: boolean;
  openTime: string;
  closeTime: string;
  nextOpen: string;
  lastUpdate: string;
}

// 板块分类
export interface Sector {
  name: string;
  changePercent: number;
  stocks: Stock[];
}

// 新闻资讯
export interface NewsItem {
  id: string;
  title: string;
  summary: string;
  source: string;
  publishTime: string;
  url: string;
  relatedStocks?: string[];
  sentiment?: 'positive' | 'negative' | 'neutral';
} 