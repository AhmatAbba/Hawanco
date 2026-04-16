import React from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ProductCard from '@/components/products/ProductCard';
import { Skeleton } from '@/components/ui/skeleton';

export default function FeaturedProducts() {
    const { data: products, isLoading } = useQuery({
        queryKey: ['featured-products'],
        queryFn: () => base44.entities.Product.filter({ featured: true }, '-created_date', 8),
        initialData: [],
    });

    // Fallback to latest products if none are featured
    const { data: latestProducts } = useQuery({
        queryKey: ['latest-products'],
        queryFn: () => base44.entities.Product.list('-created_date', 8),
        initialData: [],
        enabled: !isLoading && products.length === 0,
    });

    const displayProducts = products.length > 0 ? products : latestProducts;

    return (
        <section className="py-20 border-t border-border/30">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-end justify-between mb-10">
                    <div>
                        <span className="font-mono text-xs text-primary tracking-widest uppercase">
                            Featured
                        </span>
                        <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-foreground mt-1">
                            Latest Components
                        </h2>
                    </div>
                    <Button asChild variant="ghost" className="font-mono text-sm text-muted-foreground hover:text-primary">
                        <Link to="/products">
                            View All <ArrowRight className="w-4 h-4 ml-1" />
                        </Link>
                    </Button>
                </div>

                {isLoading ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {Array(4).fill(0).map((_, i) => (
                            <div key={i} className="space-y-3">
                                <Skeleton className="aspect-square rounded-lg" />
                                <Skeleton className="h-4 w-2/3" />
                                <Skeleton className="h-6 w-1/3" />
                            </div>
                        ))}
                    </div>
                ) : displayProducts.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {displayProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-16 border border-dashed border-border/50 rounded-lg">
                        <p className="font-mono text-sm text-muted-foreground">No products available yet.</p>
                    </div>
                )}
            </div>
        </section>
    );
}