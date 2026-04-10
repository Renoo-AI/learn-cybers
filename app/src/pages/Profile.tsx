import { useUserStore } from '../store/userStore';

export default function Profile() {
  const { xp, flags, currentLevel } = useUserStore();

  return (
    <main className="pt-8 px-6 space-y-8 max-w-2xl mx-auto">
      {/* Profile Header Section */}
      <section className="relative flex flex-col items-center text-center">
        <div className="relative group">
          <div className="w-32 h-32 rounded-full p-1 bg-gradient-to-br from-primary to-primary-container shadow-xl">
            <div className="w-full h-full rounded-full bg-surface-container-lowest flex items-center justify-center overflow-hidden">
              <img alt="User avatar" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDC5KI59R_0yWqJQAzocEUnTXcKkgDIkX_Clr_KF84JLDdlfrp76dXARt5QBWyVZJsHaSCbn-i4tmTf7L0Ij5kjpCqQP28aQg8T1v70kj5UxzqCXTo-6UxYAzIjt2d3ZxFOXgKGlH0tGM_rOk8FSfmEoCKnyu1lMQpEpZBKDnwpcASDr9UM2V7fIn1yFtn9uK7Q5Q6grd6Vh-Aloa_njoPmUPPMjzatuCOD3F8IyfIs8RigSuBotFv8JnssrGX3w9k8N4OxkF75u7li" />
            </div>
          </div>
          <div className="absolute -bottom-2 -right-2 bg-tertiary-container text-on-tertiary-container text-xs font-bold px-3 py-1 rounded-full shadow-md border-4 border-surface">
            Rank {currentLevel}
          </div>
        </div>
        <div className="mt-6 space-y-1">
          <h2 className="text-3xl font-extrabold tracking-tight text-on-surface">Alex</h2>
          <p className="text-on-surface-variant font-medium">Junior Pentester</p>
        </div>
      </section>

      {/* Stats Summary */}
      <section className="grid grid-cols-2 gap-4">
        <div className="bg-surface-container-low p-6 rounded-xl flex flex-col items-center justify-center space-y-1 shadow-sm border border-outline-variant/10">
          <span className="text-primary font-black text-2xl tracking-tight">{xp}</span>
          <span className="text-on-surface-variant text-xs font-bold uppercase tracking-widest">Total XP</span>
        </div>
        <div className="bg-surface-container-low p-6 rounded-xl flex flex-col items-center justify-center space-y-1 shadow-sm border border-outline-variant/10">
          <span className="text-primary font-black text-2xl tracking-tight">{flags}</span>
          <span className="text-on-surface-variant text-xs font-bold uppercase tracking-widest">Total Flags</span>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-on-surface">Achievements</h3>
          <button className="text-primary text-sm font-bold">View All</button>
        </div>
        <div className="flex overflow-x-auto gap-4 pb-2" style={{ scrollbarWidth: 'none' }}>
          {/* Badge 1 */}
          <div className="flex-shrink-0 w-28 flex flex-col items-center space-y-2">
            <div className="w-20 h-20 rounded-full bg-tertiary-container/30 flex items-center justify-center">
              <span className="material-symbols-outlined text-tertiary text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>flag</span>
            </div>
            <span className="text-[11px] font-bold text-center leading-tight">First Flag</span>
          </div>
          {/* Badge 2 */}
          <div className="flex-shrink-0 w-28 flex flex-col items-center space-y-2">
            <div className="w-20 h-20 rounded-full bg-secondary-container/30 flex items-center justify-center">
              <span className="material-symbols-outlined text-secondary text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
            </div>
            <span className="text-[11px] font-bold text-center leading-tight">7-Day Streak</span>
          </div>
          {/* Badge 3 */}
          <div className="flex-shrink-0 w-28 flex flex-col items-center space-y-2">
            <div className="w-20 h-20 rounded-full bg-primary-container/20 flex items-center justify-center">
              <span className="material-symbols-outlined text-primary text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>public</span>
            </div>
            <span className="text-[11px] font-bold text-center leading-tight">Web Novice</span>
          </div>
          {/* Badge 4 */}
          <div className="flex-shrink-0 w-28 flex flex-col items-center space-y-2">
            <div className="w-20 h-20 rounded-full bg-outline-variant/20 flex items-center justify-center">
              <span className="material-symbols-outlined text-outline text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>security</span>
            </div>
            <span className="text-[11px] font-bold text-center leading-tight">Security Pro</span>
          </div>
        </div>
      </section>

      {/* Action List */}
      <section className="bg-surface-container-lowest rounded-xl p-2 space-y-1 shadow-sm border border-outline-variant/10">
        <button className="w-full flex items-center justify-between p-4 hover:bg-surface-container-low transition-colors rounded-lg group">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary">
              <span className="material-symbols-outlined">person_edit</span>
            </div>
            <span className="font-semibold text-on-surface">Edit Profile</span>
          </div>
          <span className="material-symbols-outlined text-outline-variant group-hover:translate-x-1 transition-transform">chevron_right</span>
        </button>
        <button className="w-full flex items-center justify-between p-4 hover:bg-surface-container-low transition-colors rounded-lg group" onClick={() => window.location.href='/settings'}>
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary">
              <span className="material-symbols-outlined">settings</span>
            </div>
            <span className="font-semibold text-on-surface">Settings</span>
          </div>
          <span className="material-symbols-outlined text-outline-variant group-hover:translate-x-1 transition-transform">chevron_right</span>
        </button>
        <button className="w-full flex items-center justify-between p-4 hover:bg-surface-container-low transition-colors rounded-lg group">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-primary">
              <span className="material-symbols-outlined">group</span>
            </div>
            <span className="font-semibold text-on-surface">Friends</span>
          </div>
          <span className="material-symbols-outlined text-outline-variant group-hover:translate-x-1 transition-transform">chevron_right</span>
        </button>
      </section>
    </main>
  );
}
