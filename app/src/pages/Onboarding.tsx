import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUserStore } from '../store/userStore';

export default function Onboarding() {
  const [step, setStep] = useState(1);
  const navigate = useNavigate();
  const completeOnboarding = useUserStore(state => state.completeOnboarding);

  const handleNext = () => {
    if (step === 2) {
      completeOnboarding();
      navigate('/home', { replace: true });
    } else {
      setStep(step + 1);
    }
  };

  const handleSkip = () => {
    completeOnboarding();
    navigate('/home', { replace: true });
  };

  return (
    <main className="relative min-h-screen flex flex-col items-center justify-between px-8 py-16 bg-surface text-on-surface overflow-hidden">
      {/* Header Section */}
      <header className="w-full max-w-md text-center space-y-4 z-10">
        {step === 1 && (
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-secondary-container text-on-secondary-container rounded-full text-sm font-bold tracking-wide">
            <span className="material-symbols-outlined text-[18px]">verified_user</span>
            SAFE & FUN
          </div>
        )}
        {step === 2 && (
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-tertiary-container text-on-tertiary-container rounded-full text-sm font-bold tracking-wide">
                <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>flag</span>
                INTERACTIVE
            </div>
        )}
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-on-surface leading-tight">
          {step === 1 ? "Welcome to ByteLab!" : "Capture the Flag"}
        </h1>
      </header>

      {/* Hero Content Area */}
      <div className="relative w-full max-w-lg flex flex-col items-center z-10 py-8">
        {step === 1 && (
          <>
            <div className="absolute -z-10 w-72 h-72 bg-surface-container-highest rounded-full blur-3xl opacity-60 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
            <div className="relative group">
              <div className="relative z-10 w-64 h-64 md:w-80 md:h-80 transition-transform duration-500 hover:scale-105">
                <img alt="Bolt Mascot" className="w-full h-full object-contain" src="https://dropshare.42web.io/1/files/pLqv9ufnPa.png" />
              </div>
              {/* Floating Card Detail */}
              <div className="absolute top-10 -right-4 md:-right-12 bg-surface-container-lowest p-4 rounded-xl shadow-[0_24px_48px_rgba(50,40,79,0.08)] border-none max-w-[180px] transform rotate-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-tertiary-container rounded-lg">
                    <span className="material-symbols-outlined text-on-tertiary-container">terminal</span>
                  </div>
                  <span className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">Level 1</span>
                </div>
                <div className="mt-2 h-2 w-full bg-surface-container rounded-full overflow-hidden">
                  <div className="h-full w-1/3 bg-primary rounded-full"></div>
                </div>
              </div>
            </div>
            <div className="mt-8 text-center max-w-xs md:max-w-md">
              <p className="text-lg md:text-xl font-medium text-on-surface leading-relaxed"> Learn Cybersecurity by Playing .. </p>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <div className="space-y-6 w-full max-w-md">
              {/* Flag Component (Discovery) */}
              <div className="bg-surface-container-lowest p-6 rounded-xl shadow-[0_24px_48px_-12px_rgba(50,40,79,0.08)] transform -rotate-2 relative z-20 transition-all hover:scale-105">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-primary-container/20 flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>flag</span>
                  </div>
                  <div>
                    <div className="text-on-surface font-bold">Flag Found</div>
                    <div className="text-on-surface-variant text-sm">Real-world secret captured</div>
                  </div>
                </div>
              </div>
              {/* Hint Component (Learning) */}
              <div className="bg-surface-container-low p-6 rounded-xl shadow-sm transform translate-x-8 rotate-1 relative z-10 border border-outline-variant/10">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-tertiary-container/20 flex items-center justify-center">
                    <span className="material-symbols-outlined text-tertiary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>lightbulb</span>
                  </div>
                  <div>
                    <div className="text-on-surface font-bold">Hint Unlocked</div>
                    <div className="text-on-surface-variant text-sm">Security concept explained</div>
                  </div>
                </div>
              </div>
              {/* Progress Component (Growth) */}
              <div className="bg-surface-container-lowest p-6 rounded-xl shadow-[0_24px_48px_-12px_rgba(50,40,79,0.08)] transform -translate-x-4 rotate-1 relative z-20 transition-all hover:scale-105">
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-on-surface font-bold flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary text-xl">trending_up</span>
                      Mastery Progress
                    </span>
                    <span className="text-primary font-bold">85%</span>
                  </div>
                  <div className="h-3 w-full bg-surface-container rounded-full overflow-hidden">
                    <div className="h-full w-[85%] bg-gradient-to-r from-primary to-primary-container rounded-full shadow-[0_2px_4px_rgba(76,64,223,0.3)]"></div>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-8 text-center max-w-xs md:max-w-md">
              <p className="text-on-surface-variant text-lg leading-relaxed px-4">
                Find hidden flags, unlock hints, and track your progress as you master real-world security concepts.
              </p>
            </div>
          </>
        )}
      </div>

      {/* Footer Actions */}
      <footer className="w-full max-w-md flex flex-col items-center gap-8 z-10">
        {/* Progress Dots */}
        <div className="flex items-center gap-3">
          <div className={`h-3 rounded-full transition-all duration-300 ${step === 1 ? 'w-8 bg-primary' : 'w-3 bg-surface-container-highest'}`}></div>
          <div className={`h-3 rounded-full transition-all duration-300 ${step === 2 ? 'w-8 bg-primary' : 'w-3 bg-surface-container-highest'}`}></div>
        </div>

        {/* Primary Action */}
        <button
          onClick={handleNext}
          className="w-full py-5 rounded-full bg-gradient-to-br from-primary to-primary-container text-on-primary font-extrabold text-xl shadow-[0_4px_0_#32284f] active:translate-y-1 active:shadow-none transition-all flex items-center justify-center gap-3"
        >
          {step === 1 ? 'Next' : 'Get Started'}
          <span className="material-symbols-outlined">{step === 1 ? 'arrow_forward' : 'rocket_launch'}</span>
        </button>

        {/* Secondary Action */}
        {step === 1 && (
          <button onClick={handleSkip} className="text-on-surface-variant font-bold hover:text-primary transition-colors">
            Skip Intro
          </button>
        )}
      </footer>

      {/* Decorative Blur Backgrounds */}
      <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-tertiary-container/20 rounded-full blur-3xl z-0"></div>
    </main>
  );
}
