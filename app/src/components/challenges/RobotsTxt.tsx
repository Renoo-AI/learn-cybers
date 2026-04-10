import { useState } from 'react';

export default function RobotsTxt({ expectedFlag, onComplete }: { expectedFlag: string, onComplete: () => void }) {
  const [url, setUrl] = useState('https://target-server.local/');
  const [content, setContent] = useState('<h1>Welcome to Target Server</h1><p>Nothing to see here.</p>');

  const handleNavigate = () => {
    if (url.endsWith('/robots.txt')) {
      setContent(`User-agent: *\nDisallow: /admin\nDisallow: /secret\n\n# Found it! Here is your flag:\n# ${expectedFlag}`);
      onComplete(); // Simulate success immediately for UX
    } else {
      setContent('<h1>404 Not Found</h1><p>The requested URL was not found on this server.</p>');
    }
  };

  return (
    <div className="bg-surface-container-low rounded-xl border border-outline-variant/20 overflow-hidden font-mono text-sm shadow-inner">
      {/* Fake Browser Bar */}
      <div className="bg-surface-container-high p-2 flex items-center gap-2 border-b border-outline-variant/20">
        <div className="flex gap-1.5 px-2">
          <div className="w-3 h-3 rounded-full bg-error"></div>
          <div className="w-3 h-3 rounded-full bg-secondary-container"></div>
          <div className="w-3 h-3 rounded-full bg-tertiary"></div>
        </div>
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleNavigate()}
          className="flex-1 bg-surface-container-lowest border border-outline-variant/30 rounded px-2 py-1 text-on-surface focus:outline-none focus:border-primary transition-colors"
        />
        <button onClick={handleNavigate} className="px-3 py-1 bg-primary text-white rounded hover:bg-primary-container transition-colors">
          Go
        </button>
      </div>
      {/* Fake Browser Content */}
      <div className="p-4 bg-white min-h-[200px] whitespace-pre-wrap text-on-surface">
        {content}
      </div>
    </div>
  );
}
