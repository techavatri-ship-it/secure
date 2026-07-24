import { Users, ChevronRight, Briefcase, Home, Car, HardHat, Wrench, Star, ShoppingBag, Package } from 'lucide-react';

const categories = [
  {
    icon: Briefcase,
    title: 'Office & Administrative Staff',
    color: 'text-blue-400',
    bg: 'bg-blue-600/10',
    border: 'border-blue-600/20',
    items: ['Office Assistants', 'Data Entry Operators', 'Receptionists', 'Computer Operators', 'Back Office Executives', 'Office Boys'],
  },
  {
    icon: Home,
    title: 'Housekeeping Staff',
    color: 'text-green-400',
    bg: 'bg-green-600/10',
    border: 'border-green-600/20',
    items: ['Housekeeping Associates', 'Janitors', 'Pantry Boys', 'Office Boys', 'Cleaning Staff'],
  },
  {
    icon: Car,
    title: 'Driver Services',
    color: 'text-purple-400',
    bg: 'bg-purple-600/10',
    border: 'border-purple-600/20',
    items: ['Car Drivers', 'Commercial Vehicle Drivers', 'Truck Drivers', 'Bus Driver'],
  },
  {
    icon: HardHat,
    title: 'Construction Manpower',
    color: 'text-orange-400',
    bg: 'bg-orange-600/10',
    border: 'border-orange-600/20',
    items: ['Masons', 'Carpenters', 'Electricians', 'Plumbers', 'Welders', 'Painters', 'General Labourers'],
  },
  {
    icon: Wrench,
    title: 'Technical Manpower',
    color: 'text-cyan-400',
    bg: 'bg-cyan-600/10',
    border: 'border-cyan-600/20',
    items: ['Electricians', 'HVAC Technicians', 'CCTV Technicians', 'Fire Safety Technicians', 'Maintenance Technician'],
  },
  {
    icon: Star,
    title: 'Event Manpower',
    color: 'text-pink-400',
    bg: 'bg-pink-600/10',
    border: 'border-pink-600/20',
    items: ['Event Staff', 'Volunteers', 'Ushers', 'Crowd Management Staff'],
  },
  {
    icon: ShoppingBag,
    title: 'Retail & Sales Staff',
    color: 'text-yellow-400',
    bg: 'bg-yellow-600/10',
    border: 'border-yellow-600/20',
    items: ['Sales Executives', 'Cashiers', 'Store Keepers', 'Merchandisers'],
  },
  {
    icon: Package,
    title: 'Logistics & Supply Chain',
    color: 'text-teal-400',
    bg: 'bg-teal-600/10',
    border: 'border-teal-600/20',
    items: ['Pickers', 'Packers', 'Inventory Staff', 'Dispatch Executives', 'Warehouse Supervisors'],
  },
];

export default function ManPower() {
  return (
    <section id="manpower" className="py-24 bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-purple-600/10 border border-purple-600/30 rounded-full px-4 py-2 mb-4">
            <Users className="w-4 h-4 text-purple-400" />
            <span className="text-purple-400 text-sm font-medium">Category 5</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mt-3 mb-5">
            Man Power <span className="text-red-500">Services</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Reliable, trained, and verified manpower solutions across 8 categories — from office staff and housekeeping to technical and logistics personnel.
          </p>
        </div>

        {/* Stats Banner */}
        <div className="bg-gradient-to-r from-purple-900/30 via-gray-900 to-purple-900/30 border border-purple-700/30 rounded-3xl p-8 mb-12">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
            {[
              { value: '8+', label: 'Staff Categories' },
              { value: '5000+', label: 'Active Deployments' },
              { value: '48hrs', label: 'Deployment Time' },
              { value: '100%', label: 'Background Verified' },
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-3xl font-bold text-purple-400 mb-1">{stat.value}</div>
                <div className="text-gray-400 text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Categories Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {categories.map(({ icon: Icon, title, color, bg, border, items }) => (
            <div key={title} className={`bg-gray-950 border ${border} rounded-2xl p-6 hover:scale-[1.01] transition-transform group`}>
              <div className="flex items-center gap-3 mb-5">
                <div className={`w-11 h-11 ${bg} rounded-xl flex items-center justify-center`}>
                  <Icon className={`w-6 h-6 ${color}`} />
                </div>
                <h3 className="text-white font-bold text-sm leading-tight">{title}</h3>
              </div>
              <ul className="space-y-2">
                {items.map((item, j) => (
                  <li key={j} className="flex items-center gap-2 text-gray-400 text-sm group-hover:text-gray-300 transition-colors">
                    <div className="w-1.5 h-1.5 bg-red-500 rounded-full flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Benefits */}
        <div className="bg-gray-950 border border-gray-800 rounded-3xl p-8 mb-10">
          <h3 className="text-white font-bold text-xl mb-6 text-center">Why Choose Our Manpower Services?</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { title: 'Background Verified', desc: 'All staff undergo thorough police verification and background checks.' },
              { title: 'Trained & Skilled', desc: 'Each candidate is trained for their specific role before deployment.' },
              { title: 'Quick Deployment', desc: 'Deploy qualified staff within 24-48 hours of your requirement.' },
              { title: 'PF/ESI Compliant', desc: 'Fully compliant with labor laws — PF, ESI, minimum wages covered.' },
              { title: 'Replacement Guarantee', desc: 'Immediate replacement if any personnel does not meet expectations.' },
              { title: 'Pan India Coverage', desc: 'Manpower deployment across all major cities and states in India.' },
            ].map(({ title, desc }) => (
              <div key={title} className="flex items-start gap-3 bg-gray-900 rounded-xl p-4">
                <ChevronRight className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-white font-semibold text-sm mb-1">{title}</p>
                  <p className="text-gray-400 text-xs leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center">
          <a href="#contact" className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-500 text-white px-8 py-4 rounded-xl font-semibold transition-all hover:shadow-lg hover:shadow-red-600/30">
            Request Manpower Services
            <ChevronRight className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
}
