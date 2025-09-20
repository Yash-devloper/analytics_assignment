import React, { useState } from 'react';
import DashboardHeader from '../Dashboard/DashboardHeader';
import './SettingsPage.css';
import { useTheme } from '../../context/ThemeContext';

const COLOR_THEMES = [
  {
    name: 'Default Blue',
    gradient: 'linear-gradient(120deg, #e0e7ff 0%, #f0f4ff 100%)'
  },
  {
    name: 'Education Green',
    gradient: 'linear-gradient(120deg, #d4fc79 0%, #96e6a1 100%)'
  },
  {
    name: 'Modern Purple',
    gradient: 'linear-gradient(120deg, #a18cd1 0%, #fbc2eb 100%)'
  },
  {
    name: 'Sunset Orange',
    gradient: 'linear-gradient(120deg, #ffecd2 0%, #fcb69f 100%)'
  }
];

const SettingsPage = () => {
  const { theme, setTheme } = useTheme();
  const [selectedTheme, setSelectedTheme] = useState(
    localStorage.getItem('dashboardTheme') || COLOR_THEMES[0].gradient
  );

  const handleThemeChange = (gradient) => {
    setSelectedTheme(gradient);
    setTheme(gradient); // Update global theme context
  };

  return (
    <div style={{ minHeight: '100vh', background: theme }}>
      <DashboardHeader />
      <div className="settings-page-centered">
        <h2>Settings</h2>
        <div className="theme-section">
          <h3>Choose Dashboard Color Theme</h3>
          <div className="theme-options">
            {COLOR_THEMES.map((t) => (
              <button
                key={t.name}
                className={`theme-btn${selectedTheme === t.gradient ? ' selected' : ''}`}
                style={{ background: t.gradient }}
                onClick={() => handleThemeChange(t.gradient)}
              >
                {t.name}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;