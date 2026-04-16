import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';
import { t } from '@/lib/i18n';

export default function Contact() {
    const { language } = useLanguage();
    const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
    const [sent, setSent] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSent(true);
    };

    return (
        <div className="min-h-screen bg-[#050505] pt-24 pb-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-12">
                    <div className="text-[9px] font-mono text-[#00F0FF]/50 tracking-[0.3em] uppercase mb-2">{t(language, 'contactPage', 'getInTouch')}</div>
                    <h1 className="font-heading font-black text-4xl tracking-[-0.04em]">{t(language, 'contactPage', 'contactUs')}</h1>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Contact Info */}
                    <div className="space-y-4">
                        {[
                            { icon: Mail, label: t(language, 'contactPage', 'email'), value: 'info@hawanco.com' },
                            { icon: Phone, label: t(language, 'contactPage', 'phone'), value: '+1 (555) 000-0000' },
                            { icon: MapPin, label: t(language, 'contactPage', 'location'), value: 'Electronics District, Tech City' },
                        ].map(({ icon: Icon, label, value }) => (
                            <div key={label} className="flex items-start gap-4 p-5 bg-[#0A0A0A] border border-[#1E293B] hover:border-[#00F0FF]/20 transition-colors">
                                <Icon className="w-4 h-4 text-[#00F0FF]/60 shrink-0 mt-0.5" />
                                <div>
                                    <div className="text-[9px] font-mono text-[#F8FAFC]/30 tracking-widest uppercase mb-0.5">{label}</div>
                                    <div className="text-sm font-mono text-[#F8FAFC]/70">{value}</div>
                                </div>
                            </div>
                        ))}

                        <div className="p-5 bg-[#0A0A0A] border border-[#1E293B]">
                            <div className="text-[9px] font-mono text-[#F8FAFC]/30 tracking-widest uppercase mb-2">{t(language, 'contactPage', 'businessHours')}</div>
                            <div className="space-y-1 text-xs font-mono text-[#F8FAFC]/50">
                                <div className="flex justify-between"><span>{t(language, 'contactPage', 'monFri')}</span><span className="text-[#F8FAFC]/70">08:00 - 18:00</span></div>
                                <div className="flex justify-between"><span>{t(language, 'contactPage', 'saturday')}</span><span className="text-[#F8FAFC]/70">09:00 - 14:00</span></div>
                                <div className="flex justify-between"><span>{t(language, 'contactPage', 'sunday')}</span><span className="text-[#F8FAFC]/30">{t(language, 'contactPage', 'closed')}</span></div>
                            </div>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="lg:col-span-2 bg-[#0A0A0A] border border-[#1E293B] p-8">
                        {sent ? (
                            <div className="h-full flex flex-col items-center justify-center py-16 text-center">
                                <CheckCircle className="w-10 h-10 text-[#00F0FF] mb-4" />
                                <h3 className="font-heading font-black text-xl mb-2">{t(language, 'contactPage', 'messageSent')}</h3>
                                <p className="text-sm font-mono text-[#F8FAFC]/40">{t(language, 'contactPage', 'messageSentBody')}</p>
                                <button onClick={() => { setSent(false); setForm({ name: '', email: '', subject: '', message: '' }); }}
                                    className="mt-6 text-xs font-mono text-[#00F0FF] hover:underline">
                                    {t(language, 'contactPage', 'sendAnother')}
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="text-[9px] font-mono text-[#F8FAFC]/30 tracking-[0.2em] uppercase mb-6">{t(language, 'contactPage', 'sendMessageTitle')}</div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {[
                                        { key: 'name', label: t(language, 'contactPage', 'fullName'), type: 'text' },
                                        { key: 'email', label: t(language, 'contactPage', 'emailAddress'), type: 'email' },
                                    ].map(({ key, label, type }) => (
                                        <div key={key}>
                                            <label className="block text-[9px] font-mono text-[#F8FAFC]/30 tracking-widest uppercase mb-1.5">{label}</label>
                                            <input
                                                type={type}
                                                value={form[key]}
                                                onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                                                required
                                                className="w-full px-3 py-2.5 bg-[#050505] border border-[#1E293B] text-sm font-mono text-[#F8FAFC] focus:outline-none focus:border-[#00F0FF]/40 transition-colors"
                                            />
                                        </div>
                                    ))}
                                </div>
                                <div>
                                    <label className="block text-[9px] font-mono text-[#F8FAFC]/30 tracking-widest uppercase mb-1.5">{t(language, 'contactPage', 'subject')}</label>
                                    <input
                                        type="text"
                                        value={form.subject}
                                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                                        required
                                        className="w-full px-3 py-2.5 bg-[#050505] border border-[#1E293B] text-sm font-mono text-[#F8FAFC] focus:outline-none focus:border-[#00F0FF]/40 transition-colors"
                                    />
                                </div>
                                <div>
                                    <label className="block text-[9px] font-mono text-[#F8FAFC]/30 tracking-widest uppercase mb-1.5">{t(language, 'contactPage', 'message')}</label>
                                    <textarea
                                        rows={5}
                                        value={form.message}
                                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                                        required
                                        className="w-full px-3 py-2.5 bg-[#050505] border border-[#1E293B] text-sm font-mono text-[#F8FAFC] focus:outline-none focus:border-[#00F0FF]/40 transition-colors resize-none"
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="flex items-center gap-2 px-6 py-3 bg-[#00F0FF] text-[#050505] font-mono text-sm font-bold tracking-wide hover:bg-[#00F0FF]/90 transition-colors"
                                >
                                    <Send className="w-4 h-4" />
                                    {t(language, 'contactPage', 'sendMessage')}
                                </button>
                            </form>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
