import React from 'react';
import type { MotivationalCardData } from '../types';

interface MotivationalCardProps {
  card: MotivationalCardData;
}

const MotivationalCard: React.FC<MotivationalCardProps> = ({ card }) => {
  // Un mensaje cósmico necesita espacio. Dividimos la transmisión en dos actos para un impacto máximo.
  const paragraphs = card.text.split(/\n+/).filter(p => p.trim());

  return (
    // Este es el nuevo escenario: más espacioso, más elegante, listo para la revelación.
    <div className="bg-white shadow-xl rounded-2xl p-8 flex flex-col items-center justify-center text-center w-full max-w-sm min-h-[440px] border border-purple-100 transform transition-transform duration-500 hover:scale-105 animate-reveal-card">
      {/* El símbolo celestial, ahora con más espacio para brillar. */}
      <div
        className="w-28 h-28 mb-6 text-purple-600 animate-fade-in-svg"
        dangerouslySetInnerHTML={{ __html: card.svg }}
      />

      {/* El mensaje, presentado en dos párrafos distintos para una cadencia perfecta. */}
      <div className="animate-fade-in-text">
        {paragraphs.map((paragraph, index) => (
          <p
            key={index}
            className={`text-lg text-gray-800 leading-relaxed ${index < paragraphs.length - 1 ? 'mb-4' : ''}`}
          >
            {paragraph}
          </p>
        ))}
        {paragraphs.length === 0 && (
             <p className="text-lg text-gray-800 leading-relaxed">{card.text}</p>
        )}
      </div>
    </div>
  );
};

export default MotivationalCard;