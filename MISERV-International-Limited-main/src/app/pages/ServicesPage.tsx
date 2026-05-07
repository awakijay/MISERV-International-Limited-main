import { ServicesSection } from '../components/ServicesSection';
import { CapabilitiesSection } from '../components/CapabilitiesSection';
import { PageHero } from '../components/PageHero';

const servicesHeroImage = 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=1800';

export function ServicesPage() {
  return (
    <div className="min-h-screen pt-20">
      <PageHero
        kicker="Services"
        title="Consulting, engineering, and procurement working as one."
        copy="Explore the practical services MISERV uses to help clients plan better, build smarter energy systems, and source critical equipment with confidence."
        image={servicesHeroImage}
        imageAlt="Solar panels representing MISERV energy engineering services"
      />
      <ServicesSection />
      <CapabilitiesSection />
    </div>
  );
}
