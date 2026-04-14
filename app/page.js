'use client';

import { motion } from 'framer-motion';
import { Brain, Code2, Cloud, Shield, Database, BarChart3, Plane, Bot, ArrowRight, Zap, Target, CheckCircle2, Sparkles, Globe, Cpu, Layers } from 'lucide-react';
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
  { icon: Brain, title: 'AI & GenAI Transformation', desc: 'Enterprise AI solutions, LLMs, chatbots, and intelligent automation that drive measurable business outcomes.' },
  { icon: Code2, title: 'Digital Engineering', desc: 'Modern SPAs with React, Node.js, and cloud-native architectures built for performance and scale.' },
  { icon: Cloud, title: 'Cloud & DevSecOps', desc: 'AWS, Azure, GCP infrastructure with integrated security, CI/CD pipelines, and container orchestration.' },
  { icon: Layers, title: 'Enterprise Platforms', desc: 'SAP, HANA, and enterprise-grade systems engineered for reliability, compliance, and global operations.' },
  { icon: Database, title: 'Data & Analytics', desc: 'Real-time data pipelines, business intelligence, and predictive analytics that unlock insights.' },
  { icon: Shield, title: 'QA Automation', desc: 'End-to-end test automation, performance testing, and quality engineering for zero-defect delivery.' },
];

const travelItems = [
  { icon: Plane, title: 'Airlines', desc: 'Revenue management, booking systems, and passenger experience platforms.' },
  { icon: Globe, title: 'OTAs', desc: 'High-traffic booking platforms with real-time inventory and pricing.' },
  { icon: Cpu, title: 'Booking Engines', desc: 'AI-powered search, dynamic packaging, and conversion optimization.' },
  { icon: Database, title: 'GDS Integration', desc: 'Seamless connectivity with Amadeus, Sabre, and Travelport.' },
  { icon: Target, title: 'Travel CRM', desc: 'Customer data platforms for personalized travel experiences.' },
];

const stats = [
  { value: '200+', label: 'Projects Delivered' },
  { value: '50+', label: 'Enterprise Clients' },
  { value: '15+', label: 'Countries Served' },
  { value: '98%', label: 'Client Retention' },
];

export default function Home() {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center relative">
        <div className="absolute inset-0 hero-grid" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-[#00E5FF]/[0.04] rounded-full blur-[150px]" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[400px] bg-[#7C3AED]/[0.04] rounded-full blur-[120px]" />
        <div className="max-w-7xl mx-auto px-6 pt-32 pb-20 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#222222] bg-[#111111]/50 mb-8">
              <Sparkles size={14} className="text-[#00E5FF]" />
              <span className="text-sm text-[#A1A1AA]">AI-First Technology Consulting</span>
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[1.05] tracking-tight max-w-5xl">
              We Build{' '}
              <span className="gradient-text">AI-Driven Platforms</span>{' '}
              and Scalable Digital Systems
            </h1>
            <p className="mt-8 text-lg lg:text-xl text-[#A1A1AA] max-w-2xl leading-relaxed">
              A team of experts delivering enterprise applications, cloud-native systems, and intelligent automation solutions.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/contact">
                <Button size="lg" className="bg-[#00E5FF] text-black hover:bg-[#00E5FF]/90 font-semibold text-base px-8 h-12">
                  Book Strategy Call
                  <ArrowRight className="ml-2" size={18} />
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="border-[#333333] text-white hover:bg-[#111111] font-semibold text-base px-8 h-12">
                  Talk to an Expert
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Capabilities Section */}
      <section className="py-24 lg:py-32 relative">
        <div className="max-w-7xl mx-auto px-6">
          <AnimateIn>
            <p className="text-sm font-semibold text-[#00E5FF] uppercase tracking-widest mb-4">Capabilities</p>
            <h2 className="text-4xl lg:text-5xl font-bold max-w-xl">What We Do</h2>
          </AnimateIn>
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {capabilities.map((item, i) => (
              <AnimateIn key={item.title} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="glow-card rounded-xl p-8 h-full"
                >
                  <div className="w-12 h-12 rounded-lg bg-[#00E5FF]/10 flex items-center justify-center mb-6">
                    <item.icon size={24} className="text-[#00E5FF]" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{item.title}</h3>
                  <p className="text-[#A1A1AA] text-sm leading-relaxed">{item.desc}</p>
                </motion.div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* Why IITCG Section */}
      <section className="py-24 lg:py-32 border-t border-[#222222]">
        <div className="max-w-7xl mx-auto px-6">
          <AnimateIn>
            <p className="text-sm font-semibold text-[#7C3AED] uppercase tracking-widest mb-4">Why IITCG</p>
            <h2 className="text-4xl lg:text-6xl font-bold max-w-4xl leading-tight">
              A team of experts focused on solving complex technology challenges with{' '}
              <span className="gradient-text">precision and speed</span>.
            </h2>
          </AnimateIn>
          <div className="mt-20 grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <AnimateIn key={stat.label} delay={i * 0.1}>
                <div className="text-center lg:text-left">
                  <p className="text-4xl lg:text-5xl font-bold gradient-text">{stat.value}</p>
                  <p className="mt-2 text-sm text-[#A1A1AA]">{stat.label}</p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* Travel Technology Section */}
      <section className="py-24 lg:py-32 bg-[#111111]/50">
        <div className="max-w-7xl mx-auto px-6">
          <AnimateIn>
            <p className="text-sm font-semibold text-[#00E5FF] uppercase tracking-widest mb-4">Travel Technology</p>
            <h2 className="text-4xl lg:text-5xl font-bold max-w-2xl">Powering the Future of Travel</h2>
            <p className="mt-6 text-lg text-[#A1A1AA] max-w-2xl">End-to-end technology solutions for airlines, OTAs, and travel companies worldwide.</p>
          </AnimateIn>
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {travelItems.map((item, i) => (
              <AnimateIn key={item.title} delay={i * 0.08}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="glow-card rounded-xl p-8"
                >
                  <item.icon size={24} className="text-[#00E5FF] mb-4" />
                  <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                  <p className="text-sm text-[#A1A1AA]">{item.desc}</p>
                </motion.div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* AI Section */}
      <section className="py-24 lg:py-32 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A] via-[#0A0A0A] to-[#111111]/30" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimateIn>
              <p className="text-sm font-semibold text-[#7C3AED] uppercase tracking-widest mb-4">Artificial Intelligence</p>
              <h2 className="text-4xl lg:text-5xl font-bold leading-tight">
                Stop Experimenting with AI.{' '}
                <span className="gradient-text">Start Scaling It.</span>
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
                  { icon: Bot, title: 'AI Chatbots', desc: 'Intelligent conversational agents' },
                  { icon: Zap, title: 'Automation', desc: 'Workflow intelligence' },
                  { icon: Sparkles, title: 'Generative AI', desc: 'Content & code generation' },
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

      {/* Problem -> Solution Section */}
      <section className="py-24 lg:py-32 border-t border-[#222222]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16">
            <AnimateIn>
              <div className="glow-card rounded-xl p-10 h-full" style={{ borderColor: 'rgba(239,68,68,0.2)' }}>
                <p className="text-sm font-semibold text-red-400 uppercase tracking-widest mb-4">The Problem</p>
                <h3 className="text-3xl font-bold mb-6">Legacy Systems Hold You Back</h3>
                <ul className="space-y-4">
                  {['Complex, fragmented architecture', 'Slow delivery cycles', 'Siloed teams and data', 'Security vulnerabilities', 'Inability to scale'].map((item) => (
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
                <h3 className="text-3xl font-bold mb-6">Scalable, AI-First Platforms</h3>
                <ul className="space-y-4">
                  {['Unified, modern architecture', 'Agile, continuous delivery', 'Integrated cross-functional teams', 'Security by design (DevSecOps)', 'Cloud-native, auto-scaling systems'].map((item) => (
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

      {/* Insights Section */}
      <section className="py-24 lg:py-32 bg-[#111111]/30">
        <div className="max-w-7xl mx-auto px-6">
          <AnimateIn>
            <div className="flex items-end justify-between mb-16">
              <div>
                <p className="text-sm font-semibold text-[#00E5FF] uppercase tracking-widest mb-4">Insights</p>
                <h2 className="text-4xl lg:text-5xl font-bold">Latest Thinking</h2>
              </div>
              <Link href="/insights" className="hidden md:block">
                <Button variant="outline" className="border-[#333333] text-white hover:bg-[#111111]">
                  View All
                  <ArrowRight className="ml-2" size={16} />
                </Button>
              </Link>
            </div>
          </AnimateIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'How AI is Reshaping Enterprise Architecture in 2025', category: 'AI', time: '5 min read' },
              { title: 'The Future of Cloud-Native Development', category: 'Cloud', time: '7 min read' },
              { title: 'DevSecOps: Security as a First-Class Citizen', category: 'DevOps', time: '6 min read' },
            ].map((post, i) => (
              <AnimateIn key={post.title} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -4 }}
                  className="glow-card rounded-xl p-8 h-full flex flex-col"
                >
                  <span className="text-xs font-semibold text-[#00E5FF] uppercase tracking-wider">{post.category}</span>
                  <h3 className="text-lg font-semibold mt-3 mb-4 flex-1">{post.title}</h3>
                  <p className="text-sm text-[#A1A1AA]">{post.time}</p>
                </motion.div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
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
              Let&apos;s discuss how we can help you achieve your technology goals.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <Link href="/contact">
                <Button size="lg" className="bg-[#00E5FF] text-black hover:bg-[#00E5FF]/90 font-semibold text-base px-8 h-12">
                  Book Strategy Call
                  <ArrowRight className="ml-2" size={18} />
                </Button>
              </Link>
              <Link href="/contact">
                <Button size="lg" variant="outline" className="border-[#333333] text-white hover:bg-[#111111] font-semibold text-base px-8 h-12">
                  Talk to an Expert
                </Button>
              </Link>
            </div>
          </AnimateIn>
        </div>
      </section>
    </div>
  );
}
