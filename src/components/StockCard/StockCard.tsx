import React from 'react';
import { useI18n } from '../../i18n/I18nContext';
import { Stock } from '../../types/market';
import { formatCurrency, formatPercentage, getChangeColorClass } from '../../utils/formatters';
import './StockCard.css';

export interface StockCardProps {
  stock: Stock;
  onClick?: (stock: Stock) => void;
  showVolume?: boolean;
  showMarketCap?: boolean;
  className?: string;
}

export const StockCard: React.FC<StockCardProps> = ({
  stock,
  onClick,
  showVolume = false,
  showMarketCap = false,
  className = '',
}) => {
  const { t } = useI18n();

  const handleClick = () => {
    if (onClick) {
      onClick(stock);
    }
  };

  const cardClasses = [
    'stock-card',
    onClick ? 'stock-card--clickable' : '',
    className,
  ].filter(Boolean).join(' ');

  const changeColorClass = getChangeColorClass(stock.changePercent);

  return (
    <div 
      className={cardClasses}
      onClick={handleClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      <div className="stock-card__left">
        <div className="stock-card__symbol">{stock.symbol}</div>
        <div className="stock-card__name">{stock.name}</div>
        {stock.sector && (
          <div className="stock-card__sector">{stock.sector}</div>
        )}
      </div>
      
      <div className="stock-card__right">
        <div className="stock-card__price">
          {formatCurrency(stock.price)}
        </div>
        <div className={`stock-card__change ${changeColorClass}`}>
          {formatPercentage(stock.changePercent)}
        </div>
        
        {showVolume && (
          <div className="stock-card__volume">
            {t('stock.volume')}: {stock.volume.toLocaleString()}
          </div>
        )}
        
        {showMarketCap && (
          <div className="stock-card__market-cap">
            {t('stock.marketCap')}: {stock.marketCap >= 1e12 
              ? `${(stock.marketCap / 1e12).toFixed(2)}T` 
              : stock.marketCap >= 1e9 
                ? `${(stock.marketCap / 1e9).toFixed(2)}B` 
                : stock.marketCap >= 1e6 
                  ? `${(stock.marketCap / 1e6).toFixed(2)}M` 
                  : stock.marketCap.toLocaleString()
            }
          </div>
        )}
      </div>
    </div>
  );
}; 