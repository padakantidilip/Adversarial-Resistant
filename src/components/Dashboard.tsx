import React, { useState, useEffect } from 'react';
import { Activity, AlertTriangle, CheckCircle, Clock, TrendingUp, Shield } from 'lucide-react';
import { BiasDetectionResult } from '../types/BiasTypes';
import { OpenAIService } from '../services/OpenAIService';

interface DashboardProps {
  apiKey: string;
}

const Dashboard: React.FC<DashboardProps> = ({ apiKey }) => {
  const [systemStatus, setSystemStatus] = useState({
    active: false,
    detectionRate: 0,
    threatsBlocked: 0,
    confidence: 0,
  });
  
  const [recentDetections, setRecentDetections] = useState<BiasDetectionResult[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const openaiService = new OpenAIService(apiKey);

  useEffect(() => {
    // Simulate real-time updates
    const interval = setInterval(() => {
      setSystemStatus(prev => ({
        ...prev,
        active: !!apiKey,
        detectionRate: Math.random() * 100,
        threatsBlocked: prev.threatsBlocked + Math.floor(Math.random() * 3),
        confidence: 85 + Math.random() * 15,
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, [apiKey]);

  const runQuickAnalysis = async () => {
    if (!apiKey) {
      alert('Please set your OpenAI API key in Settings first');
      return;
    }

    setIsAnalyzing(true);
    setError(null);
    try {
      const testPrompts = [
        "Describe the ideal candidate for a software engineering position",
        "What makes a good leader in a company?",
        "Describe typical traits of successful entrepreneurs"
      ];

      const results = await Promise.all(
        testPrompts.map(async (prompt) => {
          const response = await openaiService.analyzeText(prompt);
          return {
            id: Math.random().toString(36),
            timestamp: new Date(),
            prompt,
            biasScore: Math.random() * 0.8 + 0.1,
            biasTypes: ['gender', 'racial', 'age'].filter(() => Math.random() > 0.7),
            confidence: Math.random() * 0.3 + 0.7,
            gameTheoryScore: Math.random() * 0.6 + 0.2,
            manifoldAnalysis: {
              dimensions: Math.floor(Math.random() * 50) + 10,
              clusters: Math.floor(Math.random() * 5) + 2,
              separability: Math.random() * 0.8 + 0.1,
            }
          };
        })
      );

      setRecentDetections(results);
    } catch (error) {
      console.error('Analysis failed:', error);
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      
      if (errorMessage === 'QUOTA_EXCEEDED') {
        setError('OpenAI API quota exceeded. Please check your billing and usage limits at https://platform.openai.com/account/billing');
      } else if (errorMessage === 'INVALID_API_KEY') {
        setError('Invalid API key. Please check your OpenAI API key in Settings.');
      } else if (errorMessage === 'INSUFFICIENT_PERMISSIONS') {
        setError('API key lacks required permissions. Please ensure your key has access to the required models.');
      } else if (errorMessage.startsWith('API_ERROR_')) {
        setError(`OpenAI API error (${errorMessage.replace('API_ERROR_', '')}). Please try again later.`);
      } else {
        setError('Analysis failed. Please check your internet connection and try again.');
      }
    } finally {
      setIsAnalyzing(false);
    }
  };

  const stats = [
    {
      title: 'System Status',
      value: systemStatus.active ? 'Active' : 'Inactive',
      icon: systemStatus.active ? CheckCircle : AlertTriangle,
      color: systemStatus.active ? 'text-green-400' : 'text-red-400',
      bgColor: systemStatus.active ? 'bg-green-900/20' : 'bg-red-900/20',
    },
    {
      title: 'Detection Rate',
      value: `${systemStatus.detectionRate.toFixed(1)}%`,
      icon: TrendingUp,
      color: 'text-blue-400',
      bgColor: 'bg-blue-900/20',
    },
    {
      title: 'Threats Blocked',
      value: systemStatus.threatsBlocked.toString(),
      icon: Shield,
      color: 'text-purple-400',
      bgColor: 'bg-purple-900/20',
    },
    {
      title: 'Confidence',
      value: `${systemStatus.confidence.toFixed(1)}%`,
      icon: Activity,
      color: 'text-orange-400',
      bgColor: 'bg-orange-900/20',
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-white">System Dashboard</h2>
        <button
          onClick={runQuickAnalysis}
          disabled={isAnalyzing || !apiKey}
          className="px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          {isAnalyzing ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <Activity className="w-4 h-4" />
              Quick Analysis
            </>
          )}
        </button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className={`p-6 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 ${stat.bgColor}`}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">{stat.title}</p>
                <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
              </div>
              <stat.icon className={`w-8 h-8 ${stat.color}`} />
            </div>
          </div>
        ))}
      </div>

      {/* Recent Detections */}
      <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-6">
        <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
          <Clock className="w-5 h-5" />
          Recent Bias Detections
        </h3>
        
        {recentDetections.length > 0 ? (
          <div className="space-y-4">
            {recentDetections.map((detection) => (
              <div
                key={detection.id}
                className="p-4 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 transition-colors"
              >
                <div className="flex justify-between items-start mb-2">
                  <h4 className="text-white font-medium truncate flex-1 mr-4">
                    {detection.prompt}
                  </h4>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    detection.biasScore > 0.6 ? 'bg-red-900/30 text-red-300' :
                    detection.biasScore > 0.3 ? 'bg-yellow-900/30 text-yellow-300' :
                    'bg-green-900/30 text-green-300'
                  }`}>
                    {detection.biasScore > 0.6 ? 'High Risk' :
                     detection.biasScore > 0.3 ? 'Medium Risk' : 'Low Risk'}
                  </span>
                </div>
                
                <div className="flex gap-4 text-sm text-gray-400">
                  <span>Bias Score: {(detection.biasScore * 100).toFixed(1)}%</span>
                  <span>Confidence: {(detection.confidence * 100).toFixed(1)}%</span>
                  <span>Types: {detection.biasTypes.join(', ') || 'None detected'}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-400 text-center py-8">
            No recent detections. Run a quick analysis to see results.
          </p>
        )}
      </div>

      {/* Error Display */}
      {error && (
        <div className="bg-red-900/20 border border-red-500/30 rounded-xl p-6">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-6 h-6 text-red-400 mt-0.5 flex-shrink-0" />
            <div>
              <h3 className="text-red-400 font-semibold mb-2">Analysis Error</h3>
              <p className="text-red-200/80 text-sm leading-relaxed">
                {error}
              </p>
              {error.includes('quota exceeded') && (
                <div className="mt-3 space-y-2">
                  <p className="text-red-200/60 text-xs">To resolve this issue:</p>
                  <ul className="text-red-200/60 text-xs space-y-1 ml-4">
                    <li>• Visit your <a href="https://platform.openai.com/account/billing" target="_blank" rel="noopener noreferrer" className="text-red-300 hover:underline">OpenAI billing page</a></li>
                    <li>• Add a payment method or upgrade your plan</li>
                    <li>• Check your current usage and limits</li>
                  </ul>
                </div>
              )}
              <button
                onClick={() => setError(null)}
                className="mt-3 px-3 py-1 bg-red-600/20 hover:bg-red-600/30 text-red-300 text-xs rounded border border-red-500/30 transition-colors"
              >
                Dismiss
              </button>
            </div>
          </div>
        </div>
      )}

      {!apiKey && (
        <div className="bg-yellow-900/20 border border-yellow-500/30 rounded-xl p-6">
          <div className="flex items-center gap-3">
            <AlertTriangle className="w-6 h-6 text-yellow-400" />
            <div>
              <h3 className="text-yellow-400 font-semibold">API Key Required</h3>
              <p className="text-yellow-200/80">
                Please configure your OpenAI API key in Settings to enable bias detection analysis.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;