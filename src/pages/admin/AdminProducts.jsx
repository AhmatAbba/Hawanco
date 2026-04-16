import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, Pencil, Trash2, Search } from 'lucide-react';

export default function AdminProducts() {
    const queryClient = useQueryClient();
    const [search, setSearch] = useState('');
    const { data: products = [] } = useQuery({
        queryKey: ['admin-products'],
        queryFn: () => base44.entities.Product.list('-created_date', 200),
    });

    const deleteMutation = useMutation({
        mutationFn: (id) => base44.entities.Product.delete(id),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin-products'] }),
    });

    const filtered = products.filter((p) =>
        !search ||
        p.name?.toLowerCase().includes(search.toLowerCase()) ||
        p.category?.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="space-y-5">
            <div className="flex items-center justify-between">
                <h1 className="font-heading font-black text-3xl tracking-[-0.04em]">PRODUCTS</h1>
                <Link to="/admin/products/new">
                    <Button className="font-mono text-xs bg-[#00F0FF] text-[#050505] hover:bg-[#00F0FF]/90">
                        <Plus className="w-4 h-4" /> ADD PRODUCT
                    </Button>
                </Link>
            </div>

            <div className="relative max-w-sm">
                <Search className="w-4 h-4 text-[#F8FAFC]/30 absolute left-3 top-1/2 -translate-y-1/2" />
                <Input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search products..."
                    className="pl-10 bg-[#0A0A0A] border-[#1E293B]"
                />
            </div>

            <div className="border border-[#1E293B] overflow-x-auto">
                <table className="w-full text-sm">
                    <thead className="bg-[#0A0A0A]">
                        <tr className="text-left">
                            <th className="p-3 font-mono text-[10px] text-[#F8FAFC]/50 tracking-widest">NAME</th>
                            <th className="p-3 font-mono text-[10px] text-[#F8FAFC]/50 tracking-widest">CATEGORY</th>
                            <th className="p-3 font-mono text-[10px] text-[#F8FAFC]/50 tracking-widest">PRICE</th>
                            <th className="p-3 font-mono text-[10px] text-[#F8FAFC]/50 tracking-widest">STOCK</th>
                            <th className="p-3 font-mono text-[10px] text-[#F8FAFC]/50 tracking-widest">ACTIONS</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filtered.map((product) => (
                            <tr key={product.id} className="border-t border-[#1E293B]">
                                <td className="p-3">{product.name}</td>
                                <td className="p-3 text-[#F8FAFC]/70">{product.category}</td>
                                <td className="p-3">${product.price?.toFixed?.(2) ?? product.price}</td>
                                <td className="p-3 text-[#F8FAFC]/70">{product.in_stock ? 'In stock' : 'Out of stock'}</td>
                                <td className="p-3">
                                    <div className="flex gap-2">
                                        <Link to={`/admin/products/edit/${product.id}`}>
                                            <Button variant="outline" size="sm" className="border-[#1E293B]">
                                                <Pencil className="w-3.5 h-3.5" />
                                            </Button>
                                        </Link>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            className="border-[#1E293B] text-red-400 hover:text-red-300"
                                            onClick={() => deleteMutation.mutate(product.id)}
                                        >
                                            <Trash2 className="w-3.5 h-3.5" />
                                        </Button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                        {filtered.length === 0 && (
                            <tr>
                                <td colSpan={5} className="p-8 text-center text-[#F8FAFC]/30 font-mono text-xs">
                                    No products found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
