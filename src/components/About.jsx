import { Shield, Target, Eye, Star, Users, Clock } from 'lucide-react';

const values = [
  { icon: Shield, title: 'Integrity', desc: 'Full transparency and honesty in all our dealings with clients and partners.' },
  { icon: Target, title: 'Precision', desc: 'Tailored security strategies designed for your specific needs.' },
  { icon: Eye, title: 'Vigilance', desc: 'Round-the-clock monitoring and proactive threat detection.' },
  { icon: Star, title: 'Excellence', desc: 'Trusted service backed by 5+ years of industry experience.' },
];

const milestones = [
  { icon: Users, value: '500+', label: 'Trained Personnel' },
  { icon: Clock, value: '24/7', label: 'Operations' },
  { icon: Shield, value: '100%', label: 'Compliance Rate' },
  { icon: Target, value: '1000+', label: 'Clients Served' },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-red-600 text-sm font-semibold uppercase tracking-widest">Who We Are</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mt-3 mb-5">
            About <span className="text-red-600">RedShieldSecure</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            A leading integrated security solutions company serving India's top corporations, institutions, and individuals since 2020.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div className="bg-white border border-gray-200 rounded-3xl p-8 lg:p-10 shadow-sm">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
            <p className="text-gray-600 leading-relaxed mb-6">
              At RedShieldSecure, our mission is to deliver world-class security services that give our clients complete peace of mind. We combine trained manpower, cutting-edge technology, and proven processes to create holistic security ecosystems.
            </p>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h3>
            <p className="text-gray-600 leading-relaxed mb-8">
              To be India's most trusted and innovative security solutions partner — setting new standards in safety, reliability, and professional excellence.
            </p>
            <div className="flex flex-wrap gap-3">
              {['ISO 9001:2015', 'PSARA Licensed', 'Government Approved', 'PF/ESI Compliant'].map((cert) => (
                <span key={cert} className="bg-green-50 border border-green-200 text-green-700 text-xs font-semibold px-3 py-1.5 rounded-full">
                  ✓ {cert}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {values.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-white border border-gray-200 rounded-2xl p-6 hover:border-red-300 hover:shadow-lg transition-all group">
                <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center mb-4 group-hover:bg-red-100 transition-colors">
                  <Icon className="w-6 h-6 text-red-600" />
                </div>
                <h4 className="text-gray-900 font-semibold text-lg mb-2">{title}</h4>
                <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {milestones.map(({ icon: Icon, value, label }) => (
            <div key={label} className="bg-white border border-gray-200 hover:border-red-300 rounded-2xl p-6 text-center hover:shadow-lg transition-all group">
              <div className="w-12 h-12 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-red-100 transition-colors">
                <Icon className="w-6 h-6 text-red-600" />
              </div>
              <div className="text-3xl font-bold text-red-600 mb-1">{value}</div>
              <div className="text-gray-600 text-sm font-medium">{label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
