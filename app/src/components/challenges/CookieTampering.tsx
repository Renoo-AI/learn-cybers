import { useState, useEffect } from 'react';

export default function CookieTampering({ expectedFlag, onComplete }: { expectedFlag: string, onComplete: () => void }) {
  const [cookieValue, setCookieValue] = useState('guest');
  const [content, setContent] = useState('');

  const handleReload = () => {
    if (cookieValue === 'admin') {
      setContent(`Welcome back, Admin.\nFlag: ${expectedFlag}`);
      onComplete();
    } else {
      setContent('Welcome Guest.\nOnly admins can view this page.');
    }
  };

  useEffect(() => { handleReload(); }, []);

  return (
    <div className="flex flex-col gap-4">
      {/* Fake Browser */}
      <div className="bg-surface-container-low rounded-xl border border-outline-variant/20 overflow-hidden font-mono text-sm shadow-inner">
        <div className="bg-surface-container-high p-2 flex items-center justify-between border-b border-outline-variant/20">
          <div className="flex gap-1.5 px-2">
            <div className="w-3 h-3 rounded-full bg-error"></div>
            <div className="w-3 h-3 rounded-full bg-secondary-container"></div>
            <div className="w-3 h-3 rounded-full bg-tertiary"></div>
          </div>
          <button onClick={handleReload} className="px-3 py-1 bg-surface-container text-on-surface rounded hover:bg-surface-variant transition-colors flex items-center gap-1">
             <span className="material-symbols-outlined text-[16px]">refresh</span> Reload
          </button>
        </div>
        <div className="p-4 bg-white min-h-[150px] whitespace-pre-wrap text-on-surface">
          {content}
        </div>
      </div>

      {/* Fake Dev Tools */}
      <div className="bg-[#2b2b2b] text-[#a9b7c6] rounded-xl border border-[#4d4d4d] overflow-hidden font-mono text-xs">
        <div className="bg-[#3c3f41] p-2 flex items-center gap-4 border-b border-[#4d4d4d]">
          <span className="font-bold text-white">DevTools</span>
          <span className="text-[#cc7832]">Elements</span>
          <span className="text-[#cc7832]">Console</span>
          <span className="text-white border-b-2 border-[#cc7832] pb-1">Application</span>
        </div>
        <div className="p-4 flex flex-col gap-2">
          <div className="text-[#9876aa] font-bold mb-2">Storage {'>'} Cookies {'>'} https://secure-portal.local</div>
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#4d4d4d]">
                <th className="pb-1">Name</th>
                <th className="pb-1">Value</th>
                <th className="pb-1">Domain</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="py-2 text-[#9876aa]">auth_token</td>
                <td className="py-2">
                  <input
                    type="text"
                    value={cookieValue}
                    onChange={(e) => setCookieValue(e.target.value)}
                    className="bg-[#3c3f41] text-[#a9b7c6] border border-[#4d4d4d] px-1 py-0.5 w-full focus:outline-none focus:border-[#cc7832]"
                  />
                </td>
                <td className="py-2 text-[#6a8759]">.secure-portal.local</td>
              </tr>
            </tbody>
          </table>
          <p className="text-[#808080] mt-4 italic">// Hint: Edit the value above and hit Reload in the browser</p>
        </div>
      </div>
    </div>
  );
}
