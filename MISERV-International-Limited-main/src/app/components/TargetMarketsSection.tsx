import { Building2, Factory, Users, Building, Home } from 'lucide-react';

const sustainableBuilding = 'https://images.unsplash.com/photo-1630404991412-9504d094e8ba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXN0YWluYWJsZSUyMGdyZWVuJTIwYnVpbGRpbmclMjBhcmNoaXRlY3R1cmV8ZW58MXx8fHwxNzcwNjc1OTA1fDA&ixlib=rb-4.1.0&q=80&w=1080';
export function TargetMarketsSection() {
  const markets = [
    {
      icon: Building2,
      title: 'Commercial & Industrial Facilities',
      description: 'Offices, warehouses, production facilities',
      color: 'blue'
    },
    {
      icon: Users,
      title: 'SMEs & Startups',
      description: 'Growing businesses seeking efficiency',
      color: 'sky'
    },
    {
      icon: Building,
      title: 'Estates & Campuses',
      description: 'Residential estates, universities, hospitals',
      color: 'indigo'
    },
    {
      icon: Factory,
      title: 'Oil & Gas / Manufacturing',
      description: 'Heavy industry and processing plants',
      color: 'blue'
    },
    {
      icon: Building2,
      title: 'Public Sector & NGOs',
      description: 'Government agencies and development organizations',
      color: 'sky'
    },
    {
      icon: Home,
      title: 'Energy-Conscious Households',
      description: 'Homeowners investing in sustainable energy',
      color: 'indigo'
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      blue: 'from-blue-900 to-blue-700 hover:from-blue-950 hover:to-blue-800',
      sky: 'from-sky-600 to-blue-700 hover:from-sky-700 hover:to-blue-800',
      indigo: 'from-indigo-900 to-blue-800 hover:from-indigo-950 hover:to-blue-900'
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  const regions = [
    { city: 'Lagos', label: 'Commercial Hub', className: 'text-blue-900' },
    { city: 'Abuja', label: 'Capital Territory', className: 'text-sky-700' },
    { city: 'Port Harcourt', label: 'Energy Corridor', className: 'text-blue-800' },
    { city: 'Nationwide', label: 'Project Delivery', className: 'text-indigo-900' }
  ];

  return (
    <section id="markets" className="section-band bg-white">
      <div className="brand-container">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <span className="section-kicker">Who We Serve</span>
            <h2 className="section-title">
              Target Markets
            </h2>
            <p className="section-copy mx-auto max-w-3xl">
              Serving diverse sectors across Nigeria with tailored solutions
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {markets.map((market, index) => {
              const Icon = market.icon;
              return (
                <div
                  key={index}
                  className={`rounded-lg bg-gradient-to-br ${getColorClasses(market.color)} p-6 text-white transition-all hover:-translate-y-1 hover:shadow-xl`}
                >
                  <Icon className="mb-4" size={40} />
                  <h3 className="text-xl font-bold mb-2">{market.title}</h3>
                  <p className="text-white/90 text-sm">{market.description}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-16 overflow-hidden rounded-lg border border-slate-200 bg-sky-50/60">
            <div className="grid gap-0 xl:grid-cols-[0.95fr_1.05fr]">
              <div className="relative min-h-64">
                <img 
                  src={sustainableBuilding} 
                  alt="Sustainable building architecture" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-blue-950/85 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white px-6">
                    <h3 className="text-2xl font-bold mb-2 sm:text-3xl">Nationwide Coverage</h3>
                    <p className="text-sky-100">Serving clients across Nigeria</p>
                  </div>
                </div>
              </div>
              <div className="flex min-w-0 flex-col justify-center p-5 sm:p-8 xl:p-10">
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-slate-950 mb-3">Regional Focus</h3>
                  <p className="text-slate-600">Proudly serving clients across Nigeria</p>
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {regions.map((region) => (
                    <div key={region.city} className="rounded-lg bg-white px-4 py-5 text-center shadow-sm">
                      <div className={`mb-2 text-xl font-bold leading-tight sm:text-2xl ${region.className}`}>
                        {region.city}
                      </div>
                      <p className="text-sm text-slate-600">{region.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
