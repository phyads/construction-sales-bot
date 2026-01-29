import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import DashboardView from './components/DashboardView';
import StrategyView from './components/StrategyView';
import TrainingView from './components/TrainingView';
import PipelineView from './components/PipelineView';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardView />;
      case 'strategy':
        return <StrategyView />;
      case 'coaching':
        return <TrainingView />;
      case 'pipeline':
        return <PipelineView />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden font-inter">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-1 overflow-auto relative">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;
