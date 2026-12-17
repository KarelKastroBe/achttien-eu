import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BlenderHero, type IntroPhase } from './components/BlenderHero';
import { CollectiveSection } from './components/CollectiveSection';
import { ContactModal } from './components/ContactModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { PortfolioGrid } from './components/PortfolioGrid';
import { PrivacyModal } from './components/PrivacyModal';
import { ProjectDetailPage } from './components/ProjectDetailPage';
import { ProjectModal } from './components/ProjectModal';
import {
  BLEND_RECIPES,
  COLLECTIVE_MEMBERS,
  PORTFOLIO_ITEMS,
  type PortfolioItem,
  type ProjectFilterCategory,
} from './data/portfolioData';

const INTRO_SOLO_DURATION_MS = 3500;
const INTRO_BLEND_REVEAL_DELAY_MS = 320;
const AUTO_BLEND_INTERVAL_MS = 3500;

function getProjectIdFromHash(): string | null {
  if (typeof window === 'undefined') return null;
  const match = window.location.hash.match(/^#project\/([^/?#]+)$/);
  if (!match) return null;
  const id = decodeURIComponent(match[1]);
  return PORTFOLIO_ITEMS.some((item) => item.id === id) ? id : null;
}

export default function App() {
  const [activeProjectId, setActiveProjectId] = useState<string | null>(() =>
    getProjectIdFromHash()
  );
  const [introPhase, setIntroPhase] = useState<IntroPhase>(() => {
    if (getProjectIdFromHash() !== null) {
      return 'revealed';
    }
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return 'revealed';
    }
    return 'solo';
  });
  const [activeFilter, setActiveFilter] = useState<ProjectFilterCategory>('alles');
  const [recipeIndex, setRecipeIndex] = useState(0);
  const [blendTriggerCount, setBlendTriggerCount] = useState(0);
  const [selectedMember, setSelectedMember] = useState<PortfolioItem | null>(null);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const [isHeroThumbnailHovered, setIsHeroThumbnailHovered] = useState(false);
  const introRevealTimerRef = useRef<number | null>(null);

  const activeProject = useMemo(
    () => PORTFOLIO_ITEMS.find((item) => item.id === activeProjectId) ?? null,
    [activeProjectId]
  );

  const visibleItems = useMemo(() => {
    if (activeFilter === 'alles') return PORTFOLIO_ITEMS;
    return PORTFOLIO_ITEMS.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  useEffect(() => {
    const handleHashChange = () => {
      const nextId = getProjectIdFromHash();
      setActiveProjectId(nextId);
      if (nextId) {
        setIntroPhase('revealed');
        setSelectedMember(null);
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const openProjectPage = useCallback((project: PortfolioItem) => {
    setIntroPhase('revealed');
    setSelectedMember(null);
    setIsHeroThumbnailHovered(false);
    setActiveProjectId(project.id);
    const targetHash = `#project/${encodeURIComponent(project.id)}`;
    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const closeProjectPage = useCallback((scrollToWork = false) => {
    setActiveProjectId(null);
    if (window.location.hash.startsWith('#project/')) {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
    if (scrollToWork) {
      requestAnimationFrame(() => {
        const werkEl = document.getElementById('werk');
        if (werkEl) {
          werkEl.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.setTimeout(() => {
            document.getElementById('werk')?.scrollIntoView({ behavior: 'smooth' });
          }, 60);
        }
      });
    }
  }, []);

  const handleSelectItem = useCallback(
    (item: PortfolioItem) => {
      if (item.category === 'collectief') {
        setSelectedMember(item);
        return;
      }
      openProjectPage(item);
    },
    [openProjectPage]
  );

  const startFirstBlend = useCallback(() => {
    setIntroPhase((current) => {
      if (current !== 'solo') return current;
      return 'blending';
    });
  }, []);

  // Phase 1 -> Phase 2: after 3.5s solo blender, trigger first blend
  useEffect(() => {
    if (introPhase !== 'solo') return;
    const soloTimer = window.setTimeout(() => {
      startFirstBlend();
    }, INTRO_SOLO_DURATION_MS);
    return () => window.clearTimeout(soloTimer);
  }, [introPhase, startFirstBlend]);

  // Phase 2 -> Phase 3: after first blend peaks, reveal everything with an eruption
  useEffect(() => {
    if (introPhase !== 'blending') return;
    introRevealTimerRef.current = window.setTimeout(() => {
      setIntroPhase('revealed');
    }, INTRO_BLEND_REVEAL_DELAY_MS);
    return () => {
      if (introRevealTimerRef.current) {
        window.clearTimeout(introRevealTimerRef.current);
      }
    };
  }, [introPhase]);

  const triggerBlend = useCallback(() => {
    if (introPhase === 'solo') {
      startFirstBlend();
      return;
    }
    if (introPhase === 'blending') return;
    setBlendTriggerCount((c) => c + 1);
    setRecipeIndex((prev) => (prev + 1) % BLEND_RECIPES.length);
  }, [introPhase, startFirstBlend]);

  useEffect(() => {
    if (
      introPhase !== 'revealed' ||
      activeProject ||
      selectedMember ||
      isContactOpen ||
      isPrivacyOpen ||
      isHeroThumbnailHovered
    ) {
      return;
    }
    const timeoutId = window.setTimeout(() => {
      triggerBlend();
    }, AUTO_BLEND_INTERVAL_MS);
    return () => window.clearTimeout(timeoutId);
  }, [
    introPhase,
    blendTriggerCount,
    activeProject,
    selectedMember,
    isContactOpen,
    isPrivacyOpen,
    isHeroThumbnailHovered,
    triggerBlend,
  ]);

  const handleMixFromNav = () => {
    if (activeProjectId) {
      closeProjectPage(false);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    window.setTimeout(() => {
      triggerBlend();
    }, 240);
  };

  const handleNavigateHome = () => {
    if (activeProjectId) {
      closeProjectPage(false);
    }
  };

  const handleNavigateWork = () => {
    if (activeProjectId) {
      closeProjectPage(false);
    }
    setActiveFilter('alles');
  };

  const handleNavigateCollectief = () => {
    if (activeProjectId) {
      closeProjectPage(false);
    }
  };

  const selectedMemberIndex = selectedMember
    ? COLLECTIVE_MEMBERS.findIndex((item) => item.id === selectedMember.id)
    : -1;

  const handlePrevMember = () => {
    if (COLLECTIVE_MEMBERS.length === 0 || selectedMemberIndex === -1) return;
    const prevIdx =
      (selectedMemberIndex - 1 + COLLECTIVE_MEMBERS.length) % COLLECTIVE_MEMBERS.length;
    setSelectedMember(COLLECTIVE_MEMBERS[prevIdx]);
  };

  const handleNextMember = () => {
    if (COLLECTIVE_MEMBERS.length === 0 || selectedMemberIndex === -1) return;
    const nextIdx = (selectedMemberIndex + 1) % COLLECTIVE_MEMBERS.length;
    setSelectedMember(COLLECTIVE_MEMBERS[nextIdx]);
  };

  const activeProjectIndex = activeProject
    ? PORTFOLIO_ITEMS.findIndex((item) => item.id === activeProject.id)
    : -1;

  const previousProject =
    activeProjectIndex !== -1
      ? PORTFOLIO_ITEMS[
          (activeProjectIndex - 1 + PORTFOLIO_ITEMS.length) % PORTFOLIO_ITEMS.length
        ]
      : PORTFOLIO_ITEMS[0];

  const nextProject =
    activeProjectIndex !== -1
      ? PORTFOLIO_ITEMS[(activeProjectIndex + 1) % PORTFOLIO_ITEMS.length]
      : PORTFOLIO_ITEMS[0];

  const isRevealed = introPhase === 'revealed';
  const showChrome = isRevealed || activeProject !== null;

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
      <div
        className={`sticky top-0 z-40 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          showChrome
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 -translate-y-4 pointer-events-none'
        }`}
      >
        <Header
          onNavigateHome={handleNavigateHome}
          onNavigateWork={handleNavigateWork}
          onNavigateCollectief={handleNavigateCollectief}
          onMixClick={handleMixFromNav}
        />
      </div>

      <main id="top" className="flex-1">
        {activeProject ? (
          <ProjectDetailPage
            project={activeProject}
            previousProject={previousProject}
            nextProject={nextProject}
            onBack={() => closeProjectPage(true)}
            onSelectProject={openProjectPage}
          />
        ) : (
          <>
            <BlenderHero
              introPhase={introPhase}
              blendTriggerCount={blendTriggerCount}
              onBlend={triggerBlend}
              recipeIndex={recipeIndex}
              onSelectProject={handleSelectItem}
              onHoverThumbnailChange={setIsHeroThumbnailHovered}
            />

            <div
              className={`transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isRevealed
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-8 pointer-events-none'
              }`}
            >
              <PortfolioGrid
                activeFilter={activeFilter}
                onFilterChange={setActiveFilter}
                items={visibleItems}
                onSelectProject={openProjectPage}
              />

              <CollectiveSection
                members={COLLECTIVE_MEMBERS}
                onSelectMember={setSelectedMember}
                isRevealed={isRevealed}
              />
            </div>
          </>
        )}
      </main>

      <div
        className={`transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          showChrome
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-8 pointer-events-none'
        }`}
      >
        <Footer
          onOpenContact={() => setIsContactOpen(true)}
          onOpenPrivacy={() => setIsPrivacyOpen(true)}
        />
      </div>

      <ProjectModal
        project={selectedMember}
        onClose={() => setSelectedMember(null)}
        onPrevious={handlePrevMember}
        onNext={handleNextMember}
        hasMultiple={COLLECTIVE_MEMBERS.length > 1}
      />

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />

      <PrivacyModal
        isOpen={isPrivacyOpen}
        onClose={() => setIsPrivacyOpen(false)}
      />
    </div>
  );
}
