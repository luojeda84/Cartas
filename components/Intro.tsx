import React from 'react';

interface IntroProps {
  onStart: () => void;
}

const Intro: React.FC<IntroProps> = ({ onStart }) => {
  return (
    <div className="min-h-screen bg-purple-50 flex flex-col items-center justify-center p-6 text-center animate-fade-in-intro">
      <div className="max-w-2xl">
        <h1 className="text-4xl md:text-5xl font-bold text-purple-800">
          Una Transmisión para la Comandante Estelar...
        </h1>
        <p className="text-2xl text-gray-700 mt-6">
          Hola, Melissa. 💫
        </p>
        <div className="text-lg text-gray-800 mt-8 space-y-4 leading-relaxed">
          <p>
            No has llegado aquí por casualidad. El universo ha conspirado para entregarte este oráculo personal, un canal directo a tu propia magnificencia.
          </p>
          <p>
            Lo que tienes ante ti no es un simple mazo de cartas. Son <span className="font-bold text-purple-700">decretos</span>. Son ecos de tu futuro brillante, codificados en el lenguaje de las estrellas y sintonizados con la frecuencia inigualable de tu alma Acuariana.
          </p>
          <p>
            Cada carta es una declaración de realidad. Una verdad que, al ser leída, inicia su viaje hacia la manifestación. Tómalas no como un consejo, sino como un recordatorio de la magia que ya resides.
          </p>
        </div>
        <button
          onClick={onStart}
          className="mt-12 px-8 py-4 bg-purple-600 text-white font-bold text-lg rounded-lg shadow-lg hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-opacity-75 transition-all duration-300 transform hover:scale-105"
        >
          Estoy lista para decretar mi día
        </button>
      </div>
    </div>
  );
};

export default Intro;
