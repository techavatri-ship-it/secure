import { Shield, Camera, Flame, Banknote, Users, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
  { icon: Shield, title: 'Security Services', href: '/security', color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-200', count: '13 Personnel Types', desc: '13 types of security personnel — armed, unarmed, VIP protection, bouncers and more.' },
  { icon: Camera, title: 'CCTV Services', href: '/cctv', color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-200', count: '20+ Services', desc: 'HD/4K installation, AMC, remote monitoring, NVR/DVR, biometrics and more.' },
  { icon: Flame, title: 'Fire Safety Services', href: '/fire-safety', color: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-200', count: '5 Categories', desc: 'Risk assessment, system installation, equipment supply, training and compliance.' },
  { icon: Banknote, title: 'Cash Logistics', href: '/cash-logistics', color: 'text-yellow-600', bg: 'bg-yellow-50', border: 'border-yellow-200', count: '20 Services', desc: 'Secure cash transit, ATM management, vault security and 24×7 monitoring.' },
  { icon: Users, title: 'Man Power Services', href: '/manpower', color: 'text-purple-600', bg: 'bg-purple-50', border: 'border-purple-200', count: '8 Categories', desc: 'Verified office staff, housekeeping, drivers, technical and logistics personnel.' },
];

export default function ServicesOverview() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-red-600 text-sm font-semibold uppercase tracking-widest">What We Offer</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mt-3 mb-5">
            Our <span className="text-red-600">5 Core Services</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            From security guards to CCTV systems, fire safety to cash logistics — complete protection under one roof.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map(({ icon: Icon, title, desc, href, color, bg, border, count }) => (
            <Link key={title} to={href}
              className="bg-white border-2 border-gray-100 hover:border-red-300 rounded-2xl p-7 group hover:shadow-xl hover:shadow-red-50 transition-all">
              <div className="flex items-start justify-between mb-5">
                <div className={`w-14 h-14 ${bg} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  <Icon className={`w-7 h-7 ${color}`} />
                </div>
                <span className={`text-xs font-semibold ${color} ${bg} px-3 py-1.5 rounded-full border ${border}`}>{count}</span>
              </div>
              <h3 className="text-gray-900 font-bold text-xl mb-3 group-hover:text-red-600 transition-colors">{title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-5">{desc}</p>
              <div className="flex items-center gap-2 text-red-600 text-sm font-semibold">
                <span>View Details</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
              </div>
            </Link>
          ))}

          <div className="bg-gradient-to-br from-red-600 to-red-700 rounded-2xl p-7 flex flex-col items-center justify-center text-center shadow-xl shadow-red-200">
            <Shield className="w-14 h-14 text-white mb-5" />
            <h3 className="text-white font-bold text-xl mb-3">Need Custom Solution?</h3>
            <p className="text-red-100 text-sm mb-6">Our experts design a tailored security package for your unique requirements.</p>
            <Link to="/contact" className="inline-flex items-center gap-2 bg-white hover:bg-red-50 text-red-600 px-6 py-3 rounded-xl font-semibold transition-all hover:shadow-lg">
              Get Free Quote <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
