import React from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import { useI18n } from '../../i18n/I18nContext';
import './ThemeToggle.css';

export interface ThemeToggleProps {
  className?: string;
  showLabels?: boolean;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({
  className = '',
  showLabels = true,
}) => {
  const { theme, changeTheme } = useTheme();
  const { t } = useI18n();

  const themes = [
    { value: 'light', icon: '☀️', label: t('theme.light') },
    { value: 'dark', icon: '🌙', label: t('theme.dark') },
    { value: 'auto', icon: '🔄', label: t('theme.auto') },
  ] as const;

  const handleThemeChange = (newTheme: 'light' | 'dark' | 'auto') => {
    changeTheme(newTheme);
  };

  const toggleClasses = [
    'theme-toggle',
    className,
  ].filter(Boolean).join(' ');

  return (
    <div className={toggleClasses}>
      {themes.map((themeOption) => (
        <button
          key={themeOption.value}
          className={`theme-toggle__button ${theme === themeOption.value ? 'theme-toggle__button--active' : ''}`}
          onClick={() => handleThemeChange(themeOption.value)}
          title={themeOption.label}
          aria-label={themeOption.label}
        >
          <span className="theme-toggle__icon">{themeOption.icon}</span>
          {showLabels && (
            <span className="theme-toggle__label">{themeOption.label}</span>
          )}
        </button>
      ))}
    </div>
  );
}; 