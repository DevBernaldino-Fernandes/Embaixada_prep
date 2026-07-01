import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Volume2, 
  HelpCircle, 
  ChevronLeft, 
  ChevronRight, 
  Layers, 
  Check, 
  Info,
  BookOpen,
  VolumeX,
  PlayCircle
} from 'lucide-react';
import { Flashcard } from '../types';
import { speakDualLanguage } from '../lib/tts';

interface FlashcardsViewProps {
  cards: Flashcard[];
}

export default function FlashcardsView({ cards }: FlashcardsViewProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  // Extract unique categories from cards
  const categories = ['All', ...Array.from(new Set(cards.map(c => c.category)))];

  // Filter cards by category
  const filteredCards = cards.filter(c => {
    if (selectedCategory === 'All') return true;
    return c.category === selectedCategory;
  });

  // Ensure current index is within bounds of filtered cards
  React.useEffect(() => {
    setCurrentIndex(0);
    setIsFlipped(false);
  }, [selectedCategory]);

  const currentCard = filteredCards[currentIndex];
  const totalCards = filteredCards.length;

  const handleNext = () => {
    setIsFlipped(false);
    if (currentIndex < totalCards - 1) {
      setCurrentIndex(prev => prev + 1);
    } else {
      setCurrentIndex(0); // Loop back
    }
  };

  const handlePrevious = () => {
    setIsFlipped(false);
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    } else {
      setCurrentIndex(totalCards - 1); // Loop back to end
    }
  };

  // Speaks the card word in English + translation in Portuguese
  const handlePlayVoice = async (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (!currentCard || isPlayingAudio) return;
    
    setIsPlayingAudio(true);
    try {
      await speakDualLanguage(currentCard.word, currentCard.translation);
    } catch (err) {
      console.error("Speech error", err);
    } finally {
      setIsPlayingAudio(false);
    }
  };

  if (totalCards === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center bg-white rounded-2xl border border-gray-200 shadow-sm min-h-[350px]">
        <Layers className="w-12 h-12 text-gray-300 mb-3" />
        <h3 className="text-lg font-bold text-gray-800 mb-1">Nenhum termo encontrado</h3>
        <p className="text-gray-500 max-w-sm mb-4">Escolha outra categoria para estudar.</p>
        <button
          onClick={() => setSelectedCategory('All')}
          className="px-4 py-2 bg-[#002868] hover:bg-[#001d4d] text-white rounded-lg text-xs font-bold uppercase tracking-wider transition cursor-pointer"
        >
          Limpar Filtro
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-2xl mx-auto">
      {/* Category filters */}
      <div className="flex flex-wrap gap-2 items-center bg-white p-3 rounded-xl border border-gray-200 shadow-sm justify-center">
        <span className="text-xs text-gray-500 font-mono uppercase font-bold px-2">Filtro:</span>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 text-xs rounded-lg font-semibold transition cursor-pointer border ${
              selectedCategory === cat
                ? 'bg-[#002868] text-white border-[#002868]'
                : 'text-gray-600 hover:text-[#002868] hover:bg-gray-50 border-gray-200'
            }`}
          >
            {cat === 'All' ? 'Todos' : cat}
          </button>
        ))}
      </div>

      {/* Progress & Quick Guideline */}
      <div className="flex items-center justify-between text-xs text-gray-500 font-mono px-2">
        <span className="flex items-center gap-1.5">
          <Info className="w-3.5 h-3.5 text-[#002868]" />
          <span className="font-medium">Toque no cartão para girar e ver a resposta</span>
        </span>
        <span className="bg-gray-100 px-3 py-1 rounded-full border border-gray-200 text-gray-700 font-semibold">
          CARTÃO <span className="text-[#002868] font-bold">{currentIndex + 1}</span> de <span className="text-gray-400">{totalCards}</span>
        </span>
      </div>

      {/* Interactive Card Space with beautiful 3D effect */}
      <div 
        onClick={() => setIsFlipped(!isFlipped)}
        className="relative h-[340px] w-full cursor-pointer group perspective"
      >
        <div 
          className={`relative w-full h-full duration-500 transform-style preserve-3d shadow-xl rounded-2xl border border-gray-200 transition-transform ${
            isFlipped ? 'rotate-y-180' : ''
          }`}
        >
          {/* FRONT SIDE (English Word & Category) */}
          <div className="absolute inset-0 w-full h-full backface-hidden rounded-2xl bg-white p-8 flex flex-col justify-between overflow-hidden">
            {/* Ambient Background Grid Line */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#002868_1px,transparent_1px),linear-gradient(to_bottom,#002868_1px,transparent_1px)] bg-[size:2rem_2rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-5 pointer-events-none"></div>

            <div className="flex items-center justify-between">
              <span className="px-3 py-1 bg-[#002868]/10 text-[#002868] rounded-full text-xs font-bold border border-[#002868]/20">
                {currentCard.category}
              </span>
              <BookOpen className="w-5 h-5 text-gray-400" />
            </div>

            <div className="text-center space-y-4">
              <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gray-800 group-hover:text-[#002868] transition-colors duration-200">
                "{currentCard.word}"
              </h1>
              {currentCard.pronunciationHint && (
                <p className="text-sm font-mono text-gray-500 bg-gray-50 py-1 px-3.5 rounded-full inline-block border border-gray-200">
                  /{currentCard.pronunciationHint}/
                </p>
              )}
            </div>

            {/* Speaking button */}
            <div className="flex justify-center">
              <button
                onClick={handlePlayVoice}
                disabled={isPlayingAudio}
                className="flex items-center gap-2.5 px-4 py-2.5 bg-[#BF9410] hover:bg-[#A67F0E] text-[#002868] rounded-lg text-xs font-bold uppercase tracking-wider transition-colors shadow-sm active:scale-95 cursor-pointer"
                title="Pronunciar inglês + português"
              >
                <Volume2 className={`w-4 h-4 ${isPlayingAudio ? 'animate-ping' : ''}`} />
                <span>Ouvir Termo e Tradução</span>
              </button>
            </div>
          </div>

          {/* BACK SIDE (Translation & Detailed Context Usage) */}
          <div className="absolute inset-0 w-full h-full backface-hidden rotate-y-180 rounded-2xl bg-white p-8 flex flex-col justify-between border-2 border-[#BF9410]/60 shadow-lg">
            <div className="flex items-center justify-between">
              <span className="text-xs text-[#002868] font-mono uppercase tracking-wider font-bold">
                Significado & Uso Técnico
              </span>
              <span className="px-2.5 py-0.5 bg-green-50 text-green-700 rounded-full text-[10px] font-mono border border-green-200 font-semibold">
                Lido por IA
              </span>
            </div>

            <div className="space-y-5">
              <div className="text-center space-y-1">
                <p className="text-xs text-gray-400 font-mono">TRADUÇÃO EM PORTUGUÊS</p>
                <h2 className="text-2xl font-bold text-green-700">
                  {currentCard.translation}
                </h2>
              </div>

              {/* Custom usage sentences */}
              <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 space-y-2.5 text-left">
                <div className="space-y-1">
                  <p className="text-[10px] text-gray-400 font-mono uppercase tracking-wider">Uso em Inglês:</p>
                  <p className="text-sm text-gray-800 font-semibold italic">
                    "{currentCard.englishExample}"
                  </p>
                </div>
                <div className="space-y-1 border-t border-gray-200 pt-2">
                  <p className="text-[10px] text-gray-400 font-mono uppercase tracking-wider">Tradução de Uso:</p>
                  <p className="text-xs text-gray-600 font-medium">
                    "{currentCard.portugueseExample}"
                  </p>
                </div>
              </div>
            </div>

            {/* Quick action button to trigger again */}
            <div className="flex justify-center">
              <button
                onClick={handlePlayVoice}
                disabled={isPlayingAudio}
                className="flex items-center gap-2 px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-xs font-bold transition cursor-pointer shadow-sm"
              >
                <PlayCircle className="w-4 h-4" />
                <span>OUVIR NOVAMENTE</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Controller Buttons */}
      <div className="flex items-center justify-between">
        <button
          onClick={handlePrevious}
          className="flex items-center gap-1.5 px-4 py-2.5 bg-white hover:bg-gray-50 text-gray-700 rounded-xl text-sm font-bold border border-gray-300 transition cursor-pointer shadow-xs"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>ANTERIOR</span>
        </button>

        <button
          onClick={handlePlayVoice}
          disabled={isPlayingAudio}
          className="p-3.5 bg-[#002868] hover:bg-[#001d4d] text-white rounded-full transition cursor-pointer shadow-md"
          title="Ouvir áudio do cartão atual"
        >
          <Volume2 className="w-5 h-5" />
        </button>

        <button
          onClick={handleNext}
          className="flex items-center gap-1.5 px-4 py-2.5 bg-white hover:bg-gray-50 text-gray-700 rounded-xl text-sm font-bold border border-gray-300 transition cursor-pointer shadow-xs"
        >
          <span>PRÓXIMO</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Global CSS for 3D flip card effect */}
      <style>{`
        .perspective {
          perspective: 1000px;
        }
        .preserve-3d {
          transform-style: preserve-3d;
        }
        .backface-hidden {
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
        }
        .rotate-y-180 {
          transform: rotateY(180deg);
        }
      `}</style>
    </div>
  );
}
