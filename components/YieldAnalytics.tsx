import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { getRootCauseAnalysis } from '../services/geminiService';

const yieldData = [
  { lot: 'A-4518', yield: 98.2 },
  { lot: 'A-4519', yield: 97.5 },
  { lot: 'A-4520', yield: 92.1 }, // Anomaly
  { lot: 'B-1982', yield: 96.8 },
  { lot: 'B-1983', yield: 98.5 },
  { lot: 'C-7701', yield: 97.9 },
];

const YieldAnalytics: React.FC = () => {
  const [analysisResult, setAnalysisResult] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const lowYieldLot = yieldData.find(d => d.yield < 95);

  const handleAnalysis = async () => {
    if (!lowYieldLot) return;
    setIsLoading(true);
    setAnalysisResult('');
    try {
      const result = await getRootCauseAnalysis(lowYieldLot.lot, lowYieldLot.yield);
      setAnalysisResult(result);
    } catch (error) {
      setAnalysisResult('Failed to get analysis. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-primary">Yield Analytics</h2>
      
      {/* Yield Performance Chart */}
      <div className="bg-black/20 p-6 rounded-xl shadow-lg border border-primary/20">
        <h3 className="text-xl font-bold mb-4 text-gray-100">Recent Lot Yield Performance</h3>
        <div className="h-96">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={yieldData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 223, 0, 0.2)" />
              <XAxis dataKey="lot" stroke="#a0aec0" />
              <YAxis domain={[85, 100]} stroke="#a0aec0" label={{ value: 'Yield (%)', angle: -90, position: 'insideLeft', fill: '#a0aec0' }}/>
              <Tooltip
                contentStyle={{ backgroundColor: 'rgba(0, 64, 64, 0.9)', borderColor: 'rgba(255, 223, 0, 0.5)' }}
                cursor={{ fill: 'rgba(255, 223, 0, 0.1)' }}
              />
              <Legend />
              <Bar dataKey="yield" name="Wafer Yield">
                {
                  yieldData.map((entry, index) => (
                    <Bar key={`cell-${index}`} fill={entry.yield < 95 ? '#ef4444' : '#FFDF00'} />
                  ))
                }
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Root Cause Analysis */}
      {lowYieldLot && (
        <div className="bg-black/20 p-6 rounded-xl shadow-lg border border-primary/20">
          <h3 className="text-xl font-bold text-gray-100">Root Cause Analysis Engine</h3>
          <div className="mt-4 p-4 bg-red-900/20 border border-red-500/50 rounded-lg flex items-center justify-between">
            <div>
              <p className="font-bold text-red-300">Low Yield Detected!</p>
              <p className="text-gray-300">Lot <span className="font-mono">{lowYieldLot.lot}</span> shows a yield of <span className="font-bold">{lowYieldLot.yield}%</span>.</p>
            </div>
            <button
              onClick={handleAnalysis}
              disabled={isLoading}
              className="px-6 py-2 bg-primary text-secondary font-semibold rounded-lg hover:bg-yellow-300 transition-colors disabled:bg-gray-600 disabled:cursor-not-allowed flex items-center"
            >
              {isLoading && <SpinnerIcon />}
              {isLoading ? 'Analyzing...' : 'Analyze Root Cause'}
            </button>
          </div>
          {analysisResult && (
            <div className="mt-4 p-4 bg-black/30 rounded-lg">
              <h4 className="font-bold text-gray-200 mb-2">AI Analysis Results:</h4>
              <pre className="text-gray-300 whitespace-pre-wrap font-sans">{analysisResult}</pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

const SpinnerIcon = () => (
    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-secondary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
);

export default YieldAnalytics;
