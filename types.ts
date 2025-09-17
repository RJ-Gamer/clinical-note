export type AnalysisTask = 'preprocessing' | 'phi' | 'ner' | 'relation' | 'classification' | 'sentiment' | 'topic';

export interface TaskInfo {
  id: AnalysisTask;
  name: string;
  description: string;
}

export interface Entity {
  text: string;
  label: string;
}

export interface Relation {
    drug: string;
    disease: string;
    relationship: string;
}

export interface Topic {
    topic: string;
    keywords: string[];
}

export interface AnalysisResults {
  preprocessedText?: string;
  phiRemovedText?: string;
  entities?: Entity[];
  relations?: Relation[];
  classification?: {
    type: string;
    confidence: number;
  };
  sentiment?: {
    label: 'Positive' | 'Negative' | 'Neutral';
    score: number;
  };
  topics?: Topic[];
}