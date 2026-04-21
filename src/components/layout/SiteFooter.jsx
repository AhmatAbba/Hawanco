import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin } from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';
import { t } from '@/lib/i18n';

export default function SiteFooter() {
    const { language } = useLanguage();
    return (
        <footer className="bg-[#f5f5f7] border-t border-[#d2d2d7]">
            <div className="max-w-[980px] mx-auto px-4 sm:px-6 py-16">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
                    {/* Brand */}
                    <div className="md:col-span-2">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-8 h-8 rounded-lg overflow-hidden flex items-center justify-center">
                                <img src="/Logo.jpeg" alt="Hawanco logo" className="w-full h-full object-cover" />
                            </div>
                            <span className="font-semibold text-lg text-[#1d1d1f] tracking-tight">HAWANCO</span>
                        </div>
                        <p className="text-sm text-[#1d1d1f]/60 leading-relaxed max-w-xs" style={{ letterSpacing: '-0.224px' }}>
                            {t(language, 'footer', 'tag')}
                        </p>
                    </div>

                    {/* Quick links */}
                    <div>
                        <h4 className="text-xs font-semibold text-[#1d1d1f]/40 uppercase tracking-wider mb-4">{t(language, 'footer', 'navigation')}</h4>
                        <ul className="space-y-2.5">
                            {[
                                { label: t(language, 'nav', 'home'), path: '/' },
                                { label: t(language, 'nav', 'products'), path: '/products' },
                                { label: t(language, 'nav', 'categories'), path: '/categories' },
                                { label: t(language, 'nav', 'about'), path: '/about' },
                                { label: t(language, 'nav', 'contact'), path: '/contact' },
                            ].map((link) => (
                                <li key={link.path}>
                                    <Link to={link.path} className="text-sm text-[#0066cc] hover:underline transition-colors" style={{ letterSpacing: '-0.224px' }}>
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-xs font-semibold text-[#1d1d1f]/40 uppercase tracking-wider mb-4">{t(language, 'footer', 'contact')}</h4>
                        <ul className="space-y-3">
                            <li className="flex items-start gap-2.5 text-sm text-[#1d1d1f]/60" style={{ letterSpacing: '-0.224px' }}>
                                <Mail className="w-4 h-4 text-[#1d1d1f]/30 shrink-0 mt-0.5" />
                                info@hawanco.com
                            </li>
                            <li className="flex items-start gap-2.5 text-sm text-[#1d1d1f]/60" style={{ letterSpacing: '-0.224px' }}>
                                <Phone className="w-4 h-4 text-[#1d1d1f]/30 shrink-0 mt-0.5" />
                                +1 (555) 000-0000
                            </li>
                            <li className="flex items-start gap-2.5 text-sm text-[#1d1d1f]/60" style={{ letterSpacing: '-0.224px' }}>
                                <MapPin className="w-4 h-4 text-[#1d1d1f]/30 shrink-0 mt-0.5" />
                                Electronics District, Tech City
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 pt-6 border-t border-[#d2d2d7]/60 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <p className="text-xs text-[#1d1d1f]/30" style={{ letterSpacing: '-0.12px' }}>
                        © {new Date().getFullYear()} HAWANCO ELECTRONIC. {t(language, 'footer', 'rights')}
                    </p>
                    <div className="flex gap-4">
                        <span className="text-xs text-[#0066cc] hover:underline cursor-pointer">{t(language, 'footer', 'privacy')}</span>
                        <span className="text-xs text-[#0066cc] hover:underline cursor-pointer">{t(language, 'footer', 'terms')}</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
