import { Link } from 'react-router-dom';

import { useUserStore } from '../store/userStore';
import { useNavigate } from 'react-router-dom';

export default function Practice() {
  const currentLevel = useUserStore(state => state.currentLevel);
  const proStatus = useUserStore(state => state.proStatus);
  const navigate = useNavigate();

  const handleChallengeClick = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    if (currentLevel >= 20 && !proStatus) {
      navigate('/upgrade');
    } else {
      navigate(path);
    }
  };

  return (
    <main className="pt-8 px-6 max-w-2xl mx-auto space-y-10">
      {/* Daily Drill Section */}
      <section>
        <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-primary to-primary-container p-8 shadow-lg group">
          <div className="relative z-10 max-w-[70%]">
            <span className="inline-block px-3 py-1 bg-surface-container-lowest/20 rounded-full text-white text-xs font-bold tracking-wider mb-4">DAILY SPECIAL</span>
            <h2 className="text-3xl font-extrabold text-white leading-tight mb-2">Take Today's Quiz</h2>
            <p className="text-on-primary/90 text-sm mb-6">Sharpen your skills and earn a +50 XP bonus for a perfect streak.</p>
            <button className="bg-surface-container-lowest text-primary font-bold px-8 py-3 rounded-full shadow-[0_4px_0_#32284f] active:translate-y-1 transition-all">
              Start Drill
            </button>
          </div>
          {/* Mascot Integration */}
          <div className="absolute -right-4 -bottom-6 w-48 h-48 opacity-90 group-hover:scale-110 transition-transform duration-500">
            <img alt="Bolt Mascot" className="w-full h-full object-contain" src="https://dropshare.42web.io/1/files/Y1SVHlnZRG.png" />
          </div>
        </div>
      </section>

      {/* Weak Spots */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-headline font-bold text-lg text-on-surface">Weak Spots</h3>
          <span className="text-xs font-semibold text-on-surface-variant uppercase tracking-widest">Needs Attention</span>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2 sm:col-span-1 p-6 rounded-xl bg-surface-container-low flex flex-col justify-between min-h-[160px] relative overflow-hidden group">
            <div className="z-10">
              <div className="w-12 h-12 rounded-full bg-error-container/20 flex items-center justify-center mb-4 text-error">
                <span className="material-symbols-outlined">link</span>
              </div>
              <h4 className="font-bold text-lg leading-snug">URL Params</h4>
              <p className="text-sm text-on-surface-variant">Focus on injection points</p>
            </div>
            <div className="mt-4 z-10">
              <div className="w-full h-1.5 bg-surface-container rounded-full overflow-hidden">
                <div className="h-full bg-error w-[35%]"></div>
              </div>
            </div>
            <span className="absolute -right-4 -bottom-4 opacity-5 text-8xl material-symbols-outlined">link</span>
          </div>

          <div className="col-span-2 sm:col-span-1 p-6 rounded-xl bg-surface-container-low flex flex-col justify-between min-h-[160px] relative overflow-hidden group">
            <div className="z-10">
              <div className="w-12 h-12 rounded-full bg-secondary-container/30 flex items-center justify-center mb-4 text-secondary">
                <span className="material-symbols-outlined">cookie</span>
              </div>
              <h4 className="font-bold text-lg leading-snug">Cookie Basics</h4>
              <p className="text-sm text-on-surface-variant">Session security flaws</p>
            </div>
            <div className="mt-4 z-10">
              <div className="w-full h-1.5 bg-surface-container rounded-full overflow-hidden">
                <div className="h-full bg-secondary w-[48%]"></div>
              </div>
            </div>
            <span className="absolute -right-4 -bottom-4 opacity-5 text-8xl material-symbols-outlined">cookie</span>
          </div>
        </div>
      </section>

      {/* Recent Challenges */}
      <section className="space-y-4 pb-8">
        <div className="flex items-center justify-between">
          <h3 className="font-headline font-bold text-lg text-on-surface">Recent Challenges</h3>
          <button className="text-primary text-sm font-bold hover:underline">View History</button>
        </div>
        <div className="space-y-3">

          <div className="flex items-center justify-between p-5 rounded-xl bg-surface-container-lowest shadow-sm border border-outline-variant/10 group">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-tertiary-container/20 flex items-center justify-center text-tertiary">
                <span className="material-symbols-outlined">security</span>
              </div>
              <div>
                <h5 className="font-bold text-on-surface">Header Manipulation</h5>
                <p className="text-xs text-on-surface-variant">Last practiced 2h ago</p>
              </div>
            </div>
            <Link to="/challenge/robots-txt" onClick={(e) => handleChallengeClick(e, "/challenge/robots-txt")} className="bg-surface-container-low text-on-surface-variant font-bold px-5 py-2 rounded-full hover:bg-primary hover:text-white transition-all active:scale-95">
              Retry
            </Link>
          </div>

          <div className="flex items-center justify-between p-5 rounded-xl bg-surface-container-lowest shadow-sm border border-outline-variant/10 group">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary-container/20 flex items-center justify-center text-primary">
                <span className="material-symbols-outlined">terminal</span>
              </div>
              <div>
                <h5 className="font-bold text-on-surface">Command Injection 101</h5>
                <p className="text-xs text-on-surface-variant">Last practiced yesterday</p>
              </div>
            </div>
            <button className="bg-surface-container-low text-on-surface-variant font-bold px-5 py-2 rounded-full hover:bg-primary hover:text-white transition-all active:scale-95">
              Retry
            </button>
          </div>

        </div>
      </section>
    </main>
  );
}
