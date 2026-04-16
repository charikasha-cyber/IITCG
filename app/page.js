'use client';

import { motion } from 'framer-motion';
import { Brain, Code2, Cloud, Plane, ArrowRight, Sparkles, Zap, Bot, BarChart3, CheckCircle2, Crown, Target, Users, ShieldCheck } from 'lucide-react';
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

const capabilities = [
  { icon: Brain, title: 'AI & GenAI Transformation', desc: 'Enterprise AI solutions, LLMs, intelligent chatbots, and generative AI systems that deliver measurable ROI.', href: '/ai' },
  { icon: Code2, title: 'Digital Engineering', desc: 'Modern applications with React, Node.js, and cloud-native architectures built for performance at scale.', href: '/services' },
  { icon: Cloud, title: 'Cloud & DevSecOps', desc: 'AWS, Azure, GCP infrastructure with integrated security, CI/CD pipelines, and zero-downtime deployments.', href: '/services' },
  { icon: Plane, title: 'Travel Technology', desc: 'End-to-end solutions for airlines, OTAs, booking engines, GDS integration, and travel CRM platforms.', href: '/travel-technology' },
];

const differentiators = [
  { icon: Crown, title: 'Founder-Led Consulting', desc: 'Every engagement is led by senior architects and technology leaders with decades of hands-on experience. No juniors, no handoffs.' },
  { icon: Users, title: 'Direct Access to Experts', desc: 'Work directly with the people solving your problems. No layers of account managers or project coordinators in between.' },
  { icon: Target, title: 'Enterprise Architecture Thinking', desc: 'We design systems that scale, integrate, and evolve. Not quick fixes, but long-term technology strategies.' },
];

const travelItems = [
  { title: 'Airlines', desc: 'Revenue management, booking systems, and passenger experience platforms.' },
  { title: 'OTAs', desc: 'High-traffic booking platforms with real-time inventory and dynamic pricing.' },
  { title: 'Booking Engines', desc: 'AI-powered search, dynamic packaging, and conversion optimization.' },
  { title: 'GDS Integration', desc: 'Seamless connectivity with Amadeus, Sabre, and Travelport systems.' },
  { title: 'Travel CRM', desc: 'Customer data platforms for personalized travel experiences.' },
];

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center relative">
        <div className="absolute inset-0 hero-grid" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-gradient-to-br from-[#00E5FF]/[0.05] to-[#7C3AED]/[0.05] rounded-full blur-[150px]" />
        <div className="max-w-7xl mx-auto px-6 pt-32 pb-20 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#222222] bg-[#111111]/50 mb-8">
              <span className="w-2 h-2 rounded-full bg-[#00E5FF] animate-pulse" />
              <span className="text-sm text-[#A1A1AA]">AI-First Technology Consulting</span>
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[1.05] tracking-tight max-w-5xl">
              Built by{' '}
              <span className="gradient-text">30+ Years</span>{' '}
              of Enterprise Technology Leadership
            </h1>
            <p className="mt-8 text-lg lg:text-xl text-[#A1A1AA] max-w-2xl leading-relaxed">
              We build AI-driven platforms, cloud-native systems, and enterprise applications that scale.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/contact">
                <Button size="lg" className="bg-[#00E5FF] text-black hover:bg-[#00E5FF]/90 font-semibold text-base px-8 h-12">
                  Book Strategy Call
                  <ArrowRight className="ml-2" size={18} />
                </Button>
              </Link>
              <Link href="/ai">
                <Button size="lg" variant="outline" className="border-[#333333] text-white hover:bg-[#111111] font-semibold text-base px-8 h-12">
                  Explore AI
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="py-6 border-y border-[#222222] bg-[#111111]/30">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-wrap justify-center items-center gap-4 lg:gap-12 text-sm font-medium"
          >
            {['30+ Years Experience', 'Enterprise Systems', 'Travel Tech Experts', 'AI-First'].map((item, i) => (
              <span key={item} className="flex items-center gap-3">
                {i > 0 && <span className="hidden lg:block w-1 h-1 rounded-full bg-[#00E5FF]" />}
                <span className="text-[#A1A1AA]">{item}</span>
              </span>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Capabilities Grid - 4 Blocks */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <AnimateIn>
            <p className="text-sm font-semibold text-[#00E5FF] uppercase tracking-widest mb-4">Capabilities</p>
            <h2 className="text-4xl lg:text-5xl font-bold">What We Build</h2>
          </AnimateIn>
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6">
            {capabilities.map((item, i) => (
              <AnimateIn key={item.title} delay={i * 0.1}>
                <Link href={item.href}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    className="glow-card rounded-xl p-8 lg:p-10 h-full group cursor-pointer"
                  >
                    <div className="w-12 h-12 rounded-lg bg-[#00E5FF]/10 flex items-center justify-center mb-6">
                      <item.icon size={24} className="text-[#00E5FF]" />
                    </div>
                    <h3 className="text-2xl font-bold mb-3 group-hover:text-[#00E5FF] transition-colors">{item.title}</h3>
                    <p className="text-[#A1A1AA] leading-relaxed">{item.desc}</p>
                    <div className="mt-6 flex items-center text-[#00E5FF] text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                      Learn more <ArrowRight className="ml-1" size={14} />
                    </div>
                  </motion.div>
                </Link>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* Not an Agency Section */}
      <section className="py-24 lg:py-32 border-t border-[#222222]">
        <div className="max-w-7xl mx-auto px-6">
          <AnimateIn>
            <p className="text-sm font-semibold text-[#7C3AED] uppercase tracking-widest mb-4">What Makes Us Different</p>
            <h2 className="text-4xl lg:text-6xl font-bold leading-tight">
              Not an Agency.{' '}<br className="hidden md:block" />
              <span className="gradient-text">Not a Body Shop.</span>
            </h2>
            <p className="mt-6 text-lg text-[#A1A1AA] max-w-2xl">
              We are a founder-led consulting firm that brings enterprise-grade thinking to every engagement.
            </p>
          </AnimateIn>
          <div className="mt-16 grid md:grid-cols-3 gap-6">
            {differentiators.map((item, i) => (
              <AnimateIn key={item.title} delay={i * 0.1}>
                <motion.div whileHover={{ y: -4 }} className="glow-card rounded-xl p-8 h-full">
                  <div className="w-12 h-12 rounded-lg bg-[#7C3AED]/10 flex items-center justify-center mb-6">
                    <item.icon size={24} className="text-[#7C3AED]" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-[#A1A1AA] text-sm leading-relaxed">{item.desc}</p>
                </motion.div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* Travel Technology Section */}
      <section className="py-24 lg:py-32 bg-[#111111]/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <AnimateIn>
              <p className="text-sm font-semibold text-[#00E5FF] uppercase tracking-widest mb-4">Travel Technology</p>
              <h2 className="text-4xl lg:text-5xl font-bold leading-tight">Powering the Future of Travel</h2>
              <p className="mt-6 text-lg text-[#A1A1AA] leading-relaxed">
                Deep expertise in building technology platforms for the global travel industry.
              </p>
              <Link href="/travel-technology">
                <Button className="mt-8 bg-transparent border border-[#00E5FF] text-[#00E5FF] hover:bg-[#00E5FF]/10 font-semibold px-6">
                  Explore Travel Tech <ArrowRight className="ml-2" size={16} />
                </Button>
              </Link>
            </AnimateIn>
            <div className="space-y-4">
              {travelItems.map((item, i) => (
                <AnimateIn key={item.title} delay={i * 0.08}>
                  <div className="glow-card rounded-xl p-6 flex gap-4">
                    <div className="w-10 h-10 rounded-lg bg-[#00E5FF]/10 flex items-center justify-center shrink-0">
                      <Plane size={18} className="text-[#00E5FF]" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-1">{item.title}</h4>
                      <p className="text-sm text-[#A1A1AA]">{item.desc}</p>
                    </div>
                  </div>
                </AnimateIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* AI Section */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimateIn>
              <p className="text-sm font-semibold text-[#7C3AED] uppercase tracking-widest mb-4">Artificial Intelligence</p>
              <h2 className="text-4xl lg:text-5xl font-bold leading-tight">
                Stop Experimenting.{' '}
                <span className="gradient-text">Start Scaling AI.</span>
              </h2>
              <p className="mt-6 text-lg text-[#A1A1AA] leading-relaxed">
                We help enterprises move beyond AI proofs-of-concept to production-grade systems that deliver real business value.
              </p>
              <Link href="/ai">
                <Button size="lg" className="mt-8 bg-[#7C3AED] hover:bg-[#7C3AED]/90 text-white font-semibold px-8 h-12">
                  Explore AI Solutions
                  <ArrowRight className="ml-2" size={18} />
                </Button>
              </Link>
            </AnimateIn>
            <AnimateIn delay={0.2}>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Bot, title: 'AI Chatbots', desc: 'Intelligent customer service' },
                  { icon: Sparkles, title: 'AI Call Center', desc: 'Automated voice support' },
                  { icon: Zap, title: 'Generative AI', desc: 'Content & code generation' },
                  { icon: BarChart3, title: 'Predictive Analytics', desc: 'Data-driven forecasting' },
                ].map((item) => (
                  <div key={item.title} className="glow-card rounded-xl p-6">
                    <item.icon size={20} className="text-[#7C3AED] mb-3" />
                    <h3 className="font-semibold text-sm mb-1">{item.title}</h3>
                    <p className="text-xs text-[#A1A1AA]">{item.desc}</p>
                  </div>
                ))}
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* Problem -> Solution */}
      <section className="py-24 lg:py-32 border-t border-[#222222]">
        <div className="max-w-7xl mx-auto px-6">
          <AnimateIn>
            <p className="text-sm font-semibold text-[#00E5FF] uppercase tracking-widest mb-4 text-center">Our Approach</p>
            <h2 className="text-4xl lg:text-5xl font-bold text-center mb-16">From Problem to Platform</h2>
          </AnimateIn>
          <div className="grid lg:grid-cols-2 gap-8">
            <AnimateIn>
              <div className="glow-card rounded-xl p-10 h-full" style={{ borderColor: 'rgba(239,68,68,0.2)' }}>
                <p className="text-sm font-semibold text-red-400 uppercase tracking-widest mb-4">The Problem</p>
                <h3 className="text-2xl font-bold mb-6">Failed Digital Transformation</h3>
                <ul className="space-y-4">
                  {['Failed digital transformation projects', 'Slow delivery and missed deadlines', 'Poor architecture causing technical debt', 'Inability to scale with business growth', 'No clear AI adoption strategy'].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-red-400 mt-2 shrink-0" />
                      <span className="text-[#A1A1AA]">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimateIn>
            <AnimateIn delay={0.15}>
              <div className="glow-card rounded-xl p-10 h-full" style={{ borderColor: 'rgba(0,229,255,0.2)' }}>
                <p className="text-sm font-semibold text-[#00E5FF] uppercase tracking-widest mb-4">Our Solution</p>
                <h3 className="text-2xl font-bold mb-6">AI-First Scalable Systems</h3>
                <ul className="space-y-4">
                  {['AI-first enterprise architecture', 'Agile delivery with continuous deployment', 'Scalable cloud-native platforms', 'Integrated security (DevSecOps)', 'Measurable outcomes and ROI'].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <CheckCircle2 size={18} className="text-[#00E5FF] mt-0.5 shrink-0" />
                      <span className="text-[#A1A1AA]">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 lg:py-32 relative">
        <div className="absolute inset-0 hero-grid" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#00E5FF]/[0.03] rounded-full blur-[150px]" />
        <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
          <AnimateIn>
            <h2 className="text-4xl lg:text-6xl font-bold">
              Ready to build your{' '}
              <span className="gradient-text">next platform</span>?
            </h2>
            <p className="mt-6 text-lg text-[#A1A1AA] max-w-xl mx-auto">
              Let&apos;s discuss how 30+ years of enterprise experience can accelerate your technology goals.
            </p>
            <div className="mt-10">
              <Link href="/contact">
                <Button size="lg" className="bg-[#00E5FF] text-black hover:bg-[#00E5FF]/90 font-semibold text-base px-10 h-14 text-lg">
                  Book Strategy Call
                  <ArrowRight className="ml-2" size={20} />
                </Button>
              </Link>
            </div>
          </AnimateIn>
        </div>
      </section>
    </div>
  );
}
