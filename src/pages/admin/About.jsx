import React from 'react';
import { Cpu, Shield, Zap, Award } from 'lucide-react';
import { useLanguage } from '@/lib/LanguageContext';
import { t } from '@/lib/i18n';

export default function About() {
    const { language } = useLanguage();
    return (
        <div>
            {/* Hero — dark section */}
            <section className="section-dark pt-32 pb-24">
                <div className="max-w-[980px] mx-auto px-4 sm:px-6 text-center">
                    <h1 className="font-semibold leading-[1.07] mb-6"
                        style={{ fontSize: 'clamp(2.5rem, 6vw, 56px)', letterSpacing: '-0.28px' }}>
                        <span className="text-white">{t(language, 'aboutPage', 'builtOn')}</span>
                        <br />
                        <span className="text-white/40">{t(language, 'aboutPage', 'precision')}</span>
                        <br />
                        <span className="text-white">{t(language, 'aboutPage', 'poweredBy')}</span>
                        <br />
                        <span className="text-[#2997ff]">{t(language, 'aboutPage', 'expertise')}</span>
                    </h1>
                    <p className="text-[17px] text-white/50 leading-[1.47] max-w-2xl mx-auto" style={{ letterSpacing: '-0.374px' }}>
                        {t(language, 'aboutPage', 'body')}
                    </p>
                </div>
            </section>

            {/* Features — light section */}
            <section className="section-light py-24">
                <div className="max-w-[980px] mx-auto px-4 sm:px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {[
                            { icon: Cpu, title: t(language, 'aboutPage', 'technicalExpertise'), body: t(language, 'aboutPage', 'technicalExpertiseBody') },
                            { icon: Shield, title: t(language, 'aboutPage', 'qualityGuarantee'), body: t(language, 'aboutPage', 'qualityGuaranteeBody') },
                            { icon: Zap, title: t(language, 'aboutPage', 'fastFulfillment'), body: t(language, 'aboutPage', 'fastFulfillmentBody') },
                            { icon: Award, title: t(language, 'aboutPage', 'trustedSupplier'), body: t(language, 'aboutPage', 'trustedSupplierBody') },
                        ].map(({ icon: Icon, title, body }) => (
                            <div key={title} className="bg-white rounded-2xl p-8 hover:shadow-lg transition-shadow duration-300" style={{ boxShadow: 'rgba(0, 0, 0, 0.04) 0px 3px 10px 0px' }}>
                                <div className="w-12 h-12 rounded-full bg-[#0071e3]/10 flex items-center justify-center mb-5">
                                    <Icon className="w-6 h-6 text-[#0071e3]" />
                                </div>
                                <h3 className="font-semibold text-[21px] text-[#1d1d1f] mb-2" style={{ lineHeight: '1.19', letterSpacing: '0.231px' }}>{title}</h3>
                                <p className="text-[14px] text-[#1d1d1f]/60 leading-relaxed" style={{ letterSpacing: '-0.224px' }}>{body}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Stats — dark section */}
            <section className="section-dark py-24">
                <div className="max-w-[980px] mx-auto px-4 sm:px-6">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-center">
                        {[
                            { value: '500+', label: t(language, 'aboutPage', 'productsStocked') },
                            { value: '50+', label: t(language, 'aboutPage', 'productCategories') },
                            { value: '10+', label: t(language, 'aboutPage', 'yearsExperience') },
                            { value: '99%', label: t(language, 'aboutPage', 'satisfactionRate') },
                        ].map((stat) => (
                            <div key={stat.label}>
                                <div className="font-semibold text-[48px] text-white" style={{ lineHeight: '1.07', letterSpacing: '-0.28px' }}>{stat.value}</div>
                                <div className="text-xs text-white/40 mt-2" style={{ letterSpacing: '-0.12px' }}>{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
