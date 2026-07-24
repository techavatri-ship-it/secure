import { Shield, ChevronRight } from 'lucide-react';

const personnel = [
  { name: 'Armed Security Officers (SO)', desc: 'Highly trained armed guards for high-risk premises and VIP security.' },
  { name: 'Unarmed Security Officers (SO)', desc: 'Professional unarmed guards for corporate, retail and residential premises.' },
  { name: 'Assistant Security Officers (ASO)', desc: 'Support officers assisting senior security staff in daily operations.' },
  { name: 'Security Supervisors', desc: 'Experienced supervisors managing guard teams and operations efficiently.' },
  { name: 'Vigilance Officers (I/B)', desc: 'Intelligence-based vigilance officers for internal security monitoring.' },
  { name: 'Security Head Guard', desc: 'Senior personnel overseeing entire site security and reporting.' },
  { name: 'Security Guard', desc: 'Reliable guards for round-the-clock protection of your premises.' },
  { name: 'Ladies Guard', desc: 'Trained female security professionals for women-centric establishments.' },
  { name: 'Fire Officer', desc: 'Certified fire safety officers handling emergency fire situations.' },
  { name: 'Personnel Body Guards', desc: 'Close protection specialists for executives and VIP individuals.' },
  { name: 'Bouncers', desc: 'Physically trained bouncers for clubs, events and entertainment venues.' },
  { name: 'Gunman', desc: 'Armed gunmen for high-value asset and personnel protection.' },
  { name: 'VIP Protocol', desc: 'Protocol officers ensuring smooth and secure movement of VIPs.' },
];

export default function SecurityServices() {
  return (
    <section id="security" className="py-24 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-red-600/10 border border-red-600/30 rounded-full px-4 py-2 mb-4">
            <Shield className="w-4 h-4 text-red-500" />
            <span className="text-red-400 text-sm font-medium">Category 1</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-3 mb-5">
            Security <span className="text-red-500">Services</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Comprehensive security personnel solutions — from armed guards to VIP protection, we deploy the right people for every security requirement.
          </p>
        </div>

        {/* Top Banner */}
        <div className="bg-gradient-to-r from-red-900/40 via-red-800/30 to-red-900/40 border border-red-700/30 rounded-3xl p-8 mb-12 text-center">
          <h3 className="text-2xl font-bold text-white mb-3">13 Types of Security Personnel</h3>
          <p className="text-gray-300">PSARA licensed | Trained & Uniformed | Background Verified | PF/ESI Compliant</p>
          <div className="flex flex-wrap justify-center gap-3 mt-6">
            {['PSARA Licensed', 'Background Verified', 'Uniformed Staff', 'PF/ESI Covered', '24/7 Deployment'].map((tag) => (
              <span key={tag} className="bg-red-600/20 text-red-300 text-xs px-3 py-1.5 rounded-full border border-red-600/30">{tag}</span>
            ))}
          </div>
        </div>

        {/* Personnel Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {personnel.map((item, i) => (
            <div key={i} className="bg-gray-950 border border-gray-800 rounded-2xl p-6 hover:border-red-600/50 hover:bg-gray-950/80 transition-all group cursor-pointer">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-red-600/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-red-600/20 transition-colors">
                  <span className="text-red-500 font-bold text-sm">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-2 group-hover:text-red-400 transition-colors">{item.name}</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-1 text-red-500 text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                <span>Learn More</span>
                <ChevronRight className="w-4 h-4" />
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <a href="#contact" className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white px-8 py-4 rounded-xl font-semibold transition-all hover:shadow-lg hover:shadow-red-600/30">
            Request Security Personnel
            <ChevronRight className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
