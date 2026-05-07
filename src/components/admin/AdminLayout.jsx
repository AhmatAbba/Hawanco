import React, { useEffect, useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { Menu } from 'lucide-react';
import AdminSidebar from './AdminSidebar';
import AetherFlowBackground from '../ui/aether-flow-background';
import { Sheet, SheetContent } from '@/components/ui/sheet';
import AdminLanguageSwitcher from './AdminLanguageSwitcher';

export default function AdminLayout() {
    const navigate = useNavigate();
    const [mobileNavOpen, setMobileNavOpen] = useState(false);

    useEffect(() => {
        if (!sessionStorage.getItem('hawanco_admin')) {
            navigate('/admin');
        }
    }, []);

    return (
        <div className="min-h-screen bg-[#050505] flex relative">
            <AetherFlowBackground />
            <button
                type="button"
                onClick={() => setMobileNavOpen(true)}
                className="md:hidden fixed top-4 left-4 z-50 inline-flex h-11 w-11 items-center justify-center border border-[#1E293B] bg-[#030303]/95 text-[#F8FAFC] shadow-lg backdrop-blur"
                aria-label="Open admin menu"
            >
                <Menu className="h-5 w-5" />
            </button>
            <AdminLanguageSwitcher className="fixed top-4 right-4 z-50" />
            <Sheet open={mobileNavOpen} onOpenChange={setMobileNavOpen}>
                <SheetContent side="left" className="w-[18rem] border-[#1E293B] bg-[#030303] p-0 text-[#F8FAFC]">
                    <AdminSidebar mobile onNavigate={() => setMobileNavOpen(false)} />
                </SheetContent>
            </Sheet>
            <div className="relative z-10 flex w-full">
                <div className="hidden md:block">
                    <AdminSidebar />
                </div>
                <main className="flex-1 ml-0 md:ml-56 p-4 sm:p-8 overflow-auto">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}