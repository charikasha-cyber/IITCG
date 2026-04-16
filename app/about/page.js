'use client';

import { motion } from 'framer-motion';
import { Users, Globe, Award, Target, ArrowRight, Lightbulb, Zap, Shield, Crown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

function FadeIn({ children, delay = 0, className = '' }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-50px' }} transition={{ duration: 0.5, delay }} className={className}>{children}</motion.div>
  );
}

const values = [
  { icon: Crown, title: 'Expert-Led', desc: 'Every engagement is led by senior architects and technology leaders with deep domain expertise.' },
  { icon: Target, title: 'Outcome Driven', desc: 'We measure success by business outcomes delivered, not hours billed.' },
  { icon: Zap, title: 'Speed & Quality', desc: 'Enterprise-grade solutions delivered with startup velocity.' },
  { icon: Shield, title: 'Trust & Integrity', desc: 'Long-term partnerships built on transparency and consistent delivery.' },
];

const stats = [
  { value: '30+', label: 'Years Experience', icon: Award },
  { value: '200+', label: 'Projects Delivered', icon: Globe },
  { value: '50+', label: 'Enterprise Clients', icon: Users },
  { value: '15+', label: 'Countries Served', icon: Target },
];

export default function AboutPage() {
  return (
    <div>
      <section className="pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn>
            <p className="text-sm font-semibold text-[#0066FF] uppercase tracking-widest mb-4">About IITCG</p>
            <h1 className="text-5xl lg:text-6xl font-bold text-[#0A2540] max-w-4xl leading-tight">
              A Team of Experts Building <span className="text-[#0066FF]">AI-Driven Platforms</span>
            </h1>
            <p className="mt-6 text-xl text-[#6B7280] max-w-2xl leading-relaxed">
              We help Travel, BFSI, and Digital Commerce companies design and build scalable digital systems.
            </p>
          </FadeIn>
        </div>
      </section>

      <section className="py-20 border-t border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeIn>
              <p className="text-sm font-semibold text-[#0066FF] uppercase tracking-widest mb-4">Our Story</p>
              <h2 className="text-4xl font-bold text-[#0A2540] leading-tight">Built by Enterprise Technology Leaders</h2>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="space-y-5 text-[#6B7280] leading-relaxed">
                <p>IITCG was founded by technology leaders with 30+ years of combined experience building enterprise systems for Fortune 500 companies, global airlines, and financial institutions.</p>
                <p>We specialize in three high-impact industries: Travel, BFSI, and Digital Commerce. Our deep domain expertise means we understand your business challenges, not just your technology requirements.</p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#F7F9FC]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((s, i) => (
              <FadeIn key={s.label} delay={i * 0.1}>
                <div className="text-center">
                  <s.icon size={28} className="text-[#0066FF] mx-auto mb-4" />
                  <p className="text-4xl font-bold text-[#0A2540]">{s.value}</p>
                  <p className="mt-1 text-sm text-[#6B7280]">{s.label}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn><h2 className="text-4xl font-bold text-[#0A2540] mb-12">Our Values</h2></FadeIn>
          <div className="grid md:grid-cols-2 gap-6">
            {values.map((v, i) => (
              <FadeIn key={v.title} delay={i * 0.1}>
                <div className="bg-white rounded-xl border border-[#E5E7EB] p-8 shadow-sm">
                  <v.icon size={28} className="text-[#0066FF] mb-5" />
                  <h3 className="text-xl font-bold text-[#0A2540] mb-2">{v.title}</h3>
                  <p className="text-[#6B7280] leading-relaxed">{v.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#F7F9FC]">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <FadeIn>
            <h2 className="text-4xl font-bold text-[#0A2540] mb-4">Want to Work With Us?</h2>
            <p className="text-[#6B7280] mb-8">Let&apos;s discuss how we can help your business grow.</p>
            <Link href="/contact"><Button size="lg" className="bg-[#0066FF] text-white hover:bg-[#0055DD] font-semibold px-8 h-12">Get in Touch <ArrowRight className="ml-2" size={18} /></Button></Link>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
