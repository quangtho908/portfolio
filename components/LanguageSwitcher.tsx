
import React from 'react';
import { Language } from '../types';

interface Props {
  current: Language;
  onSwitch: (lang: Language) => void;
}

const LanguageSwitcher: React.FC<Props> = ({ current, onSwitch }) => {
  return (
    <div className="flex items-center gap-3 text-sm font-medium tracking-widest uppercase">
      <button
        onClick={() => onSwitch('en')}
        className={`transition-colors duration-300 ${current === 'en' ? 'text-teal-600' : 'text-slate-400 hover:text-slate-900'}`}
      >
        EN
      </button>
      <span className="text-slate-200">|</span>
      <button
        onClick={() => onSwitch('vi')}
        className={`transition-colors duration-300 ${current === 'vi' ? 'text-teal-600' : 'text-slate-400 hover:text-slate-900'}`}
      >
        VI
      </button>
    </div>
  );
};

export default LanguageSwitcher;
