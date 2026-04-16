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
        <div className="min-h-screen bg-[#050505] pt-24 pb-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-10">
                    <div className="text-[9px] font-mono text-[#00F0FF]/50 tracking-[0.3em] uppercase mb-2">{t(language, 'categoriesPage', 'browse')}</div>
                    <h1 className="font-heading font-black text-4xl tracking-[-0.04em]">{t(language, 'categoriesPage', 'categories')}</h1>
                </div>

                {loading ? (
                    <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                        {[...Array(6)].map((_, i) => (
                            <div key={i} className="h-48 bg-[#0A0A0A] border border-[#1E293B] animate-pulse" />
                        ))}
                    </div>
                ) : categories.length === 0 ? (
                    <div className="py-32 text-center">
                        <div className="font-heading font-black text-4xl text-[#1E293B] mb-3">{t(language, 'categoriesPage', 'noCategories')}</div>
                        <p className="text-sm font-mono text-[#F8FAFC]/25">{t(language, 'categoriesPage', 'noCategoriesBody')}</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                        {categories.map((cat) => (
                            <Link
                                key={cat.id}
                                to={`/products?category=${encodeURIComponent(cat.name)}`}
                                className="group relative h-48 bg-[#0A0A0A] border border-[#1E293B] hover:border-[#00F0FF]/30 transition-all overflow-hidden"
                            >
                                {cat.image && (
                                    <img
                                        src={cat.image}
                                        alt={cat.name}
                                        className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-40 transition-opacity duration-300"
                                    />
                                )}
                                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent" />
                                <div className="absolute inset-0 flex flex-col justify-end p-5">
                                    <h3 className="font-heading font-black text-lg tracking-tight text-[#F8FAFC] group-hover:text-[#00F0FF] transition-colors">
                                        {cat.name}
                                    </h3>
                                    {cat.description && (
                                        <p className="text-xs font-mono text-[#F8FAFC]/40 mt-1 line-clamp-2">{cat.description}</p>
                                    )}
                                    <div className="flex items-center gap-1 mt-2 text-[10px] font-mono text-[#00F0FF]/0 group-hover:text-[#00F0FF]/70 transition-colors">
                                        {t(language, 'categoriesPage', 'viewProducts')} <ChevronRight className="w-3 h-3" />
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
