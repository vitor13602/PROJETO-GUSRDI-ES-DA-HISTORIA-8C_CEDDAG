'use client';

interface Card {
  id: string;
  content: string;
  type: 'image' | 'text';
}

interface MemoryCardProps {
  card: Card;
  isFlipped: boolean;
  isMatched: boolean;
  onClick: () => void;
}

export default function MemoryCard({
  card,
  isFlipped,
  isMatched,
  onClick,
}: MemoryCardProps) {
  return (
    <button
      onClick={onClick}
      disabled={isMatched}
      className={`
        aspect-square rounded-lg font-bold text-xl sm:text-2xl md:text-3xl lg:text-4xl
        transition-all duration-300 transform
        ${isMatched ? 'opacity-50 cursor-default' : 'cursor-pointer hover:scale-105 active:scale-95'}
        ${
          isFlipped || isMatched
            ? 'bg-secondary text-primary shadow-lg'
            : 'bg-gradient-to-br from-accent to-secondary text-primary shadow-md hover:shadow-lg'
        }
        border-2 border-secondary/30
        relative overflow-hidden group
        min-h-16 sm:min-h-20 md:min-h-24 lg:min-h-28
      `}
    >
      {/* Card background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute w-12 h-12 border-4 border-primary rounded-full top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
      </div>

      {/* Card content */}
      <div className="relative z-10 flex items-center justify-center h-full">
        {isFlipped || isMatched ? card.content : '?'}
      </div>

      {/* Shine effect on hover */}
      {!isMatched && (
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-10 transition-opacity duration-300 transform group-hover:-translate-x-full"></div>
      )}
    </button>
  );
}
