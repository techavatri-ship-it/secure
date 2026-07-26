import { Building2, Home, Briefcase, Factory, ShoppingCart, GraduationCap, Heart, Hotel, Landmark, HardHat, Building } from 'lucide-react';
import residentialImg from '../assets/industry-residential.jpg';
import apartmentsImg from '../assets/industry-apartments.jpg';
import officesImg from '../assets/industry-offices.png';
import factoriesImg from '../assets/industry-factories.jpg';
import retailImg from '../assets/industry-retail.jpg';
import schoolsImg from '../assets/industry-schools.jpg';
import hospitalsImg from '../assets/industry-hospitals.jpg';
import hotelsImg from '../assets/industry-hotels.jpg';
import banksImg from '../assets/industry-banks.jpg';
import constructionImg from '../assets/industry-construction.jpg';
import governmentImg from '../assets/industry-government.jpg';

const industries = [
  { icon: Home,          img: residentialImg,  name: 'Residential Societies', desc: 'Gated communities, townships and housing societies.' },
  { icon: Building2,     img: apartmentsImg,   name: 'Apartments & Villas',   desc: 'Premium residential complexes and villa projects.' },
  { icon: Briefcase,     img: officesImg,      name: 'Offices & Corporate',   desc: 'Corporate parks, IT hubs and commercial offices.' },
  { icon: Factory,       img: factoriesImg,    name: 'Factories & Warehouses',desc: 'Manufacturing units and large warehousing facilities.' },
  { icon: ShoppingCart,  img: retailImg,       name: 'Retail & Showrooms',    desc: 'Shopping malls, retail outlets and showrooms.' },
  { icon: GraduationCap, img: schoolsImg,      name: 'Schools & Colleges',    desc: 'Educational institutions requiring campus security.' },
  { icon: Heart,         img: hospitalsImg,    name: 'Hospitals',             desc: 'Healthcare facilities needing specialized security.' },
  { icon: Hotel,         img: hotelsImg,       name: 'Hotels & Restaurants',  desc: 'Hospitality industry with guest safety focus.' },
  { icon: Landmark,      img: banksImg,        name: 'Banks & ATMs',          desc: 'Financial institutions and ATM site protection.' },
  { icon: HardHat,       img: constructionImg, name: 'Construction Sites',    desc: 'Active construction zones with material security.' },
  { icon: Building,      img: governmentImg,   name: 'Government Buildings',  desc: 'Government offices and institutional premises.' },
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
          {industries.map(({ icon: Icon, img, name, desc }) => (
            <div key={name} className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:border-red-300 hover:shadow-lg transition-all group">

              {/* Image with icon overlapping bottom-left */}
              <div className="relative h-36 w-full">
                <img src={img} alt={name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                {/* dark overlay */}
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                {/* icon badge */}
                <div className="absolute bottom-3 left-3 w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-md">
                  <Icon className="w-5 h-5 text-red-600" />
                </div>
              </div>

              {/* Text */}
              <div className="p-4">
                <h3 className="text-gray-900 font-semibold text-base mb-1 group-hover:text-red-600 transition-colors">{name}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
