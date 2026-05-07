import { TargetMarketsSection } from '../components/TargetMarketsSection';
import { PageHero } from '../components/PageHero';

const marketsHeroImage = 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1800';

export function MarketsPage() {
  return (
    <div className="min-h-screen pt-20">
      <PageHero
        kicker="Markets"
        title="Serving commercial, industrial, public, and residential energy users."
        copy="MISERV supports organizations and communities across Nigeria with solutions shaped around sector realities, project scale, and operating constraints."
        image={marketsHeroImage}
        imageAlt="Modern commercial buildings representing MISERV target markets"
      />
      <TargetMarketsSection />
    </div>
  );
}
