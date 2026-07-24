import { Camera, ChevronRight, Wifi, Monitor, Wrench, CheckCircle } from 'lucide-react';

const services = [
  { cat: 'Installation', items: ['CCTV Camera Installation', 'Wireless CCTV System Setup', 'IP Camera Installation', 'HD & 4K CCTV Camera Installation', 'Network Video Recorder (NVR) Installation', 'Digital Video Recorder (DVR) Installation'] },
  { cat: 'Smart Systems', items: ['Video Door Phone Installation', 'Biometric Attendance System', 'Access Control System Installation', 'Intercom System Installation', 'Remote Mobile Viewing Setup', 'CCTV Cabling & Network Infrastructure'] },
  { cat: 'Maintenance & Repair', items: ['CCTV Maintenance & AMC', 'CCTV Repair & Troubleshooting', 'CCTV System Upgrade', 'CCTV Health Check & Preventive Maintenance', 'Existing CCTV System Relocation', '24/7 Technical Support'] },
  { cat: 'Consultation', items: ['Security System Consultation', 'Site Survey', 'Commercial Security Solutions', 'Industrial Security Solutions', 'Residential Security Solutions'] },
];

const catIcons = [Camera, Wifi, Wrench, Monitor];
const catColors = ['from-blue-900/30 to-blue-800/10', 'from-purple-900/30 to-purple-800/10', 'from-orange-900/30 to-orange-800/10', 'from-green-900/30 to-green-800/10'];
const catBorders = ['border-blue-700/30', 'border-purple-700/30', 'border-orange-700/30', 'border-green-700/30'];
const catIconBg = ['bg-blue-600/20 text-blue-400', 'bg-purple-600/20 text-purple-400', 'bg-orange-600/20 text-orange-400', 'bg-green-600/20 text-green-400'];

export default function CCTVServices() {
  return (
    <section id="cctv" className="py-24 bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-600/10 border border-blue-600/30 rounded-full px-4 py-2 mb-4">
            <Camera className="w-4 h-4 text-blue-400" />
            <span className="text-blue-400 text-sm font-medium">Category 2</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-3 mb-5">
            CCTV <span className="text-red-500">Services</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Complete CCTV surveillance solutions — from installation to maintenance. We deploy industry-leading camera systems for 24/7 monitoring.
          </p>
        </div>

        {/* Featured Highlight */}
        <div className="bg-gradient-to-r from-gray-900 to-gray-900/50 border border-gray-700 rounded-3xl p-8 mb-12">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: 'HD & 4K Cameras', sub: 'Crystal clear footage' },
              { label: 'Remote Access', sub: 'View from anywhere' },
              { label: 'AMC Available', sub: 'Annual maintenance' },
              { label: '24/7 Support', sub: 'Always available' },
            ].map((item, i) => (
              <div key={i} className="text-center">
                <CheckCircle className="w-8 h-8 text-blue-400 mx-auto mb-3" />
                <p className="text-white font-semibold">{item.label}</p>
                <p className="text-gray-400 text-sm">{item.sub}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-6">
          {services.map((cat, i) => {
            const Icon = catIcons[i];
            return (
              <div key={i} className={`bg-gradient-to-br ${catColors[i]} border ${catBorders[i]} rounded-2xl p-7 hover:scale-[1.01] transition-transform`}>
                <div className="flex items-center gap-3 mb-6">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${catIconBg[i]}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-white font-bold text-xl">{cat.cat}</h3>
                </div>
                <ul className="space-y-3">
                  {cat.items.map((item, j) => (
                    <li key={j} className="flex items-start gap-2 text-gray-300 text-sm">
                      <ChevronRight className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* Industries served */}
        <div className="mt-12 bg-gray-900 border border-gray-800 rounded-2xl p-8">
          <h3 className="text-white font-bold text-xl mb-6 text-center">Industries We Serve</h3>
          <div className="flex flex-wrap gap-3 justify-center">
            {['Residential Societies', 'Apartments & Villas', 'Offices & Corporate', 'Factories & Warehouses', 'Retail Shops', 'Schools & Colleges', 'Hospitals', 'Hotels & Restaurants', 'Banks & ATMs', 'Construction Sites', 'Government Buildings'].map((ind) => (
              <span key={ind} className="bg-gray-800 border border-gray-700 text-gray-300 text-sm px-4 py-2 rounded-full hover:border-red-500/50 hover:text-white transition-colors">
                {ind}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-10 text-center">
          <a href="#contact" className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white px-8 py-4 rounded-xl font-semibold transition-all hover:shadow-lg hover:shadow-red-600/30">
            Get CCTV Installation Quote
            <ChevronRight className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
