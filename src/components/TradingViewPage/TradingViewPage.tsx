import React, { useState } from 'react';
import { TopNavigation } from './TopNavigation';
import { MainContent } from './MainContent';
import { RightSidebar } from './RightSidebar';
import { Stock, MarketIndex, TradeIdea, StockDetail } from '../../types/market';
import './TradingViewPage.css';

// 模拟数据
const mockIndices: MarketIndex[] = [
  {
    symbol: 'SPX',
    name: 'S&P 500',
    value: 6465.95,
    change: 26.64,
    changePercent: 0.41,
    lastUpdate: new Date().toISOString(),
  },
  {
    symbol: 'NDQ',
    name: 'NASDAQ 100',
    value: 23525.29,
    change: 99.69,
    changePercent: 0.43,
    lastUpdate: new Date().toISOString(),
  },
  {
    symbol: 'DJI',
    name: 'Dow Jones Industrial Average',
    value: 45418.07,
    change: 135.60,
    changePercent: 0.30,
    lastUpdate: new Date().toISOString(),
  },
  {
    symbol: 'VIX',
    name: 'CBOE Volatility Index',
    value: 14.62,
    change: -0.17,
    changePercent: -1.15,
    lastUpdate: new Date().toISOString(),
  },
  {
    symbol: 'DXY',
    name: 'US Dollar Index',
    value: 98.335,
    change: 0.123,
    changePercent: 0.13,
    lastUpdate: new Date().toISOString(),
  },
];

const mockStocks: Stock[] = [
  {
    symbol: 'AAPL',
    name: 'Apple Inc.',
    price: 229.31,
    change: 2.15,
    changePercent: 0.95,
    volume: 54580000,
    avgVolume: 56680000,
    marketCap: 3.4e12,
    sector: 'Technology',
    industry: 'Consumer Electronics',
  },
  {
    symbol: 'AMD',
    name: 'Advanced Micro Devices',
    price: 166.62,
    change: 3.26,
    changePercent: 2.00,
    volume: 67890000,
    avgVolume: 71230000,
    marketCap: 1.12e12,
    sector: 'Technology',
    industry: 'Semiconductors',
  },
  {
    symbol: 'AMZN',
    name: 'Amazon.com',
    price: 228.71,
    change: 0.77,
    changePercent: 0.34,
    volume: 23450000,
    avgVolume: 25670000,
    marketCap: 2.67e11,
    sector: 'Technology',
    industry: 'E-commerce',
  },
  {
    symbol: 'COIN',
    name: 'Coinbase Global',
    price: 308.48,
    change: 2.48,
    changePercent: 0.81,
    volume: 12340000,
    avgVolume: 13450000,
    marketCap: 7.89e10,
    sector: 'Financial',
    industry: 'Cryptocurrency',
  },
  {
    symbol: 'GOOG',
    name: 'Alphabet Inc (Google)',
    price: 207.95,
    change: -1.21,
    changePercent: -0.58,
    volume: 34560000,
    avgVolume: 37890000,
    marketCap: 2.34e11,
    sector: 'Technology',
    industry: 'Internet Services',
  },
];

const mockTradeIdeas: TradeIdea[] = [
  {
    id: '1',
    title: 'TSLA Catalysts Ranking: September 2025 update and Path Forward',
    summary: 'Here\'s an updated/revised outlook for TSLA including all the primary catalyst ranking and analyst ratings and...',
    author: 'ProjectSyndicate',
    publishTime: new Date(Date.now() - 19 * 60 * 60 * 1000).toISOString(),
    thumbnail: 'https://via.placeholder.com/300x200/FF6B6B/FFFFFF?text=TSLA+Analysis',
    comments: 25,
    likes: 191,
    tags: ['TSLA', 'Analysis', 'Catalysts'],
    stockSymbols: ['TSLA'],
  },
  {
    id: '2',
    title: 'BNC - The Trio Intersection Ahead!',
    summary: 'The chart is lining up something interesting: a trio intersection of cycle timing, trendline support, and horizontal demand. This is often where momentum shift...',
    author: 'TheSignalyst',
    publishTime: new Date(Date.now() - 16 * 60 * 60 * 1000).toISOString(),
    thumbnail: 'https://via.placeholder.com/300x200/4ECDC4/FFFFFF?text=BNC+Chart',
    comments: 16,
    likes: 14,
    tags: ['BNC', 'Technical Analysis', 'Chart'],
    stockSymbols: ['BNC'],
  },
  {
    id: '3',
    title: 'Adobe - This triangle breaks now!',
    summary: 'Adobe (NASDAQ:ADBE) just repeats patterns: Analysis summary: Back in 2012 we witnessed a major triangle breakout on Adobe. The following bullrun ended in 2021...',
    author: 'SwingTraderPhilTV',
    publishTime: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    thumbnail: 'https://via.placeholder.com/300x200/45B7D1/FFFFFF?text=ADBE+Video',
    isVideo: true,
    videoDuration: '03:59',
    comments: 12,
    likes: 41,
    tags: ['ADBE', 'Video', 'Technical Analysis'],
    stockSymbols: ['ADBE'],
  },
];

const mockStockDetail: StockDetail = {
  ...mockStocks[0],
  pe: 28.5,
  eps: 8.05,
  dividend: 0.96,
  dividendYield: 0.0042,
  nextEarnings: 'In 57 days',
  analystRating: 4.2,
  priceTarget: 237.98,
  high52Week: 245.0,
  low52Week: 180.0,
  beta: 1.15,
  description: 'Apple Inc. designs, manufactures, and markets smartphones, personal computers, tablets, wearables, and accessories worldwide. The company offers iPhone, Mac, iPad, and wearables, home, and accessories.',
  lastUpdate: new Date().toISOString(),
};

export const TradingViewPage: React.FC = () => {
  const [selectedStock, setSelectedStock] = useState<StockDetail | null>(mockStockDetail);
  const [activeTab, setActiveTab] = useState('us-stocks');

  const handleStockClick = (stock: Stock) => {
    setSelectedStock({
      ...stock,
      pe: 28.5,
      eps: 8.05,
      dividend: 0.96,
      dividendYield: 0.0042,
      nextEarnings: 'In 57 days',
      analystRating: 4.2,
      priceTarget: 237.98,
      high52Week: 245.0,
      low52Week: 180.0,
      beta: 1.15,
      description: 'Apple Inc. designs, manufactures, and markets smartphones, personal computers, tablets, wearables, and accessories worldwide.',
      lastUpdate: new Date().toISOString(),
    });
  };

  const handleIndexClick = (index: MarketIndex) => {
    console.log('Index clicked:', index);
  };

  const handleTradeIdeaClick = (tradeIdea: TradeIdea) => {
    console.log('Trade idea clicked:', tradeIdea);
  };

  return (
    <div className="trading-view-page">
      <TopNavigation />
      
      <div className="trading-view-page__main">
        <MainContent
          indices={mockIndices}
          stocks={mockStocks}
          tradeIdeas={mockTradeIdeas}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          onStockClick={handleStockClick}
          onIndexClick={handleIndexClick}
          onTradeIdeaClick={handleTradeIdeaClick}
        />
        
        <RightSidebar
          indices={mockIndices}
          stocks={mockStocks}
          selectedStock={selectedStock}
          onStockClick={handleStockClick}
        />
      </div>
    </div>
  );
}; 