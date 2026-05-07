import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Package, Tag, LogOut, Plus } from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';
import { t } from '@/lib/i18n';

export default function AdminSidebar({ mobile = false, onNavigate } = {}) {
    const location = useLocation();
    const navigate = useNavigate();
    const { language } = useLanguage();

    const links = [
        { icon: LayoutDashboard, label: t(language, 'admin', 'dashboardTitle'), path: '/admin/dashboard' },
        { icon: Package, label: t(language, 'admin', 'productsTitle'), path: '/admin/products' },
        { icon: Tag, label: t(language, 'admin', 'categoriesTitle'), path: '/admin/categories' },
    ];

    const handleLogout = () => {
        sessionStorage.removeItem('hawanco_admin');
        navigate('/admin');
        onNavigate?.();
    };

    return (
        <aside className={mobile ? 'w-full h-full bg-[#030303] flex flex-col' : 'fixed top-0 left-0 bottom-0 w-56 bg-[#030303] border-r border-[#1E293B] flex flex-col z-40'}>
            {/* Brand */}
            <div className="p-5 border-b border-[#1E293B]">
                <div className="flex items-center gap-2">
                    <div className="w-7 h-7 border border-[#00F0FF]/40 bg-[#00F0FF]/5 overflow-hidden flex items-center justify-center">
                        <img src="/Logo.jpeg" alt="Hawanco logo" className="w-full h-full object-cover" />
                    </div>
                    <div>
                        <div className="font-heading font-black text-sm tracking-[-0.03em]">HAWANCO</div>
                        <div className="text-[8px] font-mono text-[#00F0FF]/50 tracking-widest">{t(language, 'admin', 'panel')}</div>
                    </div>
                </div>
            </div>

            {/* Nav */}
            <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
                {links.map(({ icon: Icon, label, path }) => (
                    <Link
                        key={path}
                        to={path}
                        onClick={onNavigate}
                        className={`flex items-center gap-3 px-3 py-2.5 text-xs font-mono tracking-wider transition-all
              ${location.pathname === path
                                ? 'text-[#00F0FF] bg-[#00F0FF]/8 border-l-2 border-[#00F0FF]'
                                : 'text-[#F8FAFC]/40 hover:text-[#F8FAFC] hover:bg-[#1E293B]/30 border-l-2 border-transparent'
                            }`}
                    >
                        <Icon className="w-4 h-4 shrink-0" />
                        {label}
                    </Link>
                ))}
            </nav>

            {/* Quick add */}
            <div className="p-3 border-t border-[#1E293B]">
                <Link
                    to="/admin/products/new"
                    onClick={onNavigate}
                    className="flex items-center justify-center gap-2 w-full py-2.5 bg-[#00F0FF]/10 border border-[#00F0FF]/20 text-[#00F0FF] text-[10px] font-mono tracking-wider hover:bg-[#00F0FF]/15 transition-colors mb-2"
                >
                    <Plus className="w-3.5 h-3.5" />
                    {t(language, 'admin', 'addProduct')}
                </Link>
                <button
                    onClick={handleLogout}
                    className="flex items-center gap-2.5 w-full px-3 py-2 text-[10px] font-mono text-[#F8FAFC]/25 hover:text-red-400 transition-colors"
                >
                    <LogOut className="w-3.5 h-3.5" />
                    {t(language, 'admin', 'signOut')}
                </button>
            </div>
        </aside>
    );
}
