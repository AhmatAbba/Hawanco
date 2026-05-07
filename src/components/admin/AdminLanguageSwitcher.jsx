import React from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { t } from '@/lib/i18n';

const languages = [
    { code: 'en' },
    { code: 'fr' },
    { code: 'ar' },
];

export default function AdminLanguageSwitcher({ className = '' }) {
    const { language, setLanguage } = useLanguage();

    return (
        <div className={`inline-flex items-center gap-1 rounded-full border border-[#1E293B] bg-[#030303]/90 p-1 ${className}`}>
            {languages.map((item) => (
                <button
                    key={item.code}
                    type="button"
                    onClick={() => setLanguage(item.code)}
                    className={`min-w-10 rounded-full px-2.5 py-1 text-[10px] font-mono tracking-widest transition-colors ${language === item.code ? 'bg-[#00F0FF] text-[#050505]' : 'text-[#F8FAFC]/55 hover:text-[#F8FAFC]'}`}
                >
                    {t(language, 'language', item.code === 'en' ? 'english' : item.code === 'fr' ? 'french' : 'arabic')}
                </button>
            ))}
        </div>
    );
}
