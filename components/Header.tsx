
import React from 'react';
import { CubeIcon } from './icons/CubeIcon';

export const Header: React.FC = () => {
  return (
    <header className="flex items-center justify-between">
      <div className="flex items-center gap-3">
        <CubeIcon className="w-8 h-8 text-blue-500" />
        <h1 className="text-xl font-medium text-slate-100 tracking-tight">Gen3D</h1>
        <span className="bg-blue-500/20 text-blue-300 text-xs font-medium px-2.5 py-1 rounded-full">
          Labs
        </span>
      </div>
      <p className="hidden sm:block text-sm text-slate-400">An experimental 3D Model Generator</p>
    </header>
  );
};