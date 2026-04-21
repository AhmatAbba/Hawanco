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
        <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 nav-glass`}>
            <div className="max-w-[980px] mx-auto px-4 sm:px-6">
                <div className="flex items-center justify-between h-12">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className="w-7 h-7 rounded-md overflow-hidden flex items-center justify-center">
                            <img src="/Logo.jpeg" alt="Hawanco logo" className="w-full h-full object-cover" />
                        </div>
                        <div>
                            <span className="font-semibold text-sm text-white tracking-tight">HAWANCO</span>
                            <span className="block text-[10px] text-white/50 tracking-wide -mt-0.5">{t(language, 'brand', 'tagline')}</span>
                        </div>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex items-center gap-0">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`px-3 py-1.5 text-xs transition-colors duration-200
                  ${location.pathname === link.path
                                        ? 'text-white'
                                        : 'text-white/80 hover:text-white'
                                    }`}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>

                    <div className="hidden md:flex items-center gap-1 bg-white/10 rounded-full p-0.5">
                        {[
                            { code: 'en', label: t(language, 'language', 'english') },
                            { code: 'fr', label: t(language, 'language', 'french') },
                            { code: 'ar', label: t(language, 'language', 'arabic') },
                        ].map((item) => (
                            <button
                                key={item.code}
                                onClick={() => setLanguage(item.code)}
                                className={`px-2.5 py-1 text-[10px] rounded-full transition-all duration-200 ${language === item.code ? 'bg-[#0071e3] text-white' : 'text-white/60 hover:text-white'}`}
                            >
                                {item.label}
                            </button>
                        ))}
                    </div>

                    {/* Mobile toggle */}
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="md:hidden p-2 text-white/80 hover:text-white transition-colors"
                    >
                        {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                    </button>
                </div>
            </div>

            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="md:hidden border-t border-white/10 overflow-hidden"
                    >
                        <nav className="px-4 py-3 space-y-1">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    onClick={() => setMenuOpen(false)}
                                    className={`block px-3 py-3 text-sm transition-colors rounded-lg
                    ${location.pathname === link.path
                                            ? 'text-white bg-white/10'
                                            : 'text-white/70 hover:text-white hover:bg-white/5'
                                        }`}
                                >
                                    {link.label}
                                </Link>
                            ))}
                            <div className="flex items-center gap-2 px-3 py-3 border-t border-white/10 mt-2">
                                {[
                                    { code: 'en', label: t(language, 'language', 'english') },
                                    { code: 'fr', label: t(language, 'language', 'french') },
                                    { code: 'ar', label: t(language, 'language', 'arabic') },
                                ].map((item) => (
                                    <button
                                        key={item.code}
                                        onClick={() => setLanguage(item.code)}
                                        className={`px-2.5 py-1 text-[11px] rounded-full transition-all ${language === item.code ? 'bg-[#0071e3] text-white' : 'text-white/60 hover:text-white'}`}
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
