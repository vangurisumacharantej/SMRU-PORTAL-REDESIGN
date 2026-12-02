import { useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/authStore';
import { NetworkStatusBanner } from '../notifications/NetworkStatusBanner';
import { ToastContainer } from '../ui/ToastContainer';
import { Sidebar } from './Sidebar';
import { TopNavbar } from './TopNavbar';

export function AppLayout() {
  const { isAuthenticated, needsOnboarding } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (needsOnboarding) {
    return <Navigate to="/onboarding" replace />;
  }

  return (
    <div className="flex min-h-screen bg-[#EAF3F7] text-[#18334F]">
      <Sidebar
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopNavbar onOpenMobileMenu={() => setMobileMenuOpen(true)} />
        <NetworkStatusBanner />

        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <Outlet />
        </main>

        <footer className="border-t border-[#D7E4EC] bg-white/90 px-4 py-3 text-center text-[11px] text-slate-500 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-1 sm:flex-row">
            <span className="font-medium text-[#18334F]">
              St. Mary&apos;s Rehabilitation University · Independent Student Services Portal Prototype
            </span>
            <span>
              Demonstration mode: local browser storage only — not connected to live university systems.
            </span>
          </div>
        </footer>
      </div>

      <ToastContainer />
    </div>
  );
}
