import React from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import ProductFormDialog from '@/components/admin/ProductFormDialog';

export default function AdminProductForm() {
    const navigate = useNavigate();
    const { id } = useParams();
    const isEdit = Boolean(id);

    const { data: product } = useQuery({
        queryKey: ['admin-product', id],
        queryFn: async () => {
            const results = await base44.entities.Product.filter({ id });
            return results[0] || null;
        },
        enabled: isEdit,
    });

    return (
        <div className="space-y-4">
            <Link to="/admin/products" className="inline-flex items-center gap-2 text-xs font-mono text-[#F8FAFC]/50 hover:text-[#F8FAFC]">
                <ArrowLeft className="w-3.5 h-3.5" /> BACK TO PRODUCTS
            </Link>
            <h1 className="font-heading font-black text-3xl tracking-[-0.04em]">
                {isEdit ? 'EDIT PRODUCT' : 'NEW PRODUCT'}
            </h1>
            <ProductFormDialog
                open
                product={isEdit ? product : null}
                onClose={() => navigate('/admin/products')}
            />
        </div>
    );
}
