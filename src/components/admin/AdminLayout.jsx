import React, { useEffect } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import AdminSidebar from './AdminSidebar';
import AetherFlowBackground from '../ui/aether-flow-background';

export default function AdminLayout() {
    const navigate = useNavigate();

    useEffect(() => {
        if (!sessionStorage.getItem('hawanco_admin')) {
            navigate('/admin');
        }
    }, []);

    return (
        <div className="min-h-screen bg-[#050505] flex relative">
            <AetherFlowBackground />
            <div className="relative z-10 flex w-full">
                <AdminSidebar />
                <main className="flex-1 ml-56 p-8 overflow-auto">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}