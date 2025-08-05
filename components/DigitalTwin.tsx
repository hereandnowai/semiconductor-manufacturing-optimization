import React, { useState } from 'react';
import { runDigitalTwinSimulation } from '../services/geminiService';

const DigitalTwin: React.FC = () => {
  const [params, setParams] = useState({ temp: 25, pressure: 500, flow: 100 });
  const [result, setResult] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleRunSimulation = async () => {
    setIsLoading(true);
    setResult('');
    try {
      const simResult = await runDigitalTwinSimulation(params);
      setResult(simResult);
    } catch (error) {
      setResult('Failed to run simulation. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleParamChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setParams(prev => ({ ...prev, [name]: Number(value) }));
  };

  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-primary">Digital Twin Simulation</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Simulation Controls */}
        <div className="bg-black/20 p-6 rounded-xl shadow-lg border border-primary/20">
          <h3 className="text-xl font-bold mb-6 text-gray-100">Process Parameters</h3>
          <div className="space-y-6">
            <div>
              <label htmlFor="temp" className="block text-sm font-medium text-gray-300 mb-2">Deposition Temperature (°C)</label>
              <input 
                type="range" 
                id="temp" 
                name="temp"
                min="15" 
                max="35" 
                step="0.5"
                value={params.temp}
                onChange={handleParamChange}
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-primary"
              />
              <div className="text-right font-mono text-primary/80">{params.temp.toFixed(1)} °C</div>
            </div>
            <div>
              <label htmlFor="pressure" className="block text-sm font-medium text-gray-300 mb-2">Chamber Pressure (mTorr)</label>
              <input 
                type="range" 
                id="pressure" 
                name="pressure"
                min="400" 
                max="600" 
                value={params.pressure}
                onChange={handleParamChange}
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-primary"
              />
              <div className="text-right font-mono text-primary/80">{params.pressure} mTorr</div>
            </div>
            <div>
              <label htmlFor="flow" className="block text-sm font-medium text-gray-300 mb-2">Argon Gas Flow (sccm)</label>
              <input 
                type="range" 
                id="flow" 
                name="flow"
                min="80" 
                max="120" 
                value={params.flow}
                onChange={handleParamChange}
                className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-primary"
              />
              <div className="text-right font-mono text-primary/80">{params.flow} sccm</div>
            </div>
          </div>
          <div className="mt-8 text-center">
            <button
              onClick={handleRunSimulation}
              disabled={isLoading}
              className="w-full px-6 py-3 bg-primary text-secondary font-semibold rounded-lg hover:bg-yellow-300 transition-colors disabled:bg-gray-600 disabled:cursor-not-allowed flex items-center justify-center text-lg"
            >
              {isLoading && <SpinnerIcon />}
              {isLoading ? 'Simulating...' : 'Run AI Simulation'}
            </button>
          </div>
        </div>

        {/* Simulation Results */}
        <div className="bg-black/20 p-6 rounded-xl shadow-lg border border-primary/20 min-h-[300px]">
          <h3 className="text-xl font-bold mb-4 text-gray-100">Simulation Output</h3>
          {isLoading && (
            <div className="flex justify-center items-center h-48">
              <p className="text-gray-400">AI is processing the simulation...</p>
            </div>
          )}
          {result && !isLoading && (
            <div className="p-4 bg-black/30 rounded-lg">
              <h4 className="font-bold text-gray-200 mb-2">AI Prediction:</h4>
              <pre className="text-gray-300 whitespace-pre-wrap font-sans">{result}</pre>
            </div>
          )}
           {!result && !isLoading && (
            <div className="flex justify-center items-center h-48">
              <p className="text-gray-500">Adjust parameters and run simulation to see results.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const SpinnerIcon = () => (
    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-secondary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
);

export default DigitalTwin;
