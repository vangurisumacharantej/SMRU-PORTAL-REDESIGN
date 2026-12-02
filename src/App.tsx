import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import { BrandedLoader } from './components/loading/BrandedLoader';
import {
  CanteenGridSkeleton,
  DashboardSkeleton,
  TicketListSkeleton,
} from './components/loading/Skeletons';
import { AuthProvider } from './context/AuthContext';
import { NetworkProvider } from './context/NetworkContext';
import { PortalProvider } from './context/PortalContext';

const LoginPage = lazy(() =>
  import('./pages/LoginPage').then((m) => ({ default: m.LoginPage })),
);
const VerifyOtpPage = lazy(() =>
  import('./pages/VerifyOtpPage').then((m) => ({ default: m.VerifyOtpPage })),
);
const OnboardingPage = lazy(() =>
  import('./pages/OnboardingPage').then((m) => ({ default: m.OnboardingPage })),
);
const DashboardPage = lazy(() =>
  import('./pages/DashboardPage').then((m) => ({ default: m.DashboardPage })),
);
const CanteenPage = lazy(() =>
  import('./pages/CanteenPage').then((m) => ({ default: m.CanteenPage })),
);
const RaiseTicketPage = lazy(() =>
  import('./pages/RaiseTicketPage').then((m) => ({ default: m.RaiseTicketPage })),
);
const TrackTicketPage = lazy(() =>
  import('./pages/TrackTicketPage').then((m) => ({ default: m.TrackTicketPage })),
);
const ProfilePage = lazy(() =>
  import('./pages/ProfilePage').then((m) => ({ default: m.ProfilePage })),
);
const SettingsPage = lazy(() =>
  import('./pages/SettingsPage').then((m) => ({ default: m.SettingsPage })),
);

export function App() {
  return (
    <NetworkProvider>
      <AuthProvider>
        <PortalProvider>
          <BrowserRouter>
            <Routes>
              {/* Public Demonstration Auth & Onboarding Routes */}
              <Route
                path="/login"
                element={
                  <Suspense fallback={<BrandedLoader message="Preparing student sign-in..." />}>
                    <LoginPage />
                  </Suspense>
                }
              />
              <Route
                path="/verify-otp"
                element={
                  <Suspense fallback={<BrandedLoader message="Loading verification..." />}>
                    <VerifyOtpPage />
                  </Suspense>
                }
              />
              <Route
                path="/onboarding"
                element={
                  <Suspense fallback={<BrandedLoader message="Preparing student onboarding..." />}>
                    <OnboardingPage />
                  </Suspense>
                }
              />

              {/* Authenticated Portal Routes */}
              <Route element={<AppLayout />}>
                <Route
                  path="/"
                  element={
                    <Suspense fallback={<DashboardSkeleton />}>
                      <DashboardPage />
                    </Suspense>
                  }
                />
                <Route
                  path="/canteen"
                  element={
                    <Suspense fallback={<CanteenGridSkeleton />}>
                      <CanteenPage />
                    </Suspense>
                  }
                />
                <Route
                  path="/raise-ticket"
                  element={
                    <Suspense fallback={<BrandedLoader message="Loading campus helpdesk..." />}>
                      <RaiseTicketPage />
                    </Suspense>
                  }
                />
                <Route
                  path="/track-ticket"
                  element={
                    <Suspense fallback={<TicketListSkeleton />}>
                      <TrackTicketPage />
                    </Suspense>
                  }
                />
                <Route
                  path="/profile"
                  element={
                    <Suspense fallback={<BrandedLoader message="Loading student profile..." />}>
                      <ProfilePage />
                    </Suspense>
                  }
                />
                <Route
                  path="/settings"
                  element={
                    <Suspense fallback={<BrandedLoader message="Loading portal settings..." />}>
                      <SettingsPage />
                    </Suspense>
                  }
                />
              </Route>

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </BrowserRouter>
        </PortalProvider>
      </AuthProvider>
    </NetworkProvider>
  );
}

export default App;
