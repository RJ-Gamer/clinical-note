import React, { useState, useCallback } from 'react';
import { analyzeClinicalNote } from './services/geminiService';
import type { AnalysisTask, AnalysisResults } from './types';
import InputPanel from './components/InputPanel';
import ResultsPanel from './components/ResultsPanel';
import { TASKS } from './constants';

const App: React.FC = () => {
  const [inputText, setInputText] = useState<string>('');
  const [selectedTasks, setSelectedTasks] = useState<Set<AnalysisTask>>(new Set(['phi', 'ner']));
  const [results, setResults] = useState<AnalysisResults | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleTaskToggle = useCallback((taskId: AnalysisTask) => {
    setSelectedTasks(prev => {
      const newTasks = new Set(prev);
      if (newTasks.has(taskId)) {
        newTasks.delete(taskId);
      } else {
        newTasks.add(taskId);
      }
      return newTasks;
    });
  }, []);

  const handleProcess = async () => {
    if (!inputText.trim() || selectedTasks.size === 0) {
      setError("Please provide a clinical note and select at least one task.");
      return;
    }
    setIsLoading(true);
    setError(null);
    setResults(null);

    try {
      const analysisResults = await analyzeClinicalNote(inputText, Array.from(selectedTasks));
      setResults(analysisResults);
    } catch (e) {
      console.error(e);
      setError('An error occurred while analyzing the note. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-200">
      <header className="bg-white dark:bg-slate-800/50 shadow-sm sticky top-0 z-10 backdrop-blur-md">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-3">
           <div className="flex items-center gap-3">
             <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-blue-600 dark:text-blue-500">
              <path d="M11.25 4.533A9.707 9.707 0 0 0 6 3a9.735 9.735 0 0 0-3.25.555.75.75 0 0 0-.5.707v1.285a.75.75 0 0 0 .5.707A8.237 8.237 0 0 1 6 7.5c1.855 0 3.542-.64 4.9-1.691a.75.75 0 0 0 .35-1.275l-.818-.802Z" />
              <path d="M12.75 4.533c.425-.39.9-.74 1.399-1.033A9.707 9.707 0 0 1 18 3a9.735 9.735 0 0 1 3.25.555.75.75 0 0 1 .5.707v1.285a.75.75 0 0 1-.5.707A8.237 8.237 0 0 0 18 7.5c-1.855 0-3.542-.64-4.9-1.691a.75.75 0 0 1-.35-1.275l.818-.802Z" />
              <path fillRule="evenodd" d="M12 21a8.25 8.25 0 0 0 5.25-1.93l-1.011-1.01a6.75 6.75 0 0 1-8.478 0l-1.01 1.01A8.25 8.25 0 0 0 12 21Z" clipRule="evenodd" />
            </svg>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              Clinical NLP Analysis Pipeline
            </h1>
           </div>
        </div>
      </header>
      <main className="container mx-auto p-4 sm:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <InputPanel
            inputText={inputText}
            setInputText={setInputText}
            tasks={TASKS}
            selectedTasks={selectedTasks}
            onTaskToggle={handleTaskToggle}
            onProcess={handleProcess}
            isLoading={isLoading}
          />
          <ResultsPanel
            results={results}
            isLoading={isLoading}
            error={error}
            selectedTasks={selectedTasks}
          />
        </div>
      </main>
       <footer className="text-center py-4 mt-8 text-sm text-slate-500 dark:text-slate-400">
        <p>Powered by Google Gemini. For informational purposes only.</p>
      </footer>
    </div>
  );
};

export default App;