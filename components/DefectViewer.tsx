import React, { useState } from 'react';
import { analyzeWaferDefects } from '../services/geminiService';
import { Defect } from '../types';

const DefectViewer: React.FC = () => {
  const [defects, setDefects] = useState<Defect[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [analysisPerformed, setAnalysisPerformed] = useState(false);
  
  const waferImageUrl = 'https://picsum.photos/seed/wafer/500/500';

  const handleAnalysis = async () => {
    setIsLoading(true);
    setDefects([]);
    try {
      const result = await analyzeWaferDefects();
      if (result && result.defects) {
        setDefects(result.defects);
      }
    } catch (error) {
      console.error("Analysis failed:", error);
    } finally {
      setIsLoading(false);
      setAnalysisPerformed(true);
    }
  };
  
  const getSeverityColor = (severity: 'Low' | 'Medium' | 'High') => {
      switch(severity) {
          case 'Low': return 'border-yellow-400';
          case 'Medium': return 'border-orange-500';
          case 'High': return 'border-red-600';
          default: return 'border-gray-400';
      }
  }

  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-primary">Wafer Defect Viewer</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Wafer Image and Controls */}
        <div className="lg:col-span-2 bg-black/20 p-6 rounded-xl shadow-lg border border-primary/20">
          <h3 className="text-xl font-bold mb-4 text-gray-100">Wafer Lot C-7701 (Wafer 14)</h3>
          <div className="flex justify-center items-center mb-4">
             <div className="relative w-[500px] h-[500px] bg-secondary/50 rounded-full overflow-hidden">
                <img src={waferImageUrl} alt="Wafer Scan" className="w-full h-full object-cover" />
                {defects.map((defect, index) => (
                   <div 
                     key={index} 
                     className={`absolute w-8 h-8 rounded-full border-2 ${getSeverityColor(defect.severity)} bg-red-500/20 animate-pulse`} 
                     style={{ 
                       left: `${defect.position.x}%`, 
                       top: `${defect.position.y}%`, 
                       transform: 'translate(-50%, -50%)' 
                     }}
                     title={`${defect.type} (${defect.severity})`}
                   ></div>
                ))}
             </div>
          </div>
          <div className="flex justify-center">
            <button
              onClick={handleAnalysis}
              disabled={isLoading}
              className="px-6 py-3 bg-primary text-secondary font-semibold rounded-lg hover:bg-yellow-300 transition-colors disabled:bg-gray-600 disabled:cursor-not-allowed flex items-center text-lg"
            >
              {isLoading && <SpinnerIcon />}
              {isLoading ? 'Analyzing...' : 'Analyze for Defects'}
            </button>
          </div>
        </div>

        {/* Defect List */}
        <div className="bg-black/20 p-6 rounded-xl shadow-lg border border-primary/20">
          <h3 className="text-xl font-bold mb-4 text-gray-100">Detected Defects</h3>
          <div className="space-y-4 max-h-[550px] overflow-y-auto pr-2">
            {!analysisPerformed && <p className="text-gray-400">Run analysis to view defects.</p>}
            {isLoading && <p className="text-gray-400">AI is analyzing the wafer map...</p>}
            {analysisPerformed && !isLoading && defects.length === 0 && <p className="text-green-400 font-semibold">No defects found.</p>}
            {defects.map((defect, index) => (
              <div key={index} className={`p-3 rounded-lg border-l-4 bg-black/20 ${getSeverityColor(defect.severity)}`}>
                 <p className="font-bold text-gray-100">{defect.type}</p>
                 <p className="text-sm text-gray-300">Severity: <span className="font-medium">{defect.severity}</span></p>
                 <p className="text-sm text-gray-400">Position: ({defect.position.x.toFixed(1)}%, {defect.position.y.toFixed(1)}%)</p>
              </div>
            ))}
          </div>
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


export default DefectViewer;
