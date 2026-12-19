import React from 'react';
import { ArrowLeft, Gamepad2, Smartphone } from 'lucide-react';

interface NotFoundPageProps {
  path: string;
  onNavigate: (path: string) => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ path, onNavigate }) => {
  return (
    <div className="bg-[#06070D] min-h-[75vh] flex items-center justify-center px-4 py-20">
      <div className="max-w-lg w-full studio-card rounded-2xl p-8 sm:p-10 text-center">
        <p className="font-mono text-sm font-semibold text-blue-400 tabular-nums">
          404
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-white tracking-tight">
          Page not found
        </h1>
        <p className="mt-3 text-sm text-slate-400 leading-relaxed">
          The route <span className="font-mono text-slate-300">{path}</span> does not exist on this site.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-xl transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/apps')}
            className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-200 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-colors cursor-pointer"
          >
            <Smartphone className="w-4 h-4 text-blue-400" />
            <span>Apps</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/games')}
            className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-200 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-colors cursor-pointer"
          >
            <Gamepad2 className="w-4 h-4 text-purple-400" />
            <span>Games</span>
          </button>
        </div>
      </div>
    </div>
  );
};
