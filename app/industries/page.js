'use client';

import { motion } from 'framer-motion';
import { Plane, Landmark, ShoppingCart, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

function FadeIn({ children, delay = 0, className = '' }) {
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-50px' }} transition={{ duration: 0.5, delay }} className={className}>{children}</motion.div>
  );
}

const industries = [
  {
    icon: Plane, title: 'Travel & Hospitality', primary: true, href: '/travel-solutions',
    desc: 'End-to-end technology solutions for airlines, OTAs, hotels, and travel companies.',
    solutions: ['Booking engines & reservation systems', 'OTA platform development', 'GDS integration (Amadeus, Sabre)', 'Travel CRM & loyalty platforms', 'Revenue management systems', 'AI-powered personalization'],
  },
  {
    icon: Landmark, title: 'Banking, Financial Services & Insurance', href: '/bfsi-solutions',
    desc: 'Secure, compliant technology for banks, insurers, and fintech companies.',
    solutions: ['Payment processing platforms', 'Digital lending & origination', 'AI fraud detection & prevention', 'Regulatory compliance automation', 'Risk assessment systems', 'Customer onboarding (KYC/AML)'],
  },
  {
    icon: ShoppingCart, title: 'Digital Commerce', href: '/digital-commerce-solutions',
    desc: 'Scalable commerce platforms for D2C brands, marketplaces, and retailers.',
    solutions: ['Headless e-commerce platforms', 'Multi-vendor marketplace systems', 'Payment gateway integration', 'AI product recommendations', 'Omnichannel commerce', 'Inventory & fulfillment'],
  },
];

export default function IndustriesPage() {
  return (
    <div>
      <section className="pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-6">
          <FadeIn>
            <p className="text-sm font-semibold text-[#0066FF] uppercase tracking-widest mb-4">Industries</p>
            <h1 className="text-5xl lg:text-6xl font-bold text-[#0A2540] max-w-4xl">Deep Expertise in <span className="text-[#0066FF]">Three Industries</span></h1>
            <p className="mt-6 text-lg text-[#6B7280] max-w-2xl">We focus on industries where technology creates the most business value.</p>
          </FadeIn>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6 space-y-8">
          {industries.map((ind, i) => (
            <FadeIn key={ind.title}>
              <div className={`bg-white rounded-xl border p-8 lg:p-10 shadow-sm ${ind.primary ? 'border-[#0066FF]/20' : 'border-[#E5E7EB]'}`}>
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 rounded-lg bg-[#0066FF]/10 flex items-center justify-center shrink-0">
                    <ind.icon size={24} className="text-[#0066FF]" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="text-2xl font-bold text-[#0A2540]">{ind.title}</h3>
                      {ind.primary && <span className="text-xs px-2.5 py-1 rounded-full bg-[#0066FF]/10 text-[#0066FF] font-semibold">Primary</span>}
                    </div>
                    <p className="text-[#6B7280] mb-6">{ind.desc}</p>
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-6">
                      {ind.solutions.map(sol => (
                        <div key={sol} className="flex items-center gap-2">
                          <CheckCircle2 size={14} className="text-[#0066FF] shrink-0" />
                          <span className="text-sm text-[#6B7280]">{sol}</span>
                        </div>
                      ))}
                    </div>
                    <Link href={ind.href}>
                      <Button variant="outline" className="border-[#E5E7EB] text-[#0066FF] hover:bg-[#F7F9FC] font-semibold">
                        View Solutions <ArrowRight className="ml-2" size={14} />
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      <section className="py-20 bg-[#F7F9FC]">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <FadeIn>
            <h2 className="text-4xl font-bold text-[#0A2540] mb-4">Ready to Get Started?</h2>
            <p className="text-[#6B7280] mb-8">Let&apos;s discuss how our industry expertise can help your business.</p>
            <Link href="/contact"><Button size="lg" className="bg-[#0066FF] text-white hover:bg-[#0055DD] font-semibold px-8 h-12">Contact Us <ArrowRight className="ml-2" size={18} /></Button></Link>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
