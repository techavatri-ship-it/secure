import { Building2, Home, Briefcase, Factory, ShoppingCart, GraduationCap, Heart, Hotel, Landmark, HardHat, Building } from 'lucide-react';

const industries = [
  { icon: Home, name: 'Residential Societies', desc: 'Gated communities, townships and housing societies.' },
  { icon: Building2, name: 'Apartments & Villas', desc: 'Premium residential complexes and villa projects.' },
  { icon: Briefcase, name: 'Offices & Corporate', desc: 'Corporate parks, IT hubs and commercial offices.' },
  { icon: Factory, name: 'Factories & Warehouses', desc: 'Manufacturing units and large warehousing facilities.' },
  { icon: ShoppingCart, name: 'Retail & Showrooms', desc: 'Shopping malls, retail outlets and showrooms.' },
  { icon: GraduationCap, name: 'Schools & Colleges', desc: 'Educational institutions requiring campus security.' },
  { icon: Heart, name: 'Hospitals', desc: 'Healthcare facilities needing specialized security.' },
  { icon: Hotel, name: 'Hotels & Restaurants', desc: 'Hospitality industry with guest safety focus.' },
  { icon: Landmark, name: 'Banks & ATMs', desc: 'Financial institutions and ATM site protection.' },
  { icon: HardHat, name: 'Construction Sites', desc: 'Active construction zones with material security.' },
  { icon: Building, name: 'Government Buildings', desc: 'Government offices and institutional premises.' },
];

export default function Industries() {
  return (
    <section id="industries" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-red-600 text-sm font-semibold uppercase tracking-widest">Our Reach</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mt-3 mb-5">
            Industries We <span className="text-red-600">Serve</span>
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            Tailored security solutions across diverse industries — the right protection strategy for every sector.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {industries.map(({ icon: Icon, name, desc }) => (
            <div key={name} className="bg-white border border-gray-200 rounded-2xl p-6 hover:border-red-300 hover:shadow-lg transition-all group text-center">
              <div className="w-14 h-14 bg-red-50 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-red-100 transition-colors">
                <Icon className="w-7 h-7 text-red-600" />
              </div>
              <h3 className="text-gray-900 font-semibold text-base mb-2 group-hover:text-red-600 transition-colors">{name}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
