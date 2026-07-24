import { Shield, Clock, BadgeCheck, Users, MapPin, CheckCircle, HeadphonesIcon, Zap } from 'lucide-react';

const reasons = [
  { icon: Shield, title: 'PSARA Licensed', desc: 'Fully licensed under PSARA — operating with complete legal compliance.' },
  { icon: BadgeCheck, title: 'ISO 9001:2015 Certified', desc: 'Quality management certified ensuring consistent service delivery.' },
  { icon: Users, title: 'Expert Personnel', desc: 'Ex-servicemen, background-verified and trained for diverse security scenarios.' },
  { icon: Clock, title: '5+ Years Experience', desc: 'Over 5 years of trusted security solutions across India.' },
  { icon: MapPin, title: 'Pan India Presence', desc: 'Operational across all major cities and states with consistent service.' },
  { icon: HeadphonesIcon, title: '24/7 Support', desc: 'Round-the-clock command center for immediate response to any situation.' },
  { icon: Zap, title: 'Quick Deployment', desc: 'Rapid mobilization of trained personnel within 24-48 hours.' },
  { icon: CheckCircle, title: 'Compliance Guaranteed', desc: 'PF, ESI, minimum wages and all labor law compliances handled by us.' },
];

const testimonials = [
  { name: 'Rajesh Sharma', role: 'Facility Manager, TechPark Mumbai', text: 'RedShieldSecure has been our security partner for 3 years. Their guards are professional, disciplined and responsive. Highly recommended.' },
  { name: 'Priya Mehta', role: 'Operations Head, Apollo Hospital', text: 'The CCTV installation and security guard deployment was seamless. Their fire safety team conducted an excellent drill for our staff.' },
  { name: 'Anil Kumar', role: 'GM Security, Axis Bank', text: 'Their cash logistics and ATM security services are top-notch. Zero incidents in 2 years of partnership. Truly reliable.' },
];

export default function WhyUs() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-red-600 text-sm font-semibold uppercase tracking-widest">Why Choose Us</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mt-3 mb-5">
            The RedShield <span className="text-red-600">Advantage</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            We don't just provide security — we deliver peace of mind.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-24">
          {reasons.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-white border border-gray-200 rounded-2xl p-6 hover:border-red-300 hover:shadow-lg transition-all group">
              <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center mb-4 group-hover:bg-red-100 transition-colors">
                <Icon className="w-6 h-6 text-red-600" />
              </div>
              <h4 className="text-gray-900 font-semibold text-base mb-2">{title}</h4>
              <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center mb-12">
          <span className="text-red-600 text-sm font-semibold uppercase tracking-widest">Client Reviews</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mt-3">
            What Our Clients <span className="text-red-600">Say</span>
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map(({ name, role, text }) => (
            <div key={name} className="bg-gray-50 border border-gray-200 rounded-2xl p-7 hover:border-red-200 hover:shadow-lg transition-all">
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-700 text-sm leading-relaxed mb-6 italic">"{text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center text-white font-bold text-sm">{name[0]}</div>
                <div>
                  <p className="text-gray-900 font-semibold text-sm">{name}</p>
                  <p className="text-gray-500 text-xs">{role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
