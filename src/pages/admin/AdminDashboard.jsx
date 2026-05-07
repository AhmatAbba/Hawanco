import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Package, Tag, Star, Boxes } from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';
import { t } from '@/lib/i18n';

const StatCard = ({ icon: Icon, label, value }) => (
    <div className="bg-[#0A0A0A] border border-[#1E293B] p-5">
        <div className="flex items-center gap-2 mb-2">
            <Icon className="w-4 h-4 text-[#00F0FF]/70" />
            <span className="text-[10px] font-mono tracking-widest text-[#F8FAFC]/40 uppercase">{label}</span>
        </div>
        <div className="font-heading font-black text-3xl text-[#F8FAFC]">{value}</div>
    </div>
);

export default function AdminDashboard() {
    const { language } = useLanguage();
    const { data: products = [] } = useQuery({
        queryKey: ['admin-products'],
        queryFn: () => base44.entities.Product.list('-created_date', 200),
    });
    const { data: categories = [] } = useQuery({
        queryKey: ['admin-categories'],
        queryFn: () => base44.entities.Category.list('sort_order', 100),
    });

    const inStock = products.filter((p) => p.in_stock).length;
    const featured = products.filter((p) => p.featured).length;

    return (
        <div className="space-y-6">
            <div>
                <div className="text-[9px] font-mono text-[#00F0FF]/50 tracking-[0.3em] uppercase mb-1">Admin</div>
                <h1 className="font-heading font-black text-3xl tracking-[-0.04em]">{t(language, 'admin', 'dashboardTitle')}</h1>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                <StatCard icon={Package} label={t(language, 'admin', 'productsTitle')} value={products.length} />
                <StatCard icon={Tag} label={t(language, 'admin', 'categoriesTitle')} value={categories.length} />
                <StatCard icon={Boxes} label={t(language, 'admin', 'inStock')} value={inStock} />
                <StatCard icon={Star} label={t(language, 'admin', 'featured')} value={featured} />
            </div>
        </div>
    );
}
