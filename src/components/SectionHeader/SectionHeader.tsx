import React from 'react';
import { useI18n } from '../../i18n/I18nContext';
import './SectionHeader.css';

export interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  collapsible?: boolean;
  isCollapsed?: boolean;
  onToggle?: () => void;
  showBorder?: boolean;
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  subtitle,
  collapsible = false,
  isCollapsed = false,
  onToggle,
  showBorder = true,
  className = '',
}) => {
  const { t } = useI18n();

  const handleClick = () => {
    if (collapsible && onToggle) {
      onToggle();
    }
  };

  const headerClasses = [
    'section-header',
    collapsible ? 'section-header--collapsible' : '',
    showBorder ? 'section-header--bordered' : '',
    className,
  ].filter(Boolean).join(' ');

  return (
    <div className={headerClasses}>
      <div 
        className="section-header__content"
        onClick={handleClick}
        role={collapsible ? 'button' : undefined}
        tabIndex={collapsible ? 0 : undefined}
      >
        <div className="section-header__main">
          <h2 className="section-header__title">{title}</h2>
          {subtitle && (
            <p className="section-header__subtitle">{subtitle}</p>
          )}
        </div>
        
        {collapsible && (
          <div className="section-header__toggle">
            <svg
              className={`section-header__chevron ${isCollapsed ? 'section-header__chevron--collapsed' : ''}`}
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M6 12L10 8L6 4"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        )}
      </div>
    </div>
  );
}; 