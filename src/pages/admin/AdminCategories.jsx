import React, { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import CategoryFormDialog from '@/components/admin/CategoryFormDialog';
import { useLanguage } from '@/lib/LanguageContext';
import { t } from '@/lib/i18n';

export default function AdminCategories() {
    const queryClient = useQueryClient();
    const [open, setOpen] = useState(false);
    const [editingCategory, setEditingCategory] = useState(null);
    const { language } = useLanguage();

    const { data: categories = [] } = useQuery({
        queryKey: ['admin-categories'],
        queryFn: () => base44.entities.Category.list('sort_order', 100),
    });

    const deleteMutation = useMutation({
        mutationFn: (id) => base44.entities.Category.delete(id),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ['admin-categories'] }),
    });

    const openCreate = () => {
        setEditingCategory(null);
        setOpen(true);
    };

    const openEdit = (category) => {
        setEditingCategory(category);
        setOpen(true);
    };

    return (
        <div className="space-y-5">
            <div className="flex items-center justify-between">
                <h1 className="font-heading font-black text-3xl tracking-[-0.04em]">{t(language, 'admin', 'categoriesTitle')}</h1>
                <Button onClick={openCreate} className="font-mono text-xs bg-[#00F0FF] text-[#050505] hover:bg-[#00F0FF]/90">
                    <Plus className="w-4 h-4" /> {t(language, 'admin', 'addCategory')}
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                {categories.map((category) => (
                    <div key={category.id} className="bg-[#0A0A0A] border border-[#1E293B] p-4">
                        <div className="flex items-start justify-between mb-2">
                            <h3 className="font-heading font-bold text-lg">{category.name}</h3>
                            <div className="flex gap-1.5">
                                <Button variant="outline" size="sm" className="border-[#1E293B]" onClick={() => openEdit(category)}>
                                    <Pencil className="w-3.5 h-3.5" />
                                </Button>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    className="border-[#1E293B] text-red-400 hover:text-red-300"
                                    onClick={() => deleteMutation.mutate(category.id)}
                                >
                                    <Trash2 className="w-3.5 h-3.5" />
                                </Button>
                            </div>
                        </div>
                        <p className="text-xs font-mono text-[#F8FAFC]/45 mb-3">{category.description || 'No description'}</p>
                        {category.image && (
                            <img src={category.image} alt={category.name} className="w-full h-28 object-cover border border-[#1E293B]" />
                        )}
                    </div>
                ))}
                {categories.length === 0 && (
                    <div className="col-span-full text-center py-12 text-[#F8FAFC]/30 font-mono text-xs">
                        {t(language, 'admin', 'noCategories')}
                    </div>
                )}
            </div>

            <CategoryFormDialog
                open={open}
                category={editingCategory}
                onClose={() => {
                    setOpen(false);
                    setEditingCategory(null);
                }}
            />
        </div>
    );
}
