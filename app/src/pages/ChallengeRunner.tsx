import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useUserStore } from '../store/userStore';
import { challenges } from '../data/challenges';
import BoltHint from '../components/BoltHint';
import RobotsTxt from '../components/challenges/RobotsTxt';
import UrlParams from '../components/challenges/UrlParams';
import CookieTampering from '../components/challenges/CookieTampering';

export default function ChallengeRunner() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const challenge = id ? challenges[id] : null;

  const completeChallenge = useUserStore(state => state.completeChallenge);
  const addXp = useUserStore(state => state.addXp);
  const addFlag = useUserStore(state => state.addFlag);

  const [isSuccess, setIsSuccess] = useState(false);

  // If no challenge found, redirect
  useEffect(() => {
    if (!challenge) navigate('/paths', { replace: true });
  }, [challenge, navigate]);

  if (!challenge) return null;

  const currentLevel = useUserStore(state => state.currentLevel);
  const proStatus = useUserStore(state => state.proStatus);

  const handleSuccess = () => {
    if (!isSuccess) {
      setIsSuccess(true);
      completeChallenge(challenge.id, true); // true to level up
      addXp(challenge.xpReward);
      addFlag();
    }
  };

  const handleContinue = () => {
    if (currentLevel >= 20 && !proStatus) {
      navigate('/upgrade');
    } else {
      navigate('/paths/web-basics');
    }
  };

  const renderChallengeUI = () => {
    switch (challenge.type) {
      case 'robots':
        return <RobotsTxt expectedFlag={challenge.flag} onComplete={handleSuccess} />;
      case 'url_params':
        return <UrlParams expectedFlag={challenge.flag} onComplete={handleSuccess} />;
      case 'cookie':
        return <CookieTampering expectedFlag={challenge.flag} onComplete={handleSuccess} />;
      default:
        return <div>Challenge UI not found.</div>;
    }
  };

  return (
    <main className="min-h-screen bg-surface flex flex-col">
      {/* Top Header for Challenge */}
      <header className="bg-surface-container-low px-6 py-4 flex items-center justify-between shadow-sm sticky top-0 z-40">
        <button
          onClick={handleContinue}
          className="text-on-surface-variant hover:text-primary transition-colors flex items-center"
        >
          <span className="material-symbols-outlined">close</span>
        </button>
        <h1 className="font-headline font-bold text-lg text-on-surface">{challenge.title}</h1>
        <div className="text-primary font-bold text-sm bg-primary/10 px-3 py-1 rounded-full">
          +{challenge.xpReward} XP
        </div>
      </header>

      <div className="flex-1 p-6 max-w-3xl mx-auto w-full flex flex-col gap-6">

        {/* Scenario & Mission */}
        <div className="bg-surface-container-lowest p-6 rounded-xl shadow-sm border border-outline-variant/10">
          <h2 className="text-sm font-bold uppercase tracking-widest text-primary mb-2">Scenario</h2>
          <p className="text-on-surface mb-6 leading-relaxed">{challenge.scenario}</p>

          <h2 className="text-sm font-bold uppercase tracking-widest text-tertiary mb-2">Mission</h2>
          <p className="text-on-surface font-medium">{challenge.mission}</p>
        </div>

        {/* The Interactive Challenge Area */}
        <div className="flex-1">
          {renderChallengeUI()}
        </div>

        {/* Hint System */}
        {!isSuccess && <BoltHint hints={challenge.hints} />}
      </div>

      {/* Success Modal */}
      {isSuccess && (
        <div className="fixed inset-0 bg-inverse-surface/80 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className="bg-surface-container-lowest rounded-3xl p-8 max-w-sm w-full flex flex-col items-center text-center shadow-2xl animate-[bounce_0.5s_ease-out]">
            <div className="w-24 h-24 rounded-full bg-tertiary-container flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-5xl text-tertiary" style={{ fontVariationSettings: "'FILL' 1" }}>flag</span>
            </div>

            <h2 className="text-3xl font-black text-on-surface mb-2">Flag Captured!</h2>
            <p className="text-on-surface-variant mb-6">You found: <span className="font-mono text-primary font-bold">{challenge.flag}</span></p>

            <div className="w-full bg-surface-container-low rounded-xl p-4 mb-8 flex justify-center gap-4">
               <div className="flex flex-col items-center">
                  <span className="text-tertiary font-bold text-xl">+{challenge.xpReward}</span>
                  <span className="text-[10px] uppercase font-bold text-on-surface-variant">XP Earned</span>
               </div>
            </div>

            <button
              onClick={handleContinue}
              className="w-full py-4 bg-gradient-to-br from-primary to-primary-container text-white font-bold rounded-full shadow-[0_4px_0_#32284f] active:translate-y-1 transition-all"
            >
              Continue Journey
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
