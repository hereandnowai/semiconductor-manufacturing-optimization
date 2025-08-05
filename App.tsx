import React, { useState } from 'react';
import { Tab } from './types';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import YieldAnalytics from './components/YieldAnalytics';
import DefectViewer from './components/DefectViewer';
import EquipmentHealth from './components/EquipmentHealth';
import DigitalTwin from './components/DigitalTwin';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.Dashboard);

  const renderContent = () => {
    switch (activeTab) {
      case Tab.Dashboard:
        return <Dashboard />;
      case Tab.YieldAnalytics:
        return <YieldAnalytics />;
      case Tab.DefectViewer:
        return <DefectViewer />;
      case Tab.EquipmentHealth:
        return <EquipmentHealth />;
      case Tab.DigitalTwin:
        return <DigitalTwin />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex h-screen bg-secondary font-sans">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="flex-1 overflow-y-auto p-8">
        {renderContent()}
      </main>
    </div>
  );
};

export default App;
