import React, { useState, useEffect } from 'react';
import { base44 } from '@/api/base44Client';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import ProductCard from '../../components/products/ProductCard';
import { useLanguage } from '@/lib/LanguageContext';
import { t } from '@/lib/i18n';

export default function Products() {
    const { language } = useLanguage();
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');
    const [stockFilter, setStockFilter] = useState('all');

    useEffect(() => {
        const params = new URLSearchParams(window.location.search);
        if (params.get('category')) setSelectedCategory(params.get('category'));
        if (params.get('featured')) setStockFilter('featured');

        Promise.all([
            base44.entities.Product.list('-created_date', 200),
            base44.entities.Category.list('sort_order', 50),
        ]).then(([prods, cats]) => {
            setProducts(prods);
            setCategories(cats);
            setLoading(false);
        });
    }, []);

    const filtered = products.filter((p) => {
        const matchSearch = !search || p.name?.toLowerCase().includes(search.toLowerCase()) || p.description?.toLowerCase().includes(search.toLowerCase());
        const matchCat = !selectedCategory || p.category === selectedCategory;
        const matchStock = stockFilter === 'all' || (stockFilter === 'in_stock' && p.in_stock) || (stockFilter === 'out_stock' && !p.in_stock) || (stockFilter === 'featured' && p.featured);
        return matchSearch && matchCat && matchStock;
    });

    return (
        <div className="min-h-screen bg-[#050505] pt-24 pb-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="mb-10">
                    <div className="text-[9px] font-mono text-[#00F0FF]/50 tracking-[0.3em] uppercase mb-2">{t(language, 'productsPage', 'catalog')}</div>
                    <h1 className="font-heading font-black text-4xl tracking-[-0.04em]">{t(language, 'productsPage', 'allProducts')}</h1>
                </div>

                {/* Filters */}
                <div className="flex flex-col sm:flex-row gap-3 mb-8">
                    {/* Search */}
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#F8FAFC]/30" />
                        <input
                            type="text"
                            placeholder={t(language, 'productsPage', 'searchPlaceholder')}
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 bg-[#0A0A0A] border border-[#1E293B] text-sm font-mono text-[#F8FAFC] placeholder-[#F8FAFC]/20 focus:outline-none focus:border-[#00F0FF]/40 focus:bg-[#0D0D0D] transition-all"
                        />
                        {search && (
                            <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#F8FAFC]/30 hover:text-[#F8FAFC]">
                                <X className="w-3.5 h-3.5" />
                            </button>
                        )}
                    </div>

                    {/* Category filter */}
                    <select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="px-4 py-2.5 bg-[#0A0A0A] border border-[#1E293B] text-sm font-mono text-[#F8FAFC] focus:outline-none focus:border-[#00F0FF]/40 transition-all appearance-none cursor-pointer"
                    >
                        <option value="">{t(language, 'productsPage', 'allCategories')}</option>
                        {categories.map((cat) => (
                            <option key={cat.id} value={cat.name}>{cat.name.toUpperCase()}</option>
                        ))}
                    </select>

                    {/* Stock filter */}
                    <div className="flex border border-[#1E293B] overflow-hidden">
                        {[
                            { value: 'all', label: t(language, 'productsPage', 'all') },
                            { value: 'in_stock', label: t(language, 'productsPage', 'inStock') },
                            { value: 'out_stock', label: t(language, 'productsPage', 'outOfStock') },
                        ].map((opt) => (
                            <button
                                key={opt.value}
                                onClick={() => setStockFilter(opt.value)}
                                className={`px-4 py-2.5 text-[10px] font-mono tracking-widest transition-colors ${stockFilter === opt.value
                                        ? 'bg-[#00F0FF] text-[#050505] font-bold'
                                        : 'text-[#F8FAFC]/40 hover:text-[#F8FAFC] hover:bg-[#1E293B]/30'
                                    }`}
                            >
                                {opt.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Results count */}
                <div className="flex items-center gap-2 mb-6">
                    <SlidersHorizontal className="w-3 h-3 text-[#F8FAFC]/20" />
                    <span className="text-[10px] font-mono text-[#F8FAFC]/30 tracking-widest">
                        {filtered.length} {t(language, 'productsPage', 'results')}
                        {selectedCategory && <span> — {selectedCategory.toUpperCase()}</span>}
                    </span>
                    {(selectedCategory || search || stockFilter !== 'all') && (
                        <button
                            onClick={() => { setSelectedCategory(''); setSearch(''); setStockFilter('all'); }}
                            className="text-[10px] font-mono text-[#00F0FF]/50 hover:text-[#00F0FF] ml-2"
                        >
                            {t(language, 'productsPage', 'clearFilters')}
                        </button>
                    )}
                </div>

                {/* Grid */}
                {loading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {[...Array(8)].map((_, i) => (
                            <div key={i} className="h-72 bg-[#0A0A0A] border border-[#1E293B] animate-pulse" />
                        ))}
                    </div>
                ) : filtered.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {filtered.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                ) : (
                    <div className="py-32 text-center">
                        <div className="text-4xl font-heading font-black text-[#1E293B] mb-3">{t(language, 'productsPage', 'noResults')}</div>
                        <p className="text-sm font-mono text-[#F8FAFC]/25">{t(language, 'productsPage', 'noResultsBody')}</p>
                    </div>
                )}
            </div>
        </div>
    );
}
