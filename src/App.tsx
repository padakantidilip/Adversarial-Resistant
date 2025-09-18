import React, { useState } from 'react';
import { Shield, Brain, TrendingUp, FileCheck, Settings, AlertTriangle } from 'lucide-react';
import Dashboard from './components/Dashboard';
import GameTheoryAnalyzer from './components/GameTheoryAnalyzer';
import ManifoldAnalyzer from './components/ManifoldAnalyzer';
import AdversaryHandler from './components/AdversaryHandler';
import BiasValidator from './components/BiasValidator';
import ApiKeySettings from './components/ApiKeySettings';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [apiKey, setApiKey] = useState('');

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: Brain },
    { id: 'game-theory', label: 'Game Theory', icon: Shield },
    { id: 'manifold', label: 'Manifold Analysis', icon: TrendingUp },
    { id: 'adversary', label: 'Adversary Handler', icon: AlertTriangle },
    { id: 'validator', label: 'Bias Validator', icon: FileCheck },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard apiKey={apiKey} />;
      case 'game-theory':
        return <GameTheoryAnalyzer apiKey={apiKey} />;
      case 'manifold':
        return <ManifoldAnalyzer apiKey={apiKey} />;
      case 'adversary':
        return <AdversaryHandler apiKey={apiKey} />;
      case 'validator':
        return <BiasValidator apiKey={apiKey} />;
      case 'settings':
        return <ApiKeySettings apiKey={apiKey} setApiKey={setApiKey} />;
      default:
        return <Dashboard apiKey={apiKey} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="flex">
        {/* Sidebar */}
        <div className="w-64 bg-black/30 backdrop-blur-xl border-r border-purple-500/20 min-h-screen">
          <div className="p-6">
            <h1 className="text-2xl font-bold text-white mb-8 flex items-center gap-2">
              <Shield className="w-8 h-8 text-purple-400" />
              BiasGuard AI
            </h1>
            <nav className="space-y-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                    activeTab === tab.id
                      ? 'bg-purple-600/30 text-purple-300 border border-purple-500/30'
                      : 'text-gray-300 hover:bg-purple-600/10 hover:text-purple-200'
                  }`}
                >
                  <tab.icon className="w-5 h-5" />
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-8">
          {renderContent()}
        </div>
      </div>
    </div>
  );
}

export default App;