'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { cn } from '@/lib/utils';
import { NutriVedaLogoText, NutriVedaIcon } from '@/components/ui/NutriVedaLogo';
import {
  StethoscopeIcon,
  UsersIcon,
  AppleIcon,
  CalendarIcon,
  MessageIcon,
  ClipboardIcon,
  BarChartIcon,
  HeartIcon,
  LeafIcon,
  TrendingUpIcon
} from '@/components/ui/Icons';

interface SidebarItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string; size?: number }>;
  href: string;
  badge?: number;
  disabled?: boolean;
}

const sidebarItems: SidebarItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: StethoscopeIcon,
    href: '/dashboard',
  },
  {
    id: 'patients',
    label: 'Patients',
    icon: UsersIcon,
    href: '/patients',
  },
  {
    id: 'foods',
    label: 'Food Database',
    icon: AppleIcon,
    href: '/foods',
  },
  {
    id: 'diet-charts',
    label: 'Diet Charts',
    icon: ClipboardIcon,
    href: '/diet-charts',
  },
  {
    id: 'calendar',
    label: 'Appointments',
    icon: CalendarIcon,
    href: '/calendar',
  },
  {
    id: 'messages',
    label: 'Messages',
    icon: MessageIcon,
    href: '/messages',
    badge: 3,
  },
  {
    id: 'progress',
    label: 'Progress',
    icon: TrendingUpIcon,
    href: '/progress',
  },
  {
    id: 'favorites',
    label: 'Favorites',
    icon: HeartIcon,
    href: '/favorites',
  },
];

interface SidebarProps {
  className?: string;
  isCollapsed?: boolean;
  onToggle?: () => void;
}

export function Sidebar({ className, isCollapsed = false, onToggle }: SidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();

  const handleNavigation = (href: string) => {
    router.push(href);
  };

  const handleLogout = async () => {
    try {
      await logout();
      router.push('/login');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  return (
    <div className={cn(
      "bg-white shadow-sm border-r border-slate-200 flex flex-col h-full transition-all duration-300",
      isCollapsed ? "w-16" : "w-64",
      "hidden md:flex", // Hide on mobile, show on medium screens and up
      className
    )}>
      {/* Logo/Brand */}
      <div className="p-6 border-b border-slate-100">
        <div className="flex items-center space-x-3">
          <NutriVedaIcon size={48} />
          <div>
            <NutriVedaLogoText size="lg" className="mb-1" />
            <p className="text-sm text-slate-500">Ayurvedic Medical Platform</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-6 px-3 space-y-2">
        {sidebarItems.map((item, index) => {
          const isActive = pathname === item.href;

          return (
            <button
              key={item.id}
              onClick={() => handleNavigation(item.href)}
              disabled={item.disabled}
              className={cn(
                "w-full flex items-center space-x-3 px-4 py-3 rounded-xl text-left transition-all duration-200",
                "hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-200",
                "group transform hover:scale-[1.02]",
                isActive
                  ? "bg-blue-50 text-blue-700 font-semibold shadow-sm border border-blue-100"
                  : "text-slate-600 hover:text-slate-900",
                item.disabled && "opacity-50 cursor-not-allowed"
              )}
              style={{
                animationDelay: `${index * 50}ms`,
                animation: 'slideRight 0.4s ease-out forwards'
              }}
            >
              <span className={cn(
                "flex-shrink-0 transition-transform duration-200",
                "group-hover:scale-110",
                isActive && "scale-110"
              )}>
                <item.icon
                  className={cn(
                    "transition-colors duration-200",
                    isActive
                      ? "text-blue-600"
                      : "text-slate-600 group-hover:text-blue-600"
                  )}
                  size={20}
                />
              </span>
              <span className="font-medium">{item.label}</span>
              {item.badge && (
                <span className="ml-auto bg-red-500 text-white text-xs px-2 py-1 rounded-full min-w-[20px] text-center font-medium animate-pulse">
                  {item.badge}
                </span>
              )}
              {isActive && (
                <div className="ml-auto w-2 h-2 bg-blue-500 rounded-full"></div>
              )}
            </button>
          );
        })}
      </nav>

      {/* User Profile & Logout */}
      <div className="p-4 border-t border-slate-100">
        {user && (
          <div className="mb-4 p-4 bg-gradient-to-r from-blue-50 to-green-50 rounded-xl border border-blue-100">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-green-500 rounded-full flex items-center justify-center shadow-sm">
                <span className="text-white font-bold text-lg">
                  {user.name?.charAt(0).toUpperCase() || 'D'}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-slate-900 truncate">
                  Dr. {user.name || 'Doctor'}
                </p>
                <p className="text-xs text-slate-600 truncate">
                  {user.email}
                </p>
                <div className="flex items-center mt-1">
                  <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
                  <span className="text-xs text-green-600 font-medium">Online</span>
                </div>
              </div>
            </div>
          </div>
        )}

        <button
          onClick={handleLogout}
          className="w-full flex items-center space-x-3 px-4 py-3 text-slate-600 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all duration-200 group"
        >
          <span className="text-lg group-hover:scale-110 transition-transform duration-200">🚪</span>
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
}

export default Sidebar;
