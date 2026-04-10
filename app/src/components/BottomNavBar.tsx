import { NavLink } from 'react-router-dom';

export default function BottomNavBar() {
  return (
    <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-6 pt-3 bg-[#ffffff]/80 dark:bg-[#32284f]/80 backdrop-blur-xl rounded-t-[3rem] z-50 shadow-[0_-8px_24px_rgba(50,40,79,0.06)]">
      <NavItem to="/home" icon="home" label="Home" />
      <NavItem to="/paths" icon="school" label="Learn" />
      <NavItem to="/practice" icon="exercise" label="Practice" />
      <NavItem to="/bolt" icon="bolt" label="Bolt" />
      <NavItem to="/profile" icon="person" label="Profile" />
    </nav>
  );
}

function NavItem({ to, icon, label }: { to: string; icon: string; label: string }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex flex-col items-center justify-center p-3 transition-all active:translate-y-1 ` +
        (isActive
          ? "bg-gradient-to-br from-[#4c40df] to-[#9995ff] text-white rounded-full shadow-[0_4px_0_#32284f]"
          : "text-[#60557f] dark:text-[#b3a6d5] hover:text-[#4c40df]"
        )
      }
    >
      {({ isActive }) => (
        <>
          <span className="material-symbols-outlined text-2xl" style={isActive ? { fontVariationSettings: "'FILL' 1" } : {}}>
            {icon}
          </span>
          <span className="font-['Plus_Jakarta_Sans'] text-[11px] font-semibold mt-1">{label}</span>
        </>
      )}
    </NavLink>
  );
}
