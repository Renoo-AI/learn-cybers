import { useNavigate } from 'react-router-dom';
import { useUserStore } from '../store/userStore';

export default function Upgrade() {
  const navigate = useNavigate();
  const setProStatus = useUserStore(state => state.setProStatus);

  const handleUpgrade = () => {
    setProStatus(true);
    navigate('/paths', { replace: true });
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
      <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-primary-container flex items-center justify-center mb-6">
        <span className="material-symbols-outlined text-white text-5xl" style={{ fontVariationSettings: "'FILL' 1" }}>workspace_premium</span>
      </div>
      <h1 className="text-3xl font-black text-on-surface mb-4">Upgrade to Pro</h1>
      <p className="text-on-surface-variant mb-8 max-w-sm">
        You've reached level 20! To access the remaining levels and advanced scenarios, please upgrade to ExploitLab Pro.
      </p>
      <div className="w-full max-w-sm bg-surface-container-low rounded-xl p-6 mb-8 border border-outline-variant/20 shadow-sm">
        <h2 className="font-bold text-lg mb-4">Pro Features</h2>
        <ul className="text-left space-y-3">
          <li className="flex items-center gap-2"><span className="material-symbols-outlined text-primary">check_circle</span> Unlimited challenges</li>
          <li className="flex items-center gap-2"><span className="material-symbols-outlined text-primary">check_circle</span> Advanced Web Attacks path</li>
          <li className="flex items-center gap-2"><span className="material-symbols-outlined text-primary">check_circle</span> Unlimited Bolt Assistant hints</li>
        </ul>
      </div>
      <div className="flex gap-4 w-full max-w-sm">
        <button
          onClick={() => navigate('/paths')}
          className="flex-1 py-3 text-on-surface-variant font-bold hover:bg-surface-container-highest rounded-full transition-colors"
        >
          Not Now
        </button>
        <button
          onClick={handleUpgrade}
          className="flex-1 py-3 bg-gradient-to-br from-primary to-primary-container text-white font-bold rounded-full shadow-[0_4px_0_#32284f] active:translate-y-1 transition-all"
        >
          Mock Upgrade
        </button>
      </div>
    </main>
  );
}
