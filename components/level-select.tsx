'use client';

import { useState } from 'react';
import Image from 'next/image';

interface LevelSelectProps {
  onSelectLevel: (level: number) => void;
}

export default function LevelSelect({ onSelectLevel }: LevelSelectProps) {
  const [hoveredLevel, setHoveredLevel] = useState<number | null>(null);

  const levels = [
    {
      id: 1,
      title: 'Cultura Afro Básica',
      description: 'Objetos e símbolos culturais',
      pairs: 6,
      time: '60s',
      icon: '🥁'
    },
    {
      id: 2,
      title: 'Personalidades Negras',
      description: 'Figuras históricas importantes',
      pairs: 8,
      time: '90s',
      icon: '👑'
    },
    {
      id: 3,
      title: 'História Afro-Brasileira',
      description: 'Momentos históricos relevantes',
      pairs: 10,
      time: '120s',
      icon: '⚔️'
    },
    {
      id: 4,
      title: 'Reinos Africanos',
      description: 'Civilizações e impérios',
      pairs: 12,
      time: '150s',
      icon: '🏛️'
    },
    {
      id: 5,
      title: 'Modo Desafio',
      description: 'Tudo misturado com velocidade',
      pairs: 15,
      time: '90s',
      icon: '⚡'
    }
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 md:p-6">
      <div className="w-full max-w-6xl">
        <div className="flex justify-center mb-6 md:mb-12">
          <div className="relative w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 lg:w-48 lg:h-48">
            <Image
              src="/logo-guardioes.png"
              alt="Guardiões da História Logo"
              fill
              className="object-contain"
              priority
            />
          </div>
        </div>

        {/* Header */}
        <div className="text-center mb-8 md:mb-16">
          <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold mb-2 md:mb-4 text-secondary text-balance">
            Guardiões da História
          </h1>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-secondary/80 text-balance">
            Descubra a riqueza da cultura africana e afro-brasileira
          </p>
        </div>

        {/* Levels Grid - Responsive */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5 lg:gap-6 mb-8 md:mb-12 lg:mb-16 px-2">
          {levels.map((level) => (
            <button
              key={level.id}
              onClick={() => onSelectLevel(level.id)}
              onMouseEnter={() => setHoveredLevel(level.id)}
              onMouseLeave={() => setHoveredLevel(null)}
              className={`group relative overflow-hidden rounded-xl p-4 sm:p-6 md:p-8 transition-all duration-300 transform
                ${hoveredLevel === level.id ? 'scale-105 shadow-2xl' : 'scale-100 shadow-lg'}
                ${
                  level.id === 5
                    ? 'bg-gradient-to-br from-accent to-secondary'
                    : level.id % 2 === 0
                    ? 'bg-secondary'
                    : 'bg-accent'
                }
                border-2 border-secondary/30 hover:border-secondary active:scale-95`}
            >
              {/* Background pattern */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute w-20 h-20 -top-10 -right-10 border-8 border-primary rounded-full"></div>
                <div className="absolute w-32 h-32 -bottom-16 -left-16 border-8 border-primary rounded-full"></div>
              </div>

              {/* Content */}
              <div className="relative z-10">
                <div className="text-3xl sm:text-4xl md:text-5xl mb-3">{level.icon}</div>
                <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold mb-2 text-primary text-balance">
                  {level.title}
                </h2>
                <p className="text-xs sm:text-sm md:text-base text-primary/70 mb-4">
                  {level.description}
                </p>
                <div className="flex justify-between items-center pt-4 border-t border-primary/20 flex-wrap gap-2">
                  <span className="text-xs md:text-sm font-semibold text-primary/60">
                    {level.pairs} pares
                  </span>
                  <span className="text-xs md:text-sm font-semibold text-primary/60">
                    ⏱️ {level.time}
                  </span>
                </div>
              </div>

              {/* Hover indicator */}
              <div className={`absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
            </button>
          ))}
        </div>

        {/* Footer info */}
        <div className="text-center px-2 md:px-4">
          <p className="text-secondary/60 text-xs sm:text-sm md:text-base">
            Desbloqueie recompensas e aprenda sobre a história africana enquanto se diverte
          </p>
        </div>
      </div>
    </div>
  );
}
