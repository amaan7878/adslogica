import { AdsterraSection } from '../ads/adsterra/AdsterraSection';
import { AadsSection } from '../ads/aads/AadsSection';
import { MonetagSection } from '../ads/monetag/MonetagSection';
import { MindiadSection } from '../ads/mindiad/MindiadSection';
import { WelcomeSection } from '../components/content/WelcomeSection';
import { GamesSection } from '../components/content/GamesSection';
import { ToolsSection } from '../components/content/ToolsSection';
import { EntertainmentSection } from '../components/content/EntertainmentSection';

export function HomePage() {
  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-8 sm:px-6 lg:px-8">
      {/* Vertical Advertising Sections (Phase 1 Isolated Containers) */}
      <div className="space-y-8" aria-label="Advertising Network Integration Sections">
        <AdsterraSection />
        <AadsSection />
        <MonetagSection />
        <MindiadSection />
      </div>

      {/* Actual Website Content Below All Three Advertising Sections */}
      <div className="space-y-14 pt-4">
        <WelcomeSection />
        <GamesSection />
        <ToolsSection />
        <EntertainmentSection />
      </div>
    </div>
  );
}
