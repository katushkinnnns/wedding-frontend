import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider } from '@/contexts/AuthContext';
import { ProtectedRoute } from '@/components/ProtectedRoute';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { InvitationPage } from '@/pages/InvitationPage';
import { LandingPage } from '@/pages/LandingPage';
import { AdminLoginPage } from '@/pages/admin/AdminLoginPage';
import { AdminDashboardPage } from '@/pages/admin/AdminDashboardPage';
import { AdminCreateSitePage } from '@/pages/admin/AdminCreateSitePage';
import { AdminEditSitePage } from '@/pages/admin/AdminEditSitePage';
import { AdminRsvpPage } from '@/pages/admin/AdminRsvpPage';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: 1, staleTime: 30_000 },
  },
});

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <BrowserRouter>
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
      </BrowserRouter>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
