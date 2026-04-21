import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { ChevronLeft, ChevronRight, ChevronDown } from 'lucide-react';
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
        <div className="min-h-screen bg-white pt-24 flex items-center justify-center">
            <div className="flex items-center gap-3">
                <div className="w-5 h-5 border-2 border-[#0071e3] border-t-transparent rounded-full animate-spin" />
                <span className="text-sm text-[#1d1d1f]/40" style={{ letterSpacing: '-0.224px' }}>{t(language, 'productDetailPage', 'loading')}</span>
            </div>
        </div>
    );

    if (!product) return (
        <div className="min-h-screen bg-white pt-24 flex items-center justify-center">
            <div className="text-center">
                <div className="font-semibold text-6xl text-[#1d1d1f]/10 mb-4">404</div>
                <p className="text-sm text-[#1d1d1f]/40 mb-6" style={{ letterSpacing: '-0.224px' }}>{t(language, 'productDetailPage', 'notFound')}</p>
                <Link to="/products" className="text-sm text-[#0066cc] hover:underline">← {t(language, 'productDetailPage', 'backToCatalog')}</Link>
            </div>
        </div>
    );

    const images = product.images?.length ? product.images : [];

    return (
        <div className="min-h-screen bg-white pt-20 pb-32">
            <div className="max-w-[980px] mx-auto px-4 sm:px-6 pt-8">
                {/* Breadcrumb */}
                <div className="flex items-center gap-2 mb-10 text-xs text-[#1d1d1f]/40" style={{ letterSpacing: '-0.12px' }}>
                    <Link to="/" className="hover:text-[#0066cc] transition-colors">{t(language, 'productDetailPage', 'home')}</Link>
                    <ChevronRight className="w-3 h-3" />
                    <Link to="/products" className="hover:text-[#0066cc] transition-colors">{t(language, 'productDetailPage', 'products')}</Link>
                    <ChevronRight className="w-3 h-3" />
                    <span className="text-[#1d1d1f]/60">{product.name}</span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Images */}
                    <div className="space-y-3">
                        <div className="relative aspect-square bg-[#f5f5f7] rounded-2xl overflow-hidden">
                            {images.length > 0 ? (
                                <img
                                    src={images[activeImage]}
                                    alt={product.name}
                                    className="w-full h-full object-contain p-8"
                                />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center">
                                    <span className="font-semibold text-8xl text-[#1d1d1f]/10">
                                        {product.name?.charAt(0)}
                                    </span>
                                </div>
                            )}
                            {images.length > 1 && (
                                <>
                                    <button onClick={() => setActiveImage(i => Math.max(0, i - 1))} className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/80 backdrop-blur rounded-full flex items-center justify-center hover:bg-white shadow-sm transition-all">
                                        <ChevronLeft className="w-4 h-4 text-[#1d1d1f]" />
                                    </button>
                                    <button onClick={() => setActiveImage(i => Math.min(images.length - 1, i + 1))} className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/80 backdrop-blur rounded-full flex items-center justify-center hover:bg-white shadow-sm transition-all">
                                        <ChevronRight className="w-4 h-4 text-[#1d1d1f]" />
                                    </button>
                                </>
                            )}
                        </div>

                        {/* Thumbnails */}
                        {images.length > 1 && (
                            <div className="flex gap-2 justify-center">
                                {images.map((img, i) => (
                                    <button
                                        key={i}
                                        onClick={() => setActiveImage(i)}
                                        className={`w-16 h-16 rounded-lg overflow-hidden transition-all ${activeImage === i ? 'ring-2 ring-[#0071e3]' : 'opacity-50 hover:opacity-80'}`}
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
                            <div className="text-xs text-[#0066cc] mb-1" style={{ letterSpacing: '-0.12px' }}>{product.category}</div>
                            <h1 className="font-semibold text-[28px] text-[#1d1d1f] leading-[1.14] mb-2" style={{ letterSpacing: '0.196px' }}>{product.name}</h1>
                            {product.brand && (
                                <div className="text-sm text-[#1d1d1f]/40" style={{ letterSpacing: '-0.224px' }}>{t(language, 'productDetailPage', 'by')} {product.brand}</div>
                            )}
                        </div>

                        <div className="flex items-center gap-4">
                            <span className="font-semibold text-[40px] text-[#1d1d1f]" style={{ lineHeight: '1.1', letterSpacing: '-0.28px' }}>
                                ${product.price?.toFixed(2)}
                            </span>
                            <StockBadge inStock={product.in_stock} count={product.stock_count} />
                        </div>

                        {product.description && (
                            <p className="text-[17px] text-[#1d1d1f]/60 leading-[1.47]" style={{ letterSpacing: '-0.374px' }}>
                                {product.description}
                            </p>
                        )}

                        {/* Specs */}
                        {Object.keys(specs).length > 0 && (
                            <div className="bg-[#f5f5f7] rounded-xl overflow-hidden">
                                <button
                                    onClick={() => setSpecsOpen(!specsOpen)}
                                    className="w-full flex items-center justify-between px-5 py-4 text-sm font-semibold text-[#1d1d1f] hover:bg-[#ededf2] transition-colors"
                                    style={{ letterSpacing: '-0.224px' }}
                                >
                                    {t(language, 'productDetailPage', 'technicalSpecifications')}
                                    <ChevronDown className={`w-4 h-4 transition-transform ${specsOpen ? 'rotate-180' : ''}`} />
                                </button>
                                {specsOpen && (
                                    <div className="border-t border-[#d2d2d7]/40 divide-y divide-[#d2d2d7]/40">
                                        {Object.entries(specs).map(([key, val]) => (
                                            <div key={key} className="flex px-5 py-3 gap-4">
                                                <span className="text-sm text-[#1d1d1f]/40 w-36 shrink-0" style={{ letterSpacing: '-0.224px' }}>{key}</span>
                                                <span className="text-sm text-[#1d1d1f]" style={{ letterSpacing: '-0.224px' }}>{String(val)}</span>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )}

                        <div className="pt-2">
                            <Link
                                to="/contact"
                                className="inline-flex items-center gap-2 px-8 py-3 bg-[#0071e3] text-white text-[17px] rounded-pill hover:bg-[#0077ED] transition-colors"
                            >
                                {t(language, 'productDetailPage', 'enquireProduct')}
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Floating footer */}
            <div className="fixed bottom-0 left-0 right-0 z-40 bg-white/80 backdrop-blur-xl border-t border-[#d2d2d7]/50">
                <div className="max-w-[980px] mx-auto px-4 sm:px-6">
                    <div className="flex items-center justify-between h-16">
                        <div className="flex items-center gap-4">
                            <span className="font-semibold text-xl text-[#1d1d1f]" style={{ letterSpacing: '-0.374px' }}>${product.price?.toFixed(2)}</span>
                            <StockBadge inStock={product.in_stock} count={product.stock_count} />
                        </div>
                        <div className="flex items-center gap-3">
                            <Link to="/products" className="px-4 py-2 text-sm text-[#0066cc] hover:underline transition-all">
                                ← {t(language, 'productDetailPage', 'back')}
                            </Link>
                            <Link to="/contact" className="px-5 py-2 text-sm font-medium bg-[#0071e3] text-white rounded-pill hover:bg-[#0077ED] transition-colors">
                                {t(language, 'productDetailPage', 'enquire')}
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
