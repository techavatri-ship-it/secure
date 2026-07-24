import { Shield, ChevronRight, Phone, CheckCircle2, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const personnel = [
  { name: 'Armed Security Officers (SO)', desc: 'Highly trained armed guards for high-risk premises and VIP security.', features: ['Licensed firearms', 'Ex-military personnel', 'Combat training', 'High-risk zone deployment'] },
  { name: 'Unarmed Security Officers (SO)', desc: 'Professional unarmed guards for corporate, retail and residential premises.', features: ['Access control', 'Visitor management', 'Patrol duties', 'CCTV monitoring'] },
  { name: 'Assistant Security Officers (ASO)', desc: 'Support officers assisting senior security staff in daily operations.', features: ['Entry/Exit management', 'Log book maintenance', 'ID verification', 'Support duties'] },
  { name: 'Security Supervisors', desc: 'Experienced supervisors managing guard teams and operations efficiently.', features: ['Team management', 'Shift scheduling', 'Incident reporting', 'Quality checks'] },
  { name: 'Vigilance Officers (I/B)', desc: 'Intelligence-based vigilance officers for internal security monitoring.', features: ['Internal investigations', 'Theft prevention', 'Surveillance', 'Risk analysis'] },
  { name: 'Security Head Guard', desc: 'Senior personnel overseeing entire site security and reporting.', features: ['Site supervision', 'Team coordination', 'Management reporting', 'Protocol enforcement'] },
  { name: 'Security Guard', desc: 'Reliable guards for round-the-clock protection of your premises.', features: ['Premises patrol', 'Access monitoring', 'Alarm response', '24/7 availability'] },
  { name: 'Ladies Guard', desc: 'Trained female security professionals for women-centric establishments.', features: ['Women safety', 'Frisking duties', 'Hostel security', 'Sensitive environments'] },
  { name: 'Fire Officer', desc: 'Certified fire safety officers handling emergency fire situations.', features: ['Fire equipment handling', 'Emergency response', 'Evacuation management', 'Fire drills'] },
  { name: 'Personnel Body Guards', desc: 'Close protection specialists for executives and VIP individuals.', features: ['Personal protection', 'Route planning', 'Threat assessment', 'Discrete operations'] },
  { name: 'Bouncers', desc: 'Physically trained bouncers for clubs, events and entertainment venues.', features: ['Crowd control', 'Entry management', 'Conflict resolution', 'Physical presence'] },
  { name: 'Gunman', desc: 'Armed gunmen for high-value asset and personnel protection.', features: ['Armed protection', 'High-value assets', 'Cash transit', 'VIP security'] },
  { name: 'VIP Protocol', desc: 'Protocol officers ensuring smooth and secure movement of VIPs.', features: ['Route security', 'Coordination', 'Event management', 'Dignitary protection'] },
];

const benefits = ['PSARA Licensed Personnel', 'Background Verified', 'Trained & Uniformed', 'PF/ESI Compliant', 'Ex-Military Personnel', 'Regular Training', 'Quick Deployment (24-48hrs)', 'Replacement Guarantee'];
const industries = ['Corporate Offices', 'IT Parks', 'Manufacturing Units', 'Warehouses', 'Residential Societies', 'Shopping Malls', 'Hotels & Resorts', 'Hospitals', 'Educational Institutions', 'Banks & ATMs', 'Construction Sites', 'Events & Exhibitions'];

export default function SecurityPage() {
  return (
    <div className="min-h-screen bg-white">

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-white">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-red-50 border border-red-200 rounded-full px-4 py-2 mb-6">
              <Shield className="w-4 h-4 text-red-600" />
              <span className="text-red-600 text-sm font-medium">Security Services</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Professional <span className="text-red-600">Security Personnel</span>
            </h1>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto mb-8">
              13 types of trained, verified, and uniformed security professionals — from armed guards to VIP protection specialists.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/contact" className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-gray-900 px-8 py-4 rounded-xl font-semibold transition-all hover:shadow-lg hover:shadow-red-100">
                Request Personnel <ChevronRight className="w-5 h-5" />
              </Link>
              <a href="tel:+911234567890" className="inline-flex items-center gap-2 border border-gray-300 hover:border-red-400 text-gray-900 px-8 py-4 rounded-xl font-semibold transition-all hover:bg-red-50">
                <Phone className="w-5 h-5 text-red-600" /> Call Now
              </a>
            </div>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {[{ value: '500+', label: 'Trained Personnel' }, { value: '100+', label: 'Active Deployments' }, { value: '24/7', label: 'Coverage' }, { value: '5+', label: 'Years Experience' }].map((s) => (
              <div key={s.label} className="bg-gray-50 border border-gray-200 rounded-2xl p-6 text-center hover:border-red-400 transition-colors">
                <div className="text-3xl font-bold text-red-600 mb-2">{s.value}</div>
                <div className="text-gray-500 text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Personnel Types */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">13 Types of <span className="text-red-600">Security Personnel</span></h2>
            <p className="text-gray-600 text-lg">Choose the right security professionals for your specific requirements</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {personnel.map((item, i) => (
              <div key={i} className="bg-white border border-gray-200 rounded-2xl p-6 hover:border-red-400 transition-all group">
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-10 h-10 bg-red-50 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-red-500/20 transition-colors">
                    <span className="text-red-600 font-bold text-sm">{String(i + 1).padStart(2, '0')}</span>
                  </div>
                  <div>
                    <h3 className="text-gray-900 font-semibold mb-2 group-hover:text-red-600 transition-colors">{item.name}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed mb-3">{item.desc}</p>
                    <div className="space-y-1.5">
                      {item.features.map((f, j) => (
                        <div key={j} className="flex items-center gap-2 text-gray-400 text-xs">
                          <CheckCircle2 className="w-3.5 h-3.5 text-green-600 flex-shrink-0" />{f}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">Why Choose Our <span className="text-red-600">Security Personnel?</span></h2>
              <p className="text-gray-600 leading-relaxed mb-8">Every officer undergoes rigorous background verification, comprehensive training, and continuous skill development before deployment.</p>
              <div className="grid sm:grid-cols-2 gap-4">
                {benefits.map((b) => (
                  <div key={b} className="flex items-center gap-3 bg-gray-50 border border-gray-200 rounded-xl p-4 hover:border-red-400 transition-colors">
                    <CheckCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                    <span className="text-gray-600 text-sm">{b}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gray-50 border border-gray-200 rounded-3xl p-8">
              <h3 className="text-gray-900 font-bold text-2xl mb-6">Our Hiring Process</h3>
              <div className="space-y-5">
                {[
                  { step: '01', title: 'Background Verification', desc: 'Police verification and reference checks' },
                  { step: '02', title: 'Physical & Medical Tests', desc: 'Fitness and health screening' },
                  { step: '03', title: 'Training Program', desc: 'Security protocols and skill training' },
                  { step: '04', title: 'PSARA Certification', desc: 'Compliance and licensing' },
                  { step: '05', title: 'Deployment', desc: 'Site-specific orientation and deployment' },
                ].map((p) => (
                  <div key={p.step} className="flex gap-4">
                    <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center flex-shrink-0 font-bold text-gray-900 text-sm">{p.step}</div>
                    <div>
                      <h4 className="text-gray-900 font-semibold mb-1">{p.title}</h4>
                      <p className="text-gray-500 text-sm">{p.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Industries We <span className="text-red-600">Serve</span></h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {industries.map((ind) => (
              <div key={ind} className="bg-white border border-gray-200 rounded-xl p-4 text-center hover:border-red-400 transition-colors">
                <p className="text-gray-600 text-sm">{ind}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Shield className="w-16 h-16 text-red-600 mx-auto mb-6" />
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">Ready to Deploy Security Personnel?</h2>
          <p className="text-gray-600 text-lg mb-8">Get a free consultation and customized security staffing plan within 24 hours.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-gray-900 px-8 py-4 rounded-xl font-semibold transition-all hover:shadow-lg hover:shadow-red-100">
              Request Free Quote <ChevronRight className="w-5 h-5" />
            </Link>
            <Link to="/" className="inline-flex items-center justify-center gap-2 border border-gray-300 hover:border-red-400 text-gray-900 px-8 py-4 rounded-xl font-semibold transition-all">
              Back to Home
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
