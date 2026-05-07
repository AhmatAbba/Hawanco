import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/lib/LanguageContext';
import { t } from '@/lib/i18n';
import AdminLanguageSwitcher from '@/components/admin/AdminLanguageSwitcher';

export default function AdminLogin() {
    const navigate = useNavigate();
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { language } = useLanguage();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (password === 'admin123') {
            sessionStorage.setItem('hawanco_admin', '1');
            navigate('/admin/dashboard');
            return;
        }
        setError(t(language, 'admin', 'invalidPassword'));
    };

    return (
        <div className="min-h-screen bg-[#050505] flex items-center justify-center px-4">
            <AdminLanguageSwitcher className="absolute top-4 right-4" />
            <div className="w-full max-w-sm bg-[#0A0A0A] border border-[#1E293B] p-6">
                <div className="flex items-center gap-2 mb-6">
                    <Lock className="w-4 h-4 text-[#00F0FF]" />
                    <h1 className="font-heading font-black text-xl tracking-[-0.03em]">{t(language, 'admin', 'loginTitle')}</h1>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-[10px] font-mono text-[#F8FAFC]/40 tracking-widest mb-2">{t(language, 'admin', 'passwordLabel')}</label>
                        <Input
                            type="password"
                            value={password}
                            onChange={(e) => {
                                setPassword(e.target.value);
                                if (error) setError('');
                            }}
                            placeholder={t(language, 'admin', 'passwordPlaceholder')}
                            className="bg-[#050505] border-[#1E293B] text-[#F8FAFC]"
                        />
                    </div>
                    {error && <p className="text-xs font-mono text-red-400">{error}</p>}
                    <Button type="submit" className="w-full font-mono text-xs tracking-wider bg-[#00F0FF] text-[#050505] hover:bg-[#00F0FF]/90">
                        {t(language, 'admin', 'signIn')}
                    </Button>
                </form>
            </div>
        </div>
    );
}
