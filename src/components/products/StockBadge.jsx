import React from 'react';

export default function StockBadge({ inStock, stockCount }) {
    if (!inStock || stockCount <= 0) {
        return (
            <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-destructive" />
                <span className="font-mono text-xs text-destructive">Out of Stock</span>
            </div>
        );
    }

    return (
        <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-primary glow-pulse" />
            <span className="font-mono text-xs text-primary">
                {stockCount > 10 ? 'In Stock' : `${stockCount} left`}
            </span>
        </div>
    );
}