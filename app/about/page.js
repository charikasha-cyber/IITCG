'use client';

import { motion } from 'framer-motion';
import { Users, Globe, Award, Target, ArrowRight, Lightbulb, Zap, Shield } from 'lucide-react';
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
  { icon: Lightbulb, title: 'Innovation First', desc: 'We embrace emerging technologies and push the boundaries of what is possible.' },
  { icon: Target, title: 'Outcome Driven', desc: 'Every engagement is measured by the business value we deliver to our clients.' },
  { icon: Zap, title: 'Speed & Precision', desc: 'We move fast without compromising quality, delivering solutions with surgical precision.' },
  { icon: Shield, title: 'Trust & Integrity', desc: 'We build long-term partnerships based on transparency, reliability, and mutual respect.' },
];

const highlights = [
  { value: '200+', label: 'Projects Completed', icon: Award },
  { value: '50+', label: 'Enterprise Clients', icon: Users },
  { value: '15+', label: 'Countries', icon: Globe },
  { value: '150+', label: 'Expert Engineers', icon: Target },
];

export default function AboutPage() {
  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="pt-32 pb-16 relative">
        <div className="absolute inset-0 hero-grid" />
        <div className="absolute top-0 right-1/4 w-[600px] h-[300px] bg-[#7C3AED]/[0.04] rounded-full blur-[120px]" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <AnimateIn>
            <p className="text-sm font-semibold text-[#00E5FF] uppercase tracking-widest mb-4">About</p>
            <h1 className="text-5xl lg:text-7xl font-bold max-w-4xl leading-tight">
              A Team of{' '}
              <span className="gradient-text">Expert Engineers</span>,{' '}
              Architects & Consultants
            </h1>
            <p className="mt-6 text-xl text-[#A1A1AA] max-w-2xl leading-relaxed">
              Focused on delivering high-quality technology solutions that transform businesses and create lasting value.
            </p>
          </AnimateIn>
        </div>
      </section>

      {/* Mission */}
      <section className="py-24 border-t border-[#222222]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimateIn>
              <p className="text-sm font-semibold text-[#7C3AED] uppercase tracking-widest mb-4">Our Mission</p>
              <h2 className="text-4xl lg:text-5xl font-bold leading-tight">
                Solving complex technology challenges with{' '}
                <span className="gradient-text">precision and speed</span>
              </h2>
            </AnimateIn>
            <AnimateIn delay={0.2}>
              <p className="text-lg text-[#A1A1AA] leading-relaxed">
                International IT Consulting Group (IITCG) brings together elite technology talent from across the globe. We partner with enterprises to design, build, and scale digital platforms that drive competitive advantage. Our approach is grounded in deep technical expertise, agile methodologies, and an unwavering commitment to quality.
              </p>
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
            <p className="text-sm font-semibold text-[#00E5FF] uppercase tracking-widest mb-4">Values</p>
            <h2 className="text-4xl lg:text-5xl font-bold">What Drives Us</h2>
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

      {/* CTA */}
      <section className="py-24 border-t border-[#222222]">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <AnimateIn>
            <h2 className="text-4xl font-bold mb-6">Want to Work With Us?</h2>
            <p className="text-[#A1A1AA] mb-8">Join our growing team or partner with us on your next project.</p>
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
