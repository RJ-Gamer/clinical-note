import React, { useCallback } from 'react';
import type { TaskInfo, AnalysisTask } from '../types';

interface InputPanelProps {
  inputText: string;
  setInputText: (text: string) => void;
  tasks: TaskInfo[];
  selectedTasks: Set<AnalysisTask>;
  onTaskToggle: (taskId: AnalysisTask) => void;
  onProcess: () => void;
  isLoading: boolean;
}

const InputPanel: React.FC<InputPanelProps> = ({
  inputText,
  setInputText,
  tasks,
  selectedTasks,
  onTaskToggle,
  onProcess,
  isLoading,
}) => {
  const handleFileChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type === 'text/plain') {
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result as string;
        setInputText(text);
      };
      reader.readAsText(file);
    } else {
        alert('Please select a valid .txt file');
    }
  }, [setInputText]);
  
  return (
    <div className="space-y-6 bg-white dark:bg-slate-800 p-6 rounded-xl shadow-lg">
      <div>
        <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-2">1. Provide Clinical Note</h2>
        <div className="flex flex-col sm:flex-row gap-2 mb-3">
          <label htmlFor="file-upload" className="cursor-pointer w-full sm:w-auto text-center px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-700 rounded-md hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors">
            Upload .txt file
          </label>
          <input id="file-upload" type="file" accept=".txt" onChange={handleFileChange} className="hidden" />
          <p className="flex-1 text-sm text-slate-500 dark:text-slate-400 text-center sm:text-left my-auto">or paste text below</p>
        </div>
        <textarea
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          rows={10}
          placeholder="Enter clinical note here..."
          className="w-full p-3 rounded-md border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow"
        />
      </div>

      <div>
        <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-200 mb-3">2. Select Analysis Tasks</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {tasks.map((task) => (
            <label key={task.id} htmlFor={task.id} className="flex items-center p-3 rounded-md bg-slate-50 dark:bg-slate-700/50 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors">
              <input
                type="checkbox"
                id={task.id}
                checked={selectedTasks.has(task.id)}
                onChange={() => onTaskToggle(task.id)}
                className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="ml-3 text-sm font-medium text-slate-800 dark:text-slate-200">{task.name}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <button
          onClick={onProcess}
          disabled={isLoading || !inputText.trim() || selectedTasks.size === 0}
          className="w-full flex justify-center items-center gap-2 px-6 py-3 font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:bg-slate-400 dark:disabled:bg-slate-600 disabled:cursor-not-allowed transition-colors shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Processing...
            </>
          ) : (
            'Process Note'
          )}
        </button>
      </div>
    </div>
  );
};

export default InputPanel;