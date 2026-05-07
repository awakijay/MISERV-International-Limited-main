import { Sun, Gauge, Zap, CheckCircle } from 'lucide-react';
import { Card } from './ui/card';

const solarImage = 'https://images.unsplash.com/photo-1726795867795-32bc9872a44a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2xhciUyMGVuZXJneSUyMGluc3RhbGxhdGlvbiUyMHBhbmVsc3xlbnwxfHx8fDE3NzA3MTM0ODl8MA&ixlib=rb-4.1.0&q=80&w=1080';
const smartEnergyImage = 'https://images.unsplash.com/photo-1766853107796-9d79ce6bb5fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydCUyMGVuZXJneSUyMG1vbml0b3JpbmclMjB0ZWNobm9sb2d5JTIwZGFzaGJvYXJkfGVufDF8fHx8MTc3MDcxMzQ4M3ww&ixlib=rb-4.1.0&q=80&w=1080';

export function CapabilitiesSection() {
  const renewableCapabilities = [
    'Solar PV system design & installation (residential, commercial, industrial)',
    'Hybrid systems (Grid + Solar + Generator integration)',
    'Battery Energy Storage Systems (BESS)',
    'Mini-grid & estate power solutions',
    'Solar street lighting systems',
    'Operation & Maintenance (O&M) services',
    'Power Purchase Agreement (PPA) structuring',
    'Energy yield analysis & system optimization'
  ];

  const smartEnergyCapabilities = [
    'Smart metering solutions (AMI/AMR)',
    'Real-time energy monitoring & analytics',
    'Power quality monitoring & analysis',
    'Load control & automation systems',
    'Smart home & building energy management',
    'EMS dashboards (web & mobile platforms)',
    'ISO 50001 Energy Management System implementation',
    'Energy efficiency audits & recommendations'
  ];

  return (
    <section id="capabilities" className="section-band bg-white">
      <div className="brand-container">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <span className="section-kicker">Technical Excellence</span>
            <h2 className="section-title">
              Technical Capabilities
            </h2>
            <p className="section-copy mx-auto max-w-3xl">
              Proven expertise in renewable energy and smart energy management systems
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <Card className="brand-card brand-card-hover p-0 overflow-hidden">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={solarImage} 
                  alt="Solar panel installation" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-6 flex items-center">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mr-3">
                    <Sun className="text-sky-700" size={24} />
                  </div>
                  <div className="text-white">
                    <h3 className="text-xl font-bold">Renewable Energy Solutions</h3>
                    <p className="text-sm text-sky-100">Design, Supply & Implementation</p>
                  </div>
                </div>
              </div>
              <div className="p-5 sm:p-8">
                <ul className="space-y-3">
                  {renewableCapabilities.map((capability, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle className="text-sky-700 mr-3 mt-0.5 flex-shrink-0" size={20} />
                      <span className="text-slate-700">{capability}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>

            <Card className="brand-card brand-card-hover p-0 overflow-hidden">
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={smartEnergyImage} 
                  alt="Smart energy monitoring dashboard" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-6 flex items-center">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mr-3">
                    <Gauge className="text-blue-800" size={24} />
                  </div>
                  <div className="text-white">
                    <h3 className="text-xl font-bold">Smart Energy Management</h3>
                    <p className="text-sm text-sky-100">Monitoring, Control & Optimization</p>
                  </div>
                </div>
              </div>
              <div className="p-5 sm:p-8">
                <ul className="space-y-3">
                  {smartEnergyCapabilities.map((capability, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle className="text-blue-800 mr-3 mt-0.5 flex-shrink-0" size={20} />
                      <span className="text-slate-700">{capability}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          </div>

          {/* Key Benefits */}
          <div className="mt-12 rounded-lg bg-[linear-gradient(135deg,#05088f,#047fc4)] p-5 text-white sm:p-8">
            <h3 className="text-2xl font-bold mb-6 text-center">Key Value Delivered</h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="text-center">
                <Zap className="mx-auto mb-3" size={32} />
                <h4 className="font-semibold mb-2">Reduced Energy Cost</h4>
                <p className="text-sm text-sky-100">Lower operational expenses</p>
              </div>
              <div className="text-center">
                <Gauge className="mx-auto mb-3" size={32} />
                <h4 className="font-semibold mb-2">Better Reliability</h4>
                <p className="text-sm text-sky-100">Enhanced power availability</p>
              </div>
              <div className="text-center">
                <CheckCircle className="mx-auto mb-3" size={32} />
                <h4 className="font-semibold mb-2">Data-Driven Decisions</h4>
                <p className="text-sm text-sky-100">Real-time insights & analytics</p>
              </div>
              <div className="text-center">
                <Sun className="mx-auto mb-3" size={32} />
                <h4 className="font-semibold mb-2">Sustainability</h4>
                <p className="text-sm text-sky-100">ESG compliance & reporting</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
