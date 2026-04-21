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
                whileHover={{ y: -2 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="group relative bg-[#f5f5f7] rounded-xl overflow-hidden"
                style={{ boxShadow: 'none' }}
            >
                {/* Image */}
                <div className="relative aspect-square bg-white overflow-hidden rounded-t-xl">
                    {image ? (
                        <img
                            src={image}
                            alt={product.name}
                            className="w-full h-full object-contain p-6 transition-transform duration-500 group-hover:scale-105"
                        />
                    ) : (
                        <div className="w-full h-full flex items-center justify-center bg-[#f5f5f7]">
                            <span className="text-[#1d1d1f]/10 text-6xl font-semibold">
                                {product.name?.charAt(0)}
                            </span>
                        </div>
                    )}

                    {/* Featured badge */}
                    {product.featured && (
                        <div className="absolute top-3 left-3 px-2.5 py-1 bg-[#0071e3] text-white text-[11px] font-medium rounded-full">
                            {t(language, 'productCard', 'featured')}
                        </div>
                    )}
                </div>

                {/* Info */}
                <div className="p-4 pt-3">
                    <div className="mb-1">
                        <span className="text-xs text-[#1d1d1f]/40" style={{ letterSpacing: '-0.12px' }}>
                            {product.category}
                        </span>
                    </div>
                    <h3 className="font-semibold text-[15px] text-[#1d1d1f] leading-tight mb-2 line-clamp-2 group-hover:text-[#0066cc] transition-colors" style={{ letterSpacing: '-0.224px' }}>
                        {product.name}
                    </h3>

                    <div className="flex items-center justify-between">
                        <span className="font-semibold text-lg text-[#1d1d1f]" style={{ letterSpacing: '-0.374px' }}>
                            ${product.price?.toFixed(2)}
                        </span>
                        <StockBadge inStock={product.in_stock} count={product.stock_count} />
                    </div>
                </div>
            </motion.div>
        </Link>
    );
}
