import React, { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import {
    Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { X, Loader2, Image as ImageIcon, Plus, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

export default function ProductFormDialog({ open, onClose, product }) {
    const queryClient = useQueryClient();
    const isEditing = !!product;

    const { data: categories } = useQuery({
        queryKey: ['admin-categories'],
        queryFn: () => base44.entities.Category.list('sort_order', 100),
        initialData: [],
    });

    const [form, setForm] = useState({
        name: '', category: '', price: '', description: '', specs: '',
        brand: '', in_stock: true, stock_count: 0, featured: false, images: [],
    });
    const [uploading, setUploading] = useState(false);

    const [specsList, setSpecsList] = useState([]);

    useEffect(() => {
        if (product) {
            let parsedSpecs = [];
            if (product.specs) {
                try {
                    const parsed = JSON.parse(product.specs);
                    parsedSpecs = Object.entries(parsed).map(([key, value]) => ({ key, value }));
                } catch {
                    parsedSpecs = [{ key: 'Details', value: product.specs }];
                }
            }
            
            setForm({
                name: product.name || '',
                category: product.category || '',
                price: product.price || '',
                description: product.description || '',
                brand: product.brand || '',
                in_stock: product.in_stock !== false,
                stock_count: product.stock_count || 0,
                featured: product.featured || false,
                images: product.images || [],
            });
            setSpecsList(parsedSpecs);
        } else {
            setForm({
                name: '', category: '', price: '', description: '',
                brand: '', in_stock: true, stock_count: 0, featured: false, images: [],
            });
            setSpecsList([]);
        }
    }, [product, open]);

    const saveMutation = useMutation({
        mutationFn: async (data) => {
            const payload = { ...data, price: parseFloat(data.price) || 0, stock_count: parseInt(data.stock_count) || 0 };
            if (isEditing) {
                return base44.entities.Product.update(product.id, payload);
            }
            return base44.entities.Product.create(payload);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin-products'] });
            queryClient.invalidateQueries({ queryKey: ['featured-products'] });
            queryClient.invalidateQueries({ queryKey: ['all-products'] });
            queryClient.invalidateQueries({ queryKey: ['latest-products'] });
            toast.success(isEditing ? 'Product updated' : 'Product created');
            onClose();
        },
    });

    const handleImageUpload = async (e) => {
        const files = Array.from(e.target.files);
        if (files.length === 0) return;
        setUploading(true);
        try {
            const urls = [];
            for (const file of files) {
                try {
                    const { file_url } = await base44.integrations.Core.UploadFile({ file });
                    if (!file_url) {
                        toast.error(`Upload failed for ${file.name}: No URL returned`);
                        continue;
                    }
                    urls.push(file_url);
                } catch (err) {
                    toast.error(`Failed to upload ${file.name}: ${err.message}`);
                }
            }
            if (urls.length > 0) {
                setForm(prev => ({ ...prev, images: [...prev.images, ...urls] }));
                toast.success(`${urls.length} image(s) uploaded successfully`);
            }
        } catch (err) {
            toast.error(`Upload error: ${err.message}`);
        } finally {
            setUploading(false);
        }
    };

    const removeImage = (index) => {
        setForm(prev => ({ ...prev, images: prev.images.filter((_, i) => i !== index) }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!form.name || !form.category || !form.price) {
            toast.error('Please fill in name, category, and price');
            return;
        }

        const specsObject = {};
        specsList.forEach(({ key, value }) => {
            if (key.trim() && value.trim()) {
                specsObject[key.trim()] = value.trim();
            }
        });

        saveMutation.mutate({
            ...form,
            specs: JSON.stringify(specsObject)
        });
    };

    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-card border-border/50">
                <DialogHeader>
                    <DialogTitle className="font-heading font-extrabold text-lg">
                        {isEditing ? 'Edit Product' : 'Add New Product'}
                    </DialogTitle>
                </DialogHeader>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <Label className="font-mono text-xs text-muted-foreground mb-1.5 block">Name *</Label>
                            <Input value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                                placeholder="Product name" className="bg-background border-border/50 font-mono text-sm" />
                        </div>
                        <div>
                            <Label className="font-mono text-xs text-muted-foreground mb-1.5 block">Category *</Label>
                            <Select value={form.category} onValueChange={v => setForm(p => ({ ...p, category: v }))}>
                                <SelectTrigger className="bg-background border-border/50 font-mono text-sm">
                                    <SelectValue placeholder="Select category" />
                                </SelectTrigger>
                                <SelectContent>
                                    {categories.map(c => (
                                        <SelectItem key={c.id} value={c.name} className="font-mono text-sm">{c.name}</SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </div>
                        <div>
                            <Label className="font-mono text-xs text-muted-foreground mb-1.5 block">Price *</Label>
                            <Input type="number" step="0.01" value={form.price}
                                onChange={e => setForm(p => ({ ...p, price: e.target.value }))}
                                placeholder="0.00" className="bg-background border-border/50 font-mono text-sm" />
                        </div>
                        <div>
                            <Label className="font-mono text-xs text-muted-foreground mb-1.5 block">Brand</Label>
                            <Input value={form.brand} onChange={e => setForm(p => ({ ...p, brand: e.target.value }))}
                                placeholder="Brand name" className="bg-background border-border/50 font-mono text-sm" />
                        </div>
                        <div>
                            <Label className="font-mono text-xs text-muted-foreground mb-1.5 block">Stock Count</Label>
                            <Input type="number" value={form.stock_count}
                                onChange={e => setForm(p => ({ ...p, stock_count: e.target.value }))}
                                className="bg-background border-border/50 font-mono text-sm" />
                        </div>
                    </div>

                    <div>
                        <Label className="font-mono text-xs text-muted-foreground mb-1.5 block">Description</Label>
                        <Textarea value={form.description}
                            onChange={e => setForm(p => ({ ...p, description: e.target.value }))}
                            placeholder="Product description..." rows={3}
                            className="bg-background border-border/50 font-mono text-sm" />
                    </div>

                    <div>
                        <Label className="font-mono text-xs text-muted-foreground mb-1.5 block">
                            Specifications
                        </Label>
                        <div className="space-y-2">
                            {specsList.map((spec, index) => (
                                <div key={index} className="flex items-center gap-2">
                                    <Input 
                                        placeholder="e.g. Voltage" 
                                        value={spec.key} 
                                        onChange={(e) => {
                                            const newList = [...specsList];
                                            newList[index].key = e.target.value;
                                            setSpecsList(newList);
                                        }}
                                        className="bg-background border-border/50 font-mono text-sm flex-1" 
                                    />
                                    <Input 
                                        placeholder="e.g. 5V" 
                                        value={spec.value} 
                                        onChange={(e) => {
                                            const newList = [...specsList];
                                            newList[index].value = e.target.value;
                                            setSpecsList(newList);
                                        }}
                                        className="bg-background border-border/50 font-mono text-sm flex-1" 
                                    />
                                    <Button 
                                        type="button" 
                                        variant="ghost" 
                                        size="icon"
                                        onClick={() => setSpecsList(specsList.filter((_, i) => i !== index))}
                                        className="shrink-0 text-muted-foreground hover:text-destructive"
                                    >
                                        <Trash2 className="w-4 h-4" />
                                    </Button>
                                </div>
                            ))}
                            <Button 
                                type="button" 
                                variant="outline" 
                                size="sm" 
                                onClick={() => setSpecsList([...specsList, { key: '', value: '' }])}
                                className="font-mono text-xs text-muted-foreground border-dashed w-full mt-2"
                            >
                                <Plus className="w-3.5 h-3.5 mr-1" /> Add Specification
                            </Button>
                        </div>
                    </div>

                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2">
                            <Switch checked={form.in_stock} onCheckedChange={v => setForm(p => ({ ...p, in_stock: v }))} />
                            <Label className="font-mono text-xs text-muted-foreground">In Stock</Label>
                        </div>
                        <div className="flex items-center gap-2">
                            <Switch checked={form.featured} onCheckedChange={v => setForm(p => ({ ...p, featured: v }))} />
                            <Label className="font-mono text-xs text-muted-foreground">Featured</Label>
                        </div>
                    </div>

                    {/* Image upload */}
                    <div>
                        <Label className="font-mono text-xs text-muted-foreground mb-2 block">Product Images</Label>
                        <div className="flex flex-wrap gap-3">
                            {form.images.map((img, i) => (
                                <div key={i} className="relative w-20 h-20 rounded border border-border/50 overflow-hidden group">
                                    <img src={img} alt="" className="w-full h-full object-cover" />
                                    <button type="button" onClick={() => removeImage(i)}
                                        className="absolute top-1 right-1 w-5 h-5 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                        <X className="w-3 h-3" />
                                    </button>
                                </div>
                            ))}
                            <label className={`w-20 h-20 rounded border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-colors
                ${uploading ? 'border-primary/50 bg-primary/5' : 'border-border/50 hover:border-primary/30 hover:bg-muted/20'}`}>
                                {uploading ? (
                                    <Loader2 className="w-5 h-5 text-primary animate-spin" />
                                ) : (
                                    <>
                                        <ImageIcon className="w-5 h-5 text-muted-foreground mb-0.5" />
                                        <span className="font-mono text-[9px] text-muted-foreground">Upload</span>
                                    </>
                                )}
                                <input type="file" accept="image/*" multiple onChange={handleImageUpload}
                                    className="hidden" disabled={uploading} />
                            </label>
                        </div>
                    </div>

                    <DialogFooter>
                        <Button type="button" variant="outline" onClick={onClose} className="font-mono text-sm">
                            Cancel
                        </Button>
                        <Button type="submit" disabled={saveMutation.isPending}
                            className="font-mono text-sm bg-primary text-primary-foreground hover:bg-primary/90">
                            {saveMutation.isPending && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                            {isEditing ? 'Update Product' : 'Add Product'}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
