import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, BarChart3, User, Settings, Vote } from 'lucide-react';

interface BottomNavProps {
  currentRoute: string;
  userRole: 'voter' | 'admin';
}

export default function BottomNav({ currentRoute, userRole }: BottomNavProps) {
  const navigate = useNavigate();

  const voterNavItems = [
    { id: 'dashboard', label: 'Home', icon: Home, route: '/dashboard' },
    { id: 'results', label: 'Results', icon: BarChart3, route: '/results' },
    { id: 'profile', label: 'Profile', icon: User, route: '/profile' }
  ];

  const adminNavItems = [
    { id: 'admin', label: 'Dashboard', icon: Home, route: '/admin' },
    { id: 'profile', label: 'Profile', icon: User, route: '/profile' }
  ];

  const navItems = userRole === 'admin' ? adminNavItems : voterNavItems;

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 safe-area-pb z-50">
      <div className="flex items-center justify-around px-2 pt-2 pb-safe">
        {navItems.map((item) => {
          const isActive = currentRoute === item.id;
          const Icon = item.icon;
          
          return (
            <button
              key={item.id}
              onClick={() => navigate(item.route)}
              className={`flex flex-col items-center justify-center flex-1 py-2 px-3 rounded-xl transition-all active:scale-95 ${
                isActive 
                  ? 'text-blue-600' 
                  : 'text-gray-500 active:text-gray-700'
              }`}
            >
              <div className={`relative ${isActive ? 'mb-1' : 'mb-1'}`}>
                <Icon className={`w-6 h-6 ${isActive ? 'stroke-[2.5]' : 'stroke-2'}`} />
                {isActive && (
                  <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-blue-600 rounded-full" />
                )}
              </div>
              <span className={`text-xs ${isActive ? 'font-semibold' : 'font-medium'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
