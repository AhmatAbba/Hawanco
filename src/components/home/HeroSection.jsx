import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function HeroSection() {
    return (
        <section className="relative min-h-[85vh] flex items-center overflow-hidden">
            {/* Background trace lines */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-border/30 to-transparent" />
                <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-border/20 to-transparent" />
                <div className="absolute top-3/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-border/30 to-transparent" />
                <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-border/20 to-transparent" />
                <div className="absolute top-0 left-1/2 w-px h-full bg-gradient-to-b from-transparent via-border/30 to-transparent" />
                <div className="absolute top-0 left-3/4 w-px h-full bg-gradient-to-b from-transparent via-border/20 to-transparent" />

                {/* Cyan accent glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/3 blur-[150px]" />
            </div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="max-w-3xl"
                >
                    <div className="flex items-center gap-2 mb-6">
                        <div className="w-2 h-2 rounded-full bg-primary glow-pulse" />
                        <span className="font-mono text-xs text-primary tracking-widest uppercase">
                            Premium Electronics
                        </span>
                    </div>

                    <h1 className="font-heading font-extrabold text-5xl sm:text-6xl lg:text-7xl tracking-tight leading-[0.9] text-foreground">
                        Precision
                        <br />
                        <span className="text-primary">Components.</span>
                        <br />
                        Industrial
                        <br />
                        Grade.
                    </h1>

                    <p className="mt-6 font-mono text-base text-muted-foreground max-w-lg leading-relaxed">
                        Hawanco Electronic supplies premium electronic components, circuit boards, and hardware solutions. Every product tested, verified, and ready to ship.
                    </p>

                    <div className="mt-8 flex flex-wrap gap-3">
                        <Button asChild size="lg" className="font-mono text-sm tracking-wide bg-primary text-primary-foreground hover:bg-primary/90">
                            <Link to="/products">
                                Browse Catalog <ArrowRight className="w-4 h-4 ml-2" />
                            </Link>
                        </Button>
                        <Button asChild variant="outline" size="lg" className="font-mono text-sm tracking-wide border-border/50 hover:border-primary/30 hover:text-primary">
                            <Link to="/contact">
                                Get In Touch
                            </Link>
                        </Button>
                    </div>

                    <div className="mt-12 flex items-center gap-8">
                        {[
                            { value: '500+', label: 'Products' },
                            { value: '24/7', label: 'Support' },
                            { value: '99.9%', label: 'Uptime' },
                        ].map((stat) => (
                            <div key={stat.label}>
                                <p className="font-heading font-extrabold text-2xl text-foreground">{stat.value}</p>
                                <p className="font-mono text-xs text-muted-foreground">{stat.label}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}