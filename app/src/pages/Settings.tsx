


export default function Settings() {

  // Using store just to be able to reset for debugging if needed


  return (
    <main className="pt-8 pb-12 px-6 max-w-2xl mx-auto space-y-10">
      {/* App Settings Section */}
      <section className="space-y-4">
        <h2 className="text-sm font-bold uppercase tracking-widest text-on-surface-variant px-2">App Settings</h2>
        <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm border border-outline-variant/10">
          <div className="flex items-center justify-between p-5 hover:bg-surface-container-low transition-colors">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center text-primary">
                <span className="material-symbols-outlined">volume_up</span>
              </div>
              <span className="font-semibold">Sound Effects</span>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-surface-variant rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
            </label>
          </div>

          <div className="flex items-center justify-between p-5 hover:bg-surface-container-low transition-colors">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center text-primary">
                <span className="material-symbols-outlined">auto_awesome</span>
              </div>
              <span className="font-semibold">Animations</span>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-surface-variant rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
            </label>
          </div>
        </div>
      </section>

      {/* Appearance Section */}
      <section className="space-y-4">
        <h2 className="text-sm font-bold uppercase tracking-widest text-on-surface-variant px-2">Appearance</h2>
        <div className="bg-surface-container-lowest rounded-xl p-5 shadow-sm border border-outline-variant/10">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center text-primary">
                <span className="material-symbols-outlined">palette</span>
              </div>
              <span className="font-semibold">Theme</span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 p-1 bg-surface-container-low rounded-full">
            <button className="py-2.5 px-4 rounded-full bg-surface-container-lowest text-primary font-bold shadow-sm transition-all text-sm">Light</button>
            <button className="py-2.5 px-4 rounded-full text-on-surface-variant font-semibold hover:bg-surface-container-highest transition-all text-sm">Soft Dark</button>
          </div>
        </div>
      </section>

      {/* Account Section */}
      <section className="space-y-4">
        <h2 className="text-sm font-bold uppercase tracking-widest text-on-surface-variant px-2">Account</h2>
        <div className="bg-surface-container-lowest rounded-xl overflow-hidden shadow-sm border border-outline-variant/10">
          <button className="w-full flex items-center justify-between p-5 hover:bg-surface-container-low transition-colors text-left">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center text-primary">
                <span className="material-symbols-outlined">mail</span>
              </div>
              <div className="flex flex-col">
                <span className="font-semibold">Update Email</span>
                <span className="text-xs text-on-surface-variant">current: alex.dev@exploitlab.io</span>
              </div>
            </div>
            <span className="material-symbols-outlined text-outline-variant">chevron_right</span>
          </button>

          <button
            className="w-full flex items-center justify-between p-5 hover:bg-error/5 transition-colors text-left border-t border-surface-container"
            onClick={() => {
              // Hacky reset for testing
              localStorage.removeItem('bytelab-user-storage');
              window.location.href = '/';
            }}
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-error-container/20 flex items-center justify-center text-error">
                <span className="material-symbols-outlined">logout</span>
              </div>
              <span className="font-bold text-error">Reset App State</span>
            </div>
          </button>
        </div>
      </section>
    </main>
  );
}
