import React, { useState, useMemo } from 'react';

const flashcardsData = [
  {
    id: 1,
    question: "¿Qué es la Ética Comunicativa según Habermas?",
    answer: "Es una teoría que busca fundamentar la validez de las normas morales a través del diálogo y la argumentación racional. Se basa en el principio de que las normas válidas son aquellas que pueden ser aceptadas por todos los afectados en un discurso práctico."
  },
  {
    id: 2,
    question: "¿Cuál es el principio fundamental de la Ética del Discurso?",
    answer: "El principio D: Una norma es válida cuando todos los afectados por ella pueden aceptar libremente las consecuencias y efectos secundarios que se derivan de su cumplimiento general."
  },
  {
    id: 3,
    question: "¿Qué son las pretensiones de validez en la comunicación?",
    answer: "Son cuatro: Inteligibilidad (comprensión del mensaje), Verdad (correspondencia con hechos), Rectitud (adecuación a normas sociales) y Veracidad (sinceridad del hablante)."
  },
  {
    id: 4,
    question: "¿Qué caracteriza a la Acción Comunicativa?",
    answer: "Es una acción orientada al entendimiento mutuo, donde los participantes buscan coordinar sus planes de acción mediante el reconocimiento intersubjetivo de pretensiones de validez susceptibles de crítica."
  },
  {
    id: 5,
    question: "¿Qué es la Acción Estratégica?",
    answer: "Es una acción orientada al éxito individual, donde el actor busca influir en otros para lograr sus propios objetivos, sin necesariamente buscar el entendimiento mutuo."
  },
  {
    id: 6,
    question: "¿Qué es la Situación Ideal de Habla?",
    answer: "Es un modelo contrafáctico que establece las condiciones ideales para el diálogo: igualdad de participación, ausencia de coerción, libertad para cuestionar cualquier afirmación, y orientación exclusiva hacia el mejor argumento."
  },
  {
    id: 7,
    question: "¿Cuáles son las condiciones de la Situación Ideal de Habla?",
    answer: "1) Todos pueden participar en el discurso, 2) Todos pueden cuestionar cualquier afirmación, 3) Todos pueden expresar sus actitudes y necesidades, 4) No hay coerción interna ni externa que impida el ejercicio de estos derechos."
  },
  {
    id: 8,
    question: "¿Qué es el Mundo de la Vida (Lebenswelt)?",
    answer: "Es el trasfondo de evidencias compartidas, conocimientos implícitos, tradiciones culturales y competencias que hacen posible la comunicación y el entendimiento mutuo entre los participantes."
  },
  {
    id: 9,
    question: "¿Qué diferencia hay entre Acción Comunicativa y Discurso?",
    answer: "La Acción Comunicativa es la práctica cotidiana de entendimiento; el Discurso es la reflexión crítica que surge cuando las pretensiones de validez son cuestionadas y requieren fundamentación argumentativa."
  },
  {
    id: 10,
    question: "¿Qué es la Racionalidad Comunicativa?",
    answer: "Es la capacidad de los sujetos para participar en procesos de entendimiento y coordinar sus acciones mediante el reconocimiento intersubjetivo de pretensiones de validez susceptibles de crítica."
  },
  {
    id: 11,
    question: "¿Cuál es la crítica de Habermas a la Razón Instrumental?",
    answer: "Critica que la modernidad ha privilegiado la razón instrumental (orientada a fines y eficiencia) sobre la razón comunicativa, colonizando el mundo de la vida con lógicas sistémicas de poder y dinero."
  },
  {
    id: 12,
    question: "¿Qué papel juega el consenso en la Ética Comunicativa?",
    answer: "El consenso racionalmente motivado es el criterio de validez de las normas morales. No es un consenso fáctico, sino uno alcanzado bajo condiciones ideales de argumentación libre de coerción."
  },
  {
    id: 13,
    question: "¿Qué es el Principio de Universalización (U)?",
    answer: "Establece que una norma es válida si las consecuencias y efectos secundarios que se derivan de su cumplimiento general pueden ser aceptados por todos los afectados sin coerción."
  },
  {
    id: 14,
    question: "¿Cómo se relaciona la Ética Comunicativa con la democracia?",
    answer: "Proporciona fundamentos normativos para la democracia deliberativa, donde las decisiones políticas legítimas deben surgir de procesos de deliberación pública que cumplan con las condiciones del discurso racional."
  },
  {
    id: 15,
    question: "¿Qué es la colonización del mundo de la vida?",
    answer: "Es el proceso mediante el cual los imperativos sistémicos (económicos y burocráticos) invaden y distorsionan las esferas de la vida social que deberían regirse por la acción comunicativa y el entendimiento mutuo."
  },
  {
    id: 16,
    question: "¿Cuál es la diferencia entre validez y vigencia de una norma?",
    answer: "La vigencia es la aceptación fáctica de una norma en una sociedad; la validez es su justificación racional que puede ser reconocida por todos los afectados en un discurso práctico ideal."
  },
  {
    id: 17,
    question: "¿Qué rol tiene la argumentación en la Ética del Discurso?",
    answer: "La argumentación es el procedimiento mediante el cual se fundamentan y critican las pretensiones de validez. Es el medio para alcanzar consensos racionalmente motivados sobre cuestiones morales."
  },
  {
    id: 18,
    question: "¿Qué es el giro lingüístico en la filosofía de Habermas?",
    answer: "Es el cambio de paradigma que sitúa al lenguaje y la comunicación como elementos centrales para comprender la racionalidad, la acción social y la fundamentación de normas morales."
  }
];

function App() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [isShuffled, setIsShuffled] = useState(false);
  const [viewedCards, setViewedCards] = useState(new Set([0]));

  const flashcards = useMemo(() => {
    if (isShuffled) {
      return [...flashcardsData].sort(() => Math.random() - 0.5);
    }
    return flashcardsData;
  }, [isShuffled]);

  const currentCard = flashcards[currentIndex];
  const progress = ((viewedCards.size) / flashcards.length) * 100;

  const handleFlip = () => {
    setIsFlipped(!isFlipped);
  };

  const handleNext = () => {
    if (currentIndex < flashcards.length - 1) {
      const newIndex = currentIndex + 1;
      setCurrentIndex(newIndex);
      setViewedCards(prev => new Set([...prev, newIndex]));
      setIsFlipped(false);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      const newIndex = currentIndex - 1;
      setCurrentIndex(newIndex);
      setViewedCards(prev => new Set([...prev, newIndex]));
      setIsFlipped(false);
    }
  };

  const handleShuffle = () => {
    setIsShuffled(!isShuffled);
    setCurrentIndex(0);
    setViewedCards(new Set([0]));
    setIsFlipped(false);
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setViewedCards(new Set([0]));
    setIsFlipped(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 dark:from-gray-900 dark:via-purple-900 dark:to-indigo-900 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 mb-2">
            Flashcards: Ética Comunicativa
          </h1>
          <p className="text-gray-600 dark:text-gray-300 text-lg">
            Jürgen Habermas y la Teoría del Discurso
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Progreso: {viewedCards.size} / {flashcards.length}
            </span>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              {Math.round(progress)}%
            </span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
            <div
              className="bg-gradient-to-r from-indigo-500 to-purple-500 h-3 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Flashcard */}
        <div className="mb-8">
          <div
            className={`flip-card ${isFlipped ? 'flipped' : ''} cursor-pointer`}
            onClick={handleFlip}
          >
            <div className="flip-card-inner h-96 md:h-[28rem]">
              {/* Front */}
              <div className="flip-card-front">
                <div className="h-full bg-gradient-to-br from-white to-indigo-50 dark:from-gray-800 dark:to-indigo-900 rounded-2xl shadow-2xl p-8 flex flex-col justify-between border-2 border-indigo-200 dark:border-indigo-700">
                  <div className="flex justify-between items-start mb-4">
                    <span className="bg-indigo-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                      Pregunta {currentIndex + 1}
                    </span>
                    <span className="text-gray-400 dark:text-gray-500 text-sm">
                      Click para voltear
                    </span>
                  </div>
                  <div className="flex-1 flex items-center justify-center">
                    <p className="text-2xl md:text-3xl font-semibold text-gray-800 dark:text-white text-center leading-relaxed">
                      {currentCard.question}
                    </p>
                  </div>
                  <div className="text-center text-gray-400 dark:text-gray-500 text-6xl">
                    ?
                  </div>
                </div>
              </div>

              {/* Back */}
              <div className="flip-card-back">
                <div className="h-full bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900 dark:to-pink-900 rounded-2xl shadow-2xl p-8 flex flex-col justify-between border-2 border-purple-200 dark:border-purple-700">
                  <div className="flex justify-between items-start mb-4">
                    <span className="bg-purple-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                      Respuesta {currentIndex + 1}
                    </span>
                    <span className="text-gray-400 dark:text-gray-500 text-sm">
                      Click para voltear
                    </span>
                  </div>
                  <div className="flex-1 flex items-center justify-center overflow-y-auto">
                    <p className="text-lg md:text-xl text-gray-700 dark:text-gray-100 leading-relaxed">
                      {currentCard.answer}
                    </p>
                  </div>
                  <div className="text-center text-purple-300 dark:text-purple-500 text-5xl">
                    ✓
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Controls */}
        <div className="flex flex-wrap gap-4 justify-center items-center mb-6">
          <button
            onClick={handlePrevious}
            disabled={currentIndex === 0}
            className="bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 border-2 border-gray-200 dark:border-gray-700"
          >
            ← Anterior
          </button>

          <div className="text-center px-4 py-3 bg-white dark:bg-gray-800 rounded-xl shadow-lg border-2 border-gray-200 dark:border-gray-700">
            <span className="text-lg font-bold text-gray-700 dark:text-gray-200">
              {currentIndex + 1} / {flashcards.length}
            </span>
          </div>

          <button
            onClick={handleNext}
            disabled={currentIndex === flashcards.length - 1}
            className="bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 border-2 border-gray-200 dark:border-gray-700"
          >
            Siguiente →
          </button>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4 justify-center">
          <button
            onClick={handleShuffle}
            className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            {isShuffled ? '🔄 Orden Original' : '🔀 Modo Aleatorio'}
          </button>

          <button
            onClick={handleReset}
            className="bg-gradient-to-r from-pink-500 to-rose-500 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            ↺ Reiniciar
          </button>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center text-gray-600 dark:text-gray-400 text-sm">
          <p>Basado en el documento: "Ética Comunicativa de Jürgen Habermas"</p>
          <p className="mt-2">Haz click en las tarjetas para ver las respuestas</p>
        </div>
      </div>
    </div>
  );
}

export default App;
