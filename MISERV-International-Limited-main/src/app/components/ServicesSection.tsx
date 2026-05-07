import { useState } from 'react';
import { 
  TrendingUp, 
  Zap, 
  Package, 
  Lightbulb, 
  FileText, 
  Settings,
  Sun,
  Battery,
  Gauge,
  ShoppingCart,
  Truck,
  CheckCircle
} from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

export function ServicesSection() {
  const [activeTab, setActiveTab] = useState('consulting');

  const consultingServices = [
    { icon: Lightbulb, title: 'Business Development Strategy', desc: 'Growth planning & market entry strategies' },
    { icon: TrendingUp, title: 'Innovation Advisory', desc: 'New products, new markets, digital transformation' },
    { icon: FileText, title: 'Feasibility Studies', desc: 'Market analysis & investment evaluation' },
    { icon: Settings, title: 'Process Improvement', desc: 'Operational efficiency & optimization' },
    { icon: Zap, title: 'Energy & Sustainability Consulting', desc: 'Energy audits & sustainability roadmaps' },
    { icon: CheckCircle, title: 'ISO Advisory', desc: 'ISO 9001, ISO 50001 readiness & implementation' }
  ];

  const engineeringServices = [
    { icon: Sun, title: 'Solar PV Systems', desc: 'Residential, commercial & industrial installations' },
    { icon: Battery, title: 'Hybrid Energy Systems', desc: 'Grid + Solar + Generator integration' },
    { icon: Zap, title: 'Battery Storage (BESS)', desc: 'Energy storage solutions for reliability' },
    { icon: Gauge, title: 'Smart Energy Management', desc: 'Monitoring, analytics & automation' },
    { icon: Settings, title: 'Electrical Infrastructure', desc: 'LV/MV systems, switchgear & control panels' },
    { icon: CheckCircle, title: 'O&M Services', desc: 'Operation & maintenance support' }
  ];

  const procurementServices = [
    { icon: ShoppingCart, title: 'Strategic Sourcing', desc: 'Local & international procurement' },
    { icon: CheckCircle, title: 'Vendor Evaluation', desc: 'Supplier qualification & assessment' },
    { icon: Package, title: 'Technical Procurement', desc: 'Energy & electrical equipment sourcing' },
    { icon: FileText, title: 'Contract Management', desc: 'Supplier agreements & compliance' },
    { icon: Truck, title: 'Logistics Coordination', desc: 'Delivery & supply chain optimization' },
    { icon: Settings, title: 'Procurement Outsourcing', desc: 'Full procurement support services' }
  ];

  return (
    <section id="services" className="section-band brand-surface">
      <div className="brand-container">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <span className="section-kicker">What We Offer</span>
            <h2 className="section-title">
              Our Service Portfolio
            </h2>
            <p className="section-copy mx-auto max-w-3xl">
              Comprehensive solutions across consulting, engineering, and procurement
            </p>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="mx-auto mb-8 grid h-auto w-full max-w-4xl grid-cols-1 rounded-lg bg-white p-1.5 shadow-sm sm:grid-cols-3">
              <TabsTrigger 
                value="consulting" 
                className="rounded-md px-3 py-3 data-[state=active]:bg-[#05088f] data-[state=active]:text-white"
              >
                <TrendingUp className="mr-2 flex-shrink-0" size={18} />
                <span className="hidden sm:inline">Business </span>Consulting
              </TabsTrigger>
              <TabsTrigger 
                value="engineering"
                className="rounded-md px-3 py-3 data-[state=active]:bg-[#047fc4] data-[state=active]:text-white"
              >
                <Zap className="mr-2 flex-shrink-0" size={18} />
                <span className="hidden sm:inline">Energy </span>Engineering
              </TabsTrigger>
              <TabsTrigger 
                value="procurement"
                className="rounded-md px-3 py-3 data-[state=active]:bg-slate-900 data-[state=active]:text-white"
              >
                <Package className="mr-2 flex-shrink-0" size={18} />
                Procurement
              </TabsTrigger>
            </TabsList>

            <TabsContent value="consulting" className="mt-0">
              <div className="brand-panel p-5 sm:p-8 lg:p-10">
                <div className="mb-8">
                  <h3 className="text-2xl md:text-3xl font-bold text-slate-950 mb-3">
                    Innovative Business Solutions
                  </h3>
                  <p className="text-slate-600 text-base">
                    Strategic consulting to drive growth, innovation, and operational excellence
                  </p>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {consultingServices.map((service, index) => (
                    <div key={index} className="brand-card brand-card-hover p-5">
                      <service.icon className="text-blue-800 mb-4" size={30} />
                      <h4 className="font-semibold text-slate-950 mb-2 text-base">{service.title}</h4>
                      <p className="text-sm text-slate-600 leading-relaxed">{service.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="engineering" className="mt-0">
              <div className="brand-panel p-5 sm:p-8 lg:p-10">
                <div className="mb-8">
                  <h3 className="text-2xl md:text-3xl font-bold text-slate-950 mb-3">
                    Engineering & Energy Solutions
                  </h3>
                  <p className="text-slate-600 text-base">
                    Renewable energy, smart systems, and electrical infrastructure services
                  </p>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {engineeringServices.map((service, index) => (
                    <div key={index} className="brand-card brand-card-hover p-5">
                      <service.icon className="text-sky-700 mb-4" size={30} />
                      <h4 className="font-semibold text-slate-950 mb-2 text-base">{service.title}</h4>
                      <p className="text-sm text-slate-600 leading-relaxed">{service.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="procurement" className="mt-0">
              <div className="brand-panel p-5 sm:p-8 lg:p-10">
                <div className="mb-8">
                  <h3 className="text-2xl md:text-3xl font-bold text-slate-950 mb-3">
                    Procurement & Supply Chain Services
                  </h3>
                  <p className="text-slate-600 text-base">
                    Strategic sourcing and supply chain management for optimal results
                  </p>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {procurementServices.map((service, index) => (
                    <div key={index} className="brand-card brand-card-hover p-5">
                      <service.icon className="text-indigo-800 mb-4" size={30} />
                      <h4 className="font-semibold text-slate-950 mb-2 text-base">{service.title}</h4>
                      <p className="text-sm text-slate-600 leading-relaxed">{service.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </section>
  );
}
