import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import CategoryCard from '@/components/products/CategoryCard';
import { Skeleton } from '@/components/ui/skeleton';

export default function CategoriesSection() {
    const { data: categories, isLoading } = useQuery({
        queryKey: ['categories'],
        queryFn: () => base44.entities.Category.list('sort_order', 20),
        initialData: [],
    });

    if (!isLoading && categories.length === 0) return null;

    return (
        <section className="py-20 border-t border-border/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-10">
                    <span className="font-mono text-xs text-primary tracking-widest uppercase">
                        Categories
                    </span>
                    <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-foreground mt-1">
                        Browse by Category
                    </h2>
                </div>

                {isLoading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {Array(3).fill(0).map((_, i) => (
                            <Skeleton key={i} className="aspect-[4/3] rounded-lg" />
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {categories.map((cat) => (
                            <CategoryCard key={cat.id} category={cat} />
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}