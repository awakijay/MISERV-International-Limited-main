import { CheckCircle, ArrowRight, TrendingUp, Zap, DollarSign, Clock } from 'lucide-react';

export function WhyMiservSection() {
  const advantages = [
    {
      icon: CheckCircle,
      title: 'Integrated Services',
      description: 'From consulting to implementation - a single point of responsibility',
      color: 'blue'
    },
    {
      icon: TrendingUp,
      title: 'Nigeria-Focused Solutions',
      description: 'Deep understanding of local market conditions and requirements',
      color: 'sky'
    },
    {
      icon: Zap,
      title: 'Smart & Renewable Energy Expertise',
      description: 'Cutting-edge technology and proven implementation experience',
      color: 'blue'
    },
    {
      icon: DollarSign,
      title: 'Cost Optimization',
      description: 'Strategic procurement and efficient project delivery',
      color: 'indigo'
    }
  ];

  const valueTable = [
    {
      need: 'Business Growth',
      solution: 'Consulting & Strategy',
      benefit: 'Market expansion & efficiency'
    },
    {
      need: 'Reliable Power',
      solution: 'Engineering & Renewables',
      benefit: 'Energy independence'
    },
    {
      need: 'Lower Energy Cost',
      solution: 'Smart EMS & Efficiency',
      benefit: 'Reduced operational costs'
    },
    {
      need: 'Quality Equipment',
      solution: 'Trusted Procurement',
      benefit: 'Quality assurance'
    },
    {
      need: 'End-to-End Execution',
      solution: 'Single-Point Responsibility',
      benefit: 'Reduced risk & delays'
    }
  ];

  return (
    <section id="why-miserv" className="section-band brand-surface">
      <div className="brand-container">
        <div className="mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <span className="section-kicker">Why Choose Us</span>
            <h2 className="section-title">
              The MISERV Advantage
            </h2>
            <p className="section-copy mx-auto max-w-3xl">
              Delivering value through integrated solutions and proven expertise
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mb-16">
            {advantages.map((advantage, index) => {
              const Icon = advantage.icon;
              const colorClasses = {
                blue: 'bg-blue-50 text-blue-800 border-blue-100',
                sky: 'bg-sky-50 text-sky-700 border-sky-100',
                indigo: 'bg-indigo-50 text-indigo-800 border-indigo-100'
              };
              
              return (
                <div key={index} className="brand-card brand-card-hover p-6">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${colorClasses[advantage.color as keyof typeof colorClasses]}`}>
                    <Icon size={24} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-950 mb-2">{advantage.title}</h3>
                  <p className="text-slate-600">{advantage.description}</p>
                </div>
              );
            })}
          </div>

          <div className="brand-panel p-5 sm:p-8 mb-12">
            <h3 className="text-2xl font-bold text-slate-950 mb-6 text-center">
              How MISERV Delivers Value
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b-2 border-gray-200">
                    <th className="text-left py-4 px-4 font-semibold text-slate-950">Client Need</th>
                    <th className="text-center py-4 px-4">
                      <ArrowRight className="inline text-blue-800" size={20} />
                    </th>
                    <th className="text-left py-4 px-4 font-semibold text-slate-950">MISERV Solution</th>
                    <th className="text-center py-4 px-4">
                      <ArrowRight className="inline text-sky-700" size={20} />
                    </th>
                    <th className="text-left py-4 px-4 font-semibold text-slate-950">Benefit</th>
                  </tr>
                </thead>
                <tbody>
                  {valueTable.map((row, index) => (
                    <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-4 px-4 text-slate-700">{row.need}</td>
                      <td className="text-center py-4 px-4">
                        <ArrowRight className="inline text-gray-400" size={16} />
                      </td>
                      <td className="py-4 px-4 font-medium text-blue-800">{row.solution}</td>
                      <td className="text-center py-4 px-4">
                        <ArrowRight className="inline text-gray-400" size={16} />
                      </td>
                      <td className="py-4 px-4 text-slate-700">{row.benefit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-lg bg-[linear-gradient(135deg,#05088f,#047fc4)] p-5 text-center text-white sm:p-8">
            <h3 className="text-2xl font-bold mb-3">
              This integrated model reduces risk, cost, and delays for clients
            </h3>
            <p className="text-sky-100 mb-6 max-w-2xl mx-auto">
              Experience the advantage of working with a partner who manages your project from concept to completion
            </p>
            <div className="flex flex-col items-center justify-center gap-3 text-sm sm:flex-row">
              <div className="flex items-center">
                <Clock className="mr-2" size={18} />
                Faster Delivery
              </div>
              <div className="w-1 h-1 bg-white rounded-full" />
              <div className="flex items-center">
                <DollarSign className="mr-2" size={18} />
                Cost Savings
              </div>
              <div className="w-1 h-1 bg-white rounded-full" />
              <div className="flex items-center">
                <CheckCircle className="mr-2" size={18} />
                Quality Assured
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
