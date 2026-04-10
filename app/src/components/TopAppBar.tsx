import { useUserStore } from '../store/userStore';

export default function TopAppBar({ title, showBack = false }: { title: string; showBack?: boolean }) {
  const { xp, streak } = useUserStore();

  return (
    <header className="fixed top-0 w-full z-50 bg-[#fbf4ff]/80 dark:bg-[#32284f]/80 backdrop-blur-xl flex justify-between items-center px-6 py-4">
      <div className="flex items-center gap-3">
        {showBack ? (
          <button
            onClick={() => window.history.back()}
            className="hover:bg-[#f5eeff] dark:hover:bg-[#453a66] rounded-full transition-colors p-2 flex items-center justify-center scale-95 active:scale-90 transition-transform"
          >
            <span className="material-symbols-outlined text-[#6C63FF] dark:text-[#9995ff]">arrow_back</span>
          </button>
        ) : (
          <div className="w-10 h-10 rounded-full overflow-hidden bg-primary-container flex items-center justify-center">
            <img alt="User Profile" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDC5KI59R_0yWqJQAzocEUnTXcKkgDIkX_Clr_KF84JLDdlfrp76dXARt5QBWyVZJsHaSCbn-i4tmTf7L0Ij5kjpCqQP28aQg8T1v70kj5UxzqCXTo-6UxYAzIjt2d3ZxFOXgKGlH0tGM_rOk8FSfmEoCKnyu1lMQpEpZBKDnwpcASDr9UM2V7fIn1yFtn9uK7Q5Q6grd6Vh-Aloa_njoPmUPPMjzatuCOD3F8IyfIs8RigSuBotFv8JnssrGX3w9k8N4OxkF75u7li" />
          </div>
        )}
        <h1 className="text-xl font-black text-[#6C63FF] dark:text-[#9995ff] tracking-tight">{title}</h1>
      </div>
      <div className="flex items-center gap-2 px-4 py-2 bg-surface-container-low rounded-full transition-transform active:scale-90">
        <span className="text-sm font-bold text-primary">{streak} 🔥 {xp} XP</span>
      </div>
    </header>
  );
}
