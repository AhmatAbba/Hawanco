import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';
import { t } from '@/lib/i18n';

export default function SiteFooter() {
    const { language } = useLanguage();
    return (
        <footer className="relative overflow-hidden border-t border-[#1E293B] bg-[#050505]">
            {/* Massive HAWANCO text */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
                <span className="font-heading font-black text-[20vw] tracking-[-0.05em] text-transparent"
                    style={{ WebkitTextStroke: '1px rgba(30, 41, 59, 0.4)' }}>
                    HAWANCO
                </span>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
                    {/* Brand */}
                    <div className="md:col-span-2">
                        <div className="flex items-center gap-2.5 mb-4">
                            <div className="w-8 h-8 border border-[#00F0FF]/40 bg-[#00F0FF]/5 overflow-hidden flex items-center justify-center">
                                <img src="/Logo.jpeg" alt="Hawanco logo" className="w-full h-full object-cover" />
                            </div>
                            <span className="font-heading font-black text-lg tracking-[-0.03em]">HAWANCO</span>
                        </div>
                        <p className="text-sm font-mono text-[#F8FAFC]/40 leading-relaxed max-w-xs">
                            {t(language, 'footer', 'tag')}
                        </p>
                        <div className="flex items-center gap-2 mt-4">
                            <div className="w-1.5 h-1.5 rounded-full bg-[#00F0FF] glow-pulse"></div>
                            <span className="text-[10px] font-mono text-[#00F0FF]/70 tracking-widest">{t(language, 'footer', 'systemsOnline')}</span>
                        </div>
                    </div>

                    {/* Quick links */}
                    <div>
                        <h4 className="text-[10px] font-mono tracking-[0.2em] text-[#F8FAFC]/30 uppercase mb-4">{t(language, 'footer', 'navigation')}</h4>
                        <ul className="space-y-2.5">
                            {[
                                { label: t(language, 'nav', 'home'), path: '/' },
                                { label: t(language, 'nav', 'products'), path: '/products' },
                                { label: t(language, 'nav', 'categories'), path: '/categories' },
                                { label: t(language, 'nav', 'about'), path: '/about' },
                                { label: t(language, 'nav', 'contact'), path: '/contact' },
                            ].map((link) => (
                                <li key={link.path}>
                                    <Link to={link.path} className="text-sm font-mono text-[#F8FAFC]/50 hover:text-[#00F0FF] transition-colors">
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-[10px] font-mono tracking-[0.2em] text-[#F8FAFC]/30 uppercase mb-4">{t(language, 'footer', 'contact')}</h4>
                        <ul className="space-y-3">
                            <li className="flex items-start gap-2.5 text-sm font-mono text-[#F8FAFC]/50">
                                <Mail className="w-4 h-4 text-[#00F0FF]/50 shrink-0 mt-0.5" />
                                info@hawanco.com
                            </li>
                            <li className="flex items-start gap-2.5 text-sm font-mono text-[#F8FAFC]/50">
                                <Phone className="w-4 h-4 text-[#00F0FF]/50 shrink-0 mt-0.5" />
                                +1 (555) 000-0000
                            </li>
                            <li className="flex items-start gap-2.5 text-sm font-mono text-[#F8FAFC]/50">
                                <MapPin className="w-4 h-4 text-[#00F0FF]/50 shrink-0 mt-0.5" />
                                Electronics District, Tech City
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-16 pt-6 border-t border-[#1E293B] flex flex-col sm:flex-row items-center justify-between gap-3">
                    <p className="text-[11px] font-mono text-[#F8FAFC]/25 tracking-widest">
                        © {new Date().getFullYear()} HAWANCO ELECTRONIC. {t(language, 'footer', 'rights')}
                    </p>
                    <div className="flex gap-4">
                        <span className="text-[11px] font-mono text-[#F8FAFC]/25">{t(language, 'footer', 'privacy')}</span>
                        <span className="text-[11px] font-mono text-[#F8FAFC]/25">{t(language, 'footer', 'terms')}</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
