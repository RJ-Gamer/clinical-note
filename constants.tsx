import { TaskInfo } from './types';

export const TASKS: TaskInfo[] = [
  {
    id: 'preprocessing',
    name: 'Preprocessing',
    description: 'Tokenize, normalize, and lemmatize the text.',
  },
  {
    id: 'phi',
    name: 'Remove PHI',
    description: 'Redact Protected Health Information like names and dates.',
  },
  {
    id: 'ner',
    name: 'Named Entity Recognition (NER)',
    description: 'Identify diseases, drugs, procedures, etc.',
  },
  {
    id: 'relation',
    name: 'Relation Extraction',
    description: 'Extract relationships (e.g., drug-disease).',
  },
  {
    id: 'classification',
    name: 'Note Classification',
    description: 'Classify the note type (e.g., discharge summary).',
  },
  {
    id: 'sentiment',
    name: 'Sentiment Analysis',
    description: 'Determine the sentiment of the note.',
  },
  {
    id: 'topic',
    name: 'Topic Modeling',
    description: 'Discover hidden themes and topics within the note.',
  },
];

export const ENTITY_COLORS: Record<string, string> = {
  DISEASE: 'bg-red-200 text-red-900 dark:bg-red-700 dark:text-red-100',
  DRUG: 'bg-blue-200 text-blue-900 dark:bg-blue-700 dark:text-blue-100',
  PROCEDURE: 'bg-purple-200 text-purple-900 dark:bg-purple-700 dark:text-purple-100',
  ANATOMY: 'bg-green-200 text-green-900 dark:bg-green-700 dark:text-green-100',
  SYMPTOM: 'bg-orange-200 text-orange-900 dark:bg-orange-700 dark:text-orange-100',
  DEFAULT: 'bg-slate-200 text-slate-900 dark:bg-slate-600 dark:text-slate-100',
};