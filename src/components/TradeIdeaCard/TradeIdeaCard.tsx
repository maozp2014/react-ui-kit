import React from 'react';
import { useI18n } from '../../i18n/I18nContext';
import { TradeIdea } from '../../types/market';
import { formatRelativeTime } from '../../utils/formatters';
import './TradeIdeaCard.css';

export interface TradeIdeaCardProps {
  tradeIdea: TradeIdea;
  onClick?: (tradeIdea: TradeIdea) => void;
  className?: string;
}

export const TradeIdeaCard: React.FC<TradeIdeaCardProps> = ({
  tradeIdea,
  onClick,
  className = '',
}) => {
  const { t } = useI18n();

  const handleClick = () => {
    if (onClick) {
      onClick(tradeIdea);
    }
  };

  const cardClasses = [
    'trade-idea-card',
    onClick ? 'trade-idea-card--clickable' : '',
    className,
  ].filter(Boolean).join(' ');

  return (
    <div 
      className={cardClasses}
      onClick={handleClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      <div className="trade-idea-card__header">
        {tradeIdea.thumbnail && (
          <div className="trade-idea-card__thumbnail">
            <img 
              src={tradeIdea.thumbnail} 
              alt={tradeIdea.title}
              className="trade-idea-card__thumbnail-img"
            />
            {tradeIdea.isVideo && (
              <div className="trade-idea-card__video-overlay">
                <svg className="trade-idea-card__play-icon" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M8 5v14l11-7z"/>
                </svg>
                {tradeIdea.videoDuration && (
                  <span className="trade-idea-card__duration">{tradeIdea.videoDuration}</span>
                )}
              </div>
            )}
          </div>
        )}
        
        <div className="trade-idea-card__content">
          <h3 className="trade-idea-card__title">{tradeIdea.title}</h3>
          <p className="trade-idea-card__summary">{tradeIdea.summary}</p>
          
          <div className="trade-idea-card__meta">
            <span className="trade-idea-card__author">
              {t('tradeIdea.by')} {tradeIdea.author}
            </span>
            <span className="trade-idea-card__time">
              {formatRelativeTime(tradeIdea.publishTime)}
            </span>
          </div>
          
          {tradeIdea.tags && tradeIdea.tags.length > 0 && (
            <div className="trade-idea-card__tags">
              {tradeIdea.tags.slice(0, 3).map((tag, index) => (
                <span key={index} className="trade-idea-card__tag">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
      
      <div className="trade-idea-card__footer">
        <div className="trade-idea-card__engagement">
          <div className="trade-idea-card__engagement-item">
            <svg className="trade-idea-card__icon" viewBox="0 0 24 24" fill="currentColor">
              <path d="M21.99 4c0-1.1-.89-2-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14l4 4-.01-18zM18 14H6v-2h12v2zm0-3H6V9h12v2zm0-3H6V6h12v2z"/>
            </svg>
            <span>{tradeIdea.comments}</span>
          </div>
          <div className="trade-idea-card__engagement-item">
            <svg className="trade-idea-card__icon" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
            <span>{tradeIdea.likes}</span>
          </div>
        </div>
        
        {onClick && (
          <button className="trade-idea-card__read-more">
            {t('tradeIdea.readMore')}
          </button>
        )}
      </div>
    </div>
  );
}; 