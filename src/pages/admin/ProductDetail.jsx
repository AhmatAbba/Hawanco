import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';
import StockBadge from '../../components/ui/StockBadge';
import { useLanguage } from '@/lib/LanguageContext';
import { t } from '@/lib/i18n';

export default function ProductDetail() {
    const { language } = useLanguage();
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [activeImage, setActiveImage] = useState(0);
    const [specsOpen, setSpecsOpen] = useState(true);

    useEffect(() => {
        base44.entities.Product.filter({ id }).then((results) => {
            setProduct(results[0] || null);
            setLoading(false);
        });
    }, [id]);

    let specs = {};
    if (product?.specs) {
        try { specs = JSON.parse(product.specs); } catch { specs = { [t(language, 'productDetailPage', 'details')]: product.specs }; }
    }

    if (loading) return (
        <div className="min-h-screen bg-[#050505] pt-24 flex items-center justify-center">
            <div className="flex items-center gap-3">
                <div className="w-1.5 h-1.5 rounded-full bg-[#00F0FF] glow-pulse" />
                <span className="text-sm font-mono text-[#F8FAFC]/40 tracking-widest">{t(language, 'productDetailPage', 'loading')}</span>
            </div>
        </div>
    );

    if (!product) return (
        <div className="min-h-screen bg-[#050505] pt-24 flex items-center justify-center">
            <div className="text-center">
                <div className="font-heading font-black text-5xl text-[#1E293B] mb-4">404</div>
                <p className="font-mono text-sm text-[#F8FAFC]/30 mb-6">{t(language, 'productDetailPage', 'notFound')}</p>
                <Link to="/products" className="text-xs font-mono text-[#00F0FF] hover:underline">← {t(language, 'productDetailPage', 'backToCatalog')}</Link>
            </div>
        </div>
    );

    const images = product.images?.length ? product.images : [];

    return (
        <div className="min-h-screen bg-[#050505] pt-24 pb-32">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Breadcrumb */}
                <div className="flex items-center gap-2 mb-10 text-[10px] font-mono text-[#F8FAFC]/25">
                    <Link to="/" className="hover:text-[#00F0FF] transition-colors">{t(language, 'productDetailPage', 'home')}</Link>
                    <ChevronRight className="w-3 h-3" />
                    <Link to="/products" className="hover:text-[#00F0FF] transition-colors">{t(language, 'productDetailPage', 'products')}</Link>
                    <ChevronRight className="w-3 h-3" />
                    <span className="text-[#F8FAFC]/50">{product.name?.toUpperCase()}</span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Images */}
                    <div className="space-y-3">
                        <div className="relative aspect-square bg-[#0A0A0A] border border-[#1E293B] overflow-hidden">
                            {images.length > 0 ? (
                                <img
                                    src={images[activeImage]}
                                    alt={product.name}
                                    className="w-full h-full object-contain"
                                />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center grid-trace">
                                    <span className="font-heading font-black text-6xl text-[#1E293B]">
                                        {product.name?.charAt(0)}
                                    </span>
                                </div>
                            )}
                            {images.length > 1 && (
                                <>
                                    <button onClick={() => setActiveImage(i => Math.max(0, i - 1))} className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-[#050505]/80 border border-[#1E293B] flex items-center justify-center hover:border-[#00F0FF]/40 transition-colors">
                                        <ChevronLeft className="w-4 h-4" />
                                    </button>
                                    <button onClick={() => setActiveImage(i => Math.min(images.length - 1, i + 1))} className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 bg-[#050505]/80 border border-[#1E293B] flex items-center justify-center hover:border-[#00F0FF]/40 transition-colors">
                                        <ChevronRight className="w-4 h-4" />
                                    </button>
                                </>
                            )}
                        </div>

                        {/* Thumbnails */}
                        {images.length > 1 && (
                            <div className="flex gap-2">
                                {images.map((img, i) => (
                                    <button
                                        key={i}
                                        onClick={() => setActiveImage(i)}
                                        className={`w-16 h-16 border overflow-hidden transition-all ${activeImage === i ? 'border-[#00F0FF]/60' : 'border-[#1E293B] opacity-50 hover:opacity-80'
                                            }`}
                                    >
                                        <img src={img} alt="" className="w-full h-full object-cover" />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Info */}
                    <div className="space-y-6">
                        <div>
                            <div className="text-[9px] font-mono text-[#00F0FF]/50 tracking-[0.3em] uppercase mb-1">{product.category}</div>
                            <h1 className="font-heading font-black text-3xl tracking-[-0.03em] leading-tight mb-2">{product.name}</h1>
                            {product.brand && (
                                <div className="text-xs font-mono text-[#F8FAFC]/30">{t(language, 'productDetailPage', 'by')} {product.brand}</div>
                            )}
                        </div>

                        <div className="flex items-center gap-4">
                            <span className="font-heading font-black text-4xl text-[#F8FAFC]">
                                ${product.price?.toFixed(2)}
                            </span>
                            <StockBadge inStock={product.in_stock} count={product.stock_count} />
                        </div>

                        {product.description && (
                            <p className="text-sm font-mono text-[#F8FAFC]/50 leading-relaxed border-l-2 border-[#1E293B] pl-4">
                                {product.description}
                            </p>
                        )}

                        {/* Specs */}
                        {Object.keys(specs).length > 0 && (
                            <div className="border border-[#1E293B]">
                                <button
                                    onClick={() => setSpecsOpen(!specsOpen)}
                                    className="w-full flex items-center justify-between px-4 py-3 text-xs font-mono tracking-widest text-[#F8FAFC]/50 hover:text-[#F8FAFC] transition-colors"
                                >
                                    {t(language, 'productDetailPage', 'technicalSpecifications')}
                                    <ChevronDown className={`w-4 h-4 transition-transform ${specsOpen ? 'rotate-180' : ''}`} />
                                </button>
                                {specsOpen && (
                                    <div className="border-t border-[#1E293B] divide-y divide-[#1E293B]">
                                        {Object.entries(specs).map(([key, val]) => (
                                            <div key={key} className="flex px-4 py-2.5 gap-4">
                                                <span className="text-[10px] font-mono text-[#F8FAFC]/30 tracking-wider uppercase w-36 shrink-0">{key}</span>
                                                <span className="text-xs font-mono text-[#F8FAFC]/70">{String(val)}</span>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}

                        <div className="pt-2">
                            <Link
                                to="/contact"
                                className="inline-flex items-center gap-2 px-6 py-3 bg-[#00F0FF] text-[#050505] font-mono text-sm font-bold tracking-wide hover:bg-[#00F0FF]/90 transition-colors"
                            >
                                {t(language, 'productDetailPage', 'enquireProduct')}
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Floating footer */}
            <div className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#1E293B] bg-[#050505]/95 backdrop-blur-xl">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        <div className="flex items-center gap-4">
                            <span className="font-heading font-black text-xl">${product.price?.toFixed(2)}</span>
                            <StockBadge inStock={product.in_stock} count={product.stock_count} />
                        </div>
                        <div className="flex items-center gap-3">
                            <Link to="/products" className="px-4 py-2 text-xs font-mono text-[#F8FAFC]/40 hover:text-[#F8FAFC] border border-[#1E293B] hover:border-[#F8FAFC]/20 transition-all">
                                ← {t(language, 'productDetailPage', 'back')}
                            </Link>
                            <Link to="/contact" className="px-4 py-2 text-xs font-mono font-bold bg-[#00F0FF] text-[#050505] hover:bg-[#00F0FF]/90 transition-colors">
                                {t(language, 'productDetailPage', 'enquire')}
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
