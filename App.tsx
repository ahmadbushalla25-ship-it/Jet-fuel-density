import React, { useState, useEffect } from 'react';
import { Plane, Thermometer, Droplets, Calculator, Info } from 'lucide-react';
import { InputCard } from './components/InputCard';
import { ResultDisplay } from './components/ResultDisplay';
import { calculateCorrectedDensity } from './utils/fuelMath';
import { DensityResult } from './types';

const App: React.FC = () => {
  const [densityInput, setDensityInput] = useState<string>('');
  const [tempInput, setTempInput] = useState<string>('');
  const [result, setResult] = useState<DensityResult | null>(null);
  const [isCalculated, setIsCalculated] = useState(false);

  const handleCalculate = () => {
    const den = parseFloat(densityInput);
    const temp = parseFloat(tempInput);

    if (isNaN(den) || isNaN(temp)) {
      alert("Please enter valid numeric values.");
      return;
    }

    const res = calculateCorrectedDensity(den, temp);
    setResult(res);
    setIsCalculated(true);
  };

  const handleReset = () => {
    setDensityInput('');
    setTempInput('');
    setResult(null);
    setIsCalculated(false);
  };

  // Optional: Auto-calculate when inputs are valid and user pauses typing could be added here
  // But strictly following the "Action Button" request.

  return (
    <div className="min-h-screen flex items-center justify-center p-4 lg:p-8 font-sans bg-[#F5F7FA]">
      <div className="w-full max-w-[420px] mx-auto perspective-1000">
        
        {/* Main App Container - iOS Style Widget */}
        <div className="bg-white/80 backdrop-blur-xl rounded-[2.5rem] shadow-2xl overflow-hidden border border-white/50 relative">
          
          {/* Header */}
          <div className="pt-10 pb-6 px-8 text-center bg-gradient-to-b from-white to-transparent">
            <div className="mx-auto w-16 h-16 bg-aviation-50 rounded-full flex items-center justify-center mb-4 shadow-sm">
              <Plane className="w-8 h-8 text-aviation-500 transform -rotate-45" />
            </div>
            <h1 className="text-3xl font-bold text-slate-800 mb-1 tracking-tight">Jet Density</h1>
            <p className="text-slate-400 font-medium text-sm">Aviation Fuel Calculator</p>
          </div>

          {/* Content Area */}
          <div className="px-8 pb-10">
            
            <div className="space-y-2">
              <InputCard
                label="Observed Density"
                value={densityInput}
                onChange={(val) => {
                  setDensityInput(val);
                  if (isCalculated) setIsCalculated(false);
                }}
                icon={Droplets}
                placeholder="e.g. 0.800"
                unit="g/ml"
              />
              
              <InputCard
                label="Observed Temp"
                value={tempInput}
                onChange={(val) => {
                  setTempInput(val);
                  if (isCalculated) setIsCalculated(false);
                }}
                icon={Thermometer}
                placeholder="e.g. 24"
                unit="°C"
              />
            </div>

            {/* Action Area */}
            <div className="mt-8">
              {!isCalculated ? (
                <button
                  onClick={handleCalculate}
                  className="w-full py-4 bg-aviation-500 hover:bg-aviation-600 active:scale-95 text-white rounded-full font-bold text-lg shadow-lg shadow-aviation-500/30 transition-all duration-300 flex items-center justify-center gap-3 group"
                >
                  <Calculator className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                  Calculate Density
                </button>
              ) : (
                 <button
                  onClick={handleReset}
                  className="w-full py-4 bg-slate-100 hover:bg-slate-200 active:scale-95 text-slate-600 rounded-full font-bold text-lg transition-all duration-300 flex items-center justify-center gap-3"
                >
                  Reset Calculation
                </button>
              )}
            </div>

            {/* Results */}
            {result && isCalculated && (
              <ResultDisplay result={result} />
            )}

          </div>

          {/* Footer Note */}
          <div className="px-8 py-4 bg-slate-50 text-center border-t border-slate-100">
            <p className="text-xs text-slate-400 flex items-center justify-center gap-1">
              <Info className="w-3 h-3" />
              Standard ASTM approximation used
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default App;