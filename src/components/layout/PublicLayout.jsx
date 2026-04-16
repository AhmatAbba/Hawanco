import React from 'react';
import { Outlet } from 'react-router-dom';
import SiteHeader from './SiteHeader';
import SiteFooter from './SiteFooter';
import { useLanguage } from '@/lib/LanguageContext';

export default function PublicLayout() {
    const { language } = useLanguage();
    return (
        <div dir={language === 'ar' ? 'rtl' : 'ltr'} className="min-h-screen bg-[#050505] text-[#F8FAFC] font-mono">
            <SiteHeader />
            <main>
                <Outlet />
            </main>
            <SiteFooter />
        </div>
    );
}
