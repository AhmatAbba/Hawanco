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
        <div className="min-h-screen bg-white pt-20 pb-20">
            <div className="max-w-[980px] mx-auto px-4 sm:px-6">
                {/* Header */}
                <div className="mb-10 pt-8 text-center">
                    <h1 className="font-semibold text-[40px] text-[#1d1d1f] leading-[1.1]" style={{ letterSpacing: '-0.28px' }}>
                        {t(language, 'productsPage', 'allProducts')}
                    </h1>
                    <p className="text-[17px] text-[#1d1d1f]/50 mt-3" style={{ letterSpacing: '-0.374px' }}>
                        {t(language, 'productsPage', 'catalog')}
                    </p>
                </div>

                {/* Filters */}
                <div className="flex flex-col sm:flex-row gap-3 mb-8">
                    {/* Search */}
                    <div className="relative flex-1">
                        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#1d1d1f]/30" />
                        <input
                            type="text"
                            placeholder={t(language, 'productsPage', 'searchPlaceholder')}
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 bg-[#fafafc] border-[3px] border-[rgba(0,0,0,0.04)] rounded-xl text-sm text-[#1d1d1f] placeholder-[#1d1d1f]/30 focus:outline-none focus:ring-2 focus:ring-[#0071e3] transition-all"
                            style={{ letterSpacing: '-0.224px' }}
                        />
                        {search && (
                            <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#1d1d1f]/30 hover:text-[#1d1d1f]">
                                <X className="w-3.5 h-3.5" />
                            </button>
                        )}
                    </div>

                    {/* Category filter */}
                    <select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="px-4 py-2.5 bg-[#fafafc] border-[3px] border-[rgba(0,0,0,0.04)] rounded-xl text-sm text-[#1d1d1f] focus:outline-none focus:ring-2 focus:ring-[#0071e3] transition-all appearance-none cursor-pointer"
                        style={{ letterSpacing: '-0.224px' }}
                    >
                        <option value="">{t(language, 'productsPage', 'allCategories')}</option>
                        {categories.map((cat) => (
                            <option key={cat.id} value={cat.name}>{cat.name}</option>
                        ))}
                    </select>

                    {/* Stock filter */}
                    <div className="flex bg-[#fafafc] border-[3px] border-[rgba(0,0,0,0.04)] rounded-xl overflow-hidden">
                        {[
                            { value: 'all', label: t(language, 'productsPage', 'all') },
                            { value: 'in_stock', label: t(language, 'productsPage', 'inStock') },
                            { value: 'out_stock', label: t(language, 'productsPage', 'outOfStock') },
                        ].map((opt) => (
                            <button
                                key={opt.value}
                                onClick={() => setStockFilter(opt.value)}
                                className={`px-4 py-2.5 text-xs font-medium transition-colors ${stockFilter === opt.value
                                        ? 'bg-[#0071e3] text-white'
                                        : 'text-[#1d1d1f]/50 hover:text-[#1d1d1f] hover:bg-black/5'
                                    }`}
                                style={{ letterSpacing: '-0.12px' }}
                            >
                                {opt.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Results count */}
                <div className="flex items-center gap-2 mb-6">
                    <SlidersHorizontal className="w-3.5 h-3.5 text-[#1d1d1f]/20" />
                    <span className="text-xs text-[#1d1d1f]/40" style={{ letterSpacing: '-0.12px' }}>
                        {filtered.length} {t(language, 'productsPage', 'results')}
                        {selectedCategory && <span> — {selectedCategory}</span>}
                    </span>
                    {(selectedCategory || search || stockFilter !== 'all') && (
                        <button
                            onClick={() => { setSelectedCategory(''); setSearch(''); setStockFilter('all'); }}
                            className="text-xs text-[#0066cc] hover:underline ml-2"
                        >
                            {t(language, 'productsPage', 'clearFilters')}
                        </button>
                    )}
                </div>

                {/* Grid */}
                {loading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {[...Array(8)].map((_, i) => (
                            <div key={i} className="h-72 bg-[#f5f5f7] rounded-xl animate-pulse" />
                        ))}
                    </div>
                ) : filtered.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {filtered.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                ) : (
                    <div className="py-32 text-center">
                        <div className="text-4xl font-semibold text-[#1d1d1f]/10 mb-3" style={{ letterSpacing: '-0.28px' }}>{t(language, 'productsPage', 'noResults')}</div>
                        <p className="text-sm text-[#1d1d1f]/40" style={{ letterSpacing: '-0.224px' }}>{t(language, 'productsPage', 'noResultsBody')}</p>
                    </div>
                )}
            </div>
        </div>
    );
}
