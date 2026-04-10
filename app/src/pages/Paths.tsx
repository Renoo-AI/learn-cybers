import { Link } from 'react-router-dom';

import { useUserStore } from '../store/userStore';
import { useNavigate } from 'react-router-dom';

export default function Paths() {
  const currentLevel = useUserStore(state => state.currentLevel);
  const proStatus = useUserStore(state => state.proStatus);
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
      {/* Welcome Hero Section */}
      <section className="relative overflow-visible mb-12">
        <div className="space-y-2">
          <p className="text-on-surface-variant font-semibold tracking-wide uppercase text-xs">Journey Overview</p>
          <h2 className="text-4xl font-extrabold tracking-tight text-on-surface">Your Roadmap.</h2>
          <p className="text-on-surface-variant max-w-[80%] leading-relaxed">Master the art of defense and exploration through curated technical tracks.</p>
        </div>

        {/* Decorative Mascot Overlap */}
        <div className="absolute -right-4 -top-4 w-24 h-24 opacity-20 md:opacity-100" style={{ filter: 'drop-shadow(0 10px 20px rgba(50, 40, 79, 0.1))' }}>
          <span className="material-symbols-outlined text-[80px] text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
        </div>
      </section>

      {/* Paths List */}
      <div className="space-y-6">

        {/* Path: Web Basics */}
        <Link to="/paths/web-basics" onClick={(e) => handlePathClick(e, "/paths/web-basics")} className="group relative bg-surface-container-low rounded-xl p-6 transition-all hover:bg-surface-container-highest flex flex-col gap-4 overflow-hidden shadow-sm block">
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <span className="material-symbols-outlined text-3xl">language</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-on-surface">Web Basics</h3>
                <span className="text-xs font-semibold text-on-surface-variant">Easy • 12 Lessons</span>
              </div>
            </div>
            <div className="px-3 py-1 bg-primary/10 text-primary rounded-full text-[10px] font-bold uppercase tracking-wider">
              In Progress
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-end">
              <span className="text-xs font-bold text-on-surface-variant">65% Complete</span>
              <span className="material-symbols-outlined text-primary text-sm">trending_up</span>
            </div>
            <div className="h-3 w-full bg-surface-container-high rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-primary to-primary-container w-[65%] rounded-full"></div>
            </div>
          </div>
        </Link>

        {/* Path: Input Tampering */}
        <div className="group relative bg-surface-container-low rounded-xl p-6 transition-all hover:bg-surface-container-highest flex flex-col gap-4 shadow-sm cursor-pointer">
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-error-container/20 flex items-center justify-center text-error">
                <span className="material-symbols-outlined text-3xl">keyboard</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-on-surface">Input Tampering</h3>
                <span className="text-xs font-semibold text-on-surface-variant">Medium • 8 Lessons</span>
              </div>
            </div>
            <div className="px-3 py-1 bg-surface-container-highest text-on-surface-variant rounded-full text-[10px] font-bold uppercase tracking-wider">
              Started
            </div>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-end">
              <span className="text-xs font-bold text-on-surface-variant">12% Complete</span>
            </div>
            <div className="h-3 w-full bg-surface-container-high rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-error-container to-error w-[12%] rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Path: File Discovery (Locked) */}
        <div className="group relative bg-surface-container-low/50 rounded-xl p-6 flex flex-col gap-4 opacity-70 grayscale-[0.5]">
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-secondary-container/20 flex items-center justify-center text-secondary">
                <span className="material-symbols-outlined text-3xl">folder_open</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-on-surface">File Discovery</h3>
                <span className="text-xs font-semibold text-on-surface-variant">Medium • 15 Lessons</span>
              </div>
            </div>
            <span className="material-symbols-outlined text-on-surface-variant" style={{ fontVariationSettings: "'FILL' 1" }}>lock</span>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-end">
              <span className="text-xs font-bold text-on-surface-variant">Locked</span>
            </div>
            <div className="h-3 w-full bg-surface-container-high/50 rounded-full">
              <div className="h-full bg-outline-variant/30 w-0 rounded-full"></div>
            </div>
          </div>
        </div>

        {/* Path: Web Attacks (Locked) */}
        <div className="group relative bg-surface-container-low/50 rounded-xl p-6 flex flex-col gap-4 opacity-70 grayscale-[0.5]">
          <div className="flex justify-between items-start">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-tertiary-container/20 flex items-center justify-center text-tertiary">
                <span className="material-symbols-outlined text-3xl">security</span>
              </div>
              <div>
                <h3 className="text-xl font-bold text-on-surface">Web Attacks</h3>
                <span className="text-xs font-semibold text-on-surface-variant">Hard • 24 Lessons</span>
              </div>
            </div>
            <span className="material-symbols-outlined text-on-surface-variant" style={{ fontVariationSettings: "'FILL' 1" }}>lock</span>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-end">
              <span className="text-xs font-bold text-on-surface-variant">Locked</span>
            </div>
            <div className="h-3 w-full bg-surface-container-high/50 rounded-full">
              <div className="h-full bg-outline-variant/30 w-0 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Section */}
      <section className="mt-12 grid grid-cols-2 gap-4 pb-4">
        <div className="col-span-2 bg-gradient-to-br from-tertiary to-on-tertiary-fixed-variant rounded-xl p-8 text-on-tertiary relative overflow-hidden shadow-lg">
          <div className="relative z-10 space-y-2">
            <h4 className="text-2xl font-black">Daily Challenge</h4>
            <p className="text-sm opacity-90 max-w-[200px]">Unlock a mystery box by completing today's XSS drill.</p>
            <button className="mt-4 px-6 py-2 bg-white/20 backdrop-blur-md rounded-full text-xs font-bold uppercase tracking-widest hover:bg-white/30 transition-colors">Start Now</button>
          </div>
          <span className="material-symbols-outlined absolute -right-4 -bottom-4 text-[120px] opacity-20 rotate-12" style={{ fontVariationSettings: "'FILL' 1" }}>military_tech</span>
        </div>
      </section>
    </main>
  );
}
