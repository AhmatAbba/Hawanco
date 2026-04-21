import React from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { t } from '@/lib/i18n';

export default function StockBadge({ inStock, count }) {
    const { language } = useLanguage();
    return (
        <div className="flex items-center gap-1.5">
            <div className={`w-2 h-2 rounded-full ${inStock ? 'bg-green-500 stock-pulse' : 'bg-[#1d1d1f]/20'}`} />
            <span className={`text-xs ${inStock ? 'text-green-600' : 'text-[#1d1d1f]/30'}`} style={{ letterSpacing: '-0.12px' }}>
                {inStock
                    ? (count != null ? `${count} ${t(language, 'productsPage', 'inStock')}` : t(language, 'productsPage', 'inStock'))
                    : t(language, 'productsPage', 'outOfStock')}
            </span>
        </div>
    );
}
