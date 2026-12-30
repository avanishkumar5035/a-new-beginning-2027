import React, { useState, useEffect, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import LoadingScreen from './components/LoadingScreen';
import BackgroundEffects from './components/BackgroundEffects';
import FireworksCanvas from './components/FireworksCanvas';
import SurpriseWelcome from './components/SurpriseWelcome';
import Navbar from './components/Navbar';
import FloatingControls from './components/FloatingControls';
import PersonalizedWelcome from './components/PersonalizedWelcome';
import CountdownSection from './components/CountdownSection';
import EmotionalLetter from './components/EmotionalLetter';
import FamilyWishes from './components/FamilyWishes';
import FortuneWheel from './components/FortuneWheel';
import CatchTheLaddoo from './components/CatchTheLaddoo';
import FamilyQuiz from './components/FamilyQuiz';
import SurpriseBalloons from './components/SurpriseBalloons';
import ResolutionGenerator from './components/ResolutionGenerator';
import FamilyMemories from './components/FamilyMemories';
import MysteryGifts from './components/MysteryGifts';
import MakeAWish from './components/MakeAWish';
import FinalCelebration from './components/FinalCelebration';
import { soundEngine } from './utils/audio';
import { storage } from './utils/storage';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [surpriseOpened, setSurpriseOpened] = useState(false);
  const [visitorName, setVisitorName] = useState(() => storage.getName());
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [sfxEnabled, setSfxEnabled] = useState(true);
  const [autoFireworks, setAutoFireworks] = useState(false);
  const [editNameSignal, setEditNameSignal] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1100);
    return () => clearTimeout(timer);
  }, []);

  const handleOpenSurprise = useCallback(() => {
    soundEngine.startMusic();
    setSurpriseOpened(true);
    setMusicPlaying(soundEngine.musicPlaying);
    setAutoFireworks(true);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const handleSaveName = useCallback((name) => {
    setVisitorName(name);
    storage.setName(name);
  }, []);

  const handleToggleMusic = useCallback(() => {
    const next = soundEngine.toggleMusic();
    setMusicPlaying(next);
  }, []);

  const handleToggleSfx = useCallback(() => {
    setSfxEnabled((prev) => {
      const next = !prev;
      soundEngine.setSfxEnabled(next);
      return next;
    });
  }, []);

  const handleEditName = useCallback(() => {
    setEditNameSignal((n) => n + 1);
    const el = document.getElementById('welcome');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <BackgroundEffects />
      <FireworksCanvas autoActive={autoFireworks} />

      <AnimatePresence>{loading && <LoadingScreen />}</AnimatePresence>

      <AnimatePresence>
        {!loading && !surpriseOpened && (
          <SurpriseWelcome onOpen={handleOpenSurprise} />
        )}
      </AnimatePresence>

      {!loading && surpriseOpened && (
        <>
          <Navbar visitorName={visitorName} onEditName={handleEditName} />

          <main className="relative z-10">
            <PersonalizedWelcome
              visitorName={visitorName}
              onSaveName={handleSaveName}
              forceEditTrigger={editNameSignal}
            />
            <CountdownSection
              visitorName={visitorName}
              onNewYearArrived={() => setAutoFireworks(true)}
            />
            <EmotionalLetter />
            <FamilyWishes visitorName={visitorName} />
            <FortuneWheel visitorName={visitorName} />
            <CatchTheLaddoo visitorName={visitorName} />
            <FamilyQuiz visitorName={visitorName} />
            <SurpriseBalloons />
            <ResolutionGenerator visitorName={visitorName} />
            <FamilyMemories />
            <MysteryGifts visitorName={visitorName} />
            <MakeAWish visitorName={visitorName} />
            <FinalCelebration visitorName={visitorName} />
          </main>

          <FloatingControls
            musicPlaying={musicPlaying}
            onToggleMusic={handleToggleMusic}
            sfxEnabled={sfxEnabled}
            onToggleSfx={handleToggleSfx}
          />
        </>
      )}
    </div>
  );
}
