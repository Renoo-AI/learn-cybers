import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUserStore } from '../store/userStore';

export default function Splash() {
  const navigate = useNavigate();
  const hasCompletedOnboarding = useUserStore((state) => state.hasCompletedOnboarding);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (hasCompletedOnboarding) {
        navigate('/home', { replace: true });
      } else {
        navigate('/onboarding', { replace: true });
      }
    }, 2000); // 2 second splash
    return () => clearTimeout(timer);
  }, [hasCompletedOnboarding, navigate]);

  return (
    <main className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-surface">
      {/* Background Gradient Shell */}
      <div className="absolute inset-0 z-0 bg-gradient-to-tr from-surface via-surface-bright to-surface-container-low opacity-60"></div>

      {/* Ambient Decorative Elements (Organic Shapes) */}
      <div className="absolute top-[-10%] right-[-5%] w-[400px] h-[400px] bg-primary/5 rounded-full blur-[80px]"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-tertiary-container/10 rounded-full blur-[100px]"></div>

      {/* Central Content Canvas */}
      <div className="relative z-10 flex flex-col items-center justify-center px-8 text-center max-w-lg">

        {/* The 'Bolt' Mascot Presentation */}
        <div className="relative mb-10 group">
          {/* Mascot Halo */}
          <div className="absolute inset-0 bg-surface-container-lowest rounded-full scale-110 opacity-30 blur-2xl group-hover:opacity-50 transition-all duration-700"></div>

          {/* Mascot Container with Organic Clipping */}
          <div className="relative w-64 h-64 md:w-80 md:h-80 flex items-center justify-center">
            <img
              alt="Bolt Mascot"
              className="w-full h-full object-contain drop-shadow-[0_20px_40px_rgba(50,40,79,0.08)]"
              src="https://dropshare.42web.io/1/files/IVTYQwSCOX.png"
            />
            {/* Overlapping Decorative Element: Lightning Badge */}
            <div className="absolute -bottom-2 -right-2 bg-gradient-to-br from-primary to-primary-container text-white p-4 rounded-full shadow-lg border-4 border-surface ring-8 ring-surface-container-low/30">
              <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
            </div>
          </div>
        </div>

        {/* Brand Identity Section */}
        <div className="space-y-4">
          <h1 className="text-5xl md:text-6xl font-black tracking-tight text-on-surface">ByteLab</h1>
          <div className="flex items-center justify-center gap-3">
            <div className="h-[2px] w-8 bg-outline-variant/30 rounded-full"></div>
            <p className="text-lg md:text-xl font-medium text-on-surface-variant tracking-wide">
                Cybersecurity made simple.
            </p>
            <div className="h-[2px] w-8 bg-outline-variant/30 rounded-full"></div>
          </div>
        </div>

        {/* Loading/Progress Indicator */}
        <div className="mt-20 w-48 h-1.5 bg-surface-container-highest rounded-full overflow-hidden">
          <div className="h-full w-1/3 bg-gradient-to-r from-primary to-primary-container rounded-full shadow-[0_0_8px_rgba(76,64,223,0.4)] animate-pulse"></div>
        </div>
        <p className="mt-6 text-sm font-semibold text-outline tracking-widest uppercase opacity-60">LOADING Lab</p>
      </div>

      {/* Subtle Editorial Footer */}
      <footer className="absolute bottom-12 left-0 w-full flex justify-center items-center gap-6 px-6 opacity-40">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-sm">shield_lock</span>
          <span className="text-[10px] font-bold tracking-widest uppercase">Secure Learning Env</span>
        </div>
        <div className="w-1 h-1 bg-on-surface rounded-full"></div>
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-sm">verified_user</span>
          <span className="text-[10px] font-bold tracking-widest uppercase">Certified Curriculum</span>
        </div>
      </footer>
    </main>
  );
}
