import React from 'react';
import { Tab } from '../types';

interface SidebarProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: Tab.Dashboard, icon: <IconLayoutDashboard /> },
    { id: Tab.YieldAnalytics, icon: <IconChartPie /> },
    { id: Tab.DefectViewer, icon: <IconScan /> },
    { id: Tab.EquipmentHealth, icon: <IconHeartbeat /> },
    { id: Tab.DigitalTwin, icon: <IconBinaryTree /> },
  ];

  return (
    <aside className="w-64 bg-black/20 p-6 flex flex-col justify-between border-r border-primary/20">
      <div>
        <div className="flex items-center justify-center mb-10">
          <img src="https://raw.githubusercontent.com/hereandnowai/images/refs/heads/main/logos/HNAI%20Title%20-Teal%20%26%20Golden%20Logo%20-%20DESIGN%203%20-%20Raj-07.png" alt="HERE AND NOW AI Logo" className="h-16" />
        </div>
        <nav className="space-y-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center space-x-4 px-4 py-3 rounded-lg transition-all duration-200 ${
                activeTab === item.id
                  ? 'bg-primary text-secondary font-bold shadow-lg'
                  : 'text-gray-300 hover:bg-black/20 hover:text-primary'
              }`}
            >
              <span className="h-6 w-6">{item.icon}</span>
              <span className="font-semibold">{item.id}</span>
            </button>
          ))}
        </nav>
      </div>
      <div className="text-center text-xs text-gray-400 space-y-4">
        <div className="font-semibold text-gray-300">
            <p>Developed by Sivakumar Pandian</p>
            <p className="text-gray-500">[ AI Products Engineering Team ]</p>
        </div>
         <p className="italic text-primary/80">“designed with passion for innovation”</p>
      </div>
    </aside>
  );
};

// SVG Icons (defined within the component for simplicity)
const IconLayoutDashboard: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 8.25 20.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z" />
    </svg>
);
const IconChartPie: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6a7.5 7.5 0 1 0 7.5 7.5h-7.5V6Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 10.5H21A7.5 7.5 0 0 0 13.5 3v7.5Z" />
    </svg>
);
const IconScan: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 4.5a3.75 3.75 0 0 0-3.75 3.75v1.5c0 1.52.988 2.825 2.375 3.393m19.5-3.393A3.75 3.75 0 0 0 19.5 4.5v-1.5c0-1.52-.988-2.825-2.375-3.393m-14.25 0A3.75 3.75 0 0 0 7.5 4.5v1.5c0 1.52.988 2.825 2.375 3.393m7.5-3.393A3.75 3.75 0 0 0 16.5 4.5v-1.5c0-1.52-.988-2.825-2.375-3.393M3.75 19.5a3.75 3.75 0 0 0 3.75-3.75v-1.5c0-1.52-.988-2.825-2.375-3.393m19.5 3.393a3.75 3.75 0 0 0-3.75-3.75v1.5c0 1.52.988 2.825 2.375 3.393m-14.25 0a3.75 3.75 0 0 0 3.75-3.75v-1.5c0-1.52-.988-2.825-2.375-3.393m7.5 3.393a3.75 3.75 0 0 0-3.75-3.75v1.5c0 1.52.988 2.825 2.375 3.393" />
    </svg>
);
const IconHeartbeat: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
    </svg>
);
const IconBinaryTree: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
    </svg>
);


export default Sidebar;
