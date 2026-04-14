import Link from 'next/link';

const footerLinks = {
  Services: [
    { name: 'AI & GenAI', href: '/capabilities' },
    { name: 'Digital Engineering', href: '/capabilities' },
    { name: 'Cloud & DevOps', href: '/capabilities' },
    { name: 'Data Analytics', href: '/capabilities' },
  ],
  Industries: [
    { name: 'Travel & Hospitality', href: '/industries' },
    { name: 'Fintech', href: '/industries' },
    { name: 'Retail', href: '/industries' },
    { name: 'Healthcare', href: '/industries' },
  ],
  Company: [
    { name: 'About', href: '/about' },
    { name: 'Insights', href: '/insights' },
    { name: 'Contact', href: '/contact' },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-[#222222] bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div>
            <Link href="/" className="text-2xl font-bold">
              <span className="gradient-text">IITCG</span>
            </Link>
            <p className="mt-4 text-sm text-[#A1A1AA] leading-relaxed">
              International IT Consulting Group. Expert technology professionals
              delivering AI-first digital transformation.
            </p>
          </div>

          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
                {category}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-[#A1A1AA] hover:text-[#00E5FF] transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-[#222222] flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-[#A1A1AA]">
            &copy; {new Date().getFullYear()} IITCG. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-sm text-[#A1A1AA] hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="text-sm text-[#A1A1AA] hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
