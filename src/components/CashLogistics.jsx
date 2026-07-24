import { Banknote, ChevronRight, Lock, Truck, MapPin, Shield } from 'lucide-react';

const services = [
  'Cash-in-Transit (CIT) Security',
  'ATM Cash Replenishment Support',
  'Cash Van Security Guards',
  'Armed/Unarmed Security Personnel',
  'Cash Escort Services',
  'ATM Site Security',
  'Cash Collection & Delivery Support',
  'Vault & Cash Room Security',
  'Cash Processing Centre Security',
  'Cash Sorting Centre Security',
  'Strong Room Security',
  'Cash Movement Planning & Risk Assessment',
  'Route Security & Escort Coordination',
  'Emergency Response Support',
  '24×7 Security Monitoring',
  'Security Supervisors for Cash Operations',
  'GPS & Vehicle Monitoring Coordination',
  'Incident Reporting & Documentation',
  'Access Control at Cash Facilities',
  'Security Audits & Compliance Support',
];

const highlights = [
  { icon: Lock, title: 'Maximum Security', desc: 'Trained armed personnel for high-value cash transit.' },
  { icon: Truck, title: 'Secure Vehicles', desc: 'GPS tracked, armored cash vans with professional drivers.' },
  { icon: MapPin, title: 'Route Planning', desc: 'Risk-assessed route security and escort coordination.' },
  { icon: Shield, title: '24×7 Monitoring', desc: 'Continuous monitoring throughout transit and at facilities.' },
];

const industries = ['Banks', 'ATM Service Providers', 'Cash Logistics Companies', 'Retail Chains', 'Financial Institutions', 'Cash Processing Centers', 'Currency Chests', 'NBFCs'];

export default function CashLogistics() {
  return (
    <section id="cash" className="py-24 bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-yellow-600/10 border border-yellow-600/30 rounded-full px-4 py-2 mb-4">
            <Banknote className="w-4 h-4 text-yellow-400" />
            <span className="text-yellow-400 text-sm font-medium">Category 4</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-3 mb-5">
            Cash Logistics <span className="text-red-500">Services</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Secure cash transit and logistics solutions for banks, ATM operators, and financial institutions — ensuring every rupee reaches safely.
          </p>
        </div>

        {/* Highlights */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {highlights.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-gradient-to-br from-yellow-900/20 to-yellow-800/5 border border-yellow-700/20 rounded-2xl p-6 text-center hover:border-yellow-500/40 transition-all">
              <div className="w-12 h-12 bg-yellow-600/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                <Icon className="w-6 h-6 text-yellow-400" />
              </div>
              <h4 className="text-white font-semibold mb-2">{title}</h4>
              <p className="text-gray-400 text-sm">{desc}</p>
            </div>
          ))}
        </div>

        {/* Services Grid */}
        <div className="bg-gray-900 border border-gray-800 rounded-3xl p-8 mb-10">
          <h3 className="text-white font-bold text-xl mb-8 flex items-center gap-3">
            <Banknote className="w-6 h-6 text-yellow-400" />
            Complete Cash Security Services
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {services.map((service, i) => (
              <div key={i} className="flex items-start gap-2 bg-gray-950 border border-gray-800 rounded-xl p-4 hover:border-yellow-600/40 transition-colors">
                <ChevronRight className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                <span className="text-gray-300 text-sm">{service}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Industries */}
        <div className="bg-gradient-to-r from-yellow-900/20 to-yellow-800/10 border border-yellow-700/20 rounded-2xl p-8 mb-10">
          <h3 className="text-white font-bold text-xl mb-6 text-center">Industries We Serve</h3>
          <div className="flex flex-wrap gap-3 justify-center">
            {industries.map((ind) => (
              <span key={ind} className="bg-yellow-600/10 border border-yellow-600/30 text-yellow-300 text-sm px-4 py-2 rounded-full">
                {ind}
              </span>
            ))}
          </div>
        </div>

        <div className="text-center">
          <a href="#contact" className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white px-8 py-4 rounded-xl font-semibold transition-all hover:shadow-lg hover:shadow-red-600/30">
            Request Cash Logistics Services
            <ChevronRight className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
