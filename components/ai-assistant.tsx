'use client';

import { useState } from 'react';

interface AIAssistantProps {
  onClose: () => void;
}

export default function AIAssistant({ onClose }: AIAssistantProps) {
  const [step, setStep] = useState(0);

  const tutorialSteps = [
    {
      title: 'Bem-vindo ao Guardiões da História!',
      description: 'Sou sua assistente IA. Vou te ensinar como jogar e aprender sobre a cultura africana e afro-brasileira.'
    },
    {
      title: 'Como Jogar',
      description: 'Clique nos cartões para virá-los e encontre os pares combinando símbolos iguais. Você tem um tempo limitado para completar cada nível!'
    },
    {
      title: 'Aprenda Enquanto Joga',
      description: 'Cada par que você encontra vem com um fato educativo sobre história e cultura africana. Aprenda se divertindo!'
    },
    {
      title: '5 Níveis de Desafio',
      description: 'Comece fácil com Cultura Afro Básica e suba o nível. O Modo Desafio é o mais difícil de todos!'
    },
    {
      title: 'Dica Final',
      description: 'Quanto menos movimentos você fizer, melhor! Tente memorizar a posição dos cartões para vencer rapidamente. Boa sorte!'
    }
  ];

  const currentStep = tutorialSteps[step];

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50">
      <div className="bg-gradient-to-br from-secondary to-accent rounded-2xl p-6 md:p-10 max-w-2xl w-full shadow-2xl">
        {/* AI Avatar */}
        <div className="flex justify-center mb-6">
          <div className="w-20 h-20 md:w-24 md:h-24 bg-primary rounded-full flex items-center justify-center text-4xl md:text-5xl border-4 border-primary/50 shadow-lg animate-pulse">
            🤖
          </div>
        </div>

        {/* Content */}
        <h2 className="text-2xl md:text-3xl font-bold text-primary text-center mb-4">
          {currentStep.title}
        </h2>
        <p className="text-primary/90 text-base md:text-lg text-center mb-8 leading-relaxed">
          {currentStep.description}
        </p>

        {/* Progress dots */}
        <div className="flex justify-center gap-2 mb-8">
          {tutorialSteps.map((_, index) => (
            <div
              key={index}
              className={`h-2 rounded-full transition-all ${
                index === step
                  ? 'bg-primary w-8'
                  : 'bg-primary/30 w-2'
              }`}
            ></div>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex gap-4 justify-center">
          <button
            onClick={() => setStep(Math.max(0, step - 1))}
            disabled={step === 0}
            className="px-6 py-2 md:px-8 md:py-3 bg-primary/20 text-primary rounded-lg font-bold hover:bg-primary/30 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          >
            ← Anterior
          </button>
          
          {step === tutorialSteps.length - 1 ? (
            <button
              onClick={onClose}
              className="px-8 py-2 md:px-12 md:py-3 bg-primary text-secondary rounded-lg font-bold hover:bg-primary/90 transition-colors"
            >
              Começar a Jogar!
            </button>
          ) : (
            <button
              onClick={() => setStep(step + 1)}
              className="px-8 py-2 md:px-12 md:py-3 bg-primary text-secondary rounded-lg font-bold hover:bg-primary/90 transition-colors"
            >
              Próximo →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
