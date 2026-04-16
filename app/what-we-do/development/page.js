'use client';
import { motion } from 'framer-motion';
import { ArrowRight, Code2, Layers, Globe, Smartphone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
function FadeIn({ children, delay = 0, className = '' }) { return (<motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-50px' }} transition={{ duration: 0.5, delay }} className={className}>{children}</motion.div>); }
const services = [
  { icon: Code2, title: 'Full-Stack Development', desc: 'Modern web and mobile applications built with React, Node.js, TypeScript, and cloud-native architectures.' },
  { icon: Layers, title: 'Microservices Architecture', desc: 'Decompose monoliths into scalable microservices with proper domain boundaries and API design.' },
  { icon: Globe, title: 'Cloud-Native Applications', desc: 'Applications designed for AWS, Azure, or GCP with container orchestration, serverless, and auto-scaling.' },
  { icon: Smartphone, title: 'Mobile Development', desc: 'Cross-platform mobile applications with React Native or native development for iOS and Android.' },
];
const technologies = ['React', 'Next.js', 'Node.js', 'TypeScript', 'Python', 'AWS', 'Azure', 'Kubernetes', 'Docker', 'GraphQL', 'PostgreSQL', 'MongoDB'];
export default function DevelopmentPage() {
  return (
    <div>
      <section className="pt-32 pb-16"><div className="max-w-7xl mx-auto px-6"><FadeIn>
        <p className="text-sm font-semibold text-[#0066FF] uppercase tracking-widest mb-4">Development</p>
        <h1 className="text-5xl lg:text-6xl font-bold text-[#0A2540] max-w-4xl">Modern <span className="text-[#0066FF]">Software Development</span></h1>
        <p className="mt-6 text-lg text-[#6B7280] max-w-2xl">Build scalable, maintainable applications with modern technology stacks and best practices.</p>
      </FadeIn></div></section>
      <section className="py-20 bg-[#F7F9FC]"><div className="max-w-7xl mx-auto px-6">
        <FadeIn><h2 className="text-3xl font-bold text-[#0A2540] mb-10">Development Services</h2></FadeIn>
        <div className="grid md:grid-cols-2 gap-6">{services.map((s, i) => (
          <FadeIn key={s.title} delay={i * 0.1}><div className="bg-white rounded-xl border border-[#E5E7EB] p-8 shadow-sm h-full"><s.icon size={28} className="text-[#0066FF] mb-5" /><h3 className="text-xl font-bold text-[#0A2540] mb-2">{s.title}</h3><p className="text-[#6B7280] leading-relaxed">{s.desc}</p></div></FadeIn>
        ))}</div>
      </div></section>
      <section className="py-20"><div className="max-w-7xl mx-auto px-6">
        <FadeIn><h2 className="text-3xl font-bold text-[#0A2540] mb-8">Technology Stack</h2></FadeIn>
        <FadeIn><div className="flex flex-wrap gap-3">{technologies.map(t => (<span key={t} className="px-4 py-2 rounded-full bg-[#F7F9FC] border border-[#E5E7EB] text-sm text-[#6B7280] font-medium">{t}</span>))}</div></FadeIn>
      </div></section>
      <section className="py-20 bg-[#F7F9FC] text-center"><FadeIn><h2 className="text-3xl font-bold text-[#0A2540] mb-6">Start Your Project</h2><Link href="/contact"><Button size="lg" className="bg-[#0066FF] text-white hover:bg-[#0055DD] font-semibold px-8 h-12">Talk to Us <ArrowRight className="ml-2" size={18} /></Button></Link></FadeIn></section>
    </div>
  );
}
