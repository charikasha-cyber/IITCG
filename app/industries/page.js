'use client';

import { motion } from 'framer-motion';
import { Plane, Landmark, ShoppingCart, Truck, Heart, GraduationCap, ArrowRight, CheckCircle2 } from 'lucide-react';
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

const industries = [
  {
    icon: Plane,
    title: 'Travel & Hospitality',
    primary: true,
    useCases: ['Airline revenue management', 'OTA booking platforms', 'Hotel management systems', 'Travel CRM & loyalty', 'GDS integration'],
    solutions: ['AI-powered booking engines', 'Dynamic pricing systems', 'Personalization platforms', 'Real-time inventory management'],
    value: 'Increased booking conversion by 35% and reduced operational costs by 25% for major travel brands.'
  },
  {
    icon: Landmark,
    title: 'Fintech',
    useCases: ['Payment processing', 'Digital banking platforms', 'Regulatory compliance', 'Fraud detection', 'Trading systems'],
    solutions: ['Secure transaction processing', 'AI-powered fraud detection', 'Regulatory reporting automation', 'Real-time risk assessment'],
    value: 'Reduced fraud losses by 60% and enabled 10x faster transaction processing for financial institutions.'
  },
  {
    icon: ShoppingCart,
    title: 'Retail & E-commerce',
    useCases: ['Omnichannel commerce', 'Inventory optimization', 'Customer experience', 'Supply chain visibility', 'Dynamic pricing'],
    solutions: ['Headless commerce platforms', 'AI product recommendations', 'Unified inventory systems', 'Customer data platforms'],
    value: 'Increased average order value by 28% and improved customer retention by 40%.'
  },
  {
    icon: Truck,
    title: 'Logistics & Supply Chain',
    useCases: ['Fleet management', 'Route optimization', 'Warehouse automation', 'Demand forecasting', 'Last-mile delivery'],
    solutions: ['IoT-enabled tracking', 'AI route optimization', 'Predictive maintenance', 'Digital twin platforms'],
    value: 'Reduced delivery times by 30% and cut logistics costs by 20% through intelligent automation.'
  },
  {
    icon: Heart,
    title: 'Healthcare',
    useCases: ['Patient management', 'Telemedicine platforms', 'Clinical data analytics', 'Compliance & HIPAA', 'Medical device integration'],
    solutions: ['HIPAA-compliant cloud platforms', 'AI diagnostic support', 'Patient engagement systems', 'Interoperability solutions'],
    value: 'Improved patient outcomes by 25% and reduced administrative burden by 45%.'
  },
  {
    icon: GraduationCap,
    title: 'Education',
    useCases: ['Learning management systems', 'Student analytics', 'Virtual classrooms', 'Assessment platforms', 'Administrative automation'],
    solutions: ['AI-powered adaptive learning', 'Engagement analytics', 'Content management systems', 'Accessibility solutions'],
    value: 'Improved student engagement by 50% and streamlined operations for educational institutions.'
  },
];

export default function IndustriesPage() {
  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="pt-32 pb-16 relative">
        <div className="absolute inset-0 hero-grid" />
        <div className="absolute top-0 right-0 w-[600px] h-[300px] bg-[#00E5FF]/[0.04] rounded-full blur-[120px]" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <AnimateIn>
            <p className="text-sm font-semibold text-[#00E5FF] uppercase tracking-widest mb-4">Industries</p>
            <h1 className="text-5xl lg:text-7xl font-bold max-w-4xl">
              Deep Domain Expertise{' '}
              <span className="gradient-text">Across Sectors</span>
            </h1>
            <p className="mt-6 text-lg text-[#A1A1AA] max-w-2xl">
              Industry-specific solutions backed by years of hands-on experience in complex enterprise environments.
            </p>
          </AnimateIn>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 space-y-8">
          {industries.map((ind, i) => (
            <AnimateIn key={ind.title} delay={0.05}>
              <motion.div
                whileHover={{ scale: 1.003 }}
                className={`glow-card rounded-xl p-8 lg:p-10 ${ind.primary ? 'ring-1 ring-[#00E5FF]/20' : ''}`}
              >
                <div className="flex items-start gap-6">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center shrink-0 ${ind.primary ? 'bg-[#00E5FF]/10' : 'bg-[#7C3AED]/10'}`}>
                    <ind.icon size={24} className={ind.primary ? 'text-[#00E5FF]' : 'text-[#7C3AED]'} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-6">
                      <h3 className="text-2xl font-bold">{ind.title}</h3>
                      {ind.primary && <span className="text-xs px-2 py-1 rounded-full bg-[#00E5FF]/10 text-[#00E5FF] font-semibold">Primary Strength</span>}
                    </div>
                    <div className="grid md:grid-cols-3 gap-8">
                      <div>
                        <p className="text-sm font-semibold text-[#A1A1AA] uppercase tracking-wider mb-3">Use Cases</p>
                        <ul className="space-y-2">
                          {ind.useCases.map((uc) => (
                            <li key={uc} className="flex items-center gap-2 text-sm text-[#A1A1AA]">
                              <div className="w-1 h-1 rounded-full bg-[#00E5FF]" />
                              {uc}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[#A1A1AA] uppercase tracking-wider mb-3">Solutions</p>
                        <ul className="space-y-2">
                          {ind.solutions.map((sol) => (
                            <li key={sol} className="flex items-center gap-2 text-sm text-[#A1A1AA]">
                              <CheckCircle2 size={14} className="text-[#00E5FF] shrink-0" />
                              {sol}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[#A1A1AA] uppercase tracking-wider mb-3">Value Delivered</p>
                        <p className="text-sm text-[#A1A1AA] leading-relaxed">{ind.value}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimateIn>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 text-center">
        <AnimateIn>
          <h2 className="text-4xl font-bold mb-6">Don&apos;t See Your Industry?</h2>
          <p className="text-[#A1A1AA] mb-8 max-w-lg mx-auto">We work across verticals. Let&apos;s explore how we can help your business.</p>
          <Link href="/contact">
            <Button size="lg" className="bg-[#00E5FF] text-black hover:bg-[#00E5FF]/90 font-semibold px-8 h-12">
              Get in Touch <ArrowRight className="ml-2" size={18} />
            </Button>
          </Link>
        </AnimateIn>
      </section>
    </div>
  );
}
