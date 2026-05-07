import { WhyMiservSection } from '../components/WhyMiservSection';
import { PageHero } from '../components/PageHero';

const whyUsHeroImage = 'https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&q=80&w=1800';

export function WhyUsPage() {
  return (
    <div className="min-h-screen pt-20">
      <PageHero
        kicker="Why MISERV"
        title="Built for clients who need clear thinking and dependable execution."
        copy="Our edge is the way strategy, technical delivery, procurement discipline, safety, and documentation stay connected from the first conversation to final handover."
        image={whyUsHeroImage}
        imageAlt="Professional team collaborating on project planning"
      />
      <WhyMiservSection />
    </div>
  );
}
