import { Link } from 'react-router-dom';
import { useUserStore } from '../store/userStore';

import { useNavigate } from 'react-router-dom';

export default function Home() {
  const { currentLevel, flags, proStatus } = useUserStore();
  const navigate = useNavigate();

  const handlePathClick = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    if (currentLevel >= 20 && !proStatus) {
      navigate('/upgrade');
    } else {
      navigate(path);
    }
  };

  return (
    <main className="px-6 max-w-2xl mx-auto space-y-8 pt-8">
      {/* Welcome Section */}
      <section className="relative">
        <div className="space-y-1">
          <h1 className="text-3xl font-extrabold tracking-tight text-on-surface">Hi Alex!</h1>
          <p className="text-lg text-on-surface-variant font-medium">Ready for a new challenge?</p>
        </div>
        {/* Decorative Mascot Element */}
        <div className="absolute -top-4 -right-2 w-20 h-20 opacity-20 pointer-events-none">
          <span className="material-symbols-outlined text-primary text-6xl" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
        </div>
      </section>

      {/* Continue Learning Card */}
      <section>
        <div className="relative overflow-hidden bg-surface-container-lowest rounded-xl p-8 shadow-[0_8px_24px_rgba(50,40,79,0.06)] border border-outline-variant/10">
          <div className="relative z-10 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-primary">Current Path</span>
              <h2 className="text-2xl font-bold text-on-surface">Web Basics</h2>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-end">
                <span className="text-sm font-semibold text-on-surface-variant">65% Completed</span>
                <span className="text-xs font-bold text-primary">8/12 Modules</span>
              </div>
              <div className="h-3 w-full bg-surface-container-low rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-primary to-primary-container rounded-full" style={{ width: '65%' }}></div>
              </div>
            </div>

            <Link to="/paths/web-basics" onClick={(e) => handlePathClick(e, "/paths/web-basics")} className="w-full py-4 bg-gradient-to-br from-primary to-primary-container text-on-primary font-bold rounded-full shadow-[0_4px_0_#32284f] active:translate-y-1 transition-all flex items-center justify-center gap-2">
              <span>Resume Path</span>
              <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
            </Link>
          </div>

          {/* Mascot breaking the container */}
          <div className="absolute -bottom-4 -right-4 opacity-10">
            <span className="material-symbols-outlined text-[120px]">language</span>
          </div>
        </div>
      </section>

      {/* Stats Row */}
      <section className="grid grid-cols-2 gap-4">
        <div className="bg-surface-container-low p-6 rounded-xl space-y-2 shadow-sm">
          <span className="material-symbols-outlined text-tertiary" style={{ fontVariationSettings: "'FILL' 1" }}>flag</span>
          <div>
            <div className="text-2xl font-black text-on-surface">{flags}</div>
            <div className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Total Flags</div>
          </div>
        </div>
        <div className="bg-surface-container-low p-6 rounded-xl space-y-2 shadow-sm">
          <span className="material-symbols-outlined text-primary">trending_up</span>
          <div>
            <div className="text-2xl font-black text-on-surface">{currentLevel}</div>
            <div className="text-xs font-bold text-on-surface-variant uppercase tracking-wider">Current Level</div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="space-y-4 pb-12">
        <div className="flex justify-between items-center">
          <h3 className="text-xl font-bold text-on-surface">Challenge Categories</h3>
          <button className="text-sm font-bold text-primary">View All</button>
        </div>

        <div className="space-y-3">
          {/* Starter */}
          <div className="group flex items-center gap-4 p-4 bg-surface-container-low rounded-xl hover:bg-surface-container-high transition-colors cursor-pointer">
            <div className="w-14 h-14 rounded-full bg-tertiary-container flex items-center justify-center text-on-tertiary-container">
              <span className="material-symbols-outlined text-2xl">potted_plant</span>
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-on-surface">Starter</h4>
              <p className="text-sm text-on-surface-variant">The foundations of exploit logic</p>
            </div>
            <span className="material-symbols-outlined text-on-surface-variant group-hover:translate-x-1 transition-transform">chevron_right</span>
          </div>

          {/* Web Basics */}
          <Link to="/paths/web-basics" onClick={(e) => handlePathClick(e, "/paths/web-basics")} className="group flex items-center gap-4 p-4 bg-surface-container-lowest border border-outline-variant/20 rounded-xl hover:bg-surface-container-high transition-colors cursor-pointer shadow-sm block">
            <div className="w-14 h-14 rounded-full bg-primary-container/20 flex items-center justify-center text-primary">
              <span className="material-symbols-outlined text-2xl">public</span>
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-on-surface">Web Basics</h4>
              <p className="text-sm text-on-surface-variant">HTTP, Headers, and Cookies</p>
            </div>
            <span className="material-symbols-outlined text-on-surface-variant group-hover:translate-x-1 transition-transform">chevron_right</span>
          </Link>

          {/* Input Tampering */}
          <div className="group flex items-center gap-4 p-4 bg-surface-container-low rounded-xl hover:bg-surface-container-high transition-colors cursor-pointer">
            <div className="w-14 h-14 rounded-full bg-error-container/20 flex items-center justify-center text-error">
              <span className="material-symbols-outlined text-2xl">edit_square</span>
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-on-surface">Input Tampering</h4>
              <p className="text-sm text-on-surface-variant">Bypassing client-side validation</p>
            </div>
            <span className="material-symbols-outlined text-on-surface-variant group-hover:translate-x-1 transition-transform">chevron_right</span>
          </div>
        </div>
      </section>
    </main>
  );
}
