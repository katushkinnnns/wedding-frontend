import { Outlet } from 'react-router-dom';
import '@/styles/siteFonts.css';
import { SiteFooter } from '@/components/layout/SiteFooter';

export const AdminLayout = () => (
  <div className="min-h-screen flex flex-col bg-cream">
    <div className="flex-1">
      <Outlet />
    </div>
    <SiteFooter />
  </div>
);
