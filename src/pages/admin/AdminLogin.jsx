import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function AdminLogin() {
    const navigate = useNavigate();
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (password === 'admin123') {
            sessionStorage.setItem('hawanco_admin', '1');
            navigate('/admin/dashboard');
            return;
        }
        setError('Invalid admin password');
    };

    return (
        <div className="min-h-screen bg-[#050505] flex items-center justify-center px-4">
            <div className="w-full max-w-sm bg-[#0A0A0A] border border-[#1E293B] p-6">
                <div className="flex items-center gap-2 mb-6">
                    <Lock className="w-4 h-4 text-[#00F0FF]" />
                    <h1 className="font-heading font-black text-xl tracking-[-0.03em]">ADMIN LOGIN</h1>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-[10px] font-mono text-[#F8FAFC]/40 tracking-widest mb-2">PASSWORD</label>
                        <Input
                            type="password"
                            value={password}
                            onChange={(e) => {
                                setPassword(e.target.value);
                                if (error) setError('');
                            }}
                            className="bg-[#050505] border-[#1E293B] text-[#F8FAFC]"
                        />
                    </div>
                    {error && <p className="text-xs font-mono text-red-400">{error}</p>}
                    <Button type="submit" className="w-full font-mono text-xs tracking-wider bg-[#00F0FF] text-[#050505] hover:bg-[#00F0FF]/90">
                        SIGN IN
                    </Button>
                </form>
            </div>
        </div>
    );
}
