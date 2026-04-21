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
        <div className="min-h-screen bg-white pt-20 pb-20">
            <div className="max-w-[980px] mx-auto px-4 sm:px-6">
                <div className="mb-12 pt-8 text-center">
                    <h1 className="font-semibold text-[40px] text-[#1d1d1f] leading-[1.1]" style={{ letterSpacing: '-0.28px' }}>
                        {t(language, 'contactPage', 'contactUs')}
                    </h1>
                    <p className="text-[17px] text-[#1d1d1f]/50 mt-3" style={{ letterSpacing: '-0.374px' }}>
                        {t(language, 'contactPage', 'getInTouch')}
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Contact Info */}
                    <div className="space-y-4">
                        {[
                            { icon: Mail, label: t(language, 'contactPage', 'email'), value: 'info@hawanco.com' },
                            { icon: Phone, label: t(language, 'contactPage', 'phone'), value: '+1 (555) 000-0000' },
                            { icon: MapPin, label: t(language, 'contactPage', 'location'), value: 'Electronics District, Tech City' },
                        ].map(({ icon: Icon, label, value }) => (
                            <div key={label} className="flex items-start gap-4 p-5 bg-[#f5f5f7] rounded-xl">
                                <div className="w-10 h-10 rounded-full bg-[#0071e3]/10 flex items-center justify-center shrink-0">
                                    <Icon className="w-4 h-4 text-[#0071e3]" />
                                </div>
                                <div>
                                    <div className="text-xs text-[#1d1d1f]/40 mb-0.5" style={{ letterSpacing: '-0.12px' }}>{label}</div>
                                    <div className="text-sm font-medium text-[#1d1d1f]" style={{ letterSpacing: '-0.224px' }}>{value}</div>
                                </div>
                            </div>
                        ))}

                        <div className="p-5 bg-[#f5f5f7] rounded-xl">
                            <div className="text-xs text-[#1d1d1f]/40 mb-3" style={{ letterSpacing: '-0.12px' }}>{t(language, 'contactPage', 'businessHours')}</div>
                            <div className="space-y-2 text-sm" style={{ letterSpacing: '-0.224px' }}>
                                <div className="flex justify-between"><span className="text-[#1d1d1f]/50">{t(language, 'contactPage', 'monFri')}</span><span className="text-[#1d1d1f]">08:00 - 18:00</span></div>
                                <div className="flex justify-between"><span className="text-[#1d1d1f]/50">{t(language, 'contactPage', 'saturday')}</span><span className="text-[#1d1d1f]">09:00 - 14:00</span></div>
                                <div className="flex justify-between"><span className="text-[#1d1d1f]/50">{t(language, 'contactPage', 'sunday')}</span><span className="text-[#1d1d1f]/30">{t(language, 'contactPage', 'closed')}</span></div>
                            </div>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="lg:col-span-2 bg-[#f5f5f7] rounded-2xl p-8">
                        {sent ? (
                            <div className="h-full flex flex-col items-center justify-center py-16 text-center">
                                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
                                    <CheckCircle className="w-8 h-8 text-green-500" />
                                </div>
                                <h3 className="font-semibold text-xl text-[#1d1d1f] mb-2" style={{ letterSpacing: '-0.374px' }}>{t(language, 'contactPage', 'messageSent')}</h3>
                                <p className="text-sm text-[#1d1d1f]/50" style={{ letterSpacing: '-0.224px' }}>{t(language, 'contactPage', 'messageSentBody')}</p>
                                <button onClick={() => { setSent(false); setForm({ name: '', email: '', subject: '', message: '' }); }}
                                    className="mt-6 text-sm text-[#0066cc] hover:underline">
                                    {t(language, 'contactPage', 'sendAnother')}
                                </button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div className="text-sm font-semibold text-[#1d1d1f] mb-4" style={{ letterSpacing: '-0.224px' }}>{t(language, 'contactPage', 'sendMessageTitle')}</div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {[
                                        { key: 'name', label: t(language, 'contactPage', 'fullName'), type: 'text' },
                                        { key: 'email', label: t(language, 'contactPage', 'emailAddress'), type: 'email' },
                                    ].map(({ key, label, type }) => (
                                        <div key={key}>
                                            <label className="block text-xs text-[#1d1d1f]/40 mb-1.5" style={{ letterSpacing: '-0.12px' }}>{label}</label>
                                            <input
                                                type={type}
                                                value={form[key]}
                                                onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                                                required
                                                className="w-full px-4 py-3 bg-white border border-[#d2d2d7] rounded-lg text-sm text-[#1d1d1f] focus:outline-none focus:ring-2 focus:ring-[#0071e3] focus:border-transparent transition-all"
                                                style={{ letterSpacing: '-0.224px' }}
                                            />
                                        </div>
                                    ))}
                                </div>
                                <div>
                                    <label className="block text-xs text-[#1d1d1f]/40 mb-1.5" style={{ letterSpacing: '-0.12px' }}>{t(language, 'contactPage', 'subject')}</label>
                                    <input
                                        type="text"
                                        value={form.subject}
                                        onChange={(e) => setForm({ ...form, subject: e.target.value })}
                                        required
                                        className="w-full px-4 py-3 bg-white border border-[#d2d2d7] rounded-lg text-sm text-[#1d1d1f] focus:outline-none focus:ring-2 focus:ring-[#0071e3] focus:border-transparent transition-all"
                                        style={{ letterSpacing: '-0.224px' }}
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs text-[#1d1d1f]/40 mb-1.5" style={{ letterSpacing: '-0.12px' }}>{t(language, 'contactPage', 'message')}</label>
                                    <textarea
                                        rows={5}
                                        value={form.message}
                                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                                        required
                                        className="w-full px-4 py-3 bg-white border border-[#d2d2d7] rounded-lg text-sm text-[#1d1d1f] focus:outline-none focus:ring-2 focus:ring-[#0071e3] focus:border-transparent transition-all resize-none"
                                        style={{ letterSpacing: '-0.224px' }}
                                    />
                                </div>
                                <button
                                    type="submit"
                                    className="inline-flex items-center gap-2 px-8 py-3 bg-[#0071e3] text-white text-[17px] rounded-pill hover:bg-[#0077ED] transition-colors"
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
