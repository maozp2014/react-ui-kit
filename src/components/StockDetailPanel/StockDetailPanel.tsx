import React, { useState, useEffect } from 'react';
import { useI18n } from '../../i18n/I18nContext';
import { StockDetail } from '../../types/market';
import { formatCurrency, formatPercentage, formatNumber, getChangeColorClass } from '../../utils/formatters';
import './StockDetailPanel.css';

export interface StockDetailPanelProps {
  stock: StockDetail;
  onStockClick?: (stock: StockDetail) => void;
  autoUpdate?: boolean;
  updateInterval?: number;
  className?: string;
}

export const StockDetailPanel: React.FC<StockDetailPanelProps> = ({
  stock,
  onStockClick,
  autoUpdate = true,
  updateInterval = 5000, // 5秒
  className = '',
}) => {
  const { t } = useI18n();
  const [currentStock, setCurrentStock] = useState<StockDetail>(stock);
  const [isUpdating, setIsUpdating] = useState(false);

  // 模拟实时数据更新
  useEffect(() => {
    if (!autoUpdate) return;

    const interval = setInterval(() => {
      setIsUpdating(true);
      
      // 模拟价格变化
      const priceChange = (Math.random() - 0.5) * 2;
      const newPrice = currentStock.price + priceChange;
      const newChange = currentStock.change + priceChange;
      const newChangePercent = (newChange / (newPrice - newChange)) * 100;

      setCurrentStock(prev => ({
        ...prev,
        price: newPrice,
        change: newChange,
        changePercent: newChangePercent,
        lastUpdate: new Date().toISOString(),
      }));
      
      setTimeout(() => setIsUpdating(false), 500);
    }, updateInterval);

    return () => clearInterval(interval);
  }, [autoUpdate, updateInterval, currentStock.price, currentStock.change]);

  const handleStockClick = () => {
    if (onStockClick) {
      onStockClick(currentStock);
    }
  };

  const panelClasses = [
    'stock-detail-panel',
    className,
  ].filter(Boolean).join(' ');

  const changeColorClass = getChangeColorClass(currentStock.changePercent);

  const statsData = [
    { label: t('stock.nextEarnings'), value: currentStock.nextEarnings },
    { label: t('stock.volume'), value: `${(currentStock.volume / 1e6).toFixed(2)}M` },
    { label: t('stock.avgVolume'), value: `${(currentStock.avgVolume / 1e6).toFixed(2)}M` },
    { label: t('stock.marketCap'), value: currentStock.marketCap >= 1e12 
      ? `${(currentStock.marketCap / 1e12).toFixed(2)}T` 
      : currentStock.marketCap >= 1e9 
        ? `${(currentStock.marketCap / 1e9).toFixed(2)}B` 
        : currentStock.marketCap >= 1e6 
          ? `${(currentStock.marketCap / 1e6).toFixed(2)}M` 
          : currentStock.marketCap.toLocaleString()
    },
    { label: 'P/E Ratio', value: currentStock.pe.toFixed(2) },
    { label: 'EPS', value: formatCurrency(currentStock.eps) },
    { label: 'Dividend', value: formatCurrency(currentStock.dividend) },
    { label: 'Dividend Yield', value: `${(currentStock.dividendYield * 100).toFixed(2)}%` },
    { label: '52W High', value: formatCurrency(currentStock.high52Week) },
    { label: '52W Low', value: formatCurrency(currentStock.low52Week) },
    { label: 'Beta', value: currentStock.beta.toFixed(2) },
  ];

  return (
    <div className={panelClasses}>
      <div className="stock-detail-panel__header">
        <div className="stock-detail-panel__company-info">
          <div className="stock-detail-panel__logo">
            {/* 这里可以放置公司logo */}
            <div className="stock-detail-panel__logo-placeholder">
              {currentStock.symbol.charAt(0)}
            </div>
          </div>
          <div className="stock-detail-panel__company-details">
            <h2 className="stock-detail-panel__symbol">{currentStock.symbol}</h2>
            <h3 className="stock-detail-panel__name">{currentStock.name}</h3>
            <p className="stock-detail-panel__sector">
              {currentStock.sector} • {currentStock.industry}
            </p>
          </div>
        </div>
        
        <div className="stock-detail-panel__price-info">
          <div className={`stock-detail-panel__price ${isUpdating ? 'stock-detail-panel__price--updating' : ''}`}>
            {formatCurrency(currentStock.price)}
          </div>
          <div className={`stock-detail-panel__change ${changeColorClass}`}>
            {formatCurrency(currentStock.change)} ({formatPercentage(currentStock.changePercent)})
          </div>
          <div className="stock-detail-panel__market-status">
            {t('stock.marketClosed')}
          </div>
          <div className="stock-detail-panel__last-update">
            {t('stock.lastUpdate')}: {new Date(currentStock.lastUpdate).toLocaleTimeString()}
          </div>
        </div>
      </div>

      <div className="stock-detail-panel__analyst-note">
        <div className="stock-detail-panel__note-content">
          <p>
            Analysts remain optimistic about {currentStock.symbol}, with average price targets around {formatCurrency(currentStock.priceTarget)} and some estimates as high as {formatCurrency(currentStock.priceTarget * 1.15)}, despite reduced holdings by Fullcircle Wealth.
          </p>
        </div>
        <button className="stock-detail-panel__note-toggle">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M6 12L10 8L6 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>

      <div className="stock-detail-panel__stats">
        <h4 className="stock-detail-panel__stats-title">Key Stats</h4>
        <div className="stock-detail-panel__stats-grid">
          {statsData.map((stat, index) => (
            <div key={index} className="stock-detail-panel__stat-item">
              <span className="stock-detail-panel__stat-label">{stat.label}</span>
              <span className="stock-detail-panel__stat-value">{stat.value}</span>
            </div>
          ))}
        </div>
      </div>

      {currentStock.description && (
        <div className="stock-detail-panel__description">
          <h4 className="stock-detail-panel__description-title">About {currentStock.symbol}</h4>
          <p className="stock-detail-panel__description-text">{currentStock.description}</p>
        </div>
      )}
    </div>
  );
}; 