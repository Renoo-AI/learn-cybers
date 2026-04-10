import { Link, useParams } from 'react-router-dom';

import { useUserStore } from '../store/userStore';
import { useNavigate } from 'react-router-dom';

export default function LevelMap() {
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

  const { id } = useParams();

  return (
    <main className="pt-8 pb-32 px-6 max-w-md mx-auto relative overflow-hidden">
      {/* Path Header */}
      <div className="mb-12 text-center relative">
        <h1 className="text-4xl font-extrabold tracking-tight text-on-surface mb-2 capitalize">
          {id?.replace('-', ' ')}
        </h1>
        <p className="text-on-surface-variant font-medium">Learn the art of digital inspection</p>

        {/* Bolt Mascot Float */}
        <div className="absolute -right-4 -top-8 w-24 h-24">
          <img alt="Bolt Mascot" className="w-full h-full object-contain" src="https://dropshare.42web.io/1/files/n3cWyiNBjO.png" />
        </div>
      </div>

      {/* The Winding Path Container */}
      <div className="relative flex flex-col items-center gap-16 w-full">

        {/* SVG Continuous Path Background */}
        <svg className="absolute top-0 left-0 w-full h-full pointer-events-none -z-10" preserveAspectRatio="none" viewBox="0 0 400 1000">
          {/* Background Path (Shadow) */}
          <path d="M 216 110 L 216 170 C 216 170, 216 190, 190 200 L 160 210 C 140 215, 120 230, 120 260 L 120 330 C 120 330, 120 360, 160 380 L 210 405 C 250 425, 260 450, 260 480 L 260 550 C 260 550, 260 580, 230 600 L 200 620 C 180 635, 165 650, 165 680 L 165 750 C 165 750, 165 780, 200 800 L 240 825" fill="none" stroke="#e3d7ff" strokeLinecap="round" strokeWidth="14"></path>

          {/* Active/Completed Path Segment (Green) */}
          <path d="M 216 110 L 216 170 C 216 170, 216 190, 190 200 L 160 210 C 140 215, 120 230, 120 260 L 120 330 C 120 330, 120 360, 160 380 L 210 405 C 250 425, 260 450, 260 480" fill="none" stroke="#6afdaa" strokeLinecap="round" strokeWidth="14"></path>

          {/* Dashed Locked Path Segment (Purple-ish) */}
          <path d="M 260 480 L 260 550 C 260 550, 260 580, 230 600 L 200 620 C 180 635, 165 650, 165 680 L 165 750 C 165 750, 165 780, 200 800 L 240 825" fill="none" stroke="#b3a6d5" strokeDasharray="1, 20" strokeLinecap="round" strokeWidth="14"></path>
        </svg>

        {/* Module 1 Divider */}
        <div className="w-full py-4 px-6 bg-surface-container-low rounded-xl text-center z-10">
          <span className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Module 1: Foundations</span>
        </div>

        {/* Node 1 (Completed) */}
        <div className="relative flex flex-col items-center translate-x-4 z-10 w-full">
          <div className="w-20 h-20 rounded-full bg-tertiary-container flex items-center justify-center shadow-[0_6px_0_#005e36] hover:translate-y-1 transition-all">
            <span className="material-symbols-outlined text-on-tertiary-container text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
          </div>
          <span className="mt-4 font-bold text-on-surface">View Source</span>
        </div>

        {/* Node 2 (Completed) */}
        <div className="relative flex flex-col items-center -translate-x-8 z-10 w-full">
          <div className="w-20 h-20 rounded-full bg-tertiary-container flex items-center justify-center shadow-[0_6px_0_#005e36] hover:translate-y-1 transition-all">
            <span className="material-symbols-outlined text-on-tertiary-container text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
          </div>
          <span className="mt-4 font-bold text-on-surface">Hidden Comments</span>
        </div>

        {/* Node 3 (Current/Active) */}
        <div className="relative flex flex-col items-center translate-x-12 z-10 w-full">
          {/* Mascot Near Active Node */}
          <div className="absolute -left-12 top-0 animate-bounce">
            <span className="material-symbols-outlined text-primary text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
          </div>
          <Link to="/challenge/robots-txt" onClick={(e) => handleChallengeClick(e, "/challenge/robots-txt")}>
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-primary-container flex items-center justify-center shadow-[0_8px_0_#32284f] ring-4 ring-primary/20 ring-offset-4 animate-pulse">
              <span className="material-symbols-outlined text-white text-5xl">school</span>
            </div>
          </Link>
          <span className="mt-4 font-extrabold text-primary text-lg">Robots.txt</span>
        </div>

        {/* Module 2 Divider */}
        <div className="w-full py-4 px-6 bg-surface-container-low rounded-xl text-center z-10 mt-8">
          <span className="text-xs font-bold uppercase tracking-widest text-on-surface-variant">Module 2: Interception</span>
        </div>

        {/* Node 4 (Locked) */}
        <div className="relative flex flex-col items-center -translate-x-4 z-10 w-full">
          <div className="w-20 h-20 rounded-full bg-surface-variant flex items-center justify-center shadow-[0_6px_0_#b3a6d5]">
            <span className="material-symbols-outlined text-on-surface-variant text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>lock</span>
          </div>
          <span className="mt-4 font-bold text-on-surface-variant">URL Params</span>
        </div>

        {/* Node 5 (Locked) */}
        <div className="relative flex flex-col items-center translate-x-2 z-10 w-full">
          <div className="w-20 h-20 rounded-full bg-surface-variant flex items-center justify-center shadow-[0_6px_0_#b3a6d5]">
            <span className="material-symbols-outlined text-on-surface-variant text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>lock</span>
          </div>
          <span className="mt-4 font-bold text-on-surface-variant">Cookie Hunt</span>
        </div>
      </div>
    </main>
  );
}
