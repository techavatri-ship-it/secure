import { Banknote, ChevronRight, Phone, Lock, Truck, MapPin, Shield, Clock, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import heroSecurityImg from '../assets/hero-security.png';
import cashImg from '../assets/cash-logistics.png';

const services = ['Cash-in-Transit (CIT) Security', 'ATM Cash Replenishment Support', 'Cash Van Security Guards', 'Armed/Unarmed Security Personnel', 'Cash Escort Services', 'ATM Site Security', 'Cash Collection & Delivery Support', 'Vault & Cash Room Security', 'Cash Processing Centre Security', 'Cash Sorting Centre Security', 'Strong Room Security', 'Cash Movement Planning & Risk Assessment', 'Route Security & Escort Coordination', 'Emergency Response Support', '24×7 Security Monitoring', 'Security Supervisors for Cash Operations', 'GPS & Vehicle Monitoring Coordination', 'Incident Reporting & Documentation', 'Access Control at Cash Facilities', 'Security Audits & Compliance Support'];

const features = [
  { icon: Lock, title: 'Maximum Security', desc: 'Trained armed personnel with strict protocols for high-value cash transit.' },
  { icon: Truck, title: 'Secure Vehicles', desc: 'GPS-tracked armored cash vans with professional drivers.' },
  { icon: MapPin, title: 'Route Planning', desc: 'Risk-assessed route security with alternate routes and real-time monitoring.' },
  { icon: Clock, title: '24×7 Monitoring', desc: 'Continuous monitoring with immediate emergency response capability.' },
];

const process = [
  { step: '01', title: 'Risk Assessment', desc: 'Site and route evaluation with threat analysis' },
  { step: '02', title: 'Planning', desc: 'Customized security plan with backup protocols' },
  { step: '03', title: 'Personnel Deployment', desc: 'Trained armed guards and supervisors assigned' },
  { step: '04', title: 'Transit Execution', desc: 'Secure cash movement with GPS tracking' },
  { step: '05', title: 'Delivery & Documentation', desc: 'Safe handover with complete documentation' },
  { step: '06', title: 'Reporting', desc: 'Detailed incident-free completion report' },
];

const industries = ['Banks', 'ATM Service Providers', 'Cash Logistics Companies', 'Retail Chains', 'Financial Institutions', 'Cash Processing Centers', 'Currency Chests', 'NBFCs', 'E-commerce Companies', 'Payment Service Providers'];

export default function CashLogisticsPage() {
  return (
    <div className="min-h-screen bg-white">

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-white">
        {/* Full hero banner image */}
        <div className="absolute inset-0 pointer-events-none">
          <img src={heroSecurityImg} alt="" className="w-full h-full object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/20" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/30 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <Banknote className="w-4 h-4 text-white" />
              <span className="text-white text-sm font-medium">Cash Logistics Services</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 drop-shadow-lg">
              Secure <span className="text-yellow-400">Cash Transit</span> Solutions
            </h1>
            <p className="text-gray-200 text-lg max-w-3xl mx-auto mb-8">
              Professional cash-in-transit and logistics services for banks, ATM operators, and financial institutions — ensuring every rupee reaches safely.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/contact" className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-xl font-semibold transition-all hover:shadow-lg hover:shadow-red-900/50">
                Request Services <ChevronRight className="w-5 h-5" />
              </Link>
              <a href="tel:+911234567890" className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/30 hover:bg-white/20 text-white px-8 py-4 rounded-xl font-semibold transition-all">
                <Phone className="w-5 h-5 text-red-400" /> Call Now
              </a>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 text-center hover:bg-white/20 transition-all">
                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-6 h-6 text-yellow-400" />
                </div>
                <h4 className="text-white font-semibold mb-2">{title}</h4>
                <p className="text-gray-200 text-sm">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Complete Cash Security <span className="text-red-600">Services</span></h2>
            <p className="text-gray-600 text-lg">20+ specialized services for secure cash handling and logistics</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {services.map((service, i) => (
              <div key={i} className="flex items-start gap-3 bg-white border border-gray-200 rounded-xl p-4 hover:border-yellow-500/40 transition-colors">
                <div className="w-6 h-6 bg-yellow-50 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-yellow-600 font-bold text-xs">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <span className="text-gray-600 text-sm">{service}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Our Cash Transit <span className="text-red-600">Process</span></h2>
            <p className="text-gray-600 text-lg">6-step secure cash logistics workflow</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {process.map((p) => (
              <div key={p.step} className="bg-gray-50 border border-gray-200 rounded-2xl p-6 hover:border-yellow-500/50 transition-all">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-yellow-500 rounded-xl flex items-center justify-center font-bold text-gray-900">{p.step}</div>
                  <h3 className="text-gray-900 font-bold text-lg">{p.title}</h3>
                </div>
                <p className="text-gray-500 text-sm">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">Why Choose RedShield for <span className="text-red-600">Cash Logistics?</span></h2>
              <p className="text-gray-600 leading-relaxed mb-8">With 5+ years of secure cash handling experience, zero incident record speaks for our commitment to your financial security.</p>
              <div className="space-y-3">
                {['Licensed & insured cash transit operations', 'Background-verified armed personnel', 'GPS-enabled tracking on all vehicles', 'Real-time monitoring & communication', 'Comprehensive insurance coverage', 'Compliance with RBI & banking regulations'].map((p) => (
                  <div key={p} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-600 text-sm">{p}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white border border-yellow-200 rounded-3xl p-8">
              <Shield className="w-12 h-12 text-yellow-600 mb-6" />
              <h3 className="text-gray-900 font-bold text-2xl mb-4">Security Guaranteed</h3>
              <p className="text-gray-600 mb-6">Every cash transit operation is covered by comprehensive insurance and backed by our zero-incident commitment.</p>
              <div className="grid grid-cols-2 gap-4">
                {[{ value: '0', label: 'Security Incidents' }, { value: '24/7', label: 'Command Center' }].map((s) => (
                  <div key={s.label} className="bg-gray-50 rounded-xl p-4 text-center">
                    <div className="text-2xl font-bold text-yellow-600 mb-1">{s.value}</div>
                    <div className="text-gray-500 text-xs">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Industries We <span className="text-red-600">Serve</span></h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {industries.map((ind) => (
              <div key={ind} className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-center hover:border-yellow-500/50 transition-colors">
                <p className="text-gray-600 text-sm">{ind}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Banknote className="w-16 h-16 text-yellow-600 mx-auto mb-6" />
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">Need Secure Cash Transit Services?</h2>
          <p className="text-gray-600 text-lg mb-8">Get a customized cash logistics proposal with risk assessment and pricing.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-gray-900 px-8 py-4 rounded-xl font-semibold transition-all hover:shadow-lg hover:shadow-red-100">
              Request Proposal <ChevronRight className="w-5 h-5" />
            </Link>
            <Link to="/" className="inline-flex items-center justify-center gap-2 border border-gray-300 hover:border-red-400 text-gray-900 px-8 py-4 rounded-xl font-semibold transition-all">Back to Home</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
