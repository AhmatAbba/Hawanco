import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import StockBadge from '../ui/StockBadge';
import { useLanguage } from '@/lib/LanguageContext';
import { t } from '@/lib/i18n';

export default function ProductCard({ product }) {
    const { language } = useLanguage();
    const image = product.images?.[0] || null;

    return (
        <Link to={`/products/${product.id}`}>
            <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="group relative bg-[#0A0A0A] border border-[#1E293B] hover:border-[#00F0FF]/30 transition-all duration-300 overflow-hidden"
            >
                {/* Image */}
                <div className="relative h-56 bg-[#0D0D0D] overflow-hidden">
                    {image ? (
                        <img
                            src={image}
                            alt={product.name}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center grid-trace">
                            <div className="text-center">
                                <div className="w-12 h-12 border border-[#1E293B] mx-auto mb-2 flex items-center justify-center">
                                    <span className="text-[#1E293B] text-2xl font-heading font-black">
                                        {product.name?.charAt(0)}
                                    </span>
                                </div>
                                <span className="text-[9px] font-mono text-[#1E293B] tracking-widest">{t(language, 'productCard', 'noImage')}</span>
                            </div>
                        </div>
                    )}

                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    {/* Featured badge */}
                    {product.featured && (
                        <div className="absolute top-3 left-3 px-2 py-0.5 bg-[#00F0FF] text-[#050505] text-[9px] font-mono tracking-widest font-bold">
                            {t(language, 'productCard', 'featured')}
                        </div>
                    )}
                </div>

                {/* Info */}
                <div className="p-4">
                    <div className="mb-1">
                        <span className="text-[9px] font-mono text-[#F8FAFC]/30 tracking-[0.2em] uppercase">
                            {product.category}
                        </span>
                    </div>
                    <h3 className="font-heading font-bold text-sm text-[#F8FAFC] tracking-tight mb-2 line-clamp-2 group-hover:text-[#00F0FF] transition-colors">
                        {product.name}
                    </h3>

                    <div className="flex items-center justify-between">
                        <span className="font-heading font-extrabold text-lg text-[#F8FAFC]">
                            ${product.price?.toFixed(2)}
                        </span>
                        <StockBadge inStock={product.in_stock} count={product.stock_count} />
                    </div>
                </div>

                {/* Bottom trace line */}
                <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#00F0FF]/0 to-transparent group-hover:via-[#00F0FF]/50 transition-all duration-300" />
            </motion.div>
        </Link>
    );
}
