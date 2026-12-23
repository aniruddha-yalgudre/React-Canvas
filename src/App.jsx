import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { useLenisScroll } from './hooks/useLenisScroll';
import Preloader from './components/common/Preloader';
import Navbar from './components/layout/Navbar';
import MintBadge from './components/common/MintBadge';
import ScrollCanvasStage from './components/canvas/ScrollCanvasStage';
import HeroSection from './components/sections/HeroSection';
import SectionFallback from './components/common/SectionFallback';

const loadKeywordSection = () => import('./components/sections/KeywordSection');
const loadHaveFunSection = () => import('./components/sections/HaveFunSection');
const loadPlaygroundSection = () => import('./components/sections/PlaygroundSection');
const loadAvatarsSection = () => import('./components/sections/AvatarsSection');
const loadRoadmapSection = () => import('./components/sections/RoadmapSection');
const loadCommunitySection = () => import('./components/sections/CommunitySection');
const loadOperationsTeamSection = () =>
  import('./components/sections/OperationsTeamSection');
const loadOutroSection = () => import('./components/sections/OutroSection');

// Route/section-level code splitting for below-the-fold sections
const KeywordSection = lazy(loadKeywordSection);
const HaveFunSection = lazy(loadHaveFunSection);
const PlaygroundSection = lazy(loadPlaygroundSection);
const AvatarsSection = lazy(loadAvatarsSection);
const RoadmapSection = lazy(loadRoadmapSection);
const CommunitySection = lazy(loadCommunitySection);
const OperationsTeamSection = lazy(loadOperationsTeamSection);
const OutroSection = lazy(loadOutroSection);

export default function App() {
  const [isCanvasReady, setIsCanvasReady] = useState(false);

  const handleCanvasReady = useCallback(() => {
    setIsCanvasReady(true);
  }, []);

  useLenisScroll(!isCanvasReady);

  // Prefetch lazy section chunks during idle time once the canvas frames finish loading
  useEffect(() => {
    if (!isCanvasReady) return undefined;

    const prefetchSections = () => {
      loadKeywordSection();
      loadHaveFunSection();
      loadPlaygroundSection();
      loadAvatarsSection();
      loadRoadmapSection();
      loadCommunitySection();
      loadOperationsTeamSection();
      loadOutroSection();
    };

    if ('requestIdleCallback' in window) {
      const idleId = window.requestIdleCallback(prefetchSections, { timeout: 1500 });
      return () => window.cancelIdleCallback(idleId);
    }

    const timerId = setTimeout(prefetchSections, 250);
    return () => clearTimeout(timerId);
  }, [isCanvasReady]);

  return (
    <div className="relative min-h-screen w-full bg-surface-primary text-content-primary font-sans">
      <Preloader isLoaded={isCanvasReady} />
      <Navbar />
      <MintBadge />

      <main>
        {/* Pages 1-4: Sticky 469-frame scroll-scrubbed 3D cyborg canvas */}
        <ScrollCanvasStage onReady={handleCanvasReady}>
          <HeroSection />

          <Suspense fallback={<SectionFallback label="Loading Key Word..." />}>
            <KeywordSection />
          </Suspense>

          <Suspense fallback={<SectionFallback label="Loading Have Fun..." />}>
            <HaveFunSection />
          </Suspense>

          <Suspense fallback={<SectionFallback label="Loading Playground..." />}>
            <PlaygroundSection />
          </Suspense>
        </ScrollCanvasStage>

        {/* Page 5: Digital Avatars showcase */}
        <Suspense fallback={<SectionFallback label="Loading Avatars..." light />}>
          <AvatarsSection />
        </Suspense>

        {/* Page 6: Community Road Map */}
        <Suspense fallback={<SectionFallback label="Loading Road Map..." />}>
          <RoadmapSection />
        </Suspense>

        {/* Page 7: Founder & Community */}
        <Suspense fallback={<SectionFallback label="Loading Community..." />}>
          <CommunitySection />
        </Suspense>

        {/* Operations Team */}
        <Suspense fallback={<SectionFallback label="Loading Operations Team..." />}>
          <OperationsTeamSection />
        </Suspense>

        {/* Footer */}
        <Suspense fallback={<SectionFallback label="Loading Footer..." />}>
          <OutroSection />
        </Suspense>
      </main>
    </div>
  );
}
