import { useCallback, useEffect, useRef, useState } from 'react';
import { CountdownSection } from './components/CountdownSection';
import { EnvelopeOverlay } from './components/EnvelopeOverlay';
import { FireworksCanvas, type FireworksHandle } from './components/FireworksCanvas';
import { Footer } from './components/Footer';
import { GiftsSection } from './components/GiftsSection';
import { HeroScene } from './components/HeroScene';
import { LanternsSection } from './components/LanternsSection';
import { Navbar } from './components/Navbar';
import { QuizSection } from './components/QuizSection';
import { WishCardSection } from './components/WishCardSection';
import { musicBox } from './utils/audio';
import { decodeWishFromHash, type WishPayload } from './utils/wishEncoding';

export default function App() {
  const fireworksRef = useRef<FireworksHandle | null>(null);
  const [isMusicOn, setIsMusicOn] = useState(false);
  const [incomingWish, setIncomingWish] = useState<WishPayload | null>(() => {
    if (typeof window === 'undefined') return null;
    return decodeWishFromHash(window.location.hash);
  });

  useEffect(() => {
    const onHashChange = () => {
      const decoded = decodeWishFromHash(window.location.hash);
      if (decoded) {
        setIncomingWish(decoded);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    return () => {
      musicBox.stop();
    };
  }, []);

  const handleToggleMusic = useCallback(async () => {
    if (isMusicOn) {
      musicBox.stop();
      setIsMusicOn(false);
    } else {
      const started = await musicBox.start();
      setIsMusicOn(started);
    }
  }, [isMusicOn]);

  const handleLaunchFireworks = useCallback(() => {
    fireworksRef.current?.launchVolley(6);
    musicBox.playSparkle();
  }, []);

  const handleSoftBurst = useCallback(() => {
    fireworksRef.current?.launchBurstAt(0.28 + Math.random() * 0.44, 0.25 + Math.random() * 0.2);
    musicBox.playSparkle();
  }, []);

  const handleQuizFinish = useCallback((score: number) => {
    if (score >= 3) {
      fireworksRef.current?.launchVolley(5);
    } else {
      fireworksRef.current?.launchBurstAt(0.5, 0.28);
    }
    musicBox.playSparkle();
  }, []);

  const handleCloseEnvelope = useCallback(() => {
    setIncomingWish(null);
    if (window.location.hash.startsWith('#wish=')) {
      window.history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
    }
  }, []);

  const handleCreateOwnWish = useCallback(() => {
    handleCloseEnvelope();
    window.setTimeout(() => {
      const el = document.getElementById('wish-card');
      if (el) {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      }
    }, 60);
  }, [handleCloseEnvelope]);

  return (
    <div className="min-h-screen bg-[#06081a] text-[#f7f3e9] flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#f5c451] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#080b24]"
      >
        Skip to main content
      </a>

      <FireworksCanvas ref={fireworksRef} />

      <Navbar isMusicOn={isMusicOn} onToggleMusic={handleToggleMusic} />

      <main id="main-content" className="flex-1">
        <HeroScene onLaunchFireworks={handleLaunchFireworks} />
        <CountdownSection onCelebrateZero={handleLaunchFireworks} />
        <GiftsSection onOpenGift={handleSoftBurst} />
        <LanternsSection onRevealFortune={handleSoftBurst} />
        <QuizSection onQuizFinish={handleQuizFinish} />
        <WishCardSection
          onPreviewEnvelope={(payload) => setIncomingWish(payload)}
          onCardAction={handleSoftBurst}
        />
      </main>

      <Footer />

      {incomingWish && (
        <EnvelopeOverlay
          wish={incomingWish}
          onClose={handleCloseEnvelope}
          onCreateOwn={handleCreateOwnWish}
          onOpenedCelebration={handleLaunchFireworks}
        />
      )}
    </div>
  );
}
