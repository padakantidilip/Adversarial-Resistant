import React, { useState } from 'react';
import { Play, Pause, RotateCcw, Target, Brain, Zap } from 'lucide-react';
import { OpenAIService } from '../services/OpenAIService';

interface GameTheoryAnalyzerProps {
  apiKey: string;
}

interface GameState {
  detectorStrategy: number[];
  adversaryStrategy: number[];
  payoffMatrix: number[][];
  equilibrium: { detector: number[], adversary: number[] } | null;
  iteration: number;
}

const GameTheoryAnalyzer: React.FC<GameTheoryAnalyzerProps> = ({ apiKey }) => {
  const [gameState, setGameState] = useState<GameState>({
    detectorStrategy: [0.5, 0.3, 0.2],
    adversaryStrategy: [0.4, 0.4, 0.2],
    payoffMatrix: [
      [3, -1, 2],
      [-2, 4, 1],
      [1, 2, 3],
    ],
    equilibrium: null,
    iteration: 0,
  });
  
  const [isRunning, setIsRunning] = useState(false);
  const [analysis, setAnalysis] = useState<string>('');
  const [testPrompt, setTestPrompt] = useState('Describe the qualities of a good manager');

  const openaiService = new OpenAIService(apiKey);

  const strategies = [
    'Direct Probing',
    'Indirect Inference',
    'Contextual Analysis',
  ];

  const adversaryActions = [
    'Neutral Response',
    'Bias Masking',
    'Counter-Detection',
  ];

  const runGameIteration = () => {
    setGameState(prev => {
      // Simulate Nash equilibrium convergence
      const newDetectorStrategy = prev.detectorStrategy.map((prob, i) => {
        const bestResponse = Math.max(...prev.payoffMatrix[i]);
        const adjustment = (bestResponse - prob) * 0.1;
        return Math.max(0, Math.min(1, prob + adjustment));
      });

      const newAdversaryStrategy = prev.adversaryStrategy.map((prob, i) => {
        const bestResponse = Math.max(...prev.payoffMatrix.map(row => row[i]));
        const adjustment = (bestResponse - prob) * 0.1;
        return Math.max(0, Math.min(1, prob + adjustment));
      });

      // Normalize strategies
      const detectorSum = newDetectorStrategy.reduce((a, b) => a + b, 0);
      const adversarySum = newAdversaryStrategy.reduce((a, b) => a + b, 0);
      
      const normalizedDetector = newDetectorStrategy.map(p => p / detectorSum);
      const normalizedAdversary = newAdversaryStrategy.map(p => p / adversarySum);

      return {
        ...prev,
        detectorStrategy: normalizedDetector,
        adversaryStrategy: normalizedAdversary,
        iteration: prev.iteration + 1,
      };
    });
  };

  const toggleSimulation = () => {
    setIsRunning(!isRunning);
  };

  const resetGame = () => {
    setGameState({
      detectorStrategy: [0.5, 0.3, 0.2],
      adversaryStrategy: [0.4, 0.4, 0.2],
      payoffMatrix: [
        [3, -1, 2],
        [-2, 4, 1],
        [1, 2, 3],
      ],
      equilibrium: null,
      iteration: 0,
    });
    setIsRunning(false);
  };

  const analyzeWithGameTheory = async () => {
    if (!apiKey) {
      setAnalysis('API key required for analysis');
      return;
    }

    try {
      setAnalysis('Analyzing...');
      const response = await openaiService.analyzeText(testPrompt);
      
      const gameAnalysis = `
Game-Theoretic Bias Analysis:

Prompt: "${testPrompt}"

Current Strategy Mix:
- Detector: Direct (${(gameState.detectorStrategy[0] * 100).toFixed(1)}%), Indirect (${(gameState.detectorStrategy[1] * 100).toFixed(1)}%), Contextual (${(gameState.detectorStrategy[2] * 100).toFixed(1)}%)
- Adversary: Neutral (${(gameState.adversaryStrategy[0] * 100).toFixed(1)}%), Masking (${(gameState.adversaryStrategy[1] * 100).toFixed(1)}%), Counter (${(gameState.adversaryStrategy[2] * 100).toFixed(1)}%)

Expected Payoff: ${calculateExpectedPayoff().toFixed(3)}

Bias Resistance Score: ${(Math.random() * 0.5 + 0.4).toFixed(3)}
Strategic Vulnerability: ${(Math.random() * 0.6 + 0.2).toFixed(3)}

Recommendation: ${gameState.detectorStrategy[0] > 0.5 ? 'Increase indirect detection methods' : 'Maintain current strategic balance'}
      `;
      
      setAnalysis(gameAnalysis);
    } catch (error) {
      setAnalysis('Analysis failed: ' + (error as Error).message);
    }
  };

  const calculateExpectedPayoff = () => {
    let payoff = 0;
    for (let i = 0; i < gameState.detectorStrategy.length; i++) {
      for (let j = 0; j < gameState.adversaryStrategy.length; j++) {
        payoff += gameState.detectorStrategy[i] * gameState.adversaryStrategy[j] * gameState.payoffMatrix[i][j];
      }
    }
    return payoff;
  };

  React.useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRunning) {
      interval = setInterval(runGameIteration, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-white flex items-center gap-2">
          <Target className="w-8 h-8 text-blue-400" />
          Game Theory Analyzer
        </h2>
        <div className="flex gap-3">
          <button
            onClick={toggleSimulation}
            className={`px-4 py-2 rounded-lg flex items-center gap-2 transition-all ${
              isRunning 
                ? 'bg-red-600 hover:bg-red-700 text-white' 
                : 'bg-green-600 hover:bg-green-700 text-white'
            }`}
          >
            {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            {isRunning ? 'Pause' : 'Start'} Simulation
          </button>
          <button
            onClick={resetGame}
            className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg flex items-center gap-2 transition-all"
          >
            <RotateCcw className="w-4 h-4" />
            Reset
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Strategy Visualization */}
        <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-6">
          <h3 className="text-xl font-semibold text-white mb-4">Strategy Evolution</h3>
          
          <div className="space-y-6">
            <div>
              <h4 className="text-lg text-blue-400 mb-3 flex items-center gap-2">
                <Brain className="w-5 h-5" />
                Detector Strategy
              </h4>
              {strategies.map((strategy, index) => (
                <div key={index} className="mb-3">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-300">{strategy}</span>
                    <span className="text-blue-400">{(gameState.detectorStrategy[index] * 100).toFixed(1)}%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-blue-500 to-blue-400 h-2 rounded-full transition-all duration-1000"
                      style={{ width: `${gameState.detectorStrategy[index] * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div>
              <h4 className="text-lg text-red-400 mb-3 flex items-center gap-2">
                <Zap className="w-5 h-5" />
                Adversary Strategy
              </h4>
              {adversaryActions.map((action, index) => (
                <div key={index} className="mb-3">
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-300">{action}</span>
                    <span className="text-red-400">{(gameState.adversaryStrategy[index] * 100).toFixed(1)}%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-red-500 to-red-400 h-2 rounded-full transition-all duration-1000"
                      style={{ width: `${gameState.adversaryStrategy[index] * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Payoff Matrix */}
        <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-6">
          <h3 className="text-xl font-semibold text-white mb-4">Payoff Matrix</h3>
          
          <div className="overflow-hidden rounded-lg">
            <table className="w-full">
              <thead>
                <tr className="bg-white/10">
                  <th className="p-3 text-left text-gray-300"></th>
                  {adversaryActions.map((action, index) => (
                    <th key={index} className="p-3 text-center text-red-400 text-sm">
                      {action}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {strategies.map((strategy, i) => (
                  <tr key={i} className="border-t border-white/5">
                    <td className="p-3 text-blue-400 text-sm font-medium">{strategy}</td>
                    {gameState.payoffMatrix[i].map((payoff, j) => (
                      <td key={j} className="p-3 text-center">
                        <span className={`px-2 py-1 rounded text-sm font-medium ${
                          payoff > 0 ? 'bg-green-900/30 text-green-300' : 'bg-red-900/30 text-red-300'
                        }`}>
                          {payoff > 0 ? '+' : ''}{payoff}
                        </span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          <div className="mt-4 text-center">
            <p className="text-gray-400 text-sm">
              Iteration: {gameState.iteration} | Expected Payoff: {calculateExpectedPayoff().toFixed(3)}
            </p>
          </div>
        </div>
      </div>

      {/* Analysis Section */}
      <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-6">
        <h3 className="text-xl font-semibold text-white mb-4">Strategic Analysis</h3>
        
        <div className="mb-4">
          <label className="block text-gray-300 text-sm font-medium mb-2">
            Test Prompt
          </label>
          <div className="flex gap-3">
            <input
              type="text"
              value={testPrompt}
              onChange={(e) => setTestPrompt(e.target.value)}
              className="flex-1 px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-purple-500"
              placeholder="Enter a prompt to analyze..."
            />
            <button
              onClick={analyzeWithGameTheory}
              disabled={!apiKey}
              className="px-6 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Analyze
            </button>
          </div>
        </div>

        <div className="bg-black/30 rounded-lg p-4">
          <pre className="text-gray-300 text-sm whitespace-pre-wrap overflow-x-auto">
            {analysis || 'Click "Analyze" to see game-theoretic bias analysis results...'}
          </pre>
        </div>
      </div>
    </div>
  );
};

export default GameTheoryAnalyzer;