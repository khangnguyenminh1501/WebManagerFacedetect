
import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAV_ITEMS, APP_INFO, DEFAULT_USER } from '../constants';
import { fetchCurrentUser, CurrentUser } from '../api';

const Sidebar: React.FC = () => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;
  const [user, setUser] = useState<CurrentUser>(DEFAULT_USER);

  useEffect(() => {
    const loadUser = async () => {
      try {
        const userData = await fetchCurrentUser();
        setUser(userData);
      } catch (err) {
        console.error('Failed to load current user:', err);
        // Keep default user on error
      }
    };

    loadUser();
  }, []);

  return (
    <aside className="w-64 border-r border-slate-200 dark:border-slate-800 flex flex-col bg-white dark:bg-background-dark sticky top-0 h-screen shrink-0 hidden lg:flex">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white">
          <span className="material-symbols-outlined">shield_with_heart</span>
        </div>
        <div>
          <h1 className="text-base font-bold leading-tight">{APP_INFO.NAME}</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">{APP_INFO.SUBTITLE}</p>
        </div>
      </div>
      <nav className="flex-1 px-4 space-y-1 overflow-y-auto custom-scrollbar">
        {NAV_ITEMS.map((item) => (
          <Link 
            key={item.path}
            to={item.path} 
            className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
              isActive(item.path) 
              ? 'bg-primary/10 text-primary font-medium' 
              : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
          >
            <span className={`material-symbols-outlined ${isActive(item.path) ? 'filled-icon' : ''}`}>
              {item.icon}
            </span>
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>
      <div className="p-4 border-t border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3 p-2">
          {user.avatar ? (
            <div className="size-10 rounded-full bg-slate-300 bg-cover bg-center" style={{backgroundImage: `url('${user.avatar}')`}}></div>
          ) : (
            <div className="size-10 rounded-full bg-slate-300 flex items-center justify-center">
              <span className="material-symbols-outlined text-slate-500">person</span>
            </div>
          )}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold truncate">{user.name}</p>
            <p className="text-xs text-slate-500 truncate">{user.role}</p>
          </div>
          <span className="material-symbols-outlined text-slate-400 text-sm cursor-pointer hover:text-red-500 transition-colors">logout</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
