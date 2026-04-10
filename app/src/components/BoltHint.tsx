import { useState } from 'react';

export default function BoltHint({ hints }: { hints: string[] }) {
  const [hintLevel, setHintLevel] = useState(0);

  return (
    <div className="w-full bg-surface-container-lowest rounded-lg p-4 shadow-sm border border-outline-variant/10 relative overflow-hidden mt-4">
      <div className="flex items-center space-x-4 mb-2">
        <div className="w-10 h-10 bg-tertiary-container/20 rounded-xl flex items-center justify-center text-primary">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
        </div>
        <div>
          <p className="font-headline font-bold text-sm">Bolt's Hint {hintLevel > 0 ? `(${hintLevel}/${hints.length})` : ''}</p>
        </div>
      </div>

      <p className="text-sm text-on-surface-variant leading-relaxed mb-4 pl-14">
        {hintLevel === 0 ? "Need a hint to find the flag?" : hints[hintLevel - 1]}
      </p>

      {hintLevel < hints.length && (
        <button
          onClick={() => setHintLevel(prev => prev + 1)}
          className="ml-14 text-xs font-bold text-primary hover:bg-primary/5 px-3 py-1.5 rounded-full transition-colors"
        >
          {hintLevel === 0 ? "Show Hint" : "I need another hint"}
        </button>
      )}
    </div>
  );
}
