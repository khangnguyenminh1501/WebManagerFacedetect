
import React from 'react';
import Header from '../components/Header';
import { UI_TEXTS } from '../constants';

interface GenericPageProps {
  name: string;
}

const GenericPage: React.FC<GenericPageProps> = ({ name }) => (
  <div className="flex-1 flex flex-col min-h-screen">
    <Header title={name} />
    <div className="p-10 flex flex-col items-center justify-center flex-1 text-center">
      <div className="size-20 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center text-slate-400 mb-6">
        <span className="material-symbols-outlined text-4xl">construction</span>
      </div>
      <h2 className="text-2xl font-bold mb-2">Trang {name}</h2>
      <p className="text-slate-500 max-w-md">{UI_TEXTS.MSG_FEATURE_IN_DEVELOPMENT}</p>
    </div>
  </div>
);

export default GenericPage;
