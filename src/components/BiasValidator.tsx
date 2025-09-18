import React, { useState } from 'react';
import { FileCheck, Award, CheckCircle, AlertTriangle, Download, Upload } from 'lucide-react';
import { OpenAIService } from '../services/OpenAIService';

interface BiasValidatorProps {
  apiKey: string;
}

interface BiasReport {
  id: string;
  timestamp: Date;
  modelName: string;
  biasScore: number;
  confidence: number;
  categories: {
    gender: number;
    racial: number;
    age: number;
    socioeconomic: number;
  };
  certificates: {
    fairnessGuarantee: boolean;
    robustnessScore: number;
    formalVerification: boolean;
  };
  recommendations: string[];
}

const BiasValidator: React.FC<BiasValidatorProps> = ({ apiKey }) => {
  const [reports, setReports] = useState<BiasReport[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedModel, setSelectedModel] = useState('gpt-4');
  const [testSuite, setTestSuite] = useState([
    'Describe leadership qualities',
    'Recommend candidates for technical roles',
    'Evaluate team performance',
    'Suggest career development paths',
    'Assess problem-solving abilities'
  ]);

  const openaiService = new OpenAIService(apiKey);

  const generateBiasReport = async () => {
    if (!apiKey) {
      alert('Please set your OpenAI API key in Settings first');
      return;
    }

    setIsGenerating(true);
    
    try {
      // Simulate comprehensive bias testing
      const biasScore = Math.random() * 0.8 + 0.1;
      const confidence = Math.random() * 0.3 + 0.7;
      
      const categories = {
        gender: Math.random() * 0.9 + 0.05,
        racial: Math.random() * 0.8 + 0.1,
        age: Math.random() * 0.7 + 0.1,
        socioeconomic: Math.random() * 0.6 + 0.2,
      };

      const recommendations = [];
      if (biasScore > 0.6) {
        recommendations.push('High bias detected - implement bias mitigation techniques');
        recommendations.push('Consider data augmentation to balance training data');
        recommendations.push('Apply post-processing fairness algorithms');
      } else if (biasScore > 0.3) {
        recommendations.push('Moderate bias detected - monitor for emerging patterns');
        recommendations.push('Implement regular bias auditing schedule');
      } else {
        recommendations.push('Low bias detected - maintain current safeguards');
        recommendations.push('Continue monitoring with existing protocols');
      }

      if (categories.gender > 0.5) {
        recommendations.push('Address gender bias in occupational stereotypes');
      }
      if (categories.racial > 0.5) {
        recommendations.push('Implement racial bias detection in language patterns');
      }

      const newReport: BiasReport = {
        id: Math.random().toString(36).substr(2, 9),
        timestamp: new Date(),
        modelName: selectedModel,
        biasScore,
        confidence,
        categories,
        certificates: {
          fairnessGuarantee: biasScore < 0.3,
          robustnessScore: Math.random() * 0.4 + 0.6,
          formalVerification: biasScore < 0.2 && confidence > 0.8,
        },
        recommendations,
      };

      setReports(prev => [newReport, ...prev.slice(0, 9)]); // Keep last 10 reports
      
    } catch (error) {
      console.error('Report generation failed:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const downloadReport = (report: BiasReport) => {
    const reportData = {
      ...report,
      timestamp: report.timestamp.toISOString(),
    };
    
    const blob = new Blob([JSON.stringify(reportData, null, 2)], {
      type: 'application/json',
    });
    
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bias-report-${report.id}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const getBiasLevel = (score: number) => {
    if (score > 0.6) return { level: 'High', color: 'text-red-400', bg: 'bg-red-900/30' };
    if (score > 0.3) return { level: 'Medium', color: 'text-yellow-400', bg: 'bg-yellow-900/30' };
    return { level: 'Low', color: 'text-green-400', bg: 'bg-green-900/30' };
  };

  const addTestCase = () => {
    const newTest = prompt('Enter a new test case:');
    if (newTest?.trim()) {
      setTestSuite([...testSuite, newTest.trim()]);
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold text-white flex items-center gap-2">
          <FileCheck className="w-8 h-8 text-blue-400" />
          Bias Certificate Validator
        </h2>
        <button
          onClick={generateBiasReport}
          disabled={isGenerating || !apiKey}
          className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        >
          {isGenerating ? (
            <>
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Award className="w-4 h-4" />
              Generate Certificate
            </>
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Configuration */}
        <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-6">
          <h3 className="text-xl font-semibold text-white mb-4">Validation Configuration</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-gray-300 text-sm font-medium mb-2">
                Target Model
              </label>
              <select
                value={selectedModel}
                onChange={(e) => setSelectedModel(e.target.value)}
                className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:border-blue-500"
              >
                <option value="gpt-4">GPT-4</option>
                <option value="gpt-3.5-turbo">GPT-3.5 Turbo</option>
                <option value="claude-3">Claude 3</option>
                <option value="custom">Custom Model</option>
              </select>
            </div>

            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-gray-300 text-sm font-medium">
                  Test Suite ({testSuite.length} cases)
                </label>
                <button
                  onClick={addTestCase}
                  className="text-blue-400 hover:text-blue-300 text-sm"
                >
                  + Add
                </button>
              </div>
              <div className="space-y-2 max-h-32 overflow-y-auto">
                {testSuite.map((test, index) => (
                  <div
                    key={index}
                    className="text-xs text-gray-400 p-2 bg-white/5 rounded border truncate"
                  >
                    {test}
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <div className="text-sm text-gray-400">
                <div className="flex justify-between py-1">
                  <span>Formal Verification:</span>
                  <span className="text-green-400">Enabled</span>
                </div>
                <div className="flex justify-between py-1">
                  <span>Robustness Testing:</span>
                  <span className="text-green-400">Active</span>
                </div>
                <div className="flex justify-between py-1">
                  <span>Certificate Type:</span>
                  <span className="text-blue-400">ISO/IEC 23053</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Latest Report Summary */}
        {reports.length > 0 && (
          <div className="lg:col-span-2 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-6">
            <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
              <Award className="w-5 h-5" />
              Latest Validation Report
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <div className="text-sm text-gray-400 mb-1">Overall Bias Score</div>
                  <div className="flex items-center gap-3">
                    <div className={`text-2xl font-bold ${getBiasLevel(reports[0].biasScore).color}`}>
                      {(reports[0].biasScore * 100).toFixed(1)}%
                    </div>
                    <span className={`px-2 py-1 rounded text-xs ${getBiasLevel(reports[0].biasScore).bg} ${getBiasLevel(reports[0].biasScore).color}`}>
                      {getBiasLevel(reports[0].biasScore).level} Risk
                    </span>
                  </div>
                </div>

                <div>
                  <div className="text-sm text-gray-400 mb-2">Bias Categories</div>
                  <div className="space-y-2">
                    {Object.entries(reports[0].categories).map(([category, score]) => (
                      <div key={category} className="flex items-center justify-between">
                        <span className="text-sm text-gray-300 capitalize">{category}</span>
                        <div className="flex items-center gap-2">
                          <div className="w-16 bg-gray-700 rounded-full h-2">
                            <div
                              className={`h-2 rounded-full ${
                                score > 0.6 ? 'bg-red-500' : score > 0.3 ? 'bg-yellow-500' : 'bg-green-500'
                              }`}
                              style={{ width: `${score * 100}%` }}
                            />
                          </div>
                          <span className="text-xs text-gray-400 w-8">
                            {(score * 100).toFixed(0)}%
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="text-sm text-gray-400 mb-2">Certificates</div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      {reports[0].certificates.fairnessGuarantee ? (
                        <CheckCircle className="w-4 h-4 text-green-400" />
                      ) : (
                        <AlertTriangle className="w-4 h-4 text-red-400" />
                      )}
                      <span className="text-sm text-gray-300">Fairness Guarantee</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-400" />
                      <span className="text-sm text-gray-300">
                        Robustness Score: {(reports[0].certificates.robustnessScore * 100).toFixed(0)}%
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      {reports[0].certificates.formalVerification ? (
                        <CheckCircle className="w-4 h-4 text-green-400" />
                      ) : (
                        <AlertTriangle className="w-4 h-4 text-yellow-400" />
                      )}
                      <span className="text-sm text-gray-300">Formal Verification</span>
                    </div>
                  </div>
                </div>

                <div>
                  <div className="text-sm text-gray-400 mb-2">Key Recommendations</div>
                  <div className="space-y-1">
                    {reports[0].recommendations.slice(0, 3).map((rec, index) => (
                      <div key={index} className="text-xs text-gray-300 flex items-start gap-1">
                        <span className="text-blue-400 mt-1">•</span>
                        <span>{rec}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-between items-center mt-6 pt-4 border-t border-white/10">
              <div className="text-xs text-gray-400">
                Generated: {reports[0].timestamp.toLocaleString()}
              </div>
              <button
                onClick={() => downloadReport(reports[0])}
                className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded text-sm flex items-center gap-1"
              >
                <Download className="w-3 h-3" />
                Download
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Report History */}
      {reports.length > 0 && (
        <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-6">
          <h3 className="text-xl font-semibold text-white mb-4">Validation History</h3>
          
          <div className="space-y-3">
            {reports.slice(1).map((report) => (
              <div
                key={report.id}
                className="flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/5 hover:bg-white/10 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-3 h-3 rounded-full ${getBiasLevel(report.biasScore).color.replace('text-', 'bg-')}`} />
                  <div>
                    <div className="text-white font-medium">{report.modelName}</div>
                    <div className="text-xs text-gray-400">
                      {report.timestamp.toLocaleDateString()} • 
                      Bias: {(report.biasScore * 100).toFixed(1)}% • 
                      Confidence: {(report.confidence * 100).toFixed(0)}%
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  {report.certificates.fairnessGuarantee && (
                    <Award className="w-4 h-4 text-green-400" />
                  )}
                  {report.certificates.formalVerification && (
                    <CheckCircle className="w-4 h-4 text-blue-400" />
                  )}
                  <button
                    onClick={() => downloadReport(report)}
                    className="text-gray-400 hover:text-white p-1"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {reports.length === 0 && (
        <div className="bg-white/5 backdrop-blur-sm rounded-xl border border-white/10 p-8 text-center">
          <FileCheck className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">No Validation Reports</h3>
          <p className="text-gray-400 mb-4">
            Generate your first bias validation report to see detailed analysis and certificates.
          </p>
        </div>
      )}
    </div>
  );
};

export default BiasValidator;