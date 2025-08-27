import React from 'react';
import { Stock, MarketIndex, TradeIdea } from '../../types/market';
import './MainContent.css';

interface MainContentProps {
  indices: MarketIndex[];
  stocks: Stock[];
  tradeIdeas: TradeIdea[];
  activeTab: string;
  onTabChange: (tab: string) => void;
  onStockClick: (stock: Stock) => void;
  onIndexClick: (index: MarketIndex) => void;
  onTradeIdeaClick: (tradeIdea: TradeIdea) => void;
}

export const MainContent: React.FC<MainContentProps> = ({
  stocks,
  tradeIdeas,
  activeTab,
  onTabChange,
}) => {
  const tabs = [
    { id: 'market-summary', label: 'Market summary' },
    { id: 'us-stocks', label: 'US stocks' },
    { id: 'crypto', label: 'Crypto' },
    { id: 'futures', label: 'Futures' },
    { id: 'forex', label: 'Forex' },
    { id: 'economy', label: 'Economy' },
    { id: 'brokers', label: 'Brokers' },
  ];

  return (
    <main className="main-content">
      {/* US Stocks 标题 */}
      <div className="main-content__header">
        <div className="us-stocks-title">
          <span className="flag-icon">🇺🇸</span>
          <h1>US stocks</h1>
          <svg className="arrow-icon" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/>
          </svg>
        </div>
      </div>

      {/* 二级导航标签 */}
      <div className="main-content__tabs">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => onTabChange(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* 社区趋势 */}
      <section className="main-content__section">
        <div className="section-header">
          <h2>Community trends</h2>
          <svg className="arrow-icon" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/>
          </svg>
        </div>
        
        <div className="stocks-scroll-container">
          <div className="stocks-scroll-content">
            {stocks.map((stock) => (
              <div key={stock.symbol} className="stock-card-compact">
                <div className="stock-card-compact__logo">
                  {stock.symbol.charAt(0)}
                </div>
                <div className="stock-card-compact__info">
                  <div className="stock-card-compact__symbol">{stock.symbol}</div>
                  <div className="stock-card-compact__name">{stock.name}</div>
                </div>
                <div className="stock-card-compact__price">
                  <div className="stock-card-compact__price-value">
                    {stock.price.toFixed(2)} USD
                  </div>
                  <div className={`stock-card-compact__change ${
                    stock.changePercent >= 0 ? 'positive' : 'negative'
                  }`}>
                    {stock.changePercent >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%
                  </div>
                </div>
              </div>
            ))}
            <div className="scroll-arrow">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/>
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* 交易观点 */}
      <section className="main-content__section">
        <div className="section-header">
          <h2>Trade ideas</h2>
          <svg className="arrow-icon" viewBox="0 0 24 24" fill="currentColor">
            <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/>
          </svg>
        </div>
        
        <div className="trade-ideas-scroll-container">
          <div className="trade-ideas-scroll-content">
            {tradeIdeas.map((tradeIdea) => (
              <div key={tradeIdea.id} className="trade-idea-card-compact">
                <div className="trade-idea-card-compact__thumbnail">
                  <img 
                    src={tradeIdea.thumbnail} 
                    alt={tradeIdea.title}
                  />
                  {tradeIdea.isVideo && (
                    <div className="video-overlay">
                      <svg className="play-icon" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M8 5v14l11-7z"/>
                      </svg>
                      {tradeIdea.videoDuration && (
                        <span className="video-duration">{tradeIdea.videoDuration}</span>
                      )}
                    </div>
                  )}
                </div>
                
                <div className="trade-idea-card-compact__content">
                  <h3 className="trade-idea-card-compact__title">{tradeIdea.title}</h3>
                  <p className="trade-idea-card-compact__summary">{tradeIdea.summary}</p>
                  
                  <div className="trade-idea-card-compact__meta">
                    <span className="trade-idea-card-compact__author">
                      by {tradeIdea.author}
                    </span>
                    <span className="trade-idea-card-compact__time">
                      {tradeIdea.id === '1' ? '19 hours ago' : 
                       tradeIdea.id === '2' ? '16 hours ago' : 'Aug 26'}
                    </span>
                  </div>
                  
                  <div className="trade-idea-card-compact__engagement">
                    <div className="engagement-item">
                      <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M21.99 4c0-1.1-.89-2-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14l4 4-.01-18zM18 14H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"/>
                      </svg>
                      <span>{tradeIdea.comments}</span>
                    </div>
                    <div className="engagement-item">
                      <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                      </svg>
                      <span>{tradeIdea.likes}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            <div className="scroll-arrow">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/>
              </svg>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}; 