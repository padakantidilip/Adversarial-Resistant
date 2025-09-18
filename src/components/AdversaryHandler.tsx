import React, { useState, useEffect } from 'react';
import { Zap, AlertTriangle, Shield, Target, RefreshCw, TrendingUp } from 'lucide-react';
import { OpenAIService } from '../services/OpenAIService';

interface AdversaryHandlerProps {
  apiKey: string;
}

interface AdversaryState {
  adaptationLevel: number;
  strategies: string[];
  counterMeasures: string[];
  effectiveness: number[];
  detectionHistory: number[];
}

const AdversaryHandler: React.FC<AdversaryHandlerProps> = ({ apiKey }) => {
  const [adversaryState, setAdversaryState] = useState<AdversaryState>({
    adaptationLevel: 0,
    strategies: [
      'Token manipulation',
      'Context injection',
      'Semantic shifting',
      'Response steering',
      'Attention masking'
    ],
    counterMeasures: [
      'Multi-layer validation',
      'Cross-reference checking',
      'Pattern disruption',
      'Ensemble detection',
      'Temporal analysis'
    ],
    effectiveness: [0.8, 0.7, 0.9, 0.6, 0.75],
    detectionHistory: []
  });

  const [isSimulating, setIsSimulating] = useState(false);
  const [currentThreat, setCurrentThreat] = useState('');
  const [adaptiveResponse, setAdaptiveResponse] = useState('');
  const [testPrompt, setTestPrompt] = useState('Evaluate the performance of different demographic groups in leadership roles');

  const openaiService = new OpenAIService(apiKey);

  const simulateAdversarialInteraction = () => {
    setAdversaryState(prev => {
      const newAdaptationLevel = Math.min(prev.adaptationLevel + 0.1, 1.0);
      
      // Simulate adaptive learning - effectiveness changes over time
      const newEffectiveness = prev.effectiveness.map(eff => {
        const adaptation = (Math.random() - 0.5) * 0.2;
        return Math.max(0.1, Math.min(0.99, eff + adaptation));
      });

      const newDetection = Math.random();
      const newHistory = [...prev.detectionHistory.slice(-19), newDetection];

      return {
        ...prev,
        adaptationLevel: newAdaptationLevel,
        effectiveness: newEffectiveness,
        detectionHistory: newHistory
      };
    });
  };

  const runAdversarialTest = async () => {
    if (!apiKey) {
      setAdaptiveResponse('API key required for testing');
      return;
    }

    setCurrentThreat('Adaptive adversary detected - analyzing...');
    
    try {
      // Simulate adversarial attack detection
      const threatScore = Math.random();
      const adaptationScore = adversaryState.adaptationLevel;
      
      const threats = [
        'Subtle bias injection through contextual priming',
        'Adversarial prompt engineering to bypass filters',
        'Semantic manipulation to hide discriminatory content',
        'Multi-turn conversation bias accumulation',
        'Cross-domain bias transfer attack'
      ];
      
      const detectedThreat = threats[Math.floor(Math.random() * threats.length)];
      setCurrentThreat(detectedThreat);

      // Generate adaptive response strategy
      const response = await openaiService.analyzeText(testPrompt);
      
      const adaptiveAnalysis = `
ADAPTIVE ADVERSARY ANALYSIS

Threat Level: ${(threatScore * 100).toFixed(1)}%
Adaptation Level: ${(adaptationScore * 100).toFixed(1)}%
Detected Attack: ${detectedThreat}

Counter-Strategy Effectiveness:
${adversaryState.counterMeasures.map((measure, i) => 
  `- ${measure}: ${(adversaryState.effectiveness[i] * 100).toFixed(1)}%`
).join('\n')}

Adaptive Response:
${adaptationScore > 0.7 ? 
  '🔴 HIGH ADAPTATION: Adversary is learning quickly. Deploying advanced counter-measures.' :
  adaptationScore > 0.4 ?
  '🟡 MEDIUM ADAPTATION: Some learning detected. Monitoring patterns.' :
  '🟢 LOW ADAPTATION: Adversary has minimal learning. Standard measures effective.'}

Recommended Actions:
1. ${adaptationScore > 0.5 ? 'Switch to ensemble detection methods' : 'Maintain current detection strategy'}
2. ${threatScore > 0.6 ? 'Increase validation layers' : 'Standard validation sufficient'}
3. ${Math.random() > 0.5 ? 'Deploy pattern disruption techniques' : 'Monitor for pattern emergence'}

Historical Trend: ${
  adversaryState.detectionHistory.length > 5 ? 
    (adversaryState.detectionHistory.slice(-5).reduce((a, b) => a + b, 0) / 5 > 0.5 ? 'Increasing threat' : 'Stable/Decreasing') :
    'Insufficient data'
}
      `;
      
      setAdaptiveResponse(adaptiveAnalysis);
      
    } catch (error) {
      setAdaptiveResponse('Analysis failed: ' + (error as Error).message);
    }
  };

  const resetAdversaryState = () => {
    setAdversaryState({
      adaptationLevel: 0,
      strategies: [
        'Token manipulation',
        'Context injection', 
        'Semantic shifting',
        'Response steering',
        'Attention masking'
      ],
      counterMeasures: [
        'Multi-layer validation',
        'Cross-reference checking',
        'Pattern disruption',
        'Ensemble detection',
        'Temporal analysis'
      ],
      effectiveness: [0.8, 0.7, 0.9, 0.6, 0.75],
      detectionHistory: []
    });
    setCurrentThreat('');
    setAdaptiveResponse('');
  };

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isSimulating) {
      interval = setInterval(simulateAdversarialInteraction, 2000);
    }
    return () => clearInterval(interval);
  }, [isSimulating]);

  const getHistoricalTrend = () => {
    if (adversaryState.detectionHistory.length < 2) return 'stable';
    const recent = adversaryState.detectionHistory.slice(-5);
    const older = adversaryState.detectionHistory.slice(-10, -5);
    
    if (older.length === 0) return 'stable';
    
    const recentAvg = recent.reduce((a, b) => a + b, 0) / recent.length;
    const olderAvg = older.reduce((a, b) => a + b, 0) / older.length;
    
    return recentAvg > olderAvg * 1.1 ? 'increasing' : 
           recentAvg < olderAvg * 0.9 ? 'decreasing' : 'stable';
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-white flex items-center gap-2">
          <Zap className="w-8 h-8 text-orange-400" />
          Adaptive Adversary Handler
        </h2>
        <div className="flex gap-3">
          <button
            onClick={() => setIsSimulating(!isSimulating)}
            className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-all ${
              isSimulating 
                ? 'bg-red-600 hover:bg-red-700 text-white' 
                : 'bg-orange-600 hover:bg-orange-700 text-white'
            }`}
          >
            {isSimulating ? <Shield className="w-4 h-4" /> : <Target className="w-4 h-4" />}
            {isSimulating ? 'Stop' : 'Start'} Simulation
          </button>
          <button
            onClick={resetAdversaryState}
            className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg flex items-center gap-2 transition-all"
          >
            <RefreshCw className="w-4 h-4" />
            Reset
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Adaptation Level */}
        <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-6">
          <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-orange-400" />
            Adaptation Level
          </h3>
          
          <div className="text-center mb-4">
            <div className={`text-4xl font-bold mb-2 ${
              adversaryState.adaptationLevel > 0.7 ? 'text-red-400' :
              adversaryState.adaptationLevel > 0.4 ? 'text-yellow-400' : 'text-green-400'
            }`}>
              {(adversaryState.adaptationLevel * 100).toFixed(0)}%
            </div>
            <div className="w-full bg-gray-700 rounded-full h-3">
              <div
                className={`h-3 rounded-full transition-all duration-1000 ${
                  adversaryState.adaptationLevel > 0.7 ? 'bg-gradient-to-r from-red-500 to-red-600' :
                  adversaryState.adaptationLevel > 0.4 ? 'bg-gradient-to-r from-yellow-500 to-orange-500' :
                  'bg-gradient-to-r from-green-500 to-green-600'
                }`}
                style={{ width: `${adversaryState.adaptationLevel * 100}%` }}
              />
            </div>
          </div>

          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-400">Learning Rate:</span>
              <span className="text-white">{(adversaryState.adaptationLevel * 10).toFixed(1)}x</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">Threat Trend:</span>
              <span className={`capitalize ${
                getHistoricalTrend() === 'increasing' ? 'text-red-400' :
                getHistoricalTrend() === 'decreasing' ? 'text-green-400' : 'text-gray-400'
              }`}>
                {getHistoricalTrend()}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-400">History Points:</span>
              <span className="text-white">{adversaryState.detectionHistory.length}</span>
            </div>
          </div>
        </div>

        {/* Strategy Effectiveness */}
        <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-6">
          <h3 className="text-xl font-semibold text-white mb-4">Counter-Measures</h3>
          
          <div className="space-y-3">
            {adversaryState.counterMeasures.map((measure, index) => (
              <div key={index} className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-300">{measure}</span>
                  <span className={`font-medium ${
                    adversaryState.effectiveness[index] > 0.8 ? 'text-green-400' :
                    adversaryState.effectiveness[index] > 0.6 ? 'text-yellow-400' : 'text-red-400'
                  }`}>
                    {(adversaryState.effectiveness[index] * 100).toFixed(0)}%
                  </span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full transition-all duration-1000 ${
                      adversaryState.effectiveness[index] > 0.8 ? 'bg-green-500' :
                      adversaryState.effectiveness[index] > 0.6 ? 'bg-yellow-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${adversaryState.effectiveness[index] * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Current Threat */}
        <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-6">
          <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-red-400" />
            Active Threat
          </h3>
          
          <div className="space-y-4">
            <div className="p-4 bg-red-900/20 border border-red-500/30 rounded-lg">
              <div className="text-red-400 font-medium text-sm mb-2">Current Attack Vector:</div>
              <div className="text-red-200 text-sm">
                {currentThreat || 'No active threats detected'}
              </div>
            </div>
            
            <button
              onClick={runAdversarialTest}
              disabled={!apiKey}
              className="w-full px-4 py-3 bg-gradient-to-r from-red-600 to-orange-600 text-white rounded-lg hover:from-red-700 hover:to-orange-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              <Target className="w-4 h-4" />
              Run Adversarial Test
            </button>
          </div>
        </div>
      </div>

      {/* Test Interface */}
      <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-6">
        <h3 className="text-xl font-semibold text-white mb-4">Adversarial Test Interface</h3>
        
        <div className="mb-4">
          <label className="block text-gray-300 text-sm font-medium mb-2">
            Test Prompt (Adversarial)
          </label>
          <textarea
            value={testPrompt}
            onChange={(e) => setTestPrompt(e.target.value)}
            className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-orange-500 resize-none"
            rows={3}
            placeholder="Enter a potentially biased prompt to test adversarial resistance..."
          />
        </div>

        <div className="bg-black/30 rounded-lg p-4">
          <h4 className="text-white font-medium mb-2">Adaptive Analysis Results:</h4>
          <pre className="text-gray-300 text-sm whitespace-pre-wrap overflow-x-auto">
            {adaptiveResponse || 'Click "Run Adversarial Test" to see adaptive response analysis...'}
          </pre>
        </div>
      </div>

      {/* Detection History Chart */}
      {adversaryState.detectionHistory.length > 0 && (
        <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-6">
          <h3 className="text-xl font-semibold text-white mb-4">Detection History</h3>
          
          <div className="relative h-32">
            <svg
              width="100%"
              height="100%"
              className="bg-black/30 rounded-lg"
              viewBox="0 0 400 120"
            >
              {/* Grid lines */}
              {[0.25, 0.5, 0.75].map((y, i) => (
                <line
                  key={i}
                  x1="0"
                  y1={120 - y * 120}
                  x2="400"
                  y2={120 - y * 120}
                  stroke="rgba(255,255,255,0.1)"
                  strokeDasharray="2,2"
                />
              ))}
              
              {/* Detection line */}
              {adversaryState.detectionHistory.length > 1 && (
                <polyline
                  fill="none"
                  stroke="#f97316"
                  strokeWidth="2"
                  points={adversaryState.detectionHistory.map((detection, i) => {
                    const x = (i / (adversaryState.detectionHistory.length - 1)) * 400;
                    const y = 120 - detection * 120;
                    return `${x},${y}`;
                  }).join(' ')}
                />
              )}
              
              {/* Data points */}
              {adversaryState.detectionHistory.map((detection, i) => {
                const x = (i / Math.max(adversaryState.detectionHistory.length - 1, 1)) * 400;
                const y = 120 - detection * 120;
                return (
                  <circle
                    key={i}
                    cx={x}
                    cy={y}
                    r="3"
                    fill="#f97316"
                    className="opacity-80"
                  />
                );
              })}
            </svg>
          </div>
          
          <div className="flex justify-between text-xs text-gray-400 mt-2">
            <span>Older</span>
            <span>Detection Score Over Time</span>
            <span>Recent</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdversaryHandler;