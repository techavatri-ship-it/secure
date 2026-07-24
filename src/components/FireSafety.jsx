import { Flame, ChevronRight, AlertTriangle, Zap, Package, Settings, GraduationCap, Building } from 'lucide-react';

const categories = [
  {
    icon: AlertTriangle,
    title: 'Fire Protection Services',
    color: 'text-red-400',
    bg: 'bg-red-600/10',
    border: 'border-red-600/20',
    items: ['Fire Safety Management', 'Fire Risk Assessment', 'Fire Safety Audit', 'Fire Prevention Solutions', 'Emergency Response Planning', 'Fire Safety Consultancy'],
  },
  {
    icon: Zap,
    title: 'Fire Fighting Systems',
    color: 'text-orange-400',
    bg: 'bg-orange-600/10',
    border: 'border-orange-600/20',
    items: ['Fire Alarm System Installation', 'Fire Detection System', 'Smoke Detector Installation', 'Heat Detector Installation', 'Fire Hydrant System', 'Automatic Sprinkler System', 'Fire Suppression Systems', 'Hose Reel System', 'Fire Pumps Installation', 'Fire Water Tank Solutions'],
  },
  {
    icon: Package,
    title: 'Fire Equipment Supply',
    color: 'text-yellow-400',
    bg: 'bg-yellow-600/10',
    border: 'border-yellow-600/20',
    items: ['Fire Extinguishers (ABC, CO₂, Foam, Water Mist, Clean Agent)', 'Fire Blankets', 'Emergency Exit Lights', 'Fire Signage', 'Fire Safety PPE', 'Gas Leak Detection Systems'],
  },
  {
    icon: Settings,
    title: 'Testing & Maintenance',
    color: 'text-blue-400',
    bg: 'bg-blue-600/10',
    border: 'border-blue-600/20',
    items: ['Fire Extinguisher Refilling', 'Fire Extinguisher Servicing', 'Fire Alarm Testing', 'Hydrant System Testing', 'Sprinkler System Maintenance', 'Annual Maintenance Contracts (AMC)', 'Fire Equipment Inspection', 'Preventive Maintenance'],
  },
  {
    icon: GraduationCap,
    title: 'Training & Compliance',
    color: 'text-green-400',
    bg: 'bg-green-600/10',
    border: 'border-green-600/20',
    items: ['Fire Safety Training', 'Fire Drill Management', 'Emergency Evacuation Training', 'First Aid Training', 'Fire Warden Training', 'Safety Awareness Programs'],
  },
];

const industries = ['Factories & Manufacturing', 'Textile Industries', 'Chemical Industries', 'Warehouses', 'Commercial Buildings', 'Corporate Offices', 'Hospitals', 'Hotels', 'Schools & Colleges', 'Shopping Malls', 'Residential Societies', 'Construction Sites'];

export default function FireSafety() {
  return (
    <section id="fire" className="py-24 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-orange-600/10 border border-orange-600/30 rounded-full px-4 py-2 mb-4">
            <Flame className="w-4 h-4 text-orange-400" />
            <span className="text-orange-400 text-sm font-medium">Category 3</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-3 mb-5">
            Fire Safety <span className="text-red-500">Services</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            End-to-end fire safety solutions — from risk assessment and system installation to training and compliance. We keep your premises fire-safe.
          </p>
        </div>

        {/* Emergency Banner */}
        <div className="bg-gradient-to-r from-red-900/50 to-orange-900/30 border border-red-700/40 rounded-2xl p-6 mb-12 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-red-600 rounded-xl flex items-center justify-center flex-shrink-0">
              <Flame className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-white font-bold text-lg">Fire Emergency? Call Us Immediately</p>
              <p className="text-gray-300 text-sm">24/7 Emergency Fire Safety Support Available</p>
            </div>
          </div>
          <a href="tel:+911234567890" className="bg-red-600 hover:bg-red-500 text-white px-6 py-3 rounded-xl font-semibold transition-colors whitespace-nowrap">
            📞 Call Now
          </a>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {categories.map(({ icon: Icon, title, color, bg, border, items }) => (
            <div key={title} className={`bg-gray-950 border ${border} rounded-2xl p-6 hover:scale-[1.01] transition-transform`}>
              <div className="flex items-center gap-3 mb-5">
                <div className={`w-11 h-11 ${bg} rounded-xl flex items-center justify-center`}>
                  <Icon className={`w-6 h-6 ${color}`} />
                </div>
                <h3 className="text-white font-bold text-base">{title}</h3>
              </div>
              <ul className="space-y-2.5">
                {items.map((item, j) => (
                  <li key={j} className="flex items-start gap-2 text-gray-300 text-sm">
                    <ChevronRight className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Industries */}
        <div className="bg-gray-950 border border-gray-800 rounded-2xl p-8">
          <div className="flex items-center gap-3 mb-6">
            <Building className="w-6 h-6 text-red-500" />
            <h3 className="text-white font-bold text-xl">Industries We Serve</h3>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
            {industries.map((ind) => (
              <div key={ind} className="bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-center hover:border-orange-500/50 transition-colors">
                <p className="text-gray-300 text-sm">{ind}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 text-center">
          <a href="#contact" className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white px-8 py-4 rounded-xl font-semibold transition-all hover:shadow-lg hover:shadow-red-600/30">
            Request Fire Safety Audit
            <ChevronRight className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
