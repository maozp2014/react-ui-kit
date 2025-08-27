import React, { useState, useEffect } from 'react';
import { useI18n } from '../../i18n/I18nContext';
import { SectionHeader } from '../SectionHeader';
import { StockCard } from '../StockCard';
import { MarketIndexTicker } from '../MarketIndexTicker';
import { TradeIdeaCard } from '../TradeIdeaCard';
import { StockDetailPanel } from '../StockDetailPanel';
import { ThemeToggle } from '../ThemeToggle';
import { LanguageToggle } from '../LanguageToggle';
import { Stock, MarketIndex, TradeIdea, StockDetail } from '../../types/market';
import './MarketPage.css';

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
    symbol: 'TSLA',
    name: 'Tesla Inc.',
    price: 351.67,
    change: 5.07,
    changePercent: 1.46,
    volume: 67890000,
    avgVolume: 71230000,
    marketCap: 1.12e12,
    sector: 'Automotive',
    industry: 'Electric Vehicles',
  },
  {
    symbol: 'NFLX',
    name: 'Netflix Inc.',
    price: 1226.09,
    change: 8.02,
    changePercent: 0.66,
    volume: 23450000,
    avgVolume: 25670000,
    marketCap: 2.67e11,
    sector: 'Technology',
    industry: 'Streaming Services',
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

export const MarketPage: React.FC = () => {
  const { t } = useI18n();
  const [selectedStock, setSelectedStock] = useState<StockDetail | null>(mockStockDetail);
  const [collapsedSections, setCollapsedSections] = useState<Record<string, boolean>>({});

  const toggleSection = (sectionKey: string) => {
    setCollapsedSections(prev => ({
      ...prev,
      [sectionKey]: !prev[sectionKey],
    }));
  };

  const handleStockClick = (stock: Stock) => {
    // 这里可以导航到股票详情页面
    console.log('Stock clicked:', stock);
  };

  const handleIndexClick = (index: MarketIndex) => {
    // 这里可以导航到指数详情页面
    console.log('Index clicked:', index);
  };

  const handleTradeIdeaClick = (tradeIdea: TradeIdea) => {
    // 这里可以导航到交易观点详情页面
    console.log('Trade idea clicked:', tradeIdea);
  };

  return (
    <div className="market-page">
      <header className="market-page__header">
        <div className="market-page__header-content">
          <h1 className="market-page__title">
            🇺🇸 {t('market.title')}
          </h1>
          <div className="market-page__controls">
            <ThemeToggle showLabels={false} />
            <LanguageToggle showLabels={false} />
          </div>
        </div>
      </header>

      <main className="market-page__main">
        <div className="market-page__content">
          {/* 市场指数 */}
          <SectionHeader 
            title={t('section.marketIndices')}
            collapsible
            isCollapsed={collapsedSections['indices']}
            onToggle={() => toggleSection('indices')}
          />
          {!collapsedSections['indices'] && (
            <MarketIndexTicker 
              indices={mockIndices}
              onIndexClick={handleIndexClick}
            />
          )}

          {/* 社区趋势 */}
          <SectionHeader 
            title={t('section.communityTrends')}
            collapsible
            isCollapsed={collapsedSections['trends']}
            onToggle={() => toggleSection('trends')}
          />
          {!collapsedSections['trends'] && (
            <div className="market-page__stocks-grid">
              {mockStocks.map((stock) => (
                <StockCard
                  key={stock.symbol}
                  stock={stock}
                  onClick={handleStockClick}
                  showVolume
                  showMarketCap
                />
              ))}
            </div>
          )}

          {/* 交易观点 */}
          <SectionHeader 
            title={t('section.tradeIdeas')}
            collapsible
            isCollapsed={collapsedSections['ideas']}
            onToggle={() => toggleSection('ideas')}
          />
          {!collapsedSections['ideas'] && (
            <div className="market-page__trade-ideas-grid">
              {mockTradeIdeas.map((tradeIdea) => (
                <TradeIdeaCard
                  key={tradeIdea.id}
                  tradeIdea={tradeIdea}
                  onClick={handleTradeIdeaClick}
                />
              ))}
            </div>
          )}
        </div>

        {/* 右侧边栏 */}
        <aside className="market-page__sidebar">
          {selectedStock && (
            <StockDetailPanel
              stock={selectedStock}
              onStockClick={handleStockClick}
            />
          )}
        </aside>
      </main>
    </div>
  );
}; 