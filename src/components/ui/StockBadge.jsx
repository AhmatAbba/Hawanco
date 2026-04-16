import React from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { t } from '@/lib/i18n';

export default function StockBadge({ inStock, count }) {
    const { language } = useLanguage();
    return (
        <div className="flex items-center gap-2">
            <div className={`w-1.5 h-1.5 rounded-full ${inStock ? 'bg-[#00F0FF] glow-pulse' : 'bg-[#F8FAFC]/20'}`} />
            <span className={`text-[10px] font-mono tracking-[0.15em] uppercase ${inStock ? 'text-[#00F0FF]' : 'text-[#F8FAFC]/30'
                }`}>
                {inStock
                    ? (count != null ? `${count} ${t(language, 'productsPage', 'inStock')}` : t(language, 'productsPage', 'inStock'))
                    : t(language, 'productsPage', 'outOfStock')}
            </span>
        </div>
    );
}
