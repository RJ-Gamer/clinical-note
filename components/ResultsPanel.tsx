import React from 'react';
import type { AnalysisResults, AnalysisTask } from '../types';
import Accordion from './Accordion';
import NERDisplay from './NERDisplay';

interface ResultsPanelProps {
  results: AnalysisResults | null;
  isLoading: boolean;
  error: string | null;
  selectedTasks: Set<AnalysisTask>;
}

const ResultsPanel: React.FC<ResultsPanelProps> = ({ results, isLoading, error, selectedTasks }) => {

  const renderContent = () => {
    if (isLoading) {
      return <LoadingSkeleton />;
    }
    if (error) {
      return <div className="p-4 text-center text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-900/50 rounded-lg">{error}</div>;
    }
    if (!results) {
      return (
        <div className="text-center py-10 px-4">
          <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          <h3 className="mt-2 text-lg font-medium text-slate-800 dark:text-slate-200">Results will appear here</h3>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">Enter a note and click "Process Note" to begin.</p>
        </div>
      );
    }

    return (
       <div className="space-y-4">
        {selectedTasks.has('preprocessing') && results.preprocessedText && (
            <Accordion title="Preprocessing">
                <p className="text-sm text-slate-600 dark:text-slate-300 whitespace-pre-wrap">{results.preprocessedText}</p>
            </Accordion>
        )}
        {selectedTasks.has('phi') && results.phiRemovedText && (
            <Accordion title="PHI Removal">
                <p className="text-sm text-slate-600 dark:text-slate-300 whitespace-pre-wrap">{results.phiRemovedText}</p>
            </Accordion>
        )}
        {selectedTasks.has('ner') && results.entities && (
            <Accordion title="Named Entity Recognition (NER)">
                <NERDisplay entities={results.entities} />
            </Accordion>
        )}
        {selectedTasks.has('relation') && results.relations && (
            <Accordion title="Relation Extraction">
                <ul className="space-y-2">
                    {results.relations.map((rel, i) => (
                        <li key={i} className="text-sm p-2 bg-slate-100 dark:bg-slate-700/50 rounded-md">
                           <span className="font-semibold text-blue-600 dark:text-blue-400">{rel.drug}</span> is used to treat <span className="font-semibold text-red-600 dark:text-red-400">{rel.disease}</span> ({rel.relationship})
                        </li>
                    ))}
                </ul>
            </Accordion>
        )}
        {selectedTasks.has('classification') && results.classification && (
            <Accordion title="Note Classification">
                <p className="text-sm">Type: <span className="font-semibold">{results.classification.type}</span></p>
                <p className="text-sm">Confidence: <span className="font-semibold">{(results.classification.confidence * 100).toFixed(2)}%</span></p>
            </Accordion>
        )}
         {selectedTasks.has('sentiment') && results.sentiment && (
            <Accordion title="Sentiment Analysis">
                <p className="text-sm">Label: <span className="font-semibold">{results.sentiment.label}</span></p>
                <p className="text-sm">Score: <span className="font-semibold">{results.sentiment.score.toFixed(3)}</span></p>
            </Accordion>
        )}
        {selectedTasks.has('topic') && results.topics && (
            <Accordion title="Topic Modeling">
                <ul className="space-y-3">
                    {results.topics.map((topic, i) => (
                        <li key={i} className="text-sm">
                           <strong className="block text-slate-800 dark:text-slate-200 capitalize">Topic: {topic.topic}</strong>
                           <span className="text-slate-500 dark:text-slate-400">Keywords: {topic.keywords.join(', ')}</span>
                        </li>
                    ))}
                </ul>
            </Accordion>
        )}
       </div>
    );
  };

  return (
    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg min-h-[300px]">
        <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-4 pb-2 border-b border-slate-200 dark:border-slate-700">Analysis Results</h2>
        {renderContent()}
    </div>
  );
};

const LoadingSkeleton = () => (
  <div className="space-y-4 animate-pulse">
    <div className="h-10 bg-slate-200 dark:bg-slate-700 rounded-md"></div>
    <div className="h-24 bg-slate-200 dark:bg-slate-700 rounded-md"></div>
    <div className="h-10 bg-slate-200 dark:bg-slate-700 rounded-md"></div>
     <div className="h-16 bg-slate-200 dark:bg-slate-700 rounded-md"></div>
  </div>
);

export default ResultsPanel;