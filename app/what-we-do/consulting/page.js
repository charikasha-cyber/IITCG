'use client';
import { motion } from 'framer-motion';
import { ArrowRight, Target, Users, Lightbulb, BarChart3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
function FadeIn({ children, delay = 0, className = '' }) { return (<motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-50px' }} transition={{ duration: 0.5, delay }} className={className}>{children}</motion.div>); }
const services = [
  { icon: Target, title: 'Technology Strategy', desc: 'Define your digital roadmap with clear priorities, timelines, and measurable outcomes aligned to business goals.' },
  { icon: Users, title: 'Architecture Advisory', desc: 'Expert guidance on enterprise architecture, system design, and technology stack selection for scalable solutions.' },
  { icon: Lightbulb, title: 'Digital Transformation', desc: 'End-to-end transformation programs covering process optimization, technology modernization, and change management.' },
  { icon: BarChart3, title: 'AI Readiness Assessment', desc: 'Evaluate your organization\'s AI maturity, identify high-impact use cases, and build a pragmatic AI adoption roadmap.' },
];
export default function ConsultingPage() {
  return (
    <div>
      <section className="pt-32 pb-16"><div className="max-w-7xl mx-auto px-6"><FadeIn>
        <p className="text-sm font-semibold text-[#0066FF] uppercase tracking-widest mb-4">Consulting</p>
        <h1 className="text-5xl lg:text-6xl font-bold text-[#0A2540] max-w-4xl">Strategic Technology <span className="text-[#0066FF]">Consulting</span></h1>
        <p className="mt-6 text-lg text-[#6B7280] max-w-2xl">Expert-led consulting that bridges the gap between business strategy and technology execution.</p>
      </FadeIn></div></section>
      <section className="py-20 bg-[#F7F9FC]"><div className="max-w-7xl mx-auto px-6">
        <FadeIn><h2 className="text-3xl font-bold text-[#0A2540] mb-10">What We Deliver</h2></FadeIn>
        <div className="grid md:grid-cols-2 gap-6">{services.map((s, i) => (
          <FadeIn key={s.title} delay={i * 0.1}><div className="bg-white rounded-xl border border-[#E5E7EB] p-8 shadow-sm h-full"><s.icon size={28} className="text-[#0066FF] mb-5" /><h3 className="text-xl font-bold text-[#0A2540] mb-2">{s.title}</h3><p className="text-[#6B7280] leading-relaxed">{s.desc}</p></div></FadeIn>
        ))}</div>
      </div></section>
      <section className="py-20 text-center"><FadeIn><h2 className="text-3xl font-bold text-[#0A2540] mb-6">Need Strategic Guidance?</h2><Link href="/contact"><Button size="lg" className="bg-[#0066FF] text-white hover:bg-[#0055DD] font-semibold px-8 h-12">Talk to a Consultant <ArrowRight className="ml-2" size={18} /></Button></Link></FadeIn></section>
    </div>
  );
}
