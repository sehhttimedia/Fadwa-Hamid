import { useEffect, useState } from 'react';
import {
  CommandPalette,
  SmartFinderModal,
  StoryModal,
} from './components/CommandAndStoryModals';
import {
  ConsultationPath,
  ConsultationStudio,
} from './components/ConsultationStudio';
import { ExpertiseSection } from './components/ExpertiseSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import {
  LuxuryCursor,
  ScrollProgressButton,
} from './components/LuxuryCursorAndScroll';
import { ProductCatalogSection } from './components/ProductCatalogSection';
import { StoriesSection } from './components/StoriesSection';
import { DXNProduct } from './data/dxnCatalog';

export default function App() {
  const [consultPath, setConsultPath] = useState<ConsultationPath>('join');
  const [consultProduct, setConsultProduct] = useState<string | undefined>(
    undefined
  );
  const [commandOpen, setCommandOpen] = useState(false);
  const [storyOpen, setStoryOpen] = useState(false);
  const [finderOpen, setFinderOpen] = useState(false);
  const [externalProduct, setExternalProduct] = useState<DXNProduct | null>(
    null
  );

  // Global Ctrl+K / Cmd+K shortcut for 2026 Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToConsultation = (
    targetPath?: ConsultationPath,
    productName?: string
  ) => {
    if (targetPath) {
      setConsultPath(targetPath);
    }
    if (productName) {
      setConsultProduct(productName);
    }
    scrollToSection('consultation');
  };

  const handleQuickProductSelect = (product: DXNProduct) => {
    setExternalProduct(product);
    scrollToSection('catalog');
  };

  return (
    <div className="min-h-screen bg-[#FBF9F6] text-[#231226]">
      <LuxuryCursor />
      <ScrollProgressButton />

      <Header onNavigateConsult={() => scrollToConsultation('join')} />

      <main>
        <HeroSection
          onConsultClick={() => scrollToConsultation('join')}
          onWatchStoryClick={() => setStoryOpen(true)}
          onOpenCommandPalette={() => setCommandOpen(true)}
          onQuickSelectProduct={handleQuickProductSelect}
        />

        <ExpertiseSection
          onJoinTeamClick={() => scrollToConsultation('join')}
          onProductConsultClick={() => scrollToConsultation('product')}
          onOpenFinderClick={() => setFinderOpen(true)}
        />

        <ProductCatalogSection
          externalActiveProduct={externalProduct}
          onClearExternalProduct={() => setExternalProduct(null)}
          onAskAboutProduct={(productName) =>
            scrollToConsultation('product', productName)
          }
        />

        <StoriesSection />

        <ConsultationStudio
          externalPath={consultPath}
          externalProduct={consultProduct}
        />
      </main>

      <Footer />

      {/* 2026 Interactive Overlays */}
      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onSelectProduct={handleQuickProductSelect}
        onJumpSection={scrollToSection}
        onOpenFinder={() => setFinderOpen(true)}
      />

      <StoryModal
        open={storyOpen}
        onClose={() => setStoryOpen(false)}
        onJoinClick={() => scrollToConsultation('join')}
      />

      <SmartFinderModal
        open={finderOpen}
        onClose={() => setFinderOpen(false)}
        onApplyToConsultation={(path, recommendedProduct) =>
          scrollToConsultation(path, recommendedProduct)
        }
      />
    </div>
  );
}
