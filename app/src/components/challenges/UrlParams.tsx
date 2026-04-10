import { useState, useEffect } from 'react';

export default function UrlParams({ expectedFlag, onComplete }: { expectedFlag: string, onComplete: () => void }) {
  const [url, setUrl] = useState('https://guest-portal.local/dashboard?role=guest');
  const [content, setContent] = useState('');

  const handleNavigate = () => {
    try {
      const urlObj = new URL(url);
      const role = urlObj.searchParams.get('role');

      if (role === 'admin') {
        setContent(`Welcome Admin!\nAccess Granted.\nFlag: ${expectedFlag}`);
        onComplete();
      } else if (role === 'guest') {
        setContent('Welcome Guest.\nAccess Denied: You do not have permission to view the flag.');
      } else {
        setContent(`Welcome ${role}.\nAccess Denied.`);
      }
    } catch (e) {
      setContent('Error: Invalid URL');
    }
  };

  // Initial load
  useEffect(() => { handleNavigate(); }, []);

  return (
    <div className="bg-surface-container-low rounded-xl border border-outline-variant/20 overflow-hidden font-mono text-sm shadow-inner">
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
      <div className="p-4 bg-white min-h-[200px] whitespace-pre-wrap text-on-surface">
        {content}
      </div>
    </div>
  );
}
