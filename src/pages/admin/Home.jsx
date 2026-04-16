import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { motion } from 'framer-motion';
import { ArrowRight, Zap, Shield, Cpu, ChevronRight } from 'lucide-react';
import ProductCard from '../../components/products/ProductCard';
import { useLanguage } from '@/lib/LanguageContext';
import { t } from '@/lib/i18n';

function BootLoader({ onDone, language }) {
    useEffect(() => {
        const timer = setTimeout(onDone, 1400);
        return () => clearTimeout(timer);
    }, []);
    return (
        <div className="fixed inset-0 z-[9999] bg-[#050505] flex items-center justify-center">
            <div className="trace-line" />
            <div className="text-center">
                <div className="font-heading font-black text-4xl tracking-[-0.05em] text-[#F8FAFC] mb-2">HAWANCO</div>
                <div className="flex items-center justify-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#00F0FF] glow-pulse" />
                    <span className="text-[10px] font-mono text-[#00F0FF]/70 tracking-widest">{t(language, 'home', 'initializingSystems')}</span>
                </div>
            </div>
        </div>
    );
}

export default function Home() {
    const { language } = useLanguage();
    const [booting, setBooting] = useState(true);
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        base44.entities.Product.list('-created_date', 50).then(setProducts);
        base44.entities.Category.list('sort_order', 20).then(setCategories);
    }, []);

    const featured = products.filter(p => p.featured).slice(0, 6);
    const latest = products.slice(0, 8);

    if (booting) return <BootLoader language={language} onDone={() => setBooting(false)} />;

    return (
        <div className="bg-[#050505]">
            {/* Hero */}
            <section className="relative min-h-screen flex items-center overflow-hidden grid-trace">
                {/* Background gradients */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#00F0FF]/3 via-transparent to-transparent pointer-events-none" />
                <div className="absolute top-1/2 right-0 w-96 h-96 bg-[#00F0FF]/3 rounded-full blur-3xl pointer-events-none" />

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <div className="flex items-center gap-2 mb-6">
                            <div className="w-1.5 h-1.5 rounded-full bg-[#00F0FF] glow-pulse" />
                                <span className="text-[10px] font-mono text-[#00F0FF]/70 tracking-[0.25em] uppercase">
                                {t(language, 'home', 'premiumSupplier')}
                                </span>
                        </div>

                        <h1 className="font-heading font-black leading-none tracking-[-0.05em] mb-6"
                            style={{ fontSize: 'clamp(3rem, 8vw, 7rem)' }}>
                            <span className="text-[#F8FAFC]">{t(language, 'home', 'precision')}</span>
                            <br />
                            <span className="text-transparent" style={{ WebkitTextStroke: '1px rgba(248,250,252,0.3)' }}>
                                {t(language, 'home', 'engineered')}
                            </span>
                            <br />
                            <span className="text-[#00F0FF] cyan-glow">{t(language, 'home', 'electronic')}</span>
                        </h1>

                        <p className="text-sm font-mono text-[#F8FAFC]/40 leading-relaxed max-w-xl mb-10">
                            {t(language, 'home', 'heroBody')}
                        </p>

                        <div className="flex flex-wrap gap-4">
                            <Link
                                to="/products"
                                className="flex items-center gap-2 px-6 py-3 bg-[#00F0FF] text-[#050505] font-mono text-sm font-bold tracking-wide hover:bg-[#00F0FF]/90 transition-colors"
                            >
                                {t(language, 'home', 'exploreCatalog')}
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                            <Link
                                to="/categories"
                                className="flex items-center gap-2 px-6 py-3 border border-[#1E293B] text-[#F8FAFC]/60 font-mono text-sm tracking-wide hover:border-[#00F0FF]/30 hover:text-[#F8FAFC] transition-all"
                            >
                                {t(language, 'home', 'viewCategories')}
                            </Link>
                        </div>

                        {/* Stats */}
                        <div className="flex flex-wrap gap-8 mt-16 pt-8 border-t border-[#1E293B]">
                            {[
                                { label: t(language, 'home', 'products'), value: products.length + '+' },
                                { label: t(language, 'home', 'inStock'), value: products.filter(p => p.in_stock).length + '+' },
                                { label: t(language, 'home', 'categories'), value: categories.length + '+' },
                            ].map((stat) => (
                                <div key={stat.label}>
                                    <div className="font-heading font-black text-2xl text-[#00F0FF]">{stat.value}</div>
                                    <div className="text-[10px] font-mono text-[#F8FAFC]/30 tracking-widest uppercase mt-0.5">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>

                {/* Scroll indicator */}
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
                >
                    <div className="w-[1px] h-8 bg-gradient-to-b from-transparent to-[#00F0FF]/40" />
                    <span className="text-[9px] font-mono text-[#F8FAFC]/20 tracking-widest">{t(language, 'home', 'scroll')}</span>
                </motion.div>
            </section>

            {/* Features strip */}
            <div className="border-y border-[#1E293B] bg-[#080808]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#1E293B]">
                        {[
                            { IconComp: Cpu, label: t(language, 'home', 'premiumComponents'), desc: t(language, 'home', 'premiumComponentsDesc') },
                            { IconComp: Shield, label: t(language, 'home', 'qualityAssured'), desc: t(language, 'home', 'qualityAssuredDesc') },
                            { IconComp: Zap, label: t(language, 'home', 'fastDispatch'), desc: t(language, 'home', 'fastDispatchDesc') },
                        ].map(({ IconComp, label, desc }) => (
                            <div key={label} className="flex items-center gap-4 px-8 py-5">
                                <IconComp className="w-5 h-5 text-[#00F0FF]/60 shrink-0" />
                                <div>
                                    <div className="text-xs font-heading font-bold text-[#F8FAFC] tracking-tight">{label}</div>
                                    <div className="text-[10px] font-mono text-[#F8FAFC]/30 mt-0.5">{desc}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Categories */}
            {categories.length > 0 && (
                <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
                    <div className="flex items-end justify-between mb-10">
                        <div>
                            <div className="text-[9px] font-mono text-[#00F0FF]/50 tracking-[0.3em] uppercase mb-2">{t(language, 'home', 'browseBy')}</div>
                            <h2 className="font-heading font-black text-3xl tracking-[-0.03em]">{t(language, 'home', 'categories').toUpperCase()}</h2>
                        </div>
                        <Link to="/categories" className="flex items-center gap-1 text-xs font-mono text-[#F8FAFC]/40 hover:text-[#00F0FF] transition-colors">
                            {t(language, 'home', 'viewAll')} <ChevronRight className="w-3 h-3" />
                        </Link>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                        {categories.map((cat) => (
                            <Link
                                key={cat.id}
                                to={`/products?category=${encodeURIComponent(cat.name)}`}
                                className="group relative h-28 bg-[#0A0A0A] border border-[#1E293B] hover:border-[#00F0FF]/30 transition-all overflow-hidden"
                            >
                                {cat.image && (
                                    <img src={cat.image} alt={cat.name} className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-30 transition-opacity" />
                                )}
                                <div className="absolute inset-0 bg-gradient-to-t from-[#050505]/80 to-transparent" />
                                <div className="absolute bottom-3 left-3">
                                    <div className="text-xs font-heading font-bold text-[#F8FAFC] tracking-tight">{cat.name}</div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </section>
            )}

            {/* Featured products */}
            {featured.length > 0 && (
                <section className="border-t border-[#1E293B] py-24">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex items-end justify-between mb-10">
                            <div>
                                <div className="text-[9px] font-mono text-[#00F0FF]/50 tracking-[0.3em] uppercase mb-2">{t(language, 'home', 'highlighted')}</div>
                                <h2 className="font-heading font-black text-3xl tracking-[-0.03em]">{t(language, 'home', 'featuredProducts')}</h2>
                            </div>
                            <Link to="/products?featured=true" className="flex items-center gap-1 text-xs font-mono text-[#F8FAFC]/40 hover:text-[#00F0FF] transition-colors">
                                {t(language, 'home', 'viewAll')} <ChevronRight className="w-3 h-3" />
                            </Link>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {featured.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Latest products */}
            {latest.length > 0 && (
                <section className="border-t border-[#1E293B] py-24">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex items-end justify-between mb-10">
                            <div>
                                <div className="text-[9px] font-mono text-[#00F0FF]/50 tracking-[0.3em] uppercase mb-2">{t(language, 'home', 'newArrivals')}</div>
                                <h2 className="font-heading font-black text-3xl tracking-[-0.03em]">{t(language, 'home', 'latestStock')}</h2>
                            </div>
                            <Link to="/products" className="flex items-center gap-1 text-xs font-mono text-[#F8FAFC]/40 hover:text-[#00F0FF] transition-colors">
                                {t(language, 'home', 'viewAll')} <ChevronRight className="w-3 h-3" />
                            </Link>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            {latest.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* Empty state */}
            {products.length === 0 && (
                <section className="py-40 text-center">
                    <div className="max-w-md mx-auto">
                        <div className="w-16 h-16 border border-[#1E293B] mx-auto mb-6 flex items-center justify-center">
                            <Cpu className="w-7 h-7 text-[#1E293B]" />
                        </div>
                        <h3 className="font-heading font-black text-xl mb-2">{t(language, 'home', 'catalogLoading')}</h3>
                        <p className="text-sm font-mono text-[#F8FAFC]/30">{t(language, 'home', 'catalogLoadingBody')}</p>
                    </div>
                </section>
            )}

            {/* CTA Banner */}
            <section className="border-t border-[#1E293B] bg-[#080808]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
                    <div className="text-[9px] font-mono text-[#00F0FF]/50 tracking-[0.3em] uppercase mb-4">{t(language, 'home', 'readyToShop')}</div>
                    <h2 className="font-heading font-black text-4xl tracking-[-0.05em] mb-6">
                        {t(language, 'home', 'browseFullCatalog')}
                    </h2>
                    <Link
                        to="/products"
                        className="inline-flex items-center gap-2 px-8 py-4 bg-[#00F0FF] text-[#050505] font-mono text-sm font-bold tracking-wide hover:bg-[#00F0FF]/90 transition-colors"
                    >
                        {t(language, 'home', 'exploreAllProducts')} <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            </section>
        </div>
    );
}
