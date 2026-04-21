import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { motion } from 'framer-motion';
import { ArrowRight, Zap, Shield, Cpu, ChevronRight } from 'lucide-react';
import ProductCard from '../../components/products/ProductCard';
import { useLanguage } from '@/lib/LanguageContext';
import { t } from '@/lib/i18n';
import AnoAI from '../../components/ui/animated-shader-background';

export default function Home() {
    const { language } = useLanguage();
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        base44.entities.Product.list('-created_date', 50).then(setProducts);
        base44.entities.Category.list('sort_order', 20).then(setCategories);
    }, []);

    const featured = products.filter(p => p.featured).slice(0, 6);
    const latest = products.slice(0, 8);

    return (
        <div>
            {/* Hero — dark section */}
            <section className="section-dark relative min-h-screen flex items-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <AnoAI />
                </div>
                <div className="relative z-10 max-w-[980px] mx-auto px-4 sm:px-6 pt-32 pb-20 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <h1 className="font-semibold leading-[1.07] mb-6"
                            style={{ fontSize: 'clamp(3rem, 8vw, 56px)', letterSpacing: '-0.28px' }}>
                            <span className="text-white">{t(language, 'home', 'precision')}</span>
                            <br />
                            <span className="text-white/40">{t(language, 'home', 'engineered')}</span>
                            <br />
                            <span className="text-white">{t(language, 'home', 'electronic')}</span>
                        </h1>

                        <p className="text-[17px] text-white/60 leading-[1.47] max-w-xl mx-auto mb-10" style={{ letterSpacing: '-0.374px' }}>
                            {t(language, 'home', 'heroBody')}
                        </p>

                        <div className="flex flex-wrap gap-4 justify-center">
                            <Link
                                to="/products"
                                className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#0071e3] text-white text-[17px] font-normal rounded-pill hover:bg-[#0077ED] transition-colors"
                            >
                                {t(language, 'home', 'exploreCatalog')}
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                            <Link
                                to="/categories"
                                className="inline-flex items-center gap-2 px-6 py-2.5 text-[#2997ff] text-[17px] font-normal rounded-pill border border-[#2997ff] hover:bg-[#2997ff]/10 transition-colors"
                            >
                                {t(language, 'home', 'viewCategories')}
                            </Link>
                        </div>

                        {/* Stats */}
                        <div className="flex flex-wrap gap-12 mt-20 justify-center">
                            {[
                                { label: t(language, 'home', 'products'), value: products.length + '+' },
                                { label: t(language, 'home', 'inStock'), value: products.filter(p => p.in_stock).length + '+' },
                                { label: t(language, 'home', 'categories'), value: categories.length + '+' },
                            ].map((stat) => (
                                <div key={stat.label} className="text-center">
                                    <div className="font-semibold text-4xl text-white" style={{ lineHeight: '1.1', letterSpacing: '-0.28px' }}>{stat.value}</div>
                                    <div className="text-xs text-white/40 mt-1" style={{ letterSpacing: '-0.12px' }}>{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>

                {/* Scroll indicator */}
                <motion.div
                    animate={{ y: [0, 6, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
                >
                    <div className="w-[1px] h-8 bg-gradient-to-b from-transparent to-white/30" />
                    <span className="text-xs text-white/30">{t(language, 'home', 'scroll')}</span>
                </motion.div>
            </section>

            {/* Features strip — light section */}
            <section className="section-light">
                <div className="max-w-[980px] mx-auto px-4 sm:px-6">
                    <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#d2d2d7]">
                        {[
                            { IconComp: Cpu, label: t(language, 'home', 'premiumComponents'), desc: t(language, 'home', 'premiumComponentsDesc') },
                            { IconComp: Shield, label: t(language, 'home', 'qualityAssured'), desc: t(language, 'home', 'qualityAssuredDesc') },
                            { IconComp: Zap, label: t(language, 'home', 'fastDispatch'), desc: t(language, 'home', 'fastDispatchDesc') },
                        ].map(({ IconComp, label, desc }) => (
                            <div key={label} className="flex items-center gap-4 px-8 py-6">
                                <div className="w-10 h-10 rounded-full bg-[#0071e3]/10 flex items-center justify-center shrink-0">
                                    <IconComp className="w-5 h-5 text-[#0071e3]" />
                                </div>
                                <div>
                                    <div className="text-sm font-semibold text-[#1d1d1f]" style={{ letterSpacing: '-0.224px' }}>{label}</div>
                                    <div className="text-xs text-[#1d1d1f]/50 mt-0.5" style={{ letterSpacing: '-0.12px' }}>{desc}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Categories — dark section */}
            {categories.length > 0 && (
                <section className="section-dark py-24">
                    <div className="max-w-[980px] mx-auto px-4 sm:px-6">
                        <div className="text-center mb-12">
                            <h2 className="font-semibold text-[40px] text-white leading-[1.1]" style={{ letterSpacing: '-0.28px' }}>
                                {t(language, 'home', 'categories')}
                            </h2>
                            <p className="text-[17px] text-white/50 mt-3" style={{ letterSpacing: '-0.374px' }}>
                                {t(language, 'home', 'browseBy')}
                            </p>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                            {categories.map((cat) => (
                                <Link
                                    key={cat.id}
                                    to={`/products?category=${encodeURIComponent(cat.name)}`}
                                    className="group relative h-32 bg-[#272729] rounded-xl overflow-hidden hover:bg-[#2a2a2d] transition-colors"
                                >
                                    {cat.image && (
                                        <img src={cat.image} alt={cat.name} className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-30 transition-opacity" />
                                    )}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                    <div className="absolute bottom-4 left-4">
                                        <div className="text-sm font-semibold text-white" style={{ letterSpacing: '-0.224px' }}>{cat.name}</div>
                                    </div>
                                </Link>
                            ))}
                        </div>
                        <div className="text-center mt-8">
                            <Link to="/categories" className="text-[#2997ff] text-sm hover:underline inline-flex items-center gap-1">
                                {t(language, 'home', 'viewAll')} <ChevronRight className="w-3.5 h-3.5" />
                            </Link>
                        </div>
                    </div>
                </section>
            )}

            {/* Featured products — light section */}
            {featured.length > 0 && (
                <section className="section-light py-24">
                    <div className="max-w-[980px] mx-auto px-4 sm:px-6">
                        <div className="text-center mb-12">
                            <h2 className="font-semibold text-[40px] text-[#1d1d1f] leading-[1.1]" style={{ letterSpacing: '-0.28px' }}>
                                {t(language, 'home', 'featuredProducts')}
                            </h2>
                            <p className="text-[17px] text-[#1d1d1f]/50 mt-3" style={{ letterSpacing: '-0.374px' }}>
                                {t(language, 'home', 'highlighted')}
                            </p>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                            {featured.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                        <div className="text-center mt-8">
                            <Link to="/products?featured=true" className="text-[#0066cc] text-sm hover:underline inline-flex items-center gap-1">
                                {t(language, 'home', 'viewAll')} <ChevronRight className="w-3.5 h-3.5" />
                            </Link>
                        </div>
                    </div>
                </section>
            )}

            {/* Latest products — dark section */}
            {latest.length > 0 && (
                <section className="section-dark py-24">
                    <div className="max-w-[980px] mx-auto px-4 sm:px-6">
                        <div className="text-center mb-12">
                            <h2 className="font-semibold text-[40px] text-white leading-[1.1]" style={{ letterSpacing: '-0.28px' }}>
                                {t(language, 'home', 'latestStock')}
                            </h2>
                            <p className="text-[17px] text-white/50 mt-3" style={{ letterSpacing: '-0.374px' }}>
                                {t(language, 'home', 'newArrivals')}
                            </p>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                            {latest.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                        <div className="text-center mt-8">
                            <Link to="/products" className="text-[#2997ff] text-sm hover:underline inline-flex items-center gap-1">
                                {t(language, 'home', 'viewAll')} <ChevronRight className="w-3.5 h-3.5" />
                            </Link>
                        </div>
                    </div>
                </section>
            )}

            {/* Empty state */}
            {products.length === 0 && (
                <section className="section-light py-40 text-center">
                    <div className="max-w-md mx-auto">
                        <div className="w-16 h-16 rounded-full bg-[#0071e3]/10 mx-auto mb-6 flex items-center justify-center">
                            <Cpu className="w-7 h-7 text-[#0071e3]" />
                        </div>
                        <h3 className="font-semibold text-xl text-[#1d1d1f] mb-2" style={{ letterSpacing: '-0.374px' }}>{t(language, 'home', 'catalogLoading')}</h3>
                        <p className="text-sm text-[#1d1d1f]/50" style={{ letterSpacing: '-0.224px' }}>{t(language, 'home', 'catalogLoadingBody')}</p>
                    </div>
                </section>
            )}

            {/* CTA Banner — dark */}
            <section className="section-dark py-24">
                <div className="max-w-[980px] mx-auto px-4 sm:px-6 text-center">
                    <h2 className="font-semibold text-[40px] text-white leading-[1.1] mb-6" style={{ letterSpacing: '-0.28px' }}>
                        {t(language, 'home', 'browseFullCatalog')}
                    </h2>
                    <Link
                        to="/products"
                        className="inline-flex items-center gap-2 px-8 py-3 bg-[#0071e3] text-white text-[17px] rounded-pill hover:bg-[#0077ED] transition-colors"
                    >
                        {t(language, 'home', 'exploreAllProducts')} <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            </section>
        </div>
    );
}
