import { useUserStore } from '../store/userStore';

export default function Progress() {
  const { xp, streak, flags, currentLevel } = useUserStore();

  return (
    <main className="pt-8 px-6 max-w-2xl mx-auto space-y-8">
      {/* Section 1: Overall Journey */}
      <section className="relative bg-surface-container-low rounded-xl p-8 flex flex-col items-center justify-center text-center overflow-hidden">
        {/* Asymmetric Mascot Placement */}
        <div className="absolute -top-4 -right-4 w-24 h-24 opacity-20 transform rotate-12">
          <span className="material-symbols-outlined text-8xl text-primary">bolt</span>
        </div>

        <div className="relative w-48 h-48 rounded-full flex items-center justify-center shadow-lg" style={{ background: 'conic-gradient(from 0deg, #4c40df 45%, #e3d7ff 0%)' }}>
          <div className="w-[85%] h-[85%] bg-surface-container-lowest rounded-full flex flex-col items-center justify-center">
            <span className="text-4xl font-extrabold text-on-surface tracking-tighter">45%</span>
            <span className="text-xs font-semibold text-on-surface-variant uppercase tracking-widest">Total Mastery</span>
          </div>
        </div>

        <div className="mt-6">
          <h2 className="text-xl font-bold text-on-surface">Keep going, Alex!</h2>
          <p className="text-on-surface-variant text-sm mt-1">You're in the top 15% of cybersecurity learners this week.</p>
        </div>
      </section>

      {/* Section 2: Stats Grid */}
      <section className="grid grid-cols-2 gap-4">
        {/* Card 1 */}
        <div className="bg-surface-container-lowest p-5 rounded-xl flex flex-col gap-3 transition-transform hover:scale-[1.02] cursor-default shadow-sm border border-outline-variant/10">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
            <span className="material-symbols-outlined">flag</span>
          </div>
          <div>
            <div className="text-2xl font-bold text-on-surface">{flags}</div>
            <div className="text-xs font-semibold text-on-surface-variant">Total Flags</div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="bg-surface-container-lowest p-5 rounded-xl flex flex-col gap-3 transition-transform hover:scale-[1.02] cursor-default shadow-sm border border-outline-variant/10">
          <div className="w-10 h-10 rounded-full bg-error-container/20 flex items-center justify-center text-error">
            <span className="material-symbols-outlined">local_fire_department</span>
          </div>
          <div>
            <div className="text-2xl font-bold text-on-surface">{streak} Days</div>
            <div className="text-xs font-semibold text-on-surface-variant">Streak</div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="bg-surface-container-lowest p-5 rounded-xl flex flex-col gap-3 transition-transform hover:scale-[1.02] cursor-default shadow-sm border border-outline-variant/10">
          <div className="w-10 h-10 rounded-full bg-tertiary-container/30 flex items-center justify-center text-tertiary">
            <span className="material-symbols-outlined">stars</span>
          </div>
          <div>
            <div className="text-2xl font-bold text-on-surface">{xp}</div>
            <div className="text-xs font-semibold text-on-surface-variant">XP</div>
          </div>
        </div>

        {/* Card 4 */}
        <div className="bg-surface-container-lowest p-5 rounded-xl flex flex-col gap-3 transition-transform hover:scale-[1.02] cursor-default shadow-sm border border-outline-variant/10">
          <div className="w-10 h-10 rounded-full bg-secondary-container/30 flex items-center justify-center text-secondary">
            <span className="material-symbols-outlined">layers</span>
          </div>
          <div>
            <div className="text-2xl font-bold text-on-surface">{currentLevel}</div>
            <div className="text-xs font-semibold text-on-surface-variant">Levels Completed</div>
          </div>
        </div>
      </section>

      {/* Section 3: Weekly Activity */}
      <section className="bg-surface-container-low rounded-xl p-6">
        <div className="flex justify-between items-end mb-6">
          <div>
            <h3 className="text-lg font-bold text-on-surface">Weekly Activity</h3>
            <p className="text-xs text-on-surface-variant font-medium">Daily XP breakdown</p>
          </div>
          <div className="text-primary font-bold text-sm bg-primary/5 px-3 py-1 rounded-full">
            +24% vs last week
          </div>
        </div>
        <div className="flex items-end justify-between h-32 gap-2 px-2">
          <div className="flex flex-col items-center gap-2 flex-1"><div className="w-full bg-primary-container/40 rounded-t-full" style={{height: '40%'}}></div><span className="text-[10px] font-bold text-on-surface-variant">M</span></div>
          <div className="flex flex-col items-center gap-2 flex-1"><div className="w-full bg-primary-container/40 rounded-t-full" style={{height: '65%'}}></div><span className="text-[10px] font-bold text-on-surface-variant">T</span></div>
          <div className="flex flex-col items-center gap-2 flex-1"><div className="w-full bg-primary-container/40 rounded-t-full" style={{height: '35%'}}></div><span className="text-[10px] font-bold text-on-surface-variant">W</span></div>
          <div className="flex flex-col items-center gap-2 flex-1"><div className="w-full bg-primary-container rounded-t-full" style={{height: '90%'}}></div><span className="text-[10px] font-bold text-on-surface">T</span></div>
          <div className="flex flex-col items-center gap-2 flex-1"><div className="w-full bg-primary-container/40 rounded-t-full" style={{height: '55%'}}></div><span className="text-[10px] font-bold text-on-surface-variant">F</span></div>
          <div className="flex flex-col items-center gap-2 flex-1"><div className="w-full bg-primary-container/40 rounded-t-full" style={{height: '20%'}}></div><span className="text-[10px] font-bold text-on-surface-variant">S</span></div>
          <div className="flex flex-col items-center gap-2 flex-1"><div className="w-full bg-primary-container/40 rounded-t-full" style={{height: '15%'}}></div><span className="text-[10px] font-bold text-on-surface-variant">S</span></div>
        </div>
      </section>

      {/* Achievement Preview */}
      <section className="bg-gradient-to-br from-primary to-primary-container rounded-xl p-6 text-on-primary flex items-center justify-between shadow-lg mb-8">
        <div className="space-y-1">
          <h3 className="font-bold text-lg leading-tight">Next Milestone</h3>
          <p className="text-on-primary/80 text-sm">Earn 300 more XP to unlock the 'Network Ninja' badge.</p>
          <div className="mt-4 w-40 h-2 bg-white/20 rounded-full overflow-hidden">
            <div className="h-full bg-white w-2/3"></div>
          </div>
        </div>
        <div className="w-20 h-20 flex items-center justify-center bg-white/10 rounded-full">
          <span className="material-symbols-outlined text-5xl" style={{ fontVariationSettings: "'FILL' 1" }}>workspace_premium</span>
        </div>
      </section>
    </main>
  );
}
