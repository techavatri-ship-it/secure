import { Flame, ChevronRight, Phone, AlertTriangle, Zap, Package, Settings, GraduationCap, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import heroSecurityImg from '../assets/hero-security.png';
import fireSafetyImg from '../assets/fire-safety.png';
import fireProtectionImg from '../assets/fire-protection.png';
import fireFightingImg from '../assets/fire-fighting.png';
import fireEquipmentImg from '../assets/fire-equipment.png';
import fireTestingImg from '../assets/fire-testing.png';
import fireTrainingImg from '../assets/fire-training.png';

const services = [
  { img: fireProtectionImg, icon: AlertTriangle, title: 'Fire Protection Services', color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-200', items: ['Fire Safety Management', 'Fire Risk Assessment', 'Fire Safety Audit', 'Fire Prevention Solutions', 'Emergency Response Planning', 'Fire Safety Consultancy'] },
  { img: fireFightingImg,   icon: Zap, title: 'Fire Fighting Systems', color: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-200', items: ['Fire Alarm System Installation', 'Smoke & Heat Detector Installation', 'Fire Hydrant System', 'Automatic Sprinkler System', 'Fire Suppression Systems', 'Fire Pumps Installation'] },
  { img: fireEquipmentImg,  icon: Package, title: 'Fire Equipment Supply', color: 'text-yellow-600', bg: 'bg-yellow-50', border: 'border-yellow-200', items: ['Fire Extinguishers (ABC, CO₂, Foam, Water Mist, Clean Agent)', 'Fire Blankets', 'Emergency Exit Lights', 'Fire Signage', 'Fire Safety PPE', 'Gas Leak Detection Systems'] },
  { img: fireTestingImg,    icon: Settings, title: 'Testing & Maintenance', color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-200', items: ['Fire Extinguisher Refilling & Servicing', 'Fire Alarm Testing', 'Hydrant System Testing', 'Sprinkler Maintenance', 'Annual Maintenance Contracts (AMC)', 'Fire Equipment Inspection'] },
  { img: fireTrainingImg,   icon: GraduationCap, title: 'Training & Compliance', color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-500/20', items: ['Fire Safety Training', 'Fire Drill Management', 'Emergency Evacuation Training', 'First Aid Training', 'Fire Warden Training', 'Safety Awareness Programs'] },
];

const extinguishers = [
  { type: 'ABC Powder', use: 'Wood, Paper, Flammable Liquids, Electrical', color: 'bg-red-600' },
  { type: 'CO₂', use: 'Electrical Equipment, Flammable Liquids', color: 'bg-slate-600' },
  { type: 'Foam', use: 'Flammable Liquids, Wood, Paper', color: 'bg-blue-600' },
  { type: 'Water Mist', use: 'General Purpose, Safe on Electrical', color: 'bg-cyan-600' },
  { type: 'Clean Agent', use: 'Sensitive Equipment, Data Centers', color: 'bg-green-600' },
];

const industries = ['Factories & Manufacturing', 'Textile Industries', 'Chemical Industries', 'Warehouses', 'Commercial Buildings', 'Corporate Offices', 'Hospitals', 'Hotels', 'Schools & Colleges', 'Shopping Malls', 'Residential Societies', 'Construction Sites'];

export default function FireSafetyPage() {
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
          {/* Emergency Banner */}
          <div className="bg-red-50 border border-red-200 rounded-2xl p-6 mb-12 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Flame className="w-10 h-10 text-red-600 flex-shrink-0" />
              <div>
                <p className="text-gray-900 font-bold text-lg">Fire Emergency? Call Immediately</p>
                <p className="text-gray-600 text-sm">24/7 Emergency Fire Safety Support Available</p>
              </div>
            </div>
          </div>

          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/30 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
              <Flame className="w-4 h-4 text-white" />
              <span className="text-white text-sm font-medium">Fire Safety Services</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 drop-shadow-lg">
              Complete <span className="text-orange-400">Fire Safety</span> Solutions
            </h1>
            <p className="text-gray-200 text-lg max-w-3xl mx-auto mb-8">
              From risk assessment and system installation to training and compliance — we keep your premises fire-safe and compliant.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/contact" className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-xl font-semibold transition-all hover:shadow-lg hover:shadow-red-900/50">
                Request Fire Audit <ChevronRight className="w-5 h-5" />
              </Link>
              <a href="tel:+911234567890" className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/30 hover:bg-white/20 text-white px-8 py-4 rounded-xl font-semibold transition-all">
                <Phone className="w-5 h-5 text-red-400" /> Call Expert
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Our Fire Safety <span className="text-red-600">Services</span></h2>
            <p className="text-gray-600 text-lg">5 comprehensive categories covering all fire safety needs</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map(({ img, icon: Icon, title, color, bg, border, items }) => (
              <div key={title} className={`bg-white border ${border} rounded-2xl overflow-hidden hover:border-red-400 hover:shadow-xl hover:shadow-red-50 transition-all group`}>
                {/* Image — transparent PNG on gradient bg */}
                <div className="relative h-48 bg-gradient-to-br from-orange-50 to-red-100 flex items-end justify-center overflow-hidden">
                  <div className="absolute inset-0 opacity-10"
                    style={{ backgroundImage: 'radial-gradient(circle, #ea580c 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
                  {/* colored icon top-left */}
                  <div className={`absolute top-3 left-3 w-9 h-9 ${bg} border border-white/60 rounded-xl flex items-center justify-center shadow z-10`}>
                    <Icon className={`w-5 h-5 ${color}`} />
                  </div>
                  <img
                    src={img}
                    alt={title}
                    className="h-44 w-auto object-contain object-bottom drop-shadow-lg group-hover:scale-105 transition-transform duration-300 relative z-10"
                  />
                </div>
                {/* Title + list */}
                <div className="p-5 border-t border-gray-100">
                  <h3 className="text-gray-900 font-bold text-base mb-3 group-hover:text-red-600 transition-colors">{title}</h3>
                  <ul className="space-y-2">
                    {items.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-gray-600 text-sm">
                        <ChevronRight className="w-4 h-4 text-red-500 mt-0.5 shrink-0" />{item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Extinguishers */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Fire Extinguisher <span className="text-red-600">Types</span></h2>
            <p className="text-gray-600 text-lg">Choose the right extinguisher for different fire types</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {extinguishers.map((ext) => (
              <div key={ext.type} className="bg-gray-50 border border-gray-200 rounded-2xl p-6 text-center hover:border-orange-500/50 transition-all">
                <div className={`w-16 h-20 ${ext.color} rounded-lg mx-auto mb-4 flex items-center justify-center relative`}>
                  <div className="absolute top-0 w-8 h-3 bg-gray-300 rounded-t-lg" />
                  <Flame className="w-8 h-8 text-gray-900" />
                </div>
                <h4 className="text-gray-900 font-bold mb-2">{ext.type}</h4>
                <p className="text-gray-500 text-xs leading-relaxed">{ext.use}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 bg-gray-50 border border-gray-200 rounded-2xl p-8">
            <h3 className="text-gray-900 font-bold text-xl mb-6 text-center">Fire Extinguisher Services</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {['Supply & Installation', 'Refilling Services', 'Annual Maintenance', 'Safety Training'].map((s) => (
                <div key={s} className="flex items-center gap-3 bg-white border border-gray-200 rounded-xl p-4">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                  <span className="text-gray-600 text-sm">{s}</span>
                </div>
              ))}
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
          <Flame className="w-16 h-16 text-orange-600 mx-auto mb-6" />
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">Ensure Fire Safety Compliance Today</h2>
          <p className="text-gray-600 text-lg mb-8">Schedule a fire safety audit and get a compliance report with actionable recommendations.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-gray-900 px-8 py-4 rounded-xl font-semibold transition-all hover:shadow-lg hover:shadow-red-100">
              Book Fire Audit <ChevronRight className="w-5 h-5" />
            </Link>
            <Link to="/" className="inline-flex items-center justify-center gap-2 border border-gray-300 hover:border-red-400 text-gray-900 px-8 py-4 rounded-xl font-semibold transition-all">Back to Home</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
