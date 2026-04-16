import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '@/lib/LanguageContext';
import { t } from '@/lib/i18n';

export default function SiteHeader() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();
    const { language, setLanguage } = useLanguage();

    const navLinks = [
        { label: t(language, 'nav', 'home'), path: '/' },
        { label: t(language, 'nav', 'products'), path: '/products' },
        { label: t(language, 'nav', 'categories'), path: '/categories' },
        { label: t(language, 'nav', 'about'), path: '/about' },
        { label: t(language, 'nav', 'contact'), path: '/contact' },
    ];

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'border-b border-[#1E293B] bg-[#050505]/90 backdrop-blur-xl' : 'bg-transparent'
            }`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2.5 group">
                        <div className="w-8 h-8 border border-[#00F0FF]/40 bg-[#00F0FF]/5 overflow-hidden flex items-center justify-center group-hover:border-[#00F0FF] group-hover:bg-[#00F0FF]/10 transition-all duration-200">
                            <img src="/Logo.jpeg" alt="Hawanco logo" className="w-full h-full object-cover" />
                        </div>
                        <div>
                            <span className="font-heading font-black text-base tracking-[-0.03em] text-[#F8FAFC]">HAWANCO</span>
                            <span className="block text-[9px] font-mono text-[#00F0FF]/70 tracking-[0.2em] uppercase -mt-0.5">{t(language, 'brand', 'tagline')}</span>
                        </div>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center gap-0.5">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`px-4 py-2 text-[11px] font-mono tracking-[0.15em] transition-all duration-200 border border-transparent
                  ${location.pathname === link.path
                                        ? 'text-[#00F0FF] border-[#00F0FF]/20 bg-[#00F0FF]/5'
                                        : 'text-[#F8FAFC]/50 hover:text-[#F8FAFC] hover:border-[#1E293B]'
                                    }`}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>

                    <div className="hidden md:flex items-center gap-1 border border-[#1E293B] p-1">
                        {[
                            { code: 'en', label: t(language, 'language', 'english') },
                            { code: 'fr', label: t(language, 'language', 'french') },
                            { code: 'ar', label: t(language, 'language', 'arabic') },
                        ].map((item) => (
                            <button
                                key={item.code}
                                onClick={() => setLanguage(item.code)}
                                className={`px-2 py-1 text-[10px] font-mono transition-colors ${language === item.code ? 'bg-[#00F0FF] text-[#050505]' : 'text-[#F8FAFC]/60 hover:text-[#F8FAFC]'}`}
                            >
                                {item.label}
                            </button>
                        ))}
                    </div>

                    {/* Mobile toggle */}
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="md:hidden p-2 text-[#F8FAFC]/50 hover:text-[#00F0FF] transition-colors"
                    >
                        {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </button>
                </div>
            </div>

            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                        className="md:hidden border-t border-[#1E293B] bg-[#050505]/95 backdrop-blur-xl"
                    >
                        <nav className="px-4 py-3 space-y-1">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    onClick={() => setMenuOpen(false)}
                                    className={`block px-4 py-3 text-[11px] font-mono tracking-[0.15em] transition-colors
                    ${location.pathname === link.path
                                            ? 'text-[#00F0FF] bg-[#00F0FF]/5'
                                            : 'text-[#F8FAFC]/50 hover:text-[#F8FAFC]'
                                        }`}
                                >
                                    {link.label}
                                </Link>
                            ))}
                            <div className="flex items-center gap-2 px-4 py-3 border-t border-[#1E293B] mt-2">
                                {[
                                    { code: 'en', label: t(language, 'language', 'english') },
                                    { code: 'fr', label: t(language, 'language', 'french') },
                                    { code: 'ar', label: t(language, 'language', 'arabic') },
                                ].map((item) => (
                                    <button
                                        key={item.code}
                                        onClick={() => setLanguage(item.code)}
                                        className={`px-2 py-1 text-[10px] font-mono transition-colors ${language === item.code ? 'bg-[#00F0FF] text-[#050505]' : 'text-[#F8FAFC]/60 hover:text-[#F8FAFC]'}`}
                                    >
                                        {item.label}
                                    </button>
                                ))}
                            </div>
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
