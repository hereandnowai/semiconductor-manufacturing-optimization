import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';

const equipmentData = [
  { id: 'Etcher #4', type: 'Etcher', status: 'Warning', health: 72, nextService: '72 hours' },
  { id: 'PVD Chamber 3', type: 'Deposition', status: 'Online', health: 98, nextService: '120 days' },
  { id: 'CMP Unit #2', type: 'Polisher', status: 'Online', health: 95, nextService: '95 days' },
  { id: 'Litho Stepper 1', type: 'Lithography', status: 'Online', health: 99, nextService: '180 days' },
  { id: 'Ion Implanter 5', type: 'Implanter', status: 'Error', health: 45, nextService: 'Immediate' },
];

const vibrationData = Array.from({ length: 50 }, (_, i) => ({
  time: i,
  vibration: 0.5 + Math.random() * 0.2 + (i > 40 ? Math.random() * 0.8 : 0),
}));

const EquipmentHealth: React.FC = () => {
  const getStatusClass = (status: string) => {
    switch (status) {
      case 'Online': return 'bg-green-500/20 text-green-400';
      case 'Warning': return 'bg-yellow-500/20 text-yellow-400';
      case 'Error': return 'bg-red-500/20 text-red-400';
      default: return 'bg-gray-600/20 text-gray-300';
    }
  };

  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-primary">Equipment Health & Predictive Maintenance</h2>

      {/* Equipment Status Table */}
      <div className="bg-black/20 p-6 rounded-xl shadow-lg border border-primary/20">
        <h3 className="text-xl font-bold mb-4 text-gray-100">Live Equipment Status</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="border-b border-primary/30 text-sm text-gray-400">
              <tr>
                <th className="p-3">Equipment ID</th>
                <th className="p-3">Type</th>
                <th className="p-3 text-center">Status</th>
                <th className="p-3 text-center">AI Health Score</th>
                <th className="p-3">Predicted Service Date</th>
              </tr>
            </thead>
            <tbody>
              {equipmentData.map(eq => (
                <tr key={eq.id} className="border-b border-primary/20 hover:bg-black/30">
                  <td className="p-3 font-semibold">{eq.id}</td>
                  <td className="p-3 text-gray-300">{eq.type}</td>
                  <td className="p-3 text-center">
                    <span className={`px-3 py-1 text-xs font-bold rounded-full ${getStatusClass(eq.status)}`}>
                      {eq.status}
                    </span>
                  </td>
                  <td className="p-3 text-center font-mono">{eq.health}%</td>
                  <td className="p-3 text-gray-300">{eq.nextService}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Anomaly Detection Chart */}
      <div className="bg-black/20 p-6 rounded-xl shadow-lg border border-primary/20">
        <h3 className="text-xl font-bold mb-4 text-gray-100">Vibration Anomaly Detection (Etcher #4)</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={vibrationData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 223, 0, 0.2)" />
              <XAxis dataKey="time" stroke="#a0aec0" name="Time (s)" />
              <YAxis domain={[0, 2]} stroke="#a0aec0" label={{ value: 'Vibration (g)', angle: -90, position: 'insideLeft', fill: '#a0aec0' }}/>
              <Tooltip
                contentStyle={{ backgroundColor: 'rgba(0, 64, 64, 0.9)', borderColor: 'rgba(255, 223, 0, 0.5)' }}
                labelStyle={{ color: '#e2e8f0' }}
              />
              <ReferenceLine y={1.0} label={{ value: "Warning Threshold", position: 'insideTopRight', fill: '#facc15' }} stroke="#facc15" strokeDasharray="4 4" />
              <Line type="monotone" dataKey="vibration" stroke="#FFDF00" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default EquipmentHealth;
