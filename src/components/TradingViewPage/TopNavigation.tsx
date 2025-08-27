import React from 'react';
import './TopNavigation.css';

export const TopNavigation: React.FC = () => {
  return (
    <header className="top-navigation">
      <div className="top-navigation__container">
        {/* 左侧：Logo和搜索 */}
        <div className="top-navigation__left">
          <div className="top-navigation__logo">
            <div className="logo-icon">TV</div>
            <span className="logo-text">TradingView</span>
          </div>
          
          <div className="top-navigation__search">
            <input 
              type="text" 
              placeholder="Search (Ctrl+K)" 
              className="search-input"
            />
          </div>
        </div>

        {/* 中间：主导航 */}
        <nav className="top-navigation__center">
          <a href="#" className="nav-link">Products</a>
          <a href="#" className="nav-link">Community</a>
          <a href="#" className="nav-link">Markets</a>
          <a href="#" className="nav-link">Brokers</a>
          <a href="#" className="nav-link">More</a>
        </nav>

        {/* 右侧：折扣横幅和操作按钮 */}
        <div className="top-navigation__right">
          <div className="discount-banner">
            <div className="discount-icon">M</div>
            <span className="discount-text">You have a discount Get up to 80% off.</span>
          </div>
          
          <div className="top-navigation__actions">
            <button className="action-btn watchlist-btn">
              <span>Watchlist</span>
              <svg className="dropdown-arrow" viewBox="0 0 24 24" fill="currentColor">
                <path d="M7 10l5 5 5-5z"/>
              </svg>
            </button>
            
            <button className="action-btn add-btn">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"/>
              </svg>
            </button>
            
            <button className="action-btn menu-btn">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/>
              </svg>
            </button>
            
            <button className="action-btn chat-btn">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M20 2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h4l4 4 4-4h4c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/>
              </svg>
            </button>
            
            <button className="action-btn notification-btn">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.89 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"/>
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}; 