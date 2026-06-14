import { Link, NavLink } from 'react-router-dom';
import { Outlet } from 'react-router-dom';
import { cn } from '@/lib/utils';
import type { LucideIcon } from 'lucide-react';

type NavItem = {
  to: string;
  label: string;
  icon: LucideIcon;
};

type Props = {
  navItems: NavItem[];
};

export default function AppShell({ navItems }: Props) {
  return (
    <div className="min-h-screen bg-hero text-textPrimary">
      <header className="sticky top-0 z-50 border-b border-borderdark/80 bg-navy/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link to="/dashboard" className="font-display text-2xl font-bold tracking-wide">
            GharDocs
          </Link>
          <nav className="hidden items-center gap-1 rounded-full border border-borderdark bg-slatecard/70 p-1 md:flex">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition',
                      isActive ? 'bg-white/10 text-white' : 'text-textSecondary hover:text-white'
                    )
                  }
                >
                  <Icon size={16} />
                  {item.label}
                </NavLink>
              );
            })}
          </nav>
        </div>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}