import { Users, ChevronRight, Phone, Briefcase, Home, Car, HardHat, Wrench, Star, ShoppingBag, Package, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const categories = [
  { icon: Briefcase, title: 'Office & Administrative Staff', color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-200', items: ['Office Assistants', 'Data Entry Operators', 'Receptionists', 'Computer Operators', 'Back Office Executives', 'Office Boys'] },
  { icon: Home, title: 'Housekeeping Staff', color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-500/20', items: ['Housekeeping Associates', 'Janitors', 'Pantry Boys', 'Office Boys', 'Cleaning Staff'] },
  { icon: Car, title: 'Driver Services', color: 'text-purple-600', bg: 'bg-purple-50', border: 'border-purple-200', items: ['Car Drivers', 'Commercial Vehicle Drivers', 'Truck Drivers', 'Bus Driver'] },
  { icon: HardHat, title: 'Construction Manpower', color: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-200', items: ['Masons', 'Carpenters', 'Electricians', 'Plumbers', 'Welders', 'Painters', 'General Labourers'] },
  { icon: Wrench, title: 'Technical Manpower', color: 'text-cyan-600', bg: 'bg-cyan-50', border: 'border-cyan-500/20', items: ['Electricians', 'HVAC Technicians', 'CCTV Technicians', 'Fire Safety Technicians', 'Maintenance Technician'] },
  { icon: Star, title: 'Event Manpower', color: 'text-pink-600', bg: 'bg-pink-50', border: 'border-pink-500/20', items: ['Event Staff', 'Volunteers', 'Ushers', 'Crowd Management Staff'] },
  { icon: ShoppingBag, title: 'Retail & Sales Staff', color: 'text-yellow-600', bg: 'bg-yellow-50', border: 'border-yellow-200', items: ['Sales Executives', 'Cashiers', 'Store Keepers', 'Merchandisers'] },
  { icon: Package, title: 'Logistics & Supply Chain', color: 'text-teal-600', bg: 'bg-teal-50', border: 'border-teal-500/20', items: ['Pickers', 'Packers', 'Inventory Staff', 'Dispatch Executives', 'Warehouse Supervisors'] },
];

const benefits = [
  { title: 'Background Verified', desc: 'All staff undergo thorough police verification and background checks.' },
  { title: 'Trained & Skilled', desc: 'Each candidate is trained for their specific role before deployment.' },
  { title: 'Quick Deployment', desc: 'Deploy qualified staff within 24-48 hours of approval.' },
  { title: 'PF/ESI Compliant', desc: 'Fully compliant with labor laws — PF, ESI, minimum wages.' },
  { title: 'Replacement Guarantee', desc: 'Immediate replacement if any personnel does not meet expectations.' },
  { title: 'Pan India Coverage', desc: 'Manpower deployment across all major cities and states.' },
  { title: 'Flexible Contracts', desc: 'Monthly, quarterly, or annual contracts based on needs.' },
  { title: 'Dedicated Manager', desc: 'Single point of contact for all manpower requirements.' },
];

const process = [
  { step: '01', title: 'Requirement Analysis', desc: 'Understanding specific manpower needs and job roles' },
  { step: '02', title: 'Sourcing & Screening', desc: 'Database search and candidate screening' },
  { step: '03', title: 'Verification', desc: 'Background checks, police verification' },
  { step: '04', title: 'Training', desc: 'Role-specific training and orientation' },
  { step: '05', title: 'Deployment', desc: 'On-site deployment with documentation' },
  { step: '06', title: 'Ongoing Support', desc: 'Regular monitoring and replacements' },
];

export default function ManPowerPage() {
  return (
    <div className="min-h-screen bg-white">

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-white">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-purple-50 border border-purple-200 rounded-full px-4 py-2 mb-6">
              <Users className="w-4 h-4 text-purple-600" />
              <span className="text-purple-600 text-sm font-medium">Man Power Services</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Skilled & Verified <span className="text-red-600">Manpower Solutions</span>
            </h1>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto mb-8">
              8 categories of trained, background-verified, and reliable manpower — from office staff and housekeeping to technical and logistics personnel.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/contact" className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-gray-900 px-8 py-4 rounded-xl font-semibold transition-all hover:shadow-lg hover:shadow-red-100">
                Request Manpower <ChevronRight className="w-5 h-5" />
              </Link>
              <a href="tel:+911234567890" className="inline-flex items-center gap-2 border border-gray-300 hover:border-red-400 text-gray-900 px-8 py-4 rounded-xl font-semibold transition-all hover:bg-red-50">
                <Phone className="w-5 h-5 text-red-600" /> Call Now
              </a>
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
            {[{ value: '8+', label: 'Staff Categories' }, { value: '500+', label: 'Active Deployments' }, { value: '48hrs', label: 'Deployment Time' }, { value: '100%', label: 'Verified Staff' }].map((s) => (
              <div key={s.label} className="bg-gray-50 border border-purple-200 rounded-2xl p-6 text-center hover:border-purple-500/50 transition-all">
                <div className="text-3xl font-bold text-purple-600 mb-1">{s.value}</div>
                <div className="text-gray-500 text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">8 Manpower <span className="text-red-600">Categories</span></h2>
            <p className="text-gray-600 text-lg">Comprehensive staffing solutions across diverse roles</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {categories.map(({ icon: Icon, title, color, bg, border, items }) => (
              <div key={title} className={`bg-white border ${border} rounded-2xl p-6 hover:border-red-400 transition-all group`}>
                <div className="flex items-center gap-3 mb-5">
                  <div className={`w-11 h-11 ${bg} rounded-xl flex items-center justify-center`}>
                    <Icon className={`w-6 h-6 ${color}`} />
                  </div>
                  <h3 className="text-gray-900 font-bold text-sm leading-tight">{title}</h3>
                </div>
                <ul className="space-y-2">
                  {items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-gray-500 text-sm group-hover:text-gray-600 transition-colors">
                      <div className="w-1.5 h-1.5 bg-red-500 rounded-full flex-shrink-0" />{item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Why Choose Our <span className="text-red-600">Manpower Services?</span></h2>
            <p className="text-gray-600 text-lg">8 reasons to partner with RedShieldSecure for staffing</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {benefits.map(({ title, desc }) => (
              <div key={title} className="bg-gray-50 border border-gray-200 rounded-2xl p-6 hover:border-purple-500/50 transition-all">
                <CheckCircle className="w-10 h-10 text-green-600 mb-4" />
                <h3 className="text-gray-900 font-semibold mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Our Hiring <span className="text-red-600">Process</span></h2>
            <p className="text-gray-600 text-lg">6-step rigorous screening and deployment process</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {process.map((p) => (
              <div key={p.step} className="bg-white border border-gray-200 rounded-2xl p-6 hover:border-purple-500/50 transition-all">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 bg-purple-600 rounded-xl flex items-center justify-center font-bold text-gray-900">{p.step}</div>
                  <h3 className="text-gray-900 font-bold text-lg">{p.title}</h3>
                </div>
                <p className="text-gray-500 text-sm">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Compliance */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gray-50 border border-purple-200 rounded-3xl p-10">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">100% <span className="text-red-600">Compliance Guarantee</span></h2>
              <p className="text-gray-500 max-w-2xl mx-auto">We handle all labor law compliances so you can focus on your business. Zero hassle, complete peace of mind.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {['PF Registration & Compliance', 'ESI Coverage', 'Minimum Wages Act', 'Contract Labor Act', 'Payment of Bonus Act', 'Professional Tax', 'Workmen Compensation', 'Labour Welfare Fund'].map((c) => (
                <div key={c} className="flex items-center gap-3 bg-white rounded-xl p-4">
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                  <span className="text-gray-600 text-sm">{c}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Users className="w-16 h-16 text-purple-600 mx-auto mb-6" />
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">Need Skilled Manpower for Your Business?</h2>
          <p className="text-gray-600 text-lg mb-8">Share your requirement and get qualified, verified staff deployed within 48 hours.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" className="inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-gray-900 px-8 py-4 rounded-xl font-semibold transition-all hover:shadow-lg hover:shadow-red-100">
              Request Staffing Quote <ChevronRight className="w-5 h-5" />
            </Link>
            <Link to="/" className="inline-flex items-center justify-center gap-2 border border-gray-300 hover:border-red-400 text-gray-900 px-8 py-4 rounded-xl font-semibold transition-all">Back to Home</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
