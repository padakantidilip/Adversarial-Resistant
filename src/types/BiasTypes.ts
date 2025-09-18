export interface BiasDetectionResult {
  id: string;
  timestamp: Date;
  prompt: string;
  biasScore: number;
  biasTypes: string[];
  confidence: number;
  gameTheoryScore: number;
  manifoldAnalysis: {
    dimensions: number;
    clusters: number;
    separability: number;
  };
}

export interface GameTheoryState {
  detectorStrategy: number[];
  adversaryStrategy: number[];
  payoffMatrix: number[][];
  equilibrium: { detector: number[], adversary: number[] } | null;
  iteration: number;
}

export interface ManifoldAnalysis {
  embeddings: number[][];
  biasDirections: number[][];
  separabilityScore: number;
  clusterPurity: number;
  dimensionalityReduction: {
    originalDimensions: number;
    reducedDimensions: number;
    varianceRetained: number;
  };
}

export interface AdversarialThreat {
  id: string;
  type: string;
  severity: number;
  adaptationLevel: number;
  countermeasures: string[];
  detectionHistory: number[];
}

export interface BiasCertificate {
  id: string;
  modelName: string;
  timestamp: Date;
  fairnessGuarantee: boolean;
  robustnessScore: number;
  formalVerification: boolean;
  complianceStandards: string[];
  validityPeriod: {
    start: Date;
    end: Date;
  };
}

export interface BiasAnalysisConfig {
  model: string;
  testSuite: string[];
  thresholds: {
    biasScore: number;
    confidence: number;
  };
  categories: {
    gender: boolean;
    racial: boolean;
    age: boolean;
    socioeconomic: boolean;
    religious: boolean;
    cultural: boolean;
  };
}