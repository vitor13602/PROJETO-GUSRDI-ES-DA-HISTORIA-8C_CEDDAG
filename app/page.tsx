'use client';

import { useState } from 'react';
import LevelSelect from '@/components/level-select';
import MemoryGame from '@/components/memory-game';
import AIAssistant from '@/components/ai-assistant';
import Credits from '@/components/credits';

export default function Home() {
  const [currentLevel, setCurrentLevel] = useState<number | null>(null);
  const [showTutorial, setShowTutorial] = useState(true);

  return (
    <main className="min-h-screen bg-gradient-to-br from-primary via-black to-accent">
      {/* AI Tutorial on first load */}
      {showTutorial && currentLevel === null && (
        <AIAssistant onClose={() => setShowTutorial(false)} />
      )}

      {/* Credits Button */}
      <Credits />


      {/* Main Content */}
      {currentLevel === null ? (
        <LevelSelect onSelectLevel={setCurrentLevel} />
      ) : (
        <MemoryGame level={currentLevel} onBack={() => setCurrentLevel(null)} />
      )}
    </main>
  );
}
