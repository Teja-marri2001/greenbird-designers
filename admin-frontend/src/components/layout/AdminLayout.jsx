import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  LayoutDashboard,
  ShoppingBag,
  Sparkles,
  Scissors,
  SlidersHorizontal,
  LogOut,
  Shield,
  Menu,
  X,
  ExternalLink,
  CheckCircle2,
} from 'lucide-react';

export const AdminLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    try {
      setLoggingOut(true);
      await logout();
      navigate('/login', { replace: true });
    } catch (err) {
      console.error('Logout failed:', err);
    } finally {
      setLoggingOut(false);
    }
  };

  const navItems = [
    {
      name: 'Dashboard',
      path: '/dashboard',
      icon: LayoutDashboard,
      description: 'Atelier metrics & pipeline',
    },
    {
      name: 'Products & Catalog',
      path: '/products',
      icon: ShoppingBag,
      description: 'Men & Women collections',
    },
    {
      name: 'Custom Requests',
      path: '/custom-requests',
      icon: Sparkles,
      description: '11-stage bespoke requests',
    },
    {
      name: 'Orders & Stitching',
      path: '/orders',
      icon: Scissors,
      description: 'Production & tracking',
    },
    {
      name: 'CMS & Settings',
      path: '/settings',
      icon: SlidersHorizontal,
      description: 'Content, contact & WhatsApp',
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8F6F0] text-[#10271F] flex flex-col md:flex-row antialiased selection:bg-[#C5A04A] selection:text-[#10271F]">
      {/* Mobile Top Nav */}
      <div className="md:hidden flex items-center justify-between px-4 py-3 bg-[#15372B] border-b border-[#10271F]">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#C5A04A] text-[#10271F] font-bold flex items-center justify-center text-sm shadow-md">
            GB
          </div>
          <div>
            <h1 className="text-sm font-semibold tracking-wider text-white">GREENBIRD</h1>
            <p className="text-[10px] text-[#C5A04A] tracking-widest uppercase">Atelier Console</p>
          </div>
        </div>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 rounded-lg bg-[#10271F] text-[#DCE6DD] hover:text-white"
          aria-label="Toggle navigation"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Sidebar - Sticky and always persistent on desktop */}
      <aside
        className={`${mobileMenuOpen ? 'fixed inset-0 z-50 flex' : 'hidden'
          } md:sticky md:top-0 md:h-screen md:flex flex-col w-full md:w-64 bg-[#15372B] border-r border-[#10271F]/40 flex-shrink-0 z-30 transition-all`}
      >
        {/* Sidebar Brand Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#C5A04A] to-[#DFBF73] flex items-center justify-center text-[#10271F] font-bold text-base shadow-md">
              GB
            </div>
            <div>
              <h1 className="text-sm font-bold tracking-wider text-white">GREENBIRD</h1>
              <p className="text-[10px] text-[#C5A04A] font-medium tracking-widest uppercase">
                Bespoke Atelier
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <a
              href="http://localhost:5173"
              target="_blank"
              rel="noopener noreferrer"
              title="Open Customer Storefront"
              className="p-1.5 rounded-lg text-[#DCE6DD]/70 hover:text-[#C5A04A] hover:bg-white/10 transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
            {mobileMenuOpen && (
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="md:hidden p-1.5 rounded-lg text-[#DCE6DD] hover:text-white"
                aria-label="Close navigation"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 px-3 py-4 space-y-1.5 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.name}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all ${isActive
                    ? 'bg-[#10271F] text-white border-l-4 border-[#C5A04A] font-semibold shadow-xs'
                    : 'text-[#DCE6DD] hover:text-white hover:bg-white/10'
                  }`
                }
                onClick={() => setMobileMenuOpen(false)}
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-4 h-4 text-[#C5A04A]" />
                  <span>{item.name}</span>
                </div>
              </NavLink>
            );
          })}
        </nav>

        {/* User Card & Logout in Sidebar Footer */}
        <div className="p-3 border-t border-white/10 bg-[#10271F]/60">
          <div className="p-3 rounded-xl bg-[#10271F] border border-white/10 mb-2">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#C5A04A]/20 border border-[#C5A04A]/30 flex items-center justify-center text-[#C5A04A] font-semibold text-xs">
                {user?.name ? user.name.charAt(0).toUpperCase() : 'A'}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-white truncate">{user?.name || 'Administrator'}</p>
                <p className="text-[10px] text-[#DCE6DD]/60 truncate">{user?.email || 'admin@greenbird.in'}</p>
              </div>
            </div>
            <div className="mt-2.5 pt-2 border-t border-white/10 flex items-center justify-between">
              <span className="inline-flex items-center gap-1 text-[10px] uppercase font-mono tracking-wider px-2 py-0.5 rounded bg-[#C5A04A]/20 text-[#C5A04A] border border-[#C5A04A]/30">
                <Shield className="w-2.5 h-2.5" />
                {user?.role || 'ADMIN'}
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] text-[#DCE6DD]">
                <CheckCircle2 className="w-2.5 h-2.5 text-[#C5A04A]" />
                Online
              </span>
            </div>
          </div>

          <button
            onClick={handleLogout}
            disabled={loggingOut}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs font-medium text-rose-300 bg-rose-950/30 hover:bg-rose-900/50 border border-rose-900/40 transition-colors disabled:opacity-50"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>{loggingOut ? 'Logging out...' : 'Sign Out'}</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 bg-[#F8F6F0] min-h-screen relative">
        {/* Top Bar */}
        <header className="hidden md:flex items-center justify-between px-8 py-4 bg-white border-b border-[#DCE6DD] shadow-xs">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono uppercase tracking-wider text-[#15372B]/70 font-semibold">GreenBird Atelier</span>
            <span className="text-[#DCE6DD]">/</span>
            <span className="text-sm font-bold text-[#15372B]">Master Control Center</span>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-[#F8F6F0] border border-[#DCE6DD] text-xs font-medium text-[#15372B]">
              <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
              <span>MariaDB Connected</span>
            </div>

            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-[#15372B]/10 border border-[#15372B]/20 flex items-center justify-center text-xs font-bold text-[#15372B]">
                {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
              </div>
              <span className="text-xs font-semibold text-[#15372B]">{user?.name || 'Admin'}</span>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 md:p-8 overflow-y-auto bg-[#F8F6F0]">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;