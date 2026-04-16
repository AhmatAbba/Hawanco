import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, Cpu } from 'lucide-react';

export default function CategoryCard({ category }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
        >
            <Link
                to={`/products?category=${encodeURIComponent(category.name)}`}
                className="group block relative overflow-hidden rounded-lg border border-border/50 hover:border-primary/30 transition-all duration-500 aspect-[4/3]"
            >
                {category.image ? (
                    <img
                        src={category.image}
                        alt={category.name}
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                ) : (
                    <div className="absolute inset-0 bg-muted/20 flex items-center justify-center">
                        <Cpu className="w-12 h-12 text-muted-foreground/20" />
                    </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-4">
                    <h3 className="font-heading font-bold text-lg text-foreground mb-1">{category.name}</h3>
                    {category.description && (
                        <p className="font-mono text-xs text-muted-foreground line-clamp-1">{category.description}</p>
                    )}
                    <div className="flex items-center gap-1 mt-2 text-primary font-mono text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                        Browse <ChevronRight className="w-3 h-3" />
                    </div>
                </div>
            </Link>
        </motion.div>
    );
}