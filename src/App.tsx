import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider } from '@/contexts/AuthContext';
import { ProtectedRoute } from '@/components/ProtectedRoute';

const AdminLayout = lazy(() =>
  import('@/components/layout/AdminLayout').then((m) => ({ default: m.AdminLayout })),
);
const LandingPage = lazy(() =>
  import('@/pages/LandingPage').then((m) => ({ default: m.LandingPage })),
);
const InvitationPage = lazy(() =>
  import('@/pages/InvitationPage').then((m) => ({ default: m.InvitationPage })),
);
const AdminLoginPage = lazy(() =>
  import('@/pages/admin/AdminLoginPage').then((m) => ({ default: m.AdminLoginPage })),
);
const AdminDashboardPage = lazy(() =>
  import('@/pages/admin/AdminDashboardPage').then((m) => ({ default: m.AdminDashboardPage })),
);
const AdminCreateSitePage = lazy(() =>
  import('@/pages/admin/AdminCreateSitePage').then((m) => ({ default: m.AdminCreateSitePage })),
);
const AdminEditSitePage = lazy(() =>
  import('@/pages/admin/AdminEditSitePage').then((m) => ({ default: m.AdminEditSitePage })),
);
const AdminRsvpPage = lazy(() =>
  import('@/pages/admin/AdminRsvpPage').then((m) => ({ default: m.AdminRsvpPage })),
);

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: 1, staleTime: 5 * 60_000, gcTime: 30 * 60_000 },
  },
});

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <BrowserRouter>
        <Suspense fallback={null}>
          <Routes>
            <Route path="/admin/login" element={<AdminLoginPage />} />
            <Route path="/admin" element={<ProtectedRoute />}>
              <Route element={<AdminLayout />}>
                <Route index element={<AdminDashboardPage />} />
                <Route path="sites/new" element={<AdminCreateSitePage />} />
                <Route path="sites/:id/edit" element={<AdminEditSitePage />} />
                <Route path="sites/:id/rsvp" element={<AdminRsvpPage />} />
              </Route>
            </Route>
            <Route path="/" element={<LandingPage />} />
            <Route path="/:slug" element={<InvitationPage />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
