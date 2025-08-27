import React from 'react';
import { useI18n } from '../../i18n/I18nContext';
import './LanguageToggle.css';

export interface LanguageToggleProps {
  className?: string;
  showLabels?: boolean;
}

export const LanguageToggle: React.FC<LanguageToggleProps> = ({
  className = '',
  showLabels = true,
}) => {
  const { language, changeLanguage } = useI18n();

  const languages = [
    { value: 'zh-CN', icon: '🇨🇳', label: '中文' },
    { value: 'en-US', icon: '🇺🇸', label: 'English' },
  ] as const;

  const handleLanguageChange = (newLanguage: 'zh-CN' | 'en-US') => {
    changeLanguage(newLanguage);
  };

  const toggleClasses = [
    'language-toggle',
    className,
  ].filter(Boolean).join(' ');

  return (
    <div className={toggleClasses}>
      {languages.map((langOption) => (
        <button
          key={langOption.value}
          className={`language-toggle__button ${language === langOption.value ? 'language-toggle__button--active' : ''}`}
          onClick={() => handleLanguageChange(langOption.value)}
          title={langOption.label}
          aria-label={langOption.label}
        >
          <span className="language-toggle__icon">{langOption.icon}</span>
          {showLabels && (
            <span className="language-toggle__label">{langOption.label}</span>
          )}
        </button>
      ))}
    </div>
  );
}; 