'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Bot, Phone, Zap, Sparkles, ArrowRight, CheckCircle2, TrendingDown, Clock, Users, Target } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import Link from 'next/link';

function FadeIn({ children, delay = 0, className = '' }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-50px' }} transition={{ duration: 0.5, delay }} className={className}>
      {children}
    </motion.div>
  );
}

const problems = [
  'High operational costs from manual customer support and repetitive tasks',
  'Slow response times leading to poor customer satisfaction',
  'Inability to scale support during peak periods',
  'Disconnected data making it impossible to personalize experiences',
  'AI experiments that never reach production',
  'No clear strategy for AI adoption and ROI measurement',
];

const services = [
  { icon: Bot, title: 'AI Chatbots', desc: 'Intelligent conversational agents for customer service, sales support, and internal help desks. Handle 70% of inquiries autonomously.' },
  { icon: Phone, title: 'AI Call Center', desc: 'Automated voice support with natural language understanding. Reduce call handling time by 60% while improving satisfaction.' },
  { icon: Zap, title: 'Workflow Automation', desc: 'Intelligent process automation for document processing, data entry, approvals, and compliance workflows.' },
  { icon: Sparkles, title: 'GenAI Solutions', desc: 'Custom content generation, code assistants, knowledge bases, and AI-powered search and recommendation systems.' },
];

const benefits = [
  { value: '40%', label: 'Cost Reduction', desc: 'Average operational savings', icon: TrendingDown },
  { value: '80%', label: 'Faster Response', desc: 'Customer query resolution', icon: Clock },
  { value: '10x', label: 'Productivity', desc: 'Content & process throughput', icon: Target },
  { value: '70%', label: 'Automation Rate', desc: 'Of repetitive tasks handled', icon: Users },
];

const useCases = [
  { title: 'Customer Service Automation', desc: 'Deployed AI chatbot for a travel company handling 15,000+ inquiries/month. Reduced support costs by 45% while improving CSAT scores.' },
  { title: 'Document Processing', desc: 'Automated invoice and contract processing for a financial services firm. Reduced processing time from 48 hours to 15 minutes.' },
  { title: 'AI-Powered Call Center', desc: 'Implemented voice AI for an insurance company. Handles 60% of calls autonomously with seamless human handoff.' },
];

export default function AISolutionsPage() {
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, service: 'AI Strategy Call' }),
      });
      setSubmitted(true);
    } catch (err) { console.error(err); }
  };

  return (
    <div>
      {/* Hero */}
      <section className="pt-32 pb-20 lg:pt-40 lg:pb-28">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn>
            <p className="text-sm font-semibold text-[#0066FF] uppercase tracking-widest mb-6">AI Solutions</p>
            <h1 className="text-5xl lg:text-7xl font-bold text-[#0A2540] leading-[1.1] max-w-4xl">
              Reduce Costs and Improve Efficiency with <span className="text-[#0066FF]">AI Automation</span>
            </h1>
            <p className="mt-6 text-lg text-[#6B7280] max-w-2xl leading-relaxed">
              We help Travel, BFSI, and Digital Commerce companies implement production-grade AI systems that deliver measurable business value.
            </p>
            <Link href="#cta">
              <Button size="lg" className="mt-8 bg-[#0066FF] text-white hover:bg-[#0055DD] font-semibold px-8 h-12">
                Book AI Strategy Call <ArrowRight className="ml-2" size={18} />
              </Button>
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* Problem */}
      <section className="py-20 bg-[#F7F9FC]">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn>
            <p className="text-sm font-semibold text-[#0066FF] uppercase tracking-widest mb-4">The Challenge</p>
            <h2 className="text-3xl lg:text-4xl font-bold text-[#0A2540] mb-10">Why Companies Struggle with AI</h2>
          </FadeIn>
          <div className="grid md:grid-cols-2 gap-4">
            {problems.map((p, i) => (
              <FadeIn key={i} delay={i * 0.05}>
                <div className="flex items-start gap-3 bg-white rounded-lg border border-[#E5E7EB] p-5">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-500 mt-2 shrink-0" />
                  <span className="text-[#6B7280]">{p}</span>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Solution */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn>
            <p className="text-sm font-semibold text-[#0066FF] uppercase tracking-widest mb-4">Our Solution</p>
            <h2 className="text-3xl lg:text-4xl font-bold text-[#0A2540] mb-4">AI That Works in Production</h2>
            <p className="text-lg text-[#6B7280] max-w-2xl mb-12">
              We take AI from strategy to production in 90 days. Our solutions are built for enterprise scale with security, compliance, and monitoring built in.
            </p>
          </FadeIn>
          <div className="grid md:grid-cols-2 gap-6">
            {services.map((svc, i) => (
              <FadeIn key={svc.title} delay={i * 0.1}>
                <div className="bg-white rounded-xl border border-[#E5E7EB] p-8 shadow-sm hover:shadow-md transition-shadow h-full">
                  <svc.icon size={28} className="text-[#0066FF] mb-5" />
                  <h3 className="text-xl font-bold text-[#0A2540] mb-2">{svc.title}</h3>
                  <p className="text-[#6B7280] leading-relaxed">{svc.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-[#F7F9FC]">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn>
            <p className="text-sm font-semibold text-[#0066FF] uppercase tracking-widest mb-4">Benefits</p>
            <h2 className="text-3xl lg:text-4xl font-bold text-[#0A2540] mb-12">Measurable Impact</h2>
          </FadeIn>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((b, i) => (
              <FadeIn key={b.label} delay={i * 0.1}>
                <div className="bg-white rounded-xl border border-[#E5E7EB] p-6 text-center shadow-sm">
                  <b.icon size={24} className="text-[#0066FF] mx-auto mb-3" />
                  <p className="text-3xl font-bold text-[#0A2540]">{b.value}</p>
                  <p className="font-semibold text-sm text-[#0A2540] mt-1">{b.label}</p>
                  <p className="text-xs text-[#6B7280] mt-1">{b.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn>
            <p className="text-sm font-semibold text-[#0066FF] uppercase tracking-widest mb-4">Use Cases</p>
            <h2 className="text-3xl lg:text-4xl font-bold text-[#0A2540] mb-12">Real-World Results</h2>
          </FadeIn>
          <div className="grid md:grid-cols-3 gap-6">
            {useCases.map((uc, i) => (
              <FadeIn key={uc.title} delay={i * 0.1}>
                <div className="bg-white rounded-xl border border-[#E5E7EB] p-8 shadow-sm h-full">
                  <h3 className="text-lg font-bold text-[#0A2540] mb-3">{uc.title}</h3>
                  <p className="text-[#6B7280] text-sm leading-relaxed">{uc.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="py-20 bg-[#F7F9FC]">
        <div className="max-w-3xl mx-auto px-6">
          <FadeIn>
            <div className="text-center mb-10">
              <h2 className="text-3xl lg:text-4xl font-bold text-[#0A2540]">Book AI Strategy Call</h2>
              <p className="mt-3 text-[#6B7280]">Get a free 30-minute consultation with our AI experts.</p>
            </div>
            {submitted ? (
              <div className="bg-white rounded-xl border border-[#E5E7EB] p-12 text-center shadow-sm">
                <CheckCircle2 size={48} className="text-[#0066FF] mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-[#0A2540]">Thank you!</h3>
                <p className="text-[#6B7280] mt-2">We&apos;ll reach out within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-[#E5E7EB] p-8 shadow-sm space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <Label className="text-sm text-[#6B7280] mb-1.5 block">Name *</Label>
                    <Input required placeholder="Your name" value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="border-[#E5E7EB] h-11" />
                  </div>
                  <div>
                    <Label className="text-sm text-[#6B7280] mb-1.5 block">Email *</Label>
                    <Input required type="email" placeholder="you@company.com" value={form.email} onChange={e => setForm({...form, email: e.target.value})} className="border-[#E5E7EB] h-11" />
                  </div>
                </div>
                <div>
                  <Label className="text-sm text-[#6B7280] mb-1.5 block">Company</Label>
                  <Input placeholder="Company name" value={form.company} onChange={e => setForm({...form, company: e.target.value})} className="border-[#E5E7EB] h-11" />
                </div>
                <div>
                  <Label className="text-sm text-[#6B7280] mb-1.5 block">Message</Label>
                  <Textarea placeholder="Tell us about your AI needs..." value={form.message} onChange={e => setForm({...form, message: e.target.value})} rows={3} className="border-[#E5E7EB] resize-none" />
                </div>
                <Button type="submit" className="w-full bg-[#0066FF] text-white hover:bg-[#0055DD] font-semibold h-12">
                  Book AI Strategy Call <ArrowRight className="ml-2" size={16} />
                </Button>
              </form>
            )}
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
