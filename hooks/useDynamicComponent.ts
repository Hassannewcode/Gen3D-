import { React, THREE, Fiber, Drei } from '../lib/three-dependencies';

declare global {
  interface Window {
    Babel: any;
  }
}

interface DynamicComponentState {
    Comp: React.ComponentType | null;
    error: string | null;
}

export const useDynamicComponent = (code: string | null) => {
  const [state, setState] = React.useState<DynamicComponentState>({ Comp: null, error: null });

  React.useEffect(() => {
    if (!code) {
      setState({ Comp: null, error: null });
      return;
    }

    try {
      // Explicitly set the 'classic' runtime for React's JSX transform.
      // The default 'automatic' runtime injects import statements (e.g., `import { jsx as _jsx } from "react/jsx-runtime"`)
      // which are not supported within the `new Function()` execution context, as it's not a module loader.
      // By using 'classic', JSX is transformed into `React.createElement(...)` calls, which works correctly
      // since we pass the `React` object directly into the function's scope.
      const transformedCode = window.Babel.transform(code, {
        presets: [
          ['react', { runtime: 'classic' }],
          'typescript'
        ],
        filename: 'component.tsx',
      }).code;
      
      // The factory will execute the transformed code, which defines GeneratedModelComponent,
      // and then returns it.
      const factory = new Function('React', 'THREE', 'Fiber', 'Drei', `
        ${transformedCode}
        return GeneratedModelComponent;
      `);
      
      const DynamicComponent = factory(React, THREE, Fiber, Drei);

      if (typeof DynamicComponent !== 'function') {
        throw new Error("The generated code did not return a valid React component. It must define 'GeneratedModelComponent'.");
      }

      // Wrap the raw functional component in React.memo.
      // This gives it a more stable identity that React can track,
      // which is crucial for hooks to work correctly inside custom renderers
      // like react-three-fiber, especially with dynamic component creation.
      const MemoizedComponent = React.memo(DynamicComponent);
      MemoizedComponent.displayName = 'GeneratedScene';

      setState({ Comp: MemoizedComponent, error: null });

    } catch (e) {
      console.error("Dynamic component compilation error:", e);
      const errorMessage = e instanceof Error ? e.message : "An unknown error occurred during code compilation.";
      setState({ Comp: null, error: `Failed to compile generated code: ${errorMessage}` });
    }
  }, [code]);

  return state;
};