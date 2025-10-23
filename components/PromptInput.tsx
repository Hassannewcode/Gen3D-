
import React from 'react';
import { SparklesIcon } from './icons/SparklesIcon';

interface PromptInputProps {
  prompt: string;
  setPrompt: (prompt: string) => void;
  onGenerate: () => void;
  isLoading: boolean;
}

export const PromptInput: React.FC<PromptInputProps> = ({ prompt, setPrompt, onGenerate, isLoading }) => {
  
  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      if (!isLoading) {
        onGenerate();
      }
    }
  };

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-2xl shadow-lg p-2 flex items-center transition-all duration-300 focus-within:ring-2 focus-within:ring-blue-500">
      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Describe a 3D model, e.g., 'a low-poly fox sitting on a log'"
        className="flex-grow bg-transparent text-slate-200 placeholder-slate-500 focus:outline-none resize-none px-4 py-2 h-12 max-h-32"
        rows={1}
        disabled={isLoading}
      />
      <button
        onClick={onGenerate}
        disabled={isLoading || !prompt}
        className="bg-blue-600 text-white rounded-xl px-4 py-2 flex items-center gap-2 font-medium hover:bg-blue-500 disabled:bg-slate-600 disabled:cursor-not-allowed transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-blue-500"
      >
        <SparklesIcon className="w-5 h-5" />
        <span>Generate</span>
      </button>
    </div>
  );
};