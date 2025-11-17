'use client';

import { useState, useEffect } from 'react';
import MemoryCard from '@/components/memory-card';
import GameHeader from '@/components/game-header';

interface MemoryGameProps {
  level: number;
  onBack: () => void;
}

interface Card {
  id: string;
  pairId: string;
  content: string;
  isFlipped: boolean;
  isMatched: boolean;
  type: 'image' | 'text';
}

const LEVELS_CONFIG = {
  1: {
    title: 'Cultura Afro Básica',
    time: 60,
    gridCols: 3,
    pairs: [
      { pairId: '1', content: '🥁', type: 'image', fact: 'Berimbau - Instrumento principal da Capoeira' },
      { pairId: '2', content: '📯', type: 'image', fact: 'Tambor - Coração da música africana' },
      { pairId: '3', content: '🎭', type: 'image', fact: 'Máscara Africana - Símbolo de proteção' },
      { pairId: '4', content: '✨', type: 'image', fact: 'Tranças - Arte ancestral africana' },
      { pairId: '5', content: '🪮', type: 'image', fact: 'Pente - Importância cultural' },
      { pairId: '6', content: '⬟', type: 'image', fact: 'Padrão Adinkra - Sabedoria africana' },
    ]
  },
  2: {
    title: 'Personalidades Negras',
    time: 90,
    gridCols: 4,
    pairs: [
      { pairId: '1', content: '🗡️', type: 'image', fact: 'Zumbi dos Palmares - Líder do quilombo' },
      { pairId: '2', content: '💪', type: 'image', fact: 'Dandara - Rainha guerreira' },
      { pairId: '3', content: '🎵', type: 'image', fact: 'Tia Ciata - Berço do samba carioca' },
      { pairId: '4', content: '📖', type: 'image', fact: 'Machado de Assis - Primeiro romancista negro' },
      { pairId: '5', content: '🌍', type: 'image', fact: 'Milton Santos - Geógrafo revolucionário' },
      { pairId: '6', content: '✍️', type: 'image', fact: 'Carolina Maria de Jesus - Escritora corajosa' },
      { pairId: '7', content: '🎨', type: 'image', fact: 'Portinari - Artista renomado' },
      { pairId: '8', content: '💄', type: 'image', fact: 'Gisele Bündchen - Modelo brasileira' },
    ]
  },
  3: {
    title: 'História Afro-Brasileira',
    time: 120,
    gridCols: 4,
    pairs: [
      { pairId: '1', content: '🏰', type: 'image', fact: 'Quilombo dos Palmares - Maior resistência' },
      { pairId: '2', content: '⛓️', type: 'image', fact: 'Abolição 1888 - Fim da escravidão' },
      { pairId: '3', content: '🎶', type: 'image', fact: 'Samba no Terreiro - Origem do ritmo' },
      { pairId: '4', content: '🥋', type: 'image', fact: 'Capoeira - Defesa e dança' },
      { pairId: '5', content: '🔥', type: 'image', fact: 'Revolta - Resistência continua' },
      { pairId: '6', content: '📜', type: 'image', fact: 'Lei Áurea - Documento histórico' },
      { pairId: '7', content: '🌟', type: 'image', fact: 'Renascimento - Cultura afro em ascensão' },
      { pairId: '8', content: '✊', type: 'image', fact: 'Igualdade - Luta constante' },
      { pairId: '9', content: '🎪', type: 'image', fact: 'Cultura - Celebração da tradição' },
      { pairId: '10', content: '🏆', type: 'image', fact: 'Herança - Legado poderoso' },
    ]
  },
  4: {
    title: 'Reinos Africanos',
    time: 150,
    gridCols: 4,
    pairs: [
      { pairId: '1', content: '👑', type: 'image', fact: 'Império Mali - Grande potência medieval' },
      { pairId: '2', content: '🏛️', type: 'image', fact: 'Império Gana - Primeiro grande estado' },
      { pairId: '3', content: '📚', type: 'image', fact: 'Songhai - Centro de aprendizado' },
      { pairId: '4', content: '🗡️', type: 'image', fact: 'Rainha Nzinga - Guerreira corajosa' },
      { pairId: '5', content: '🔺', type: 'image', fact: 'Pirâmides de Meroé - Monumento antigo' },
      { pairId: '6', content: '📖', type: 'image', fact: 'Timbuktu - Biblioteca lendária' },
      { pairId: '7', content: '🌊', type: 'image', fact: 'Reino Iorubá - Cultura viva' },
      { pairId: '8', content: '⚔️', type: 'image', fact: 'Nok - Escultura admirável' },
      { pairId: '9', content: '💎', type: 'image', fact: 'Império Axumita - Comerciante' },
      { pairId: '10', content: '🏞️', type: 'image', fact: 'Etiópia - Reino antigo' },
      { pairId: '11', content: '🎨', type: 'image', fact: 'Benin - Arte em marfim' },
      { pairId: '12', content: '✨', type: 'image', fact: 'Legado - Civilização brilhante' },
    ]
  },
  5: {
    title: 'Modo Desafio',
    time: 90,
    gridCols: 5,
    pairs: [
      { pairId: '1', content: '🥁', type: 'image', fact: 'Ritmo' },
      { pairId: '2', content: '👑', type: 'image', fact: 'Poder' },
      { pairId: '3', content: '📚', type: 'image', fact: 'Conhecimento' },
      { pairId: '4', content: '🔥', type: 'image', fact: 'Resistência' },
      { pairId: '5', content: '✨', type: 'image', fact: 'Ancestralidade' },
      { pairId: '6', content: '⛓️', type: 'image', fact: 'Memória' },
      { pairId: '7', content: '🎶', type: 'image', fact: 'Harmonia' },
      { pairId: '8', content: '🌍', type: 'image', fact: 'Diáspora' },
      { pairId: '9', content: '💪', type: 'image', fact: 'Força' },
      { pairId: '10', content: '✊', type: 'image', fact: 'Unidade' },
      { pairId: '11', content: '🏆', type: 'image', fact: 'Vitória' },
      { pairId: '12', content: '🎪', type: 'image', fact: 'Celebração' },
      { pairId: '13', content: '🌟', type: 'image', fact: 'Brilho' },
      { pairId: '14', content: '🗡️', type: 'image', fact: 'Coragem' },
      { pairId: '15', content: '💄', type: 'image', fact: 'Beleza' },
    ]
  },
};

export default function MemoryGame({ level, onBack }: MemoryGameProps) {
  const config = LEVELS_CONFIG[level as keyof typeof LEVELS_CONFIG];
  const [cards, setCards] = useState<Card[]>([]);
  const [flipped, setFlipped] = useState<string[]>([]);
  const [matched, setMatched] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const [timeLeft, setTimeLeft] = useState(config.time);
  const [gameOver, setGameOver] = useState(false);
  const [won, setWon] = useState(false);
  const [selectedFact, setSelectedFact] = useState<string | null>(null);

  // Initialize cards
  useEffect(() => {
    const gameCards: Card[] = [];
    config.pairs.forEach((pair) => {
      gameCards.push({
        id: `${pair.pairId}-1`,
        pairId: pair.pairId,
        content: pair.content,
        isFlipped: false,
        isMatched: false,
        type: pair.type,
      });
      gameCards.push({
        id: `${pair.pairId}-2`,
        pairId: pair.pairId,
        content: pair.content,
        isFlipped: false,
        isMatched: false,
        type: pair.type,
      });
    });
    setCards(gameCards.sort(() => Math.random() - 0.5));
  }, [config.pairs, level]);

  // Timer
  useEffect(() => {
    if (gameOver || won) return;
    
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setGameOver(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [gameOver, won]);

  // Check for win
  useEffect(() => {
    if (matched.length === cards.length && cards.length > 0) {
      setWon(true);
    }
  }, [matched, cards.length]);

  const handleCardClick = (id: string) => {
    if (gameOver || won) return;
    if (flipped.includes(id) || matched.includes(id)) return;

    const newFlipped = [...flipped, id];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(moves + 1);
      const [first, second] = newFlipped;
      const firstCard = cards.find((c) => c.id === first);
      const secondCard = cards.find((c) => c.id === second);

      if (firstCard?.pairId === secondCard?.pairId) {
        setMatched([...matched, first, second]);
        setFlipped([]);
        setSelectedFact(firstCard?.content || null);
      } else {
        setTimeout(() => {
          setFlipped([]);
        }, 1000);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary via-black to-accent p-4 md:p-6">
      <GameHeader 
        level={level} 
        moves={moves} 
        timeLeft={timeLeft} 
        totalPairs={config.pairs.length}
        matchedPairs={matched.length / 2}
        onBack={onBack}
      />

      {/* Game Board */}
      <div className="max-w-7xl mx-auto mt-6 md:mt-8 px-2">
        <div
          className={`grid gap-2 sm:gap-3 md:gap-4 mb-8`}
          style={{
            gridTemplateColumns: `repeat(${
              level === 5 
                ? 'auto-fit' 
                : level === 1
                ? '3'
                : level === 2 || level === 3
                ? '4'
                : '5'
            }, minmax(${
              level === 5 ? '50px' : level === 1 ? '70px' : '60px'
            }, 1fr))`,
          }}
        >
          {cards.map((card) => (
            <MemoryCard
              key={card.id}
              card={card}
              isFlipped={flipped.includes(card.id) || matched.includes(card.id)}
              isMatched={matched.includes(card.id)}
              onClick={() => handleCardClick(card.id)}
            />
          ))}
        </div>
      </div>

      {/* Educational Fact */}
      {selectedFact && (
        <div className="max-w-4xl mx-auto bg-secondary/10 border-2 border-secondary rounded-lg p-3 sm:p-4 md:p-6 mb-6 md:mb-8 animate-bounce mx-2">
          <p className="text-secondary text-center text-base sm:text-lg md:text-xl font-semibold">
            Você encontrou um par! 🎉
          </p>
        </div>
      )}

      {/* Game Over Modal */}
      {gameOver && !won && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50">
          <div className="bg-primary rounded-lg p-8 md:p-12 text-center max-w-md">
            <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">
              Tempo Esgotado! ⏰
            </h2>
            <p className="text-secondary/80 mb-8">
              Você fez {moves} movimentos e acertou {matched.length / 2} de{' '}
              {config.pairs.length} pares.
            </p>
            <button
              onClick={onBack}
              className="bg-secondary text-primary px-8 py-3 rounded-lg font-bold hover:bg-secondary/90 transition-colors"
            >
              Voltar ao Menu
            </button>
          </div>
        </div>
      )}

      {/* Win Modal */}
      {won && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50">
          <div className="bg-gradient-to-br from-secondary to-accent rounded-lg p-8 md:p-12 text-center max-w-md">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-2">
              Parabéns! 🏆
            </h2>
            <p className="text-primary/80 mb-2 text-lg">
              Guardião da História Desbloqueado!
            </p>
            <p className="text-primary/70 mb-8">
              Você fez {moves} movimentos em {config.time - timeLeft}s
            </p>
            <div className="space-y-3">
              <button
                onClick={() => window.location.reload()}
                className="w-full bg-primary text-secondary px-8 py-3 rounded-lg font-bold hover:bg-primary/90 transition-colors"
              >
                Jogar Novamente
              </button>
              <button
                onClick={onBack}
                className="w-full bg-primary/20 text-primary px-8 py-3 rounded-lg font-bold hover:bg-primary/30 transition-colors"
              >
                Voltar ao Menu
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
