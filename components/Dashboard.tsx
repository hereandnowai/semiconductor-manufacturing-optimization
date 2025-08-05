import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { SensorDataPoint } from '../types';

const initialSensorData: SensorDataPoint[] = [
  { time: '08:00', temperature: 22.1, pressure: 550, gasFlow: 101 },
  { time: '08:05', temperature: 22.2, pressure: 552, gasFlow: 100 },
  { time: '08:10', temperature: 22.1, pressure: 549, gasFlow: 102 },
  { time: '08:15', temperature: 22.3, pressure: 555, gasFlow: 99 },
  { time: '08:20', temperature: 22.5, pressure: 551, gasFlow: 101 },
];

const Dashboard: React.FC = () => {
  const [sensorData, setSensorData] = useState<SensorDataPoint[]>(initialSensorData);

  useEffect(() => {
    const interval = setInterval(() => {
      setSensorData(prevData => {
        const lastPoint = prevData[prevData.length - 1];
        const newTime = new Date(new Date(`1970-01-01T${lastPoint.time}:00Z`).getTime() + 5 * 60000).toTimeString().substring(0, 5);
        
        const newPoint: SensorDataPoint = {
          time: newTime,
          temperature: parseFloat((lastPoint.temperature + (Math.random() - 0.5) * 0.2).toFixed(1)),
          pressure: Math.round(lastPoint.pressure + (Math.random() - 0.5) * 5),
          gasFlow: Math.round(lastPoint.gasFlow + (Math.random() - 0.5) * 2),
        };

        const newData = [...prevData, newPoint];
        if (newData.length > 20) {
          newData.shift(); // Keep the chart from getting too crowded
        }
        return newData;
      });
    }, 5000); // Update every 5 seconds

    return () => clearInterval(interval);
  }, []);
  
  const isTempAlert = sensorData[sensorData.length - 1].temperature > 22.4;

  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-primary">Dashboard Overview</h2>
      
      {/* Key Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard title="Overall Yield" value="96.4%" change="+0.2%" isPositive={true} />
        <MetricCard title="Critical Alerts" value="1" change="Temp Spike" isPositive={false} />
        <MetricCard title="Equipment Status" value="99% Online" change="1 Pending" isPositive={true} />
        <MetricCard title="WIP Lots" value="247" change="+5 this hour" isPositive={true} />
      </div>

      {/* Real-time Monitoring */}
      <div className="bg-black/20 p-6 rounded-xl shadow-lg border border-primary/20">
        <h3 className="text-xl font-bold mb-4 text-gray-100">Real-Time Process Monitoring (PVD Chamber 3)</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={sensorData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 223, 0, 0.2)" />
              <XAxis dataKey="time" stroke="#a0aec0" />
              <YAxis yAxisId="left" stroke="#FFDF00" label={{ value: 'Temp (°C)', angle: -90, position: 'insideLeft', fill: '#FFDF00' }} />
              <YAxis yAxisId="right" orientation="right" stroke="#00E0E0" label={{ value: 'Pressure (mTorr)', angle: -90, position: 'insideRight', fill: '#00E0E0' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(0, 64, 64, 0.9)',
                  borderColor: 'rgba(255, 223, 0, 0.5)',
                  color: '#e2e8f0'
                }}
              />
              <Legend />
              <Line yAxisId="left" type="monotone" dataKey="temperature" stroke={isTempAlert ? "#ef4444" : "#FFDF00"} strokeWidth={2} dot={false} name="Temperature" />
              <Line yAxisId="right" type="monotone" dataKey="pressure" stroke="#00E0E0" strokeWidth={2} dot={false} name="Pressure" />
              <Line yAxisId="right" type="monotone" dataKey="gasFlow" stroke="#34d399" strokeWidth={2} dot={false} name="Gas Flow (sccm)" visibility="hidden" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
      
      {/* Other Summaries */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-black/20 p-6 rounded-xl shadow-lg border border-primary/20">
          <h3 className="text-xl font-bold mb-4 text-gray-100">Yield Prediction Summary</h3>
          <div className="space-y-3">
            <p className="text-gray-400">AI predicts stable high yield for upcoming lots.</p>
            <div className="flex justify-between items-center">
              <span className="font-medium">Lot A-4521</span>
              <span className="font-bold text-green-400">98.1% (Predicted)</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="font-medium">Lot B-1984</span>
              <span className="font-bold text-green-400">97.5% (Predicted)</span>
            </div>
          </div>
        </div>
        <div className="bg-black/20 p-6 rounded-xl shadow-lg border border-primary/20">
          <h3 className="text-xl font-bold mb-4 text-gray-100">Predictive Maintenance</h3>
          <div className="space-y-3">
            <p className="text-gray-400">Upcoming maintenance based on AI-driven health scores.</p>
            <div className="flex justify-between items-center">
              <span className="font-medium">Etcher #4</span>
              <span className="font-bold text-amber-400">Service in 72 hours</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="font-medium">CMP Unit #2</span>
              <span className="font-bold text-gray-400">Nominal</span>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

interface MetricCardProps {
    title: string;
    value: string;
    change: string;
    isPositive: boolean;
}

const MetricCard: React.FC<MetricCardProps> = ({ title, value, change, isPositive }) => (
    <div className="bg-black/20 p-5 rounded-xl border border-primary/20 shadow-md">
        <p className="text-sm text-gray-400 font-medium">{title}</p>
        <p className="text-3xl font-bold text-white mt-1">{value}</p>
        <p className={`text-sm mt-2 font-semibold ${isPositive ? 'text-green-400' : 'text-red-400'}`}>
            {change}
        </p>
    </div>
);


export default Dashboard;
