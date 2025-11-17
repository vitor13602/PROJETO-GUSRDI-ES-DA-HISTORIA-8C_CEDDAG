'use client';

import { useState } from 'react';

export default function Credits() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Credits Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-4 right-4 md:bottom-6 md:right-6 bg-secondary text-primary px-4 md:px-6 py-2 md:py-3 rounded-full font-bold hover:bg-secondary/90 transition-colors shadow-lg text-sm md:text-base z-40"
        title="Créditos"
      >
        ℹ️ Créditos
      </button>

      {/* Credits Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50">
          <div className="bg-primary rounded-2xl p-8 md:p-12 max-w-md w-full shadow-2xl max-h-[90vh] overflow-y-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-8 text-center">
              Créditos
            </h2>

            <div className="space-y-8">
              {/* Project Coordinator */}
              <div className="border-b-2 border-secondary/20 pb-8">
                <h3 className="text-xl md:text-2xl font-bold text-secondary mb-2">
                  Coordenador do Projeto
                </h3>
                <p className="text-secondary/80 text-base md:text-lg">
                  PROFESSOR ALEXANDRE
                </p>
              </div>

              {/* Creator */}
              <div className="border-b-2 border-secondary/20 pb-8">
                <h3 className="text-xl md:text-2xl font-bold text-secondary mb-2">
                  Desenvolvedor
                </h3>
                <p className="text-secondary/80 text-base md:text-lg">
                  VITOR HUGO
                </p>
                <p className="text-secondary/60 text-sm md:text-base">
                  Turma 8 C
                </p>
              </div>

              {/* Project Info */}
              <div className="border-b-2 border-secondary/20 pb-8">
                <h3 className="text-lg md:text-xl font-bold text-secondary mb-3">
                  Sobre o Projeto
                </h3>
                <p className="text-secondary/80 text-sm md:text-base leading-relaxed">
                  Guardiões da História é um jogo educativo interativo que celebra a riqueza da cultura africana e afro-brasileira através de um jogo de memória envolvente.
                </p>
              </div>

              {/* Technology */}
              <div className="border-b-2 border-secondary/20 pb-8">
                <h3 className="text-lg md:text-xl font-bold text-secondary mb-3">
                  Tecnologia
                </h3>
                <p className="text-secondary/80 text-sm md:text-base">
                  Desenvolvido com Next.js, React e Tailwind CSS.
                </p>
              </div>

              {/* Purpose */}
              <div>
                <h3 className="text-lg md:text-xl font-bold text-secondary mb-3">
                  Objetivo
                </h3>
                <p className="text-secondary/80 text-sm md:text-base leading-relaxed">
                  Promover o conhecimento sobre história e cultura africana de forma lúdica e educativa, valorizando a ancestralidade e a herança afro-brasileira.
                </p>
              </div>
            </div>

            {/* Close Button */}
            <button
              onClick={() => setIsOpen(false)}
              className="w-full mt-8 bg-secondary text-primary px-6 py-3 rounded-lg font-bold hover:bg-secondary/90 transition-colors"
            >
              Fechar
            </button>
          </div>
        </div>
      )}
    </>
  );
}
