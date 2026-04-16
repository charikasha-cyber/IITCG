'use client';

import { motion } from 'framer-motion';
import { Users, Globe, Award, Target, ArrowRight, Lightbulb, Zap, Shield, Crown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

function AnimateIn({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const values = [
  { icon: Crown, title: 'Founder-Led Model', desc: 'Every client engagement is personally overseen by our founding team. No delegation to junior teams.' },
  { icon: Target, title: 'Outcome Driven', desc: 'We measure success by business outcomes, not hours billed. Every project has clear KPIs and accountability.' },
  { icon: Zap, title: 'Speed & Precision', desc: 'We move fast without compromising quality. Enterprise-grade solutions delivered with startup velocity.' },
  { icon: Shield, title: 'Trust & Integrity', desc: 'Long-term partnerships built on transparency, honest communication, and consistent delivery.' },
];

const highlights = [
  { value: '30+', label: 'Years of Enterprise Experience', icon: Award },
  { value: '200+', label: 'Projects Delivered', icon: Globe },
  { value: '50+', label: 'Enterprise Clients', icon: Users },
  { value: '15+', label: 'Countries Served', icon: Target },
];

export default function AboutPage() {
  return (
    <div className="overflow-hidden">
      <section className="pt-32 pb-16 relative">
        <div className="absolute inset-0 hero-grid" />
        <div className="absolute top-0 right-1/4 w-[600px] h-[300px] bg-[#7C3AED]/[0.04] rounded-full blur-[120px]" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <AnimateIn>
            <p className="text-sm font-semibold text-[#00E5FF] uppercase tracking-widest mb-4">About IITCG</p>
            <h1 className="text-5xl lg:text-7xl font-bold max-w-4xl leading-tight">
              <span className="gradient-text">30+ Years</span> of Enterprise Technology Leadership
            </h1>
            <p className="mt-6 text-xl text-[#A1A1AA] max-w-2xl leading-relaxed">
              A next-generation AI-first digital transformation consulting firm, built by leaders with decades of enterprise experience.
            </p>
          </AnimateIn>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24 border-t border-[#222222]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimateIn>
              <p className="text-sm font-semibold text-[#7C3AED] uppercase tracking-widest mb-4">Our Story</p>
              <h2 className="text-4xl lg:text-5xl font-bold leading-tight">
                Not an Agency.{' '}
                <span className="gradient-text">A Consulting Firm.</span>
              </h2>
            </AnimateIn>
            <AnimateIn delay={0.2}>
              <div className="space-y-6 text-[#A1A1AA] leading-relaxed">
                <p>
                  IITCG was founded by technology leaders with 30+ years of combined experience building enterprise systems for Fortune 500 companies, global airlines, and technology startups.
                </p>
                <p>
                  We saw a gap in the market: companies needed enterprise-grade technology consulting without the overhead, bureaucracy, and junior staffing of traditional firms. IITCG delivers senior expertise from day one.
                </p>
                <p>
                  Our approach is simple: bring the best architects and engineers to every engagement, apply AI-first thinking, and deliver systems that scale.
                </p>
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* Numbers */}
      <section className="py-24 bg-[#111111]/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {highlights.map((h, i) => (
              <AnimateIn key={h.label} delay={i * 0.1}>
                <div className="text-center">
                  <h.icon size={28} className="text-[#00E5FF] mx-auto mb-4" />
                  <p className="text-5xl font-bold gradient-text">{h.value}</p>
                  <p className="mt-2 text-sm text-[#A1A1AA]">{h.label}</p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <AnimateIn>
            <p className="text-sm font-semibold text-[#00E5FF] uppercase tracking-widest mb-4">Our Values</p>
            <h2 className="text-4xl lg:text-5xl font-bold">How We Work</h2>
          </AnimateIn>
          <div className="mt-16 grid md:grid-cols-2 gap-6">
            {values.map((v, i) => (
              <AnimateIn key={v.title} delay={i * 0.1}>
                <motion.div whileHover={{ y: -4 }} className="glow-card rounded-xl p-8">
                  <div className="w-12 h-12 rounded-lg bg-[#7C3AED]/10 flex items-center justify-center mb-6">
                    <v.icon size={24} className="text-[#7C3AED]" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{v.title}</h3>
                  <p className="text-[#A1A1AA] leading-relaxed">{v.desc}</p>
                </motion.div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 border-t border-[#222222]">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <AnimateIn>
            <h2 className="text-4xl font-bold mb-6">Want to Work With Us?</h2>
            <p className="text-[#A1A1AA] mb-8">Join our team or partner with us on your next enterprise project.</p>
            <Link href="/contact">
              <Button size="lg" className="bg-[#00E5FF] text-black hover:bg-[#00E5FF]/90 font-semibold px-8 h-12">
                Get in Touch <ArrowRight className="ml-2" size={18} />
              </Button>
            </Link>
          </AnimateIn>
        </div>
      </section>
    </div>
  );
}
