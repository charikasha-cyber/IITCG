'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Brain, Bot, Zap, Sparkles, BarChart3, ArrowRight, CheckCircle2, TrendingUp, Target, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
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

const challenges = [
  'AI projects stuck in proof-of-concept phase',
  'Lack of internal AI/ML engineering talent',
  'Data infrastructure not ready for AI workloads',
  'Unclear ROI from AI investments',
  'Integration challenges with existing systems',
  'Security and compliance concerns',
];

const solutions = [
  { icon: Bot, title: 'AI Chatbots & Assistants', desc: 'Intelligent conversational agents powered by LLMs for customer service, internal support, and sales automation.' },
  { icon: Sparkles, title: 'Generative AI', desc: 'Custom content generation, code assistants, document processing, and creative automation systems.' },
  { icon: Zap, title: 'AI Automation', desc: 'Intelligent workflow automation, document processing, and decision support systems.' },
  { icon: BarChart3, title: 'Predictive Analytics', desc: 'Machine learning models for demand forecasting, risk assessment, and business optimization.' },
];

const metrics = [
  { value: '40%', label: 'Average Cost Reduction', icon: TrendingUp },
  { value: '3x', label: 'Faster Time to Value', icon: Zap },
  { value: '90%', label: 'Automation Rate', icon: Target },
  { value: '99.9%', label: 'System Reliability', icon: Shield },
];

const architectureSteps = [
  { step: '01', title: 'Discovery & Strategy', desc: 'Assess AI readiness, identify high-impact use cases, and build a prioritized roadmap.' },
  { step: '02', title: 'Data Foundation', desc: 'Prepare data infrastructure, establish governance, and create reliable data pipelines.' },
  { step: '03', title: 'Model Development', desc: 'Build, train, and validate AI models using best-in-class tools and frameworks.' },
  { step: '04', title: 'Production Deployment', desc: 'Deploy AI systems with monitoring, scaling, and continuous improvement capabilities.' },
];

export default function AIPage() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleLead = async () => {
    if (!email) return;
    try {
      await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: 'AI Page Lead', email, service: 'AI Strategy' }),
      });
      setSubmitted(true);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="overflow-hidden">
      {/* Hero */}
      <section className="pt-32 pb-20 relative">
        <div className="absolute inset-0 hero-grid" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[400px] bg-[#7C3AED]/[0.06] rounded-full blur-[150px]" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <AnimateIn>
            <p className="text-sm font-semibold text-[#7C3AED] uppercase tracking-widest mb-4">AI Solutions</p>
            <h1 className="text-5xl lg:text-7xl font-bold max-w-4xl leading-tight">
              Stop Experimenting with AI.{' '}
              <span className="gradient-text">Start Scaling It.</span>
            </h1>
            <p className="mt-6 text-lg text-[#A1A1AA] max-w-2xl">
              We help enterprises move beyond AI proofs-of-concept to production-grade systems that deliver real, measurable business value.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link href="/contact">
                <Button size="lg" className="bg-[#7C3AED] hover:bg-[#7C3AED]/90 text-white font-semibold px-8 h-12">
                  Book AI Strategy Session
                  <ArrowRight className="ml-2" size={18} />
                </Button>
              </Link>
            </div>
          </AnimateIn>
        </div>
      </section>

      {/* Business Challenges */}
      <section className="py-24 bg-[#111111]/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <AnimateIn>
              <p className="text-sm font-semibold text-red-400 uppercase tracking-widest mb-4">The Challenge</p>
              <h2 className="text-4xl font-bold mb-8">Sound Familiar?</h2>
              <ul className="space-y-4">
                {challenges.map((c) => (
                  <li key={c} className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-red-400 mt-2.5 shrink-0" />
                    <span className="text-[#A1A1AA] text-lg">{c}</span>
                  </li>
                ))}
              </ul>
            </AnimateIn>
            <AnimateIn delay={0.2}>
              <div className="glow-card rounded-xl p-10" style={{ borderColor: 'rgba(124,58,237,0.2)' }}>
                <p className="text-sm font-semibold text-[#7C3AED] uppercase tracking-widest mb-4">Our Approach</p>
                <h3 className="text-2xl font-bold mb-4">We Solve These Problems</h3>
                <p className="text-[#A1A1AA] leading-relaxed">
                  Our AI practice combines deep technical expertise with pragmatic business understanding. We don&apos;t just build models &mdash; we build AI systems that integrate seamlessly with your operations and deliver quantifiable results.
                </p>
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* AI Solutions */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <AnimateIn>
            <p className="text-sm font-semibold text-[#00E5FF] uppercase tracking-widest mb-4">Solutions</p>
            <h2 className="text-4xl lg:text-5xl font-bold">AI That Works</h2>
          </AnimateIn>
          <div className="mt-16 grid md:grid-cols-2 gap-6">
            {solutions.map((sol, i) => (
              <AnimateIn key={sol.title} delay={i * 0.1}>
                <motion.div whileHover={{ y: -4 }} className="glow-card rounded-xl p-8 h-full">
                  <div className="w-12 h-12 rounded-lg bg-[#7C3AED]/10 flex items-center justify-center mb-6">
                    <sol.icon size={24} className="text-[#7C3AED]" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{sol.title}</h3>
                  <p className="text-[#A1A1AA] leading-relaxed">{sol.desc}</p>
                </motion.div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture Approach */}
      <section className="py-24 bg-[#111111]/30">
        <div className="max-w-7xl mx-auto px-6">
          <AnimateIn>
            <p className="text-sm font-semibold text-[#7C3AED] uppercase tracking-widest mb-4">Our Process</p>
            <h2 className="text-4xl lg:text-5xl font-bold">Architecture Approach</h2>
          </AnimateIn>
          <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {architectureSteps.map((step, i) => (
              <AnimateIn key={step.step} delay={i * 0.1}>
                <div className="glow-card rounded-xl p-8 h-full">
                  <span className="text-4xl font-bold gradient-text">{step.step}</span>
                  <h3 className="text-lg font-semibold mt-4 mb-3">{step.title}</h3>
                  <p className="text-sm text-[#A1A1AA] leading-relaxed">{step.desc}</p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* ROI Metrics */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <AnimateIn>
            <p className="text-sm font-semibold text-[#00E5FF] uppercase tracking-widest mb-4">ROI</p>
            <h2 className="text-4xl lg:text-5xl font-bold mb-16">Measurable Impact</h2>
          </AnimateIn>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {metrics.map((m, i) => (
              <AnimateIn key={m.label} delay={i * 0.1}>
                <div className="glow-card rounded-xl p-8 text-center">
                  <m.icon size={24} className="text-[#00E5FF] mx-auto mb-4" />
                  <p className="text-4xl font-bold gradient-text">{m.value}</p>
                  <p className="mt-2 text-sm text-[#A1A1AA]">{m.label}</p>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-[#111111]/50">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <AnimateIn>
            <h2 className="text-4xl lg:text-5xl font-bold">
              Ready to Scale Your{' '}
              <span className="gradient-text">AI Strategy</span>?
            </h2>
            <p className="mt-6 text-lg text-[#A1A1AA]">
              Book a free AI strategy session with our experts.
            </p>
            {submitted ? (
              <div className="mt-8 flex items-center justify-center gap-2 text-[#00E5FF]">
                <CheckCircle2 size={20} />
                <span>We&apos;ll be in touch soon!</span>
              </div>
            ) : (
              <div className="mt-8 flex gap-3 max-w-md mx-auto">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-[#0A0A0A] border-[#222222] text-white placeholder:text-[#555] focus:border-[#7C3AED] h-12"
                />
                <Button onClick={handleLead} className="bg-[#7C3AED] hover:bg-[#7C3AED]/90 text-white font-semibold px-6 h-12 shrink-0">
                  Get Started
                </Button>
              </div>
            )}
          </AnimateIn>
        </div>
      </section>
    </div>
  );
}
