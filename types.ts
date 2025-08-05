
export enum Tab {
  Dashboard = 'Dashboard',
  YieldAnalytics = 'Yield Analytics',
  DefectViewer = 'Defect Viewer',
  EquipmentHealth = 'Equipment Health',
  DigitalTwin = 'Digital Twin',
}

export interface SensorDataPoint {
  time: string;
  temperature: number;
  pressure: number;
  gasFlow: number;
}

export interface Defect {
  type: string;
  position: {
    x: number;
    y: number;
  };
  severity: 'Low' | 'Medium' | 'High';
}
