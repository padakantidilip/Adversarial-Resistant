import React, { useState } from 'react';
import { Settings, Key, Eye, EyeOff, AlertTriangle, CheckCircle } from 'lucide-react';

interface ApiKeySettingsProps {
  apiKey: string;
  setApiKey: (key: string) => void;
}

const ApiKeySettings: React.FC<ApiKeySettingsProps> = ({ apiKey, setApiKey }) => {
  const [showKey, setShowKey] = useState(false);
  const [tempKey, setTempKey] = useState(apiKey);
  const [isTestingKey, setIsTestingKey] = useState(false);
  const [keyStatus, setKeyStatus] = useState<'valid' | 'invalid' | 'untested'>('untested');

  const handleSaveKey = () => {
    setApiKey(tempKey);
    setKeyStatus('untested');
  };

  const testApiKey = async () => {
    if (!tempKey.trim()) {
      setKeyStatus('invalid');
      return;
    }

    setIsTestingKey(true);
    
    try {
      const openaiService = new (await import('../services/OpenAIService')).OpenAIService(tempKey);
      const isValid = await openaiService.testConnection();
      
      if (isValid) {
        setKeyStatus('valid');
      } else {
        setKeyStatus('invalid');
      }
    } catch (error) {
      console.error('API key test failed:', error);
      setKeyStatus('invalid');
    } finally {
      setIsTestingKey(false);
    }
  };

  const maskKey = (key: string) => {
    if (!key) return '';
    return key.substring(0, 7) + '•'.repeat(Math.max(0, key.length - 10)) + key.substring(key.length - 3);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-white flex items-center justify-center gap-2 mb-4">
          <Settings className="w-8 h-8 text-purple-400" />
          API Configuration
        </h2>
        <p className="text-gray-400">
          Configure your OpenAI API key to enable advanced bias detection capabilities
        </p>
      </div>

      {/* API Key Configuration */}
      <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-8">
        <div className="flex items-center gap-2 mb-6">
          <Key className="w-6 h-6 text-blue-400" />
          <h3 className="text-xl font-semibold text-white">OpenAI API Key</h3>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-gray-300 text-sm font-medium mb-2">
              API Key
            </label>
            <div className="relative">
              <input
                type={showKey ? "text" : "password"}
                value={tempKey}
                onChange={(e) => {
                  setTempKey(e.target.value);
                  setKeyStatus('untested');
                }}
                placeholder="sk-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx"
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 pr-12"
              />
              <button
                onClick={() => setShowKey(!showKey)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-300"
              >
                {showKey ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
            
            {keyStatus === 'valid' && (
              <div className="flex items-center gap-2 mt-2 text-green-400 text-sm">
                <CheckCircle className="w-4 h-4" />
                API key is valid and ready to use
              </div>
            )}
            
            {keyStatus === 'invalid' && (
              <div className="flex items-center gap-2 mt-2 text-red-400 text-sm">
                <AlertTriangle className="w-4 h-4" />
                Invalid API key format or authentication failed
              </div>
            )}
          </div>

          <div className="flex gap-3">
            <button
              onClick={testApiKey}
              disabled={isTestingKey || !tempKey.trim()}
              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {isTestingKey ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Testing...
                </>
              ) : (
                'Test Key'
              )}
            </button>
            
            <button
              onClick={handleSaveKey}
              disabled={!tempKey.trim() || tempKey === apiKey}
              className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Save Key
            </button>
          </div>
        </div>
      </div>

      {/* Current Status */}
      <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Current Configuration</h3>
        
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-gray-400">API Key Status:</span>
            <span className={`flex items-center gap-2 ${
              apiKey ? 'text-green-400' : 'text-red-400'
            }`}>
              {apiKey ? (
                <>
                  <CheckCircle className="w-4 h-4" />
                  Configured
                </>
              ) : (
                <>
                  <AlertTriangle className="w-4 h-4" />
                  Not Set
                </>
              )}
            </span>
          </div>
          
          {apiKey && (
            <div className="flex justify-between items-center">
              <span className="text-gray-400">Masked Key:</span>
              <span className="text-white font-mono text-sm">
                {maskKey(apiKey)}
              </span>
            </div>
          )}
          
          <div className="flex justify-between items-center">
            <span className="text-gray-400">Service Status:</span>
            <span className={`flex items-center gap-2 ${
              apiKey ? 'text-green-400' : 'text-yellow-400'
            }`}>
              {apiKey ? 'Ready' : 'Waiting for API Key'}
            </span>
          </div>
        </div>
      </div>

      {/* Help Section */}
      <div className="bg-blue-900/20 border border-blue-500/30 rounded-xl p-6">
        <h3 className="text-lg font-semibold text-blue-400 mb-3">How to Get Your OpenAI API Key</h3>
        
        <ol className="space-y-2 text-gray-300 text-sm">
          <li className="flex gap-2">
            <span className="text-blue-400">1.</span>
            <span>Visit <a href="https://platform.openai.com/api-keys" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">platform.openai.com/api-keys</a></span>
          </li>
          <li className="flex gap-2">
            <span className="text-blue-400">2.</span>
            <span>Sign in to your OpenAI account or create a new one</span>
          </li>
          <li className="flex gap-2">
            <span className="text-blue-400">3.</span>
            <span>Click "Create new secret key"</span>
          </li>
          <li className="flex gap-2">
            <span className="text-blue-400">4.</span>
            <span>Copy the generated key and paste it above</span>
          </li>
          <li className="flex gap-2">
            <span className="text-blue-400">5.</span>
            <span>Make sure you have sufficient credits in your OpenAI account</span>
          </li>
        </ol>
        
        <div className="mt-4 p-3 bg-yellow-900/20 border border-yellow-500/30 rounded-lg">
          <div className="flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-yellow-400 mt-0.5" />
            <div className="text-yellow-200 text-xs">
              <strong>Security Note:</strong> Your API key is stored locally in your browser and is never sent to external servers except for direct API calls to OpenAI.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApiKeySettings;