'use client';

import { motion } from 'framer-motion';
import { Brain, Code2, Cloud, BarChart3, Plane, Landmark, ShoppingCart, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

function FadeIn({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

const capabilities = [
  { icon: Brain, title: 'AI & Automation', desc: 'AI chatbots, workflow automation, GenAI solutions, and predictive analytics for enterprise.', href: '/ai-solutions' },
  { icon: Code2, title: 'Digital Engineering', desc: 'Modern applications built with React, Node.js, and cloud-native architectures at scale.', href: '/what-we-do/development' },
  { icon: Cloud, title: 'Cloud & DevOps', desc: 'AWS, Azure, GCP with CI/CD, infrastructure as code, and zero-downtime deployments.', href: '/what-we-do/consulting' },
  { icon: BarChart3, title: 'Data & Analytics', desc: 'Real-time data pipelines, business intelligence, and ML-powered analytics platforms.', href: '/what-we-do/data-ai' },
];

const industries = [
  { icon: Plane, title: 'Travel', desc: 'Booking engines, OTA platforms, GDS integration, and travel CRM systems.', href: '/travel-solutions', color: '#0066FF' },
  { icon: Landmark, title: 'BFSI', desc: 'Payment systems, lending platforms, fraud detection, and compliance technology.', href: '/bfsi-solutions', color: '#0A2540' },
  { icon: ShoppingCart, title: 'Digital Commerce', desc: 'E-commerce platforms, marketplace systems, and personalization engines.', href: '/digital-commerce-solutions', color: '#7C3AED' },
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-28">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="text-sm font-semibold text-[#0066FF] uppercase tracking-widest mb-6">AI-First Technology Consulting</p>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-[#0A2540] leading-[1.1] tracking-tight max-w-4xl">
              AI-Driven Platforms for{' '}
              <span className="text-[#0066FF]">Travel, BFSI</span> &amp; Digital Commerce
            </h1>
            <p className="mt-6 text-lg lg:text-xl text-[#6B7280] max-w-2xl leading-relaxed">
              We design and build scalable digital systems and enterprise platforms.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/contact">
                <Button size="lg" className="bg-[#0066FF] text-white hover:bg-[#0055DD] font-semibold text-base px-8 h-12">
                  Book Strategy Call
                  <ArrowRight className="ml-2" size={18} />
                </Button>
              </Link>
              <Link href="/ai-solutions">
                <Button size="lg" variant="outline" className="border-[#E5E7EB] text-[#0A2540] hover:bg-[#F7F9FC] font-semibold text-base px-8 h-12">
                  Explore AI Solutions
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-24 bg-[#F7F9FC]">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn>
            <p className="text-sm font-semibold text-[#0066FF] uppercase tracking-widest mb-4">Capabilities</p>
            <h2 className="text-4xl lg:text-5xl font-bold text-[#0A2540]">What We Build</h2>
          </FadeIn>
          <div className="mt-14 grid md:grid-cols-2 gap-6">
            {capabilities.map((cap, i) => (
              <FadeIn key={cap.title} delay={i * 0.1}>
                <Link href={cap.href}>
                  <div className="bg-white rounded-xl border border-[#E5E7EB] p-8 shadow-sm hover:shadow-md transition-all group h-full">
                    <cap.icon size={28} className="text-[#0066FF] mb-5" />
                    <h3 className="text-xl font-bold text-[#0A2540] mb-2 group-hover:text-[#0066FF] transition-colors">{cap.title}</h3>
                    <p className="text-[#6B7280] leading-relaxed">{cap.desc}</p>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn>
            <p className="text-sm font-semibold text-[#0066FF] uppercase tracking-widest mb-4">Industries</p>
            <h2 className="text-4xl lg:text-5xl font-bold text-[#0A2540]">Deep Industry Focus</h2>
            <p className="mt-4 text-lg text-[#6B7280] max-w-xl">We specialize in three high-impact industries where technology creates the most value.</p>
          </FadeIn>
          <div className="mt-14 grid md:grid-cols-3 gap-6">
            {industries.map((ind, i) => (
              <FadeIn key={ind.title} delay={i * 0.1}>
                <Link href={ind.href}>
                  <div className="bg-white rounded-xl border border-[#E5E7EB] p-8 shadow-sm hover:shadow-md transition-all group h-full">
                    <div className="w-12 h-12 rounded-lg flex items-center justify-center mb-5" style={{ backgroundColor: `${ind.color}10` }}>
                      <ind.icon size={24} style={{ color: ind.color }} />
                    </div>
                    <h3 className="text-xl font-bold text-[#0A2540] mb-2 group-hover:text-[#0066FF] transition-colors">{ind.title}</h3>
                    <p className="text-[#6B7280] text-sm leading-relaxed">{ind.desc}</p>
                    <span className="mt-4 inline-flex items-center text-sm text-[#0066FF] font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                      Learn more <ArrowRight size={14} className="ml-1" />
                    </span>
                  </div>
                </Link>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* AI Highlight */}
      <section className="py-24 bg-[#0A2540]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <FadeIn>
              <p className="text-sm font-semibold text-[#0066FF] uppercase tracking-widest mb-4">AI & Automation</p>
              <h2 className="text-4xl lg:text-5xl font-bold text-white leading-tight">Reduce Costs with AI Automation</h2>
              <p className="mt-6 text-lg text-white/60 leading-relaxed">
                We help companies implement AI chatbots, workflow automation, and generative AI solutions that deliver measurable ROI.
              </p>
              <ul className="mt-8 space-y-3">
                {['40% average cost reduction', '80% faster customer response', '10x productivity improvement', 'Production-ready in 90 days'].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <CheckCircle2 size={18} className="text-[#0066FF] shrink-0" />
                    <span className="text-white/80">{item}</span>
                  </li>
                ))}
              </ul>
              <Link href="/ai-solutions">
                <Button size="lg" className="mt-8 bg-[#0066FF] text-white hover:bg-[#0055DD] font-semibold px-8 h-12">
                  Explore AI Solutions <ArrowRight className="ml-2" size={18} />
                </Button>
              </Link>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'AI Chatbots', value: 'Intelligent support' },
                  { label: 'AI Call Center', value: 'Voice automation' },
                  { label: 'GenAI', value: 'Content generation' },
                  { label: 'Predictive Analytics', value: 'Data forecasting' },
                ].map((item) => (
                  <div key={item.label} className="bg-white/5 border border-white/10 rounded-xl p-6">
                    <h4 className="font-semibold text-white text-sm">{item.label}</h4>
                    <p className="text-white/50 text-xs mt-1">{item.value}</p>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 lg:py-32">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <FadeIn>
            <h2 className="text-4xl lg:text-5xl font-bold text-[#0A2540]">
              Ready to build your next platform?
            </h2>
            <p className="mt-6 text-lg text-[#6B7280]">
              Let&apos;s discuss how we can help you build scalable, AI-driven digital systems.
            </p>
            <Link href="/contact">
              <Button size="lg" className="mt-8 bg-[#0066FF] text-white hover:bg-[#0055DD] font-semibold text-lg px-10 h-14">
                Book Strategy Call <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
