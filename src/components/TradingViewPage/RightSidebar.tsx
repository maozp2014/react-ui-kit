import React from 'react';
import { Stock, MarketIndex, StockDetail } from '../../types/market';
import './RightSidebar.css';

interface RightSidebarProps {
  indices: MarketIndex[];
  stocks: Stock[];
  selectedStock: StockDetail | null;
  onStockClick: (stock: Stock) => void;
}

export const RightSidebar: React.FC<RightSidebarProps> = ({
  indices,
  selectedStock,
  onStockClick,
}) => {
  const watchlistStocks = [
    { symbol: 'AAPL', name: 'Apple Inc.', price: 229.31, change: 2.15, changePercent: 0.95 },
    { symbol: 'TSLA', name: 'Tesla Inc.', price: 351.67, change: 5.07, changePercent: 1.46 },
    { symbol: 'NFLX', name: 'Netflix Inc.', price: 1226.09, change: 8.02, changePercent: 0.66 },
  ];

  const futures = [
    { symbol: 'USOIL', name: 'Crude Oil Futures', price: 63.31, change: 0.01, changePercent: 0.02 },
  ];

  return (
    <aside className="right-sidebar">
      {/* 自选股表格 */}
      <div className="watchlist-section">
        <div className="watchlist-header">
          <h3>Watchlist</h3>
          <div className="watchlist-controls">
            <svg className="dropdown-arrow" viewBox="0 0 24 24" fill="currentColor">
              <path d="M7 10l5 5 5-5z"/>
            </svg>
            <button className="add-btn">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
              </svg>
            </button>
            <button className="menu-btn">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>
              </svg>
            </button>
          </div>
        </div>

        <div className="watchlist-table">
          <table>
            <thead>
              <tr>
                <th>Symbol</th>
                <th>Last</th>
                <th>Chg</th>
                <th>Chg%</th>
              </tr>
            </thead>
            <tbody>
              {/* 指数 */}
              <tr className="category-header">
                <td colSpan={4}>INDICES</td>
              </tr>
              {indices.map((index) => (
                <tr key={index.symbol} className="index-row">
                  <td className="symbol">{index.symbol}</td>
                  <td className="value">{index.value.toFixed(2)}</td>
                  <td className={`change ${index.change >= 0 ? 'positive' : 'negative'}`}>
                    {index.change >= 0 ? '+' : ''}{index.change.toFixed(2)}
                  </td>
                  <td className={`change-percent ${index.changePercent >= 0 ? 'positive' : 'negative'}`}>
                    {index.changePercent >= 0 ? '+' : ''}{index.changePercent.toFixed(2)}%
                  </td>
                </tr>
              ))}
              
              {/* 股票 */}
              <tr className="category-header">
                <td colSpan={4}>STOCKS</td>
              </tr>
              {watchlistStocks.map((stock) => (
                <tr key={stock.symbol} className="stock-row" onClick={() => onStockClick(stock as Stock)}>
                  <td className="symbol">{stock.symbol}</td>
                  <td className="value">{stock.price.toFixed(2)}</td>
                  <td className={`change ${stock.change >= 0 ? 'positive' : 'negative'}`}>
                    {stock.change >= 0 ? '+' : ''}{stock.change.toFixed(2)}
                  </td>
                  <td className={`change-percent ${stock.changePercent >= 0 ? 'positive' : 'negative'}`}>
                    {stock.changePercent >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%
                  </td>
                </tr>
              ))}
              
              {/* 期货 */}
              <tr className="category-header">
                <td colSpan={4}>FUTURES</td>
              </tr>
              {futures.map((future) => (
                <tr key={future.symbol} className="future-row">
                  <td className="symbol">{future.symbol}</td>
                  <td className="value">{future.price.toFixed(2)}</td>
                  <td className={`change ${future.change >= 0 ? 'positive' : 'negative'}`}>
                    {future.change >= 0 ? '+' : ''}{future.change.toFixed(2)}
                  </td>
                  <td className={`change-percent ${future.changePercent >= 0 ? 'positive' : 'negative'}`}>
                    {future.changePercent >= 0 ? '+' : ''}{future.changePercent.toFixed(2)}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* 股票详情面板 */}
      {selectedStock && (
        <div className="stock-detail-panel">
          <div className="stock-detail-header">
            <div className="stock-logo">{selectedStock.symbol.charAt(0)}</div>
            <div className="stock-info">
              <div className="stock-symbol">{selectedStock.symbol}</div>
              <div className="stock-name">{selectedStock.name}</div>
            </div>
            <button className="menu-btn">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>
              </svg>
            </button>
          </div>

          <div className="stock-detail-company">
            <div className="company-name">{selectedStock.name}</div>
            <div className="company-exchange">NASDAQ</div>
            <div className="company-sector">{selectedStock.sector} • {selectedStock.industry}</div>
          </div>

          <div className="stock-detail-price">
            <div className="current-price">{selectedStock.price.toFixed(2)} USD</div>
            <div className="price-change">
              <span className={`change-value ${selectedStock.change >= 0 ? 'positive' : 'negative'}`}>
                {selectedStock.change >= 0 ? '+' : ''}{selectedStock.change.toFixed(2)}
              </span>
              <span className={`change-percent ${selectedStock.changePercent >= 0 ? 'positive' : 'negative'}`}>
                {selectedStock.changePercent >= 0 ? '+' : ''}{selectedStock.changePercent.toFixed(2)}%
              </span>
            </div>
          </div>

          <div className="stock-detail-status">
            <div className="market-status">Market closed</div>
            <div className="last-update">Last update at 07:59 GMT+8</div>
          </div>

          <div className="analyst-note">
            <div className="note-header">
              <svg className="note-icon" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
              </svg>
              <span>Analysts remain optimistic about Apple (AAPL), with average price targets around $237.98 and some estimates as high as $275, despite reduced holdings by Fullcircle Wealth.</span>
            </div>
            <svg className="arrow-icon" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/>
            </svg>
          </div>

          <div className="stock-detail-stats">
            <div className="stat-item">
              <span className="stat-label">Next earnings report</span>
              <span className="stat-value">{selectedStock.nextEarnings}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Volume</span>
              <span className="stat-value">{(selectedStock.volume / 1e6).toFixed(2)} M</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Average Volume (30D)</span>
              <span className="stat-value">{(selectedStock.avgVolume / 1e6).toFixed(2)} M</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Market capitalization</span>
              <span className="stat-value">{(selectedStock.marketCap / 1e12).toFixed(2)}T</span>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}; 