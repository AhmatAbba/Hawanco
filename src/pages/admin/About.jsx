import React from 'react';
import { Cpu, Shield, Zap, Award } from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';
import { t } from '@/lib/i18n';

export default function About() {
    const { language } = useLanguage();
    return (
        <div className="min-h-screen bg-[#050505] pt-24 pb-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-16">
                    <div className="text-[9px] font-mono text-[#00F0FF]/50 tracking-[0.3em] uppercase mb-2">{t(language, 'aboutPage', 'whoWeAre')}</div>
                    <h1 className="font-heading font-black leading-none tracking-[-0.05em] mb-6"
                        style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}>
                        {t(language, 'aboutPage', 'builtOn')}<br />
                        <span className="text-transparent" style={{ WebkitTextStroke: '1px rgba(248,250,252,0.3)' }}>{t(language, 'aboutPage', 'precision')}</span>
                        <br />
                        <span className="text-[#00F0FF]">{t(language, 'aboutPage', 'poweredBy')}</span>
                        <br />
                        <span className="text-[#F8FAFC]">{t(language, 'aboutPage', 'expertise')}</span>
                    </h1>
                    <p className="text-sm font-mono text-[#F8FAFC]/40 leading-relaxed max-w-2xl">
                        {t(language, 'aboutPage', 'body')}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-20">
                    {[
                        { icon: Cpu, title: t(language, 'aboutPage', 'technicalExpertise'), body: t(language, 'aboutPage', 'technicalExpertiseBody') },
                        { icon: Shield, title: t(language, 'aboutPage', 'qualityGuarantee'), body: t(language, 'aboutPage', 'qualityGuaranteeBody') },
                        { icon: Zap, title: t(language, 'aboutPage', 'fastFulfillment'), body: t(language, 'aboutPage', 'fastFulfillmentBody') },
                        { icon: Award, title: t(language, 'aboutPage', 'trustedSupplier'), body: t(language, 'aboutPage', 'trustedSupplierBody') },
                    ].map(({ icon: Icon, title, body }) => (
                        <div key={title} className="bg-[#0A0A0A] border border-[#1E293B] p-6 hover:border-[#00F0FF]/20 transition-colors">
                            <Icon className="w-5 h-5 text-[#00F0FF]/60 mb-4" />
                            <h3 className="font-heading font-bold text-lg mb-2">{title}</h3>
                            <p className="text-sm font-mono text-[#F8FAFC]/40 leading-relaxed">{body}</p>
                        </div>
                    ))}
                </div>

                <div className="border-t border-[#1E293B] pt-16">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
                        {[
                            { value: '500+', label: t(language, 'aboutPage', 'productsStocked') },
                            { value: '50+', label: t(language, 'aboutPage', 'productCategories') },
                            { value: '10+', label: t(language, 'aboutPage', 'yearsExperience') },
                            { value: '99%', label: t(language, 'aboutPage', 'satisfactionRate') },
                        ].map((stat) => (
                            <div key={stat.label}>
                                <div className="font-heading font-black text-4xl text-[#00F0FF] mb-1">{stat.value}</div>
                                <div className="text-[10px] font-mono text-[#F8FAFC]/30 tracking-widest uppercase">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
