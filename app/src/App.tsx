import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useUserStore } from './store/userStore';

import TopAppBar from './components/TopAppBar';
import BottomNavBar from './components/BottomNavBar';

import Splash from "./pages/Splash";
import Onboarding from "./pages/Onboarding";
import Home from "./pages/Home";
import Paths from "./pages/Paths";
import LevelMap from "./pages/LevelMap";
import Progress from "./pages/Progress";
import Practice from "./pages/Practice";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import BoltAssistant from "./pages/BoltAssistant";
import ChallengeRunner from "./pages/ChallengeRunner";
import Upgrade from "./pages/Upgrade";
// Placeholders for actual pages

function Layout({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const isHidden = location.pathname === '/' ||
                   location.pathname.startsWith('/onboarding') ||
                   location.pathname.startsWith('/challenge') ||
                   location.pathname.startsWith('/upgrade');

  if (isHidden) return <>{children}</>;

  // Simple title mapping based on pathname
  let title = "ExploitLab";
  if (location.pathname.startsWith("/paths")) title = "Learning Paths";
  if (location.pathname.startsWith("/practice")) title = "Practice Mode";
  if (location.pathname.startsWith("/profile")) title = "Profile";
  if (location.pathname.startsWith("/settings")) title = "Settings";
  if (location.pathname.startsWith("/bolt")) title = "Bolt Assistant";
  if (location.pathname.startsWith("/progress")) title = "My Progress";

  return (
    <>
      <TopAppBar title={title} showBack={location.pathname === '/settings'} />
      <div className="pb-32">{children}</div>
      <BottomNavBar />
    </>
  );
}

function App() {
  const hasCompletedOnboarding = useUserStore(state => state.hasCompletedOnboarding);

  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Splash />} />
          <Route path="/onboarding" element={<Onboarding />} />
          <Route path="/home" element={hasCompletedOnboarding ? <Home /> : <Navigate to="/onboarding" replace />} />
          <Route path="/paths" element={<Paths />} />
          <Route path="/paths/:id" element={<LevelMap />} />
          <Route path="/progress" element={<Progress />} />
          <Route path="/practice" element={<Practice />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/bolt" element={<BoltAssistant />} />
          <Route path="/challenge/:id" element={<ChallengeRunner />} />
          <Route path="/upgrade" element={<Upgrade />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
