import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { PromptInput } from './components/PromptInput';
import { ModelViewer } from './components/ModelViewer';
import { generate3DScene } from './services/geminiService';
import type { GeneratedModel } from './types';

const App: React.FC = () => {
  const [prompt, setPrompt] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [generatedModel, setGeneratedModel] = useState<GeneratedModel | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    if (!prompt || isLoading) return;

    setIsLoading(true);
    setGeneratedModel(null);
    setError(null);

    try {
      const result = await generate3DScene(prompt);
      setGeneratedModel(result);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [prompt, isLoading]);

  return (
    <div className="min-h-screen text-slate-200 flex flex-col items-center antialiased">
      <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col flex-grow">
        <Header />
        <main className="flex-grow flex flex-col mt-8">
          <ModelViewer isLoading={isLoading} model={generatedModel} error={error} />
        </main>
        <footer className="mt-8">
          <PromptInput
            prompt={prompt}
            setPrompt={setPrompt}
            onGenerate={handleGenerate}
            isLoading={isLoading}
          />
        </footer>
      </div>
    </div>
  );
};

export default App;