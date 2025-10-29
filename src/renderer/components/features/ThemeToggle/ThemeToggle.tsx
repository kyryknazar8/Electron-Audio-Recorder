import React from 'react';
import { useTheme } from '../../../contexts/ThemeContext';
import { Button, Icon } from '../../ui';

const ThemeToggle: React.FC = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <Button
      onClick={toggleTheme}
      variant="secondary"
      size="md"
      className="theme-toggle"
      title={theme === 'light' ? 'Toggle dark theme' : 'Toggle light theme'}
    >
      <Icon 
        name={theme === 'light' ? 'moon' : 'sun'} 
        size="sm" 
      />
      <span>{theme === 'light' ? 'Dark' : 'Light'}</span>
    </Button>
  );
};

export default ThemeToggle;
