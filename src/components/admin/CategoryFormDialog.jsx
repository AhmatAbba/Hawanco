import React, { useState, useEffect } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import {
    Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Loader2, Image as ImageIcon, X } from 'lucide-react';
import { toast } from 'sonner';

export default function CategoryFormDialog({ open, onClose, category }) {
    const queryClient = useQueryClient();
    const isEditing = !!category;

    const [form, setForm] = useState({ name: '', description: '', image: '', sort_order: 0 });
    const [uploading, setUploading] = useState(false);

    useEffect(() => {
        if (category) {
            setForm({
                name: category.name || '',
                description: category.description || '',
                image: category.image || '',
                sort_order: category.sort_order || 0,
            });
        } else {
            setForm({ name: '', description: '', image: '', sort_order: 0 });
        }
    }, [category, open]);

    const saveMutation = useMutation({
        mutationFn: async (data) => {
            const payload = { ...data, sort_order: parseInt(data.sort_order) || 0 };
            if (isEditing) return base44.entities.Category.update(category.id, payload);
            return base44.entities.Category.create(payload);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-categories'] });
            queryClient.invalidateQueries({ queryKey: ['categories'] });
            toast.success(isEditing ? 'Category updated' : 'Category created');
            onClose();
        },
    });

    const handleImageUpload = async (e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setUploading(true);
        try {
            const { file_url } = await base44.integrations.Core.UploadFile({ file });
            if (!file_url) {
                toast.error('Upload failed: No URL returned from server');
                setUploading(false);
                return;
            }
            setForm(prev => ({ ...prev, image: file_url }));
            toast.success('Image uploaded successfully');
        } catch (err) {
            toast.error(`Upload failed: ${err.message}`);
        } finally {
            setUploading(false);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.name) { toast.error('Category name is required'); return; }
        saveMutation.mutate(form);
    };

    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent className="max-w-md bg-card border-border/50">
                <DialogHeader>
                    <DialogTitle className="font-heading font-extrabold text-lg">
                        {isEditing ? 'Edit Category' : 'Add Category'}
                    </DialogTitle>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <Label className="font-mono text-xs text-muted-foreground mb-1.5 block">Name *</Label>
                        <Input value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                            placeholder="Category name" className="bg-background border-border/50 font-mono text-sm" />
                    </div>
                    <div>
                        <Label className="font-mono text-xs text-muted-foreground mb-1.5 block">Description</Label>
                        <Textarea value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))}
                            placeholder="Brief description" rows={2} className="bg-background border-border/50 font-mono text-sm" />
                    </div>
                    <div>
                        <Label className="font-mono text-xs text-muted-foreground mb-1.5 block">Sort Order</Label>
                        <Input type="number" value={form.sort_order} onChange={e => setForm(p => ({ ...p, sort_order: e.target.value }))}
                            className="bg-background border-border/50 font-mono text-sm w-24" />
                    </div>
                    <div>
                        <Label className="font-mono text-xs text-muted-foreground mb-2 block">Image</Label>
                        {form.image ? (
                            <div className="relative w-full h-32 rounded border border-border/50 overflow-hidden group">
                                <img src={form.image} alt="" className="w-full h-full object-cover" />
                                <button type="button" onClick={() => setForm(p => ({ ...p, image: '' }))}
                                    className="absolute top-2 right-2 w-6 h-6 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                    <X className="w-3 h-3" />
                                </button>
                            </div>
                        ) : (
                            <label className={`flex items-center justify-center gap-2 h-32 rounded border-2 border-dashed cursor-pointer transition-colors
                ${uploading ? 'border-primary/50 bg-primary/5' : 'border-border/50 hover:border-primary/30'}`}>
                                {uploading ? (
                                    <Loader2 className="w-5 h-5 text-primary animate-spin" />
                                ) : (
                                    <>
                                        <ImageIcon className="w-5 h-5 text-muted-foreground" />
                                        <span className="font-mono text-xs text-muted-foreground">Upload image</span>
                                    </>
                                )}
                                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" disabled={uploading} />
                            </label>
                        )}
                    </div>

                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={onClose} className="font-mono text-sm">Cancel</Button>
                        <Button type="submit" disabled={saveMutation.isPending}
                            className="font-mono text-sm bg-primary text-primary-foreground hover:bg-primary/90">
                            {saveMutation.isPending && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                            {isEditing ? 'Update' : 'Create'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}