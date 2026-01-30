
import React from 'react';
import { UI_TEXTS } from '../constants';

interface HeaderProps {
  title: string;
}

const Header: React.FC<HeaderProps> = ({ title }) => (
  <header className="h-16 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-background-dark flex items-center justify-between px-8 sticky top-0 z-10 shrink-0">
    <div className="flex items-center gap-6 flex-1">
      <h2 className="text-lg font-bold">{title}</h2>
      <div className="relative w-full max-w-md hidden md:block">
        <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xl">search</span>
        <input 
          className="w-full bg-slate-100 dark:bg-slate-800 border-none rounded-lg pl-10 pr-4 py-2 focus:ring-2 focus:ring-primary text-sm" 
          placeholder={UI_TEXTS.SEARCH_PLACEHOLDER}
          type="text"
        />
      </div>
    </div>
    <div className="flex items-center gap-4">
      <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg text-sm font-medium border border-slate-200 dark:border-slate-700 cursor-pointer">
        <span className="material-symbols-outlined text-lg">calendar_today</span>
        <span>{UI_TEXTS.TIME_FILTER_DEFAULT}</span>
        <span className="material-symbols-outlined text-lg">expand_more</span>
      </div>
      <button className="relative p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors">
        <span className="material-symbols-outlined">notifications</span>
        <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-background-dark"></span>
      </button>
    </div>
  </header>
);

export default Header;
