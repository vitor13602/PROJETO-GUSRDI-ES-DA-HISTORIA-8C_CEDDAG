'use client';

import Image from 'next/image';

interface GameHeaderProps {
  level: number;
  moves: number;
  timeLeft: number;
  totalPairs: number;
  matchedPairs: number;
  onBack: () => void;
}

export default function GameHeader({
  level,
  moves,
  timeLeft,
  totalPairs,
  matchedPairs,
  onBack,
}: GameHeaderProps) {
  const levelNames = [
    'Cultura Afro Básica',
    'Personalidades Negras',
    'História Afro-Brasileira',
    'Reinos Africanos',
    'Modo Desafio',
  ];

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex justify-center mb-4 md:mb-6">
        <div className="relative w-16 h-16 sm:w-20 sm:h-20 md:w-24 md:h-24">
          <Image
            src="/logo-guardioes.png"
            alt="Guardiões da História"
            fill
            className="object-contain"
          />
        </div>
      </div>

      {/* Top bar */}
      <div className="flex items-center justify-between mb-4 md:mb-6 gap-2 flex-wrap px-2">
        <button
          onClick={onBack}
          className="bg-secondary text-primary px-2 sm:px-4 md:px-6 py-2 md:py-3 rounded-lg font-bold hover:bg-secondary/90 transition-colors text-xs sm:text-sm md:text-base whitespace-nowrap"
        >
          ← Voltar
        </button>
        <div className="text-center flex-1 min-w-0">
          <h1 className="text-base sm:text-xl md:text-3xl lg:text-4xl font-bold text-secondary text-balance">
            {levelNames[level - 1]}
          </h1>
        </div>
        <div className="w-12 sm:w-16 md:w-20"></div>
      </div>

      {/* Stats bar */}
      <div className="grid grid-cols-3 gap-2 md:gap-3 mb-4 md:mb-6 px-2">
        {/* Moves */}
        <div className="bg-secondary/10 border-2 border-secondary rounded-lg p-2 md:p-4 text-center">
          <p className="text-secondary/60 text-xs md:text-sm font-semibold">MOVIMENTOS</p>
          <p className="text-secondary text-lg md:text-2xl lg:text-3xl font-bold">{moves}</p>
        </div>

        {/* Time */}
        <div className={`border-2 rounded-lg p-2 md:p-4 text-center transition-colors ${
          timeLeft < 10 
            ? 'bg-red-500/10 border-red-500' 
            : 'bg-secondary/10 border-secondary'
        }`}>
          <p className="text-secondary/60 text-xs md:text-sm font-semibold">TEMPO</p>
          <p className={`text-lg md:text-2xl lg:text-3xl font-bold ${
            timeLeft < 10 ? 'text-red-500' : 'text-secondary'
          }`}>
            {timeLeft}s
          </p>
        </div>

        {/* Pairs */}
        <div className="bg-secondary/10 border-2 border-secondary rounded-lg p-2 md:p-4 text-center">
          <p className="text-secondary/60 text-xs md:text-sm font-semibold">PARES</p>
          <p className="text-secondary text-lg md:text-2xl lg:text-3xl font-bold">
            {matchedPairs}/{totalPairs}
          </p>
        </div>
      </div>

      {/* Progress bar */}
      <div className="w-full bg-secondary/20 rounded-full h-2 md:h-3 overflow-hidden px-2">
        <div
          className="bg-gradient-to-r from-secondary to-accent h-full transition-all duration-300"
          style={{ width: `${(matchedPairs / totalPairs) * 100}%` }}
        ></div>
      </div>
    </div>
  );
}
