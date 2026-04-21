import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { ChevronRight } from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';
import { t } from '@/lib/i18n';

export default function Categories() {
    const { language } = useLanguage();
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        base44.entities.Category.list('sort_order', 100).then((data) => {
            setCategories(data);
            setLoading(false);
        });
    }, []);

    return (
        <div className="min-h-screen bg-white pt-20 pb-20">
            <div className="max-w-[980px] mx-auto px-4 sm:px-6">
                <div className="mb-10 pt-8 text-center">
                    <h1 className="font-semibold text-[40px] text-[#1d1d1f] leading-[1.1]" style={{ letterSpacing: '-0.28px' }}>
                        {t(language, 'categoriesPage', 'categories')}
                    </h1>
                    <p className="text-[17px] text-[#1d1d1f]/50 mt-3" style={{ letterSpacing: '-0.374px' }}>
                        {t(language, 'categoriesPage', 'browse')}
                    </p>
                </div>

                {loading ? (
                    <div className="grid grid-cols-2 lg:grid-cols-3 gap-5">
                        {[...Array(6)].map((_, i) => (
                            <div key={i} className="h-48 bg-[#f5f5f7] rounded-xl animate-pulse" />
                        ))}
                    </div>
                ) : categories.length === 0 ? (
                    <div className="py-32 text-center">
                        <div className="font-semibold text-4xl text-[#1d1d1f]/10 mb-3" style={{ letterSpacing: '-0.28px' }}>{t(language, 'categoriesPage', 'noCategories')}</div>
                        <p className="text-sm text-[#1d1d1f]/40" style={{ letterSpacing: '-0.224px' }}>{t(language, 'categoriesPage', 'noCategoriesBody')}</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-2 lg:grid-cols-3 gap-5">
                        {categories.map((cat) => (
                            <Link
                                key={cat.id}
                                to={`/products?category=${encodeURIComponent(cat.name)}`}
                                className="group relative h-52 bg-[#1d1d1f] rounded-2xl overflow-hidden hover:scale-[1.02] transition-transform duration-300"
                            >
                                {cat.image && (
                                    <img
                                        src={cat.image}
                                        alt={cat.name}
                                        className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:opacity-40 transition-opacity duration-300"
                                    />
                                )}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                                <div className="absolute inset-0 flex flex-col justify-end p-6">
                                    <h3 className="font-semibold text-xl text-white leading-tight" style={{ letterSpacing: '-0.374px' }}>
                                        {cat.name}
                                    </h3>
                                    {cat.description && (
                                        <p className="text-sm text-white/50 mt-1 line-clamp-2" style={{ letterSpacing: '-0.224px' }}>{cat.description}</p>
                                    )}
                                    <div className="flex items-center gap-1 mt-3 text-sm text-[#2997ff] opacity-0 group-hover:opacity-100 transition-opacity">
                                        {t(language, 'categoriesPage', 'viewProducts')} <ChevronRight className="w-3.5 h-3.5" />
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
