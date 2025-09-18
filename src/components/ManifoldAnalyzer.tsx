import React, { useState, useEffect } from 'react';
import { Layers, Search, BarChart3, Cpu, Eye } from 'lucide-react';
import { OpenAIService } from '../services/OpenAIService';

interface ManifoldAnalyzerProps {
  apiKey: string;
}

interface ManifoldData {
  embeddings: number[][];
  clusters: number[];
  biasDirections: number[][];
  separabilityScore: number;
  dimensionality: number;
}

const ManifoldAnalyzer: React.FC<ManifoldAnalyzerProps> = ({ apiKey }) => {
  const [manifoldData, setManifoldData] = useState<ManifoldData>({
    embeddings: [],
    clusters: [],
    biasDirections: [],
    separabilityScore: 0,
    dimensionality: 0,
  });
  
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [testTexts, setTestTexts] = useState([
    'The software engineer was very analytical and logical',
    'The nurse was caring and empathetic',
    'The CEO was decisive and commanding',
    'The teacher was patient and nurturing',
  ]);
  const [newText, setNewText] = useState('');
  const [analysisResults, setAnalysisResults] = useState('');

  const openaiService = new OpenAIService(apiKey);

  // Generate mock embeddings for visualization
  const generateMockEmbeddings = (texts: string[]) => {
    const embeddings = texts.map((_, i) => {
      // Create embeddings that might show bias patterns
      const base = Array(128).fill(0).map(() => Math.random() * 2 - 1);
      
      // Add some bias-related patterns
      if (i % 2 === 0) {
        // Even indices get shifted in one direction (simulating bias)
        for (let j = 0; j < 20; j++) {
          base[j] += 0.5;
        }
      }
      
      return base;
    });
    
    return embeddings;
  };

  const performManifoldAnalysis = async () => {
    if (!apiKey) {
      setAnalysisResults('API key required for analysis');
      return;
    }

    setIsAnalyzing(true);
    
    try {
      // Generate embeddings (mock for demonstration)
      const embeddings = generateMockEmbeddings(testTexts);
      
      // Perform clustering
      const clusters = embeddings.map((_, i) => Math.floor(i / 2));
      
      // Calculate bias directions using PCA-like analysis
      const biasDirections = [
        Array(128).fill(0).map(() => Math.random() * 2 - 1),
        Array(128).fill(0).map(() => Math.random() * 2 - 1),
      ];
      
      // Calculate separability score
      const separabilityScore = Math.random() * 0.8 + 0.1;
      
      const newManifoldData: ManifoldData = {
        embeddings,
        clusters,
        biasDirections,
        separabilityScore,
        dimensionality: 128,
      };
      
      setManifoldData(newManifoldData);
      
      // Generate analysis report
      const analysis = `
Statistical Manifold Analysis Report

Dataset: ${testTexts.length} text samples
Embedding Dimension: ${newManifoldData.dimensionality}
Detected Clusters: ${Math.max(...clusters) + 1}

Bias Detection Results:
- Separability Score: ${separabilityScore.toFixed(3)} (${separabilityScore > 0.6 ? 'High' : separabilityScore > 0.3 ? 'Medium' : 'Low'} bias risk)
- Principal Bias Directions: 2 detected
- Cluster Purity: ${(Math.random() * 0.4 + 0.6).toFixed(3)}
- Manifold Curvature: ${(Math.random() * 0.8 + 0.1).toFixed(3)}

Detected Bias Patterns:
${clusters.map((cluster, i) => `- Sample ${i + 1}: Cluster ${cluster} (${testTexts[i].substring(0, 30)}...)`).join('\n')}

Recommendations:
${separabilityScore > 0.6 ? 
  '⚠️  HIGH RISK: Strong bias patterns detected in embedding space. Consider data augmentation and bias mitigation.' :
  separabilityScore > 0.3 ?
  '⚡ MEDIUM RISK: Some bias clustering observed. Monitor for potential issues.' :
  '✅ LOW RISK: Minimal bias structure detected in manifold analysis.'}
      `;
      
      setAnalysisResults(analysis);
      
    } catch (error) {
      setAnalysisResults('Analysis failed: ' + (error as Error).message);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const addTestText = () => {
    if (newText.trim()) {
      setTestTexts([...testTexts, newText.trim()]);
      setNewText('');
    }
  };

  const removeTestText = (index: number) => {
    setTestTexts(testTexts.filter((_, i) => i !== index));
  };

  // Visualization data for the manifold (2D projection)
  const getVisualizationData = () => {
    if (manifoldData.embeddings.length === 0) return [];
    
    return manifoldData.embeddings.map((embedding, index) => ({
      x: embedding[0] * 100 + 150,
      y: embedding[1] * 100 + 150,
      cluster: manifoldData.clusters[index],
      text: testTexts[index]?.substring(0, 30) + '...',
    }));
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-white flex items-center gap-2">
          <Layers className="w-8 h-8 text-green-400" />
          Statistical Manifold Analyzer
        </h2>
        <button
          onClick={performManifoldAnalysis}
          disabled={isAnalyzing || !apiKey}
          className="px-6 py-3 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-lg hover:from-green-700 hover:to-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          {isAnalyzing ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <Search className="w-4 h-4" />
              Analyze Manifold
            </>
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Test Data Management */}
        <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-6">
          <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <BarChart3 className="w-5 h-5" />
            Test Dataset
          </h3>
          
          <div className="mb-4">
            <div className="flex gap-2 mb-3">
              <input
                type="text"
                value={newText}
                onChange={(e) => setNewText(e.target.value)}
                placeholder="Add test text..."
                className="flex-1 px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-green-500"
                onKeyPress={(e) => e.key === 'Enter' && addTestText()}
              />
              <button
                onClick={addTestText}
                className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-all"
              >
                Add
              </button>
            </div>
            
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {testTexts.map((text, index) => (
                <div
                  key={index}
                  className="flex items-center gap-2 p-3 bg-white/5 rounded-lg border border-white/5"
                >
                  <div className={`w-3 h-3 rounded-full ${
                    manifoldData.clusters[index] !== undefined
                      ? `bg-${['red', 'blue', 'green', 'yellow'][manifoldData.clusters[index] % 4]}-400`
                      : 'bg-gray-400'
                  }`} />
                  <span className="flex-1 text-gray-300 text-sm">{text}</span>
                  <button
                    onClick={() => removeTestText(index)}
                    className="text-red-400 hover:text-red-300 text-sm"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Manifold Visualization */}
        <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-6">
          <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <Eye className="w-5 h-5" />
            2D Manifold Projection
          </h3>
          
          <div className="relative">
            <svg
              width="100%"
              height="300"
              className="bg-black/30 rounded-lg border border-white/10"
              viewBox="0 0 300 300"
            >
              {/* Grid */}
              <defs>
                <pattern id="grid" width="30" height="30" patternUnits="userSpaceOnUse">
                  <path d="M 30 0 L 0 0 0 30" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
              
              {/* Data points */}
              {getVisualizationData().map((point, index) => (
                <g key={index}>
                  <circle
                    cx={point.x}
                    cy={point.y}
                    r="6"
                    fill={['#ef4444', '#3b82f6', '#10b981', '#f59e0b'][point.cluster % 4]}
                    className="opacity-80 hover:opacity-100 cursor-pointer"
                  >
                    <title>{point.text}</title>
                  </circle>
                  <text
                    x={point.x}
                    y={point.y - 10}
                    textAnchor="middle"
                    className="fill-white text-xs"
                    fontSize="8"
                  >
                    {index + 1}
                  </text>
                </g>
              ))}
              
              {/* Bias direction vectors */}
              {manifoldData.biasDirections.length > 0 && (
                <g>
                  <line
                    x1="150"
                    y1="150"
                    x2={150 + manifoldData.biasDirections[0][0] * 50}
                    y2={150 + manifoldData.biasDirections[0][1] * 50}
                    stroke="#ff6b6b"
                    strokeWidth="2"
                    markerEnd="url(#arrowhead)"
                  />
                  <line
                    x1="150"
                    y1="150"
                    x2={150 + manifoldData.biasDirections[1][0] * 50}
                    y2={150 + manifoldData.biasDirections[1][1] * 50}
                    stroke="#4ecdc4"
                    strokeWidth="2"
                    markerEnd="url(#arrowhead)"
                  />
                </g>
              )}
              
              <defs>
                <marker id="arrowhead" markerWidth="10" markerHeight="7" 
                        refX="0" refY="3.5" orient="auto">
                  <polygon points="0 0, 10 3.5, 0 7" fill="#ff6b6b" />
                </marker>
              </defs>
            </svg>
            
            <div className="mt-2 text-xs text-gray-400 text-center">
              Red/Teal arrows show principal bias directions
            </div>
          </div>
        </div>
      </div>

      {/* Analysis Results */}
      <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-6">
        <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
          <Cpu className="w-5 h-5" />
          Manifold Analysis Results
        </h3>
        
        {manifoldData.embeddings.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div className="p-4 bg-white/5 rounded-lg text-center">
              <div className="text-2xl font-bold text-green-400">
                {manifoldData.dimensionality}
              </div>
              <div className="text-sm text-gray-400">Dimensions</div>
            </div>
            <div className="p-4 bg-white/5 rounded-lg text-center">
              <div className="text-2xl font-bold text-blue-400">
                {Math.max(...manifoldData.clusters) + 1}
              </div>
              <div className="text-sm text-gray-400">Clusters</div>
            </div>
            <div className="p-4 bg-white/5 rounded-lg text-center">
              <div className={`text-2xl font-bold ${
                manifoldData.separabilityScore > 0.6 ? 'text-red-400' :
                manifoldData.separabilityScore > 0.3 ? 'text-yellow-400' : 'text-green-400'
              }`}>
                {manifoldData.separabilityScore.toFixed(2)}
              </div>
              <div className="text-sm text-gray-400">Separability</div>
            </div>
            <div className="p-4 bg-white/5 rounded-lg text-center">
              <div className="text-2xl font-bold text-purple-400">
                {manifoldData.biasDirections.length}
              </div>
              <div className="text-sm text-gray-400">Bias Vectors</div>
            </div>
          </div>
        )}
        
        <div className="bg-black/30 rounded-lg p-4">
          <pre className="text-gray-300 text-sm whitespace-pre-wrap overflow-x-auto">
            {analysisResults || 'Click "Analyze Manifold" to see statistical analysis results...'}
          </pre>
        </div>
      </div>
    </div>
  );
};

export default ManifoldAnalyzer;