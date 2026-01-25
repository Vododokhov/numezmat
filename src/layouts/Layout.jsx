import React, { useState } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { 
  HomeIcon, 
  CircleStackIcon, 
  CurrencyDollarIcon, 
  UserCircleIcon, 
  ChartBarIcon, 
  Cog6ToothIcon, 
  ClockIcon,
  ArrowsPointingOutIcon
} from '@heroicons/react/24/outline';

const Layout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: 'Панель управления', href: '/', icon: HomeIcon },
    { name: 'Монеты', href: '/coins', icon: CircleStackIcon },
    { name: 'Банкноты', href: '/banknotes', icon: CurrencyDollarIcon },
    { name: 'Медали', href: '/medals', icon: ArrowsPointingOutIcon },
    { name: 'Аналитика', href: '/analytics', icon: ChartBarIcon },
    { name: 'Администрирование', href: '/admin', icon: UserCircleIcon },
    { name: 'История активности', href: '/activity', icon: ClockIcon },
    { name: 'Настройки', href: '/settings', icon: Cog6ToothIcon },
  ];

  return (
    <div className="min-h-screen bg-apple-bg flex">
      {/* Mobile sidebar */}
      {sidebarOpen && (
        <div className="md:hidden fixed inset-0 z-40">
          <div className="fixed inset-0 bg-gray-600 bg-opacity-75" onClick={() => setSidebarOpen(false)}></div>
          <div className="relative flex-1 flex flex-col max-w-xs w-full bg-white">
            <div className="flex-1 h-0 pt-5 pb-4 overflow-y-auto">
              <div className="flex-shrink-0 flex items-center px-4">
                <h1 className="text-xl font-bold text-apple-primary">NumiCollect</h1>
              </div>
              <nav className="mt-5 px-2">
                <div className="space-y-1">
                  {navigation.map((item) => (
                    <Link
                      key={item.name}
                      to={item.href}
                      className={`${
                        location.pathname === item.href || 
                        (location.pathname.startsWith(item.href) && item.href !== '/')
                          ? 'bg-apple-bg text-apple-accent'
                          : 'text-apple-primary hover:bg-apple-bg'
                      } group flex items-center px-2 py-2 text-base font-medium rounded-md transition-colors duration-200`}
                      onClick={() => setSidebarOpen(false)}
                    >
                      <item.icon
                        className={`${
                          location.pathname === item.href ||
                          (location.pathname.startsWith(item.href) && item.href !== '/')
                            ? 'text-apple-accent'
                            : 'text-apple-secondary'
                        } mr-3 h-6 w-6`}
                        aria-hidden="true"
                      />
                      {item.name}
                    </Link>
                  ))}
                </div>
              </nav>
            </div>
          </div>
        </div>
      )}

      {/* Static sidebar for desktop */}
      <div className="hidden md:flex md:w-64 md:flex-col md:fixed md:inset-y-0">
        <div className="flex-1 flex flex-col min-h-0 bg-white border-r border-[#D2D2D7]">
          <div className="flex-1 flex flex-col pt-5 pb-4 overflow-y-auto">
            <div className="flex items-center flex-shrink-0 px-4">
              <h1 className="text-2xl font-bold text-apple-accent">NumiCollect</h1>
            </div>
            <nav className="mt-8 flex-1 px-2">
              <div className="space-y-1">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`${
                      location.pathname === item.href || 
                      (location.pathname.startsWith(item.href) && item.href !== '/')
                        ? 'bg-apple-bg text-apple-accent'
                        : 'text-apple-primary hover:bg-apple-bg'
                    } group flex items-center px-2 py-3 text-sm font-medium rounded-lg transition-colors duration-200`}
                  >
                    <item.icon
                      className={`${
                        location.pathname === item.href ||
                        (location.pathname.startsWith(item.href) && item.href !== '/')
                          ? 'text-apple-accent'
                          : 'text-apple-secondary'
                      } mr-3 h-5 w-5`}
                      aria-hidden="true"
                    />
                    {item.name}
                  </Link>
                ))}
              </div>
            </nav>
          </div>
          <div className="flex-shrink-0 p-4 border-t border-gray-300">
            <div className="flex items-center">
              <div className="w-10 h-10 rounded-full bg-apple-bg flex items-center justify-center">
                <UserCircleIcon className="h-6 w-6 text-[#86868B]" />
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-apple-primary">Коллекционер</p>
                <p className="text-xs text-apple-secondary">numismat@example.com</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 md:pl-64">
        <div className="sticky top-0 z-10 bg-white border-b border-gray-300">
          <div className="flex items-center justify-between px-4 py-3">
            <button
              type="button"
              className="md:hidden text-apple-secondary hover:text-apple-primary"
              onClick={() => setSidebarOpen(true)}
            >
              <span className="sr-only">Открыть боковую панель</span>
              <svg
                className="h-6 w-6"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <div className="flex-1"></div>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Поиск по коллекции..."
                  className="input-field w-64 focus:w-80 transition-all duration-300"
                />
              </div>
            </div>
          </div>
        </div>

        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;