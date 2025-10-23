import { React, Canvas, Stage, OrbitControls, Grid } from '../lib/three-dependencies';
import type { GeneratedModel } from '../types';
import { CubeIcon } from './icons/CubeIcon';
import { ExclamationTriangleIcon } from './icons/ExclamationTriangleIcon';
import { useDynamicComponent } from '../hooks/useDynamicComponent';

interface ModelViewerProps {
  isLoading: boolean;
  model: GeneratedModel | null;
  error: string | null;
}

const loadingMessages = [
  'Consulting 3D design principles...',
  'Generating react-three-fiber code...',
  'Compiling component in browser...',
  'Analyzing generated mesh...',
  'Setting up virtual studio...',
  'Finalizing render...'
];

const TabButton: React.FC<{ active: boolean; onClick: () => void; children: React.ReactNode }> = ({ active, onClick, children }) => (
    <button
        onClick={onClick}
        className={`px-4 py-1.5 text-sm font-medium rounded-lg transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 ${
        active
            ? 'bg-blue-600 text-white'
            : 'text-slate-300 hover:bg-slate-700'
        }`}
    >
        {children}
    </button>
);

const Scene: React.FC<{ modelCode: string | null }> = ({ modelCode }) => {
  const { Comp, error: compileError } = useDynamicComponent(modelCode);

  if (compileError) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center text-center p-4">
        <ExclamationTriangleIcon className="w-10 h-10 text-yellow-400 mb-3" />
        <h4 className="font-semibold text-yellow-300">Compilation Error</h4>
        <p className="text-xs text-slate-400 mt-1 max-w-sm">{compileError}</p>
      </div>
    );
  }

  return (
    <Canvas shadows dpr={[1, 2]} camera={{ position: [0, 2, 8], fov: 50 }}>
      <React.Suspense fallback={null}>
        <Stage environment="city" intensity={0.6} adjustCamera>
          {Comp ? <Comp /> : null}
        </Stage>
      </React.Suspense>
      <Grid renderOrder={-1} position={[0, -1.85, 0]} infiniteGrid cellSize={0.6} cellThickness={0.6} sectionSize={3.3} sectionThickness={1.5} sectionColor={[0.5, 0.5, 10]} fadeDistance={30} />
      <OrbitControls autoRotate autoRotateSpeed={0.5} />
    </Canvas>
  );
};

export const ModelViewer: React.FC<ModelViewerProps> = ({ isLoading, model, error }) => {
  const [activeTab, setActiveTab] = React.useState<'preview' | 'code'>('preview');
  const [messageIndex, setMessageIndex] = React.useState(0);

  React.useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isLoading) {
      setMessageIndex(0);
      interval = setInterval(() => {
        setMessageIndex((prev) => (prev + 1) % loadingMessages.length);
      }, 1500);
    }
    return () => clearInterval(interval);
  }, [isLoading]);

   React.useEffect(() => {
    if (model) {
      setActiveTab('preview');
    }
  }, [model]);

  if (error) {
    return (
      <div className="flex-grow flex flex-col items-center justify-center bg-slate-800/50 border border-red-500/20 rounded-2xl p-8 text-center">
        <ExclamationTriangleIcon className="w-12 h-12 text-red-400 mb-4" />
        <h3 className="text-lg font-semibold text-red-400">Generation Failed</h3>
        <p className="text-slate-400 mt-2 max-w-md">{error}</p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="flex-grow flex flex-col items-center justify-center bg-slate-800/50 border border-slate-700 rounded-2xl p-8">
        <div className="relative w-16 h-16">
           <div className="absolute inset-0 border-4 border-slate-700 rounded-full"></div>
           <div className="absolute inset-0 border-4 border-blue-500 rounded-full animate-spin border-t-transparent"></div>
        </div>
        <p className="mt-6 text-lg font-medium text-slate-300">{loadingMessages[messageIndex]}</p>
      </div>
    );
  }

  if (model) {
    return (
      <div className="flex-grow grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-800/50 border border-slate-700 rounded-2xl p-4">
        <div className="bg-slate-900 rounded-xl flex flex-col aspect-square">
          <div className="p-2 border-b border-slate-700">
             <div className="bg-slate-800 p-1 rounded-xl inline-flex space-x-1">
                <TabButton active={activeTab === 'preview'} onClick={() => setActiveTab('preview')}>Preview</TabButton>
                <TabButton active={activeTab === 'code'} onClick={() => setActiveTab('code')}>Code</TabButton>
             </div>
          </div>
          <div className="flex-grow relative">
            {activeTab === 'preview' ? (
                <Scene modelCode={model.code} />
            ) : (
                <pre className="absolute inset-0 text-xs text-slate-300 bg-slate-900 overflow-auto p-4 rounded-b-xl"><code className="language-tsx">{model.code}</code></pre>
            )}
          </div>
        </div>
        <div className="flex flex-col justify-center py-4">
          <h2 className="text-lg font-semibold text-slate-100 mb-3 tracking-tight">Model Analysis</h2>
          <p className="text-slate-400 text-base leading-relaxed whitespace-pre-wrap">{model.analysis}</p>
        </div>
      </div>
    );
  }

  return (
     <div className="flex-grow flex flex-col items-center justify-center bg-slate-800/50 border border-slate-700 rounded-2xl p-8 text-center border-dashed">
      <CubeIcon className="w-16 h-16 text-slate-600 mb-4" />
      <h3 className="text-xl font-semibold text-slate-400">Your generated model will appear here</h3>
      <p className="text-slate-500 mt-2 max-w-md">Describe a 3D scene and the AI will write the code to render it in real-time.</p>
    </div>
  );
};