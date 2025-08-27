import React, { useState, useEffect } from 'react';
import { useI18n } from '../../i18n/I18nContext';
import { MarketIndex } from '../../types/market';
import { formatNumber, formatPercentage, getChangeColorClass } from '../../utils/formatters';
import './MarketIndexTicker.css';

export interface MarketIndexTickerProps {
  indices: MarketIndex[];
  onIndexClick?: (index: MarketIndex) => void;
  autoUpdate?: boolean;
  updateInterval?: number;
  className?: string;
}

export const MarketIndexTicker: React.FC<MarketIndexTickerProps> = ({
  indices,
  onIndexClick,
  autoUpdate = true,
  updateInterval = 15000, // 15秒
  className = '',
}) => {
  const { t } = useI18n();
  const [currentIndices, setCurrentIndices] = useState<MarketIndex[]>(indices);
  const [isUpdating, setIsUpdating] = useState(false);

  // 模拟数据更新
  useEffect(() => {
    if (!autoUpdate) return;

    const interval = setInterval(() => {
      setIsUpdating(true);
      
      // 模拟数据变化
      const updatedIndices = currentIndices.map(index => ({
        ...index,
        value: index.value + (Math.random() - 0.5) * 10,
        change: index.change + (Math.random() - 0.5) * 5,
        changePercent: index.changePercent + (Math.random() - 0.5) * 0.1,
      }));

      setCurrentIndices(updatedIndices);
      
      // 短暂显示更新状态
      setTimeout(() => setIsUpdating(false), 300);
    }, updateInterval);

    return () => clearInterval(interval);
  }, [autoUpdate, updateInterval, currentIndices]);

  const handleIndexClick = (index: MarketIndex) => {
    if (onIndexClick) {
      onIndexClick(index);
    }
  };

  const tickerClasses = [
    'market-index-ticker',
    className,
  ].filter(Boolean).join(' ');

  return (
    <div className={tickerClasses}>
      <div className="market-index-ticker__grid">
        {currentIndices.map((index) => {
          const changeColorClass = getChangeColorClass(index.changePercent);
          
          return (
            <div
              key={index.symbol}
              className={`market-index-ticker__item ${onIndexClick ? 'market-index-ticker__item--clickable' : ''} ${isUpdating ? 'market-index-ticker__item--updating' : ''}`}
              onClick={() => handleIndexClick(index)}
              role={onIndexClick ? 'button' : undefined}
              tabIndex={onIndexClick ? 0 : undefined}
            >
              <div className="market-index-ticker__name">{index.name}</div>
              <div className="market-index-ticker__value">
                {formatNumber(index.value, 2)}
              </div>
              <div className={`market-index-ticker__change ${changeColorClass}`}>
                {formatNumber(index.change, 2)}
              </div>
              <div className={`market-index-ticker__change-percent ${changeColorClass}`}>
                {formatPercentage(index.changePercent)}
              </div>
            </div>
          );
        })}
      </div>
      
      {autoUpdate && (
        <div className="market-index-ticker__status">
          <span className="market-index-ticker__update-indicator">
            {isUpdating ? t('common.updated') : t('common.loading')}
          </span>
        </div>
      )}
    </div>
  );
}; 