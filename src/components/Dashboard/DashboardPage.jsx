import React from 'react';
import DashboardHeader from './DashboardHeader';
import SalesPerformanceChart from './Charts/SalesPerformanceChart';
import MonthlyGraph from './Charts/MonthlyGraph';
import { useTheme } from '../../context/ThemeContext';
import './DashboardPage.css';

const DashboardPage = () => {
  const { theme } = useTheme();
  return (
    <div style={{ minHeight: '100vh', background: theme }}>
      <DashboardHeader />
      <div className="charts-container">
        <SalesPerformanceChart />
        <MonthlyGraph />
      </div>
    </div>
  );
};

export default DashboardPage;