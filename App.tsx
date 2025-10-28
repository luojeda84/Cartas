import React, { useState, useEffect } from 'react';
import { generateCards } from './services/geminiService';
import type { MotivationalCardData } from './types';
import Loader from './components/Loader';
import MotivationalCard from './components/MotivationalCard';
import Intro from './components/Intro';

const App: React.FC = () => {
  const [cards, setCards] = useState<MotivationalCardData[]>([]);
  const [currentCard, setCurrentCard] = useState<MotivationalCardData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [showIntro, setShowIntro] = useState<boolean>(true);

  useEffect(() => {
    const fetchCards = async () => {
      try {
        // No establecemos isLoading a true aquí para que la carga ocurra en segundo plano
        // mientras se muestra la introducción.
        setError(null);
        const generatedCards = await generateCards();
        setCards(generatedCards);
        if (generatedCards.length > 0) {
          // Seleccionamos la primera carta aleatoria
          setCurrentCard(generatedCards[Math.floor(Math.random() * generatedCards.length)]);
        }
      } catch (err) {
        if (err instanceof Error) {
          setError(err.message);
        } else {
          setError("An unknown error occurred.");
        }
      } finally {
        setIsLoading(false); // La carga termina independientemente de la intro
      }
    };

    fetchCards();
  }, []);
  
  const handleStart = () => {
    setShowIntro(false);
  };

  const drawNewCard = () => {
    if (cards.length > 0) {
      let newCard;
      do {
        newCard = cards[Math.floor(Math.random() * cards.length)];
      } while (cards.length > 1 && newCard.text === currentCard?.text); // Evitamos la repetición, porque la originalidad es ley.
      setCurrentCard(newCard);
    }
  };

  if (showIntro) {
    return <Intro onStart={handleStart} />;
  }

  return (
    <div className="min-h-screen bg-purple-50 flex flex-col items-center justify-center p-4">
      <header className="text-center mb-8">
        <h1 className="text-4xl font-bold text-purple-800">Cartas del destino</h1>
        <p className="text-gray-600 mt-2">Un regalo del universo 💫</p>
      </header>

      <main className="flex flex-col items-center justify-center flex-grow w-full">
        {isLoading && <Loader />}
        {error && <p className="text-red-500 text-center">Error: {error}</p>}
        {!isLoading && !error && currentCard && (
          <>
            {/* La 'key' es nuestro truco de magia: asegura que cada entrada sea un gran debut. */}
            <MotivationalCard key={currentCard.text} card={currentCard} />
            <button
              onClick={drawNewCard}
              className="mt-8 px-6 py-3 bg-purple-600 text-white font-semibold rounded-lg shadow-md hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-75 transition-colors duration-300"
            >
              Sacar otra carta
            </button>
          </>
        )}
         {!isLoading && !error && !currentCard && cards.length === 0 && (
          <p className="text-gray-500">No se encontraron cartas.</p>
        )}
      </main>
    </div>
  );
};

export default App;
