import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Volume2, 
  HelpCircle, 
  CheckCircle2, 
  XCircle, 
  ChevronLeft, 
  ChevronRight, 
  Sparkles, 
  RefreshCw, 
  Play, 
  BookOpen, 
  ShieldCheck,
  AlertTriangle,
  RotateCcw
} from 'lucide-react';
import { Question } from '../types';
import { speakEnglish } from '../lib/tts';

interface QuizViewProps {
  questions: Question[];
  onAddGeneratedQuestion: (question: Question) => void;
  isAiLoading: boolean;
  onGenerateAiQuestion: (category?: string) => Promise<void>;
  apiKeyMissing: boolean;
}

export default function QuizView({
  questions,
  onAddGeneratedQuestion,
  isAiLoading,
  onGenerateAiQuestion,
  apiKeyMissing
}: QuizViewProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  // Store user's selected option index for each question index
  // key: question index, value: selected option index (0-3)
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: number }>({});
  const [activeTab, setActiveTab] = useState<'curated' | 'ai'>('curated');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // Categories list
  const categories = ['All', 'Access Control', 'Passport & ID', 'Diplomatic Terms', 'Patrol & Rounds', 'Crisis Management', 'Public Interaction'];

  // Filter local questions based on selected category
  const filteredQuestions = questions.filter(q => {
    if (selectedCategory === 'All') return true;
    return q.category === selectedCategory;
  });

  // Ensure current index is valid if filtered list changes
  useEffect(() => {
    setCurrentIndex(0);
  }, [selectedCategory]);

  const currentQuestion = filteredQuestions[currentIndex];
  const totalQuestions = filteredQuestions.length;
  const isAnswered = selectedAnswers[currentIndex] !== undefined;
  const selectedIndex = selectedAnswers[currentIndex];

  // TTS helper for any text block
  const handleSpeakText = (text: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    speakEnglish(text);
  };

  // TTS helper to read the ENTIRE English screen content
  const handleReadEntireScreen = () => {
    if (!currentQuestion) return;
    
    // Construct the full narrative of English text
    let fullText = `Question: ${currentQuestion.questionText}. `;
    fullText += `Option A: ${currentQuestion.options[0]}. `;
    fullText += `Option B: ${currentQuestion.options[1]}. `;
    fullText += `Option C: ${currentQuestion.options[2]}. `;
    fullText += `Option D: ${currentQuestion.options[3]}. `;
    
    if (isAnswered) {
      fullText += `The correct answer is Option ${String.fromCharCode(65 + currentQuestion.correctAnswerIndex)}. `;
    }
    
    speakEnglish(fullText, { rate: 0.85 });
  };

  const handleSelectOption = (optionIdx: number) => {
    if (isAnswered) return; // Prevent changing answer after locked in
    
    setSelectedAnswers(prev => ({
      ...prev,
      [currentIndex]: optionIdx
    }));

    // Auto-pronounce the selected option to aid listening comprehension
    if (currentQuestion) {
      speakEnglish(currentQuestion.options[optionIdx]);
    }
  };

  const handleNext = () => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  const handleResetQuiz = () => {
    if (window.confirm('Deseja reiniciar este teste e apagar suas respostas?')) {
      setSelectedAnswers({});
      setCurrentIndex(0);
    }
  };

  const handleGenerateNextAiQuestion = async () => {
    await onGenerateAiQuestion(selectedCategory === 'All' ? undefined : selectedCategory);
    // After loading completes, we want to jump to the newly added question at the end
    // (This will be handled in a state effect or naturally if they are at the end)
  };

  // Auto scroll to newly generated AI questions
  useEffect(() => {
    if (questions.length > 0 && activeTab === 'ai') {
      setCurrentIndex(questions.length - 1);
    }
  }, [questions.length]);

  // Calculate current score
  const answeredCount = Object.keys(selectedAnswers).length;
  const correctCount = Object.entries(selectedAnswers).reduce((acc, [idxStr, selectedIdx]) => {
    const idx = parseInt(idxStr);
    const q = filteredQuestions[idx];
    if (q && q.correctAnswerIndex === selectedIdx) {
      return acc + 1;
    }
    return acc;
  }, 0);

  const accuracyRate = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;

  if (totalQuestions === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center bg-slate-900/40 rounded-2xl border border-slate-800/80 min-h-[400px]">
        <AlertTriangle className="w-16 h-16 text-amber-500 mb-4 animate-pulse" />
        <h3 className="text-xl font-medium text-white mb-2">Nenhuma questão encontrada</h3>
        <p className="text-slate-400 max-w-md mb-6">
          Selecione outra categoria ou use o gerador de questões com IA para criar novas perguntas simuladas.
        </p>
        <button
          onClick={() => setSelectedCategory('All')}
          className="px-5 py-2.5 bg-sky-600 hover:bg-sky-500 text-white rounded-lg text-sm font-medium transition"
        >
          Mostrar Todas Categorias
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Quiz Progress & Header stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl p-4 border border-gray-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500 font-mono">PROGRESSO</p>
            <p className="text-lg font-bold text-gray-800">
              Questão <span className="text-[#002868]">{currentIndex + 1}</span> de <span className="text-gray-500">{totalQuestions}</span>
            </p>
          </div>
          <div className="w-12 h-12 rounded-full border-2 border-gray-200 flex items-center justify-center bg-gray-50">
            <span className="text-sm font-bold text-[#002868]">
              {Math.round(((currentIndex + 1) / totalQuestions) * 100)}%
            </span>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 border border-gray-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500 font-mono">ACERTOS / TOTAL RESPONDIDO</p>
            <p className="text-lg font-bold text-gray-800">
              <span className="text-green-600">{correctCount}</span> acertos <span className="text-gray-300">/</span> <span className="text-gray-500">{answeredCount}</span>
            </p>
          </div>
          <CheckCircle2 className="w-8 h-8 text-green-600" />
        </div>

        <div className="bg-white rounded-2xl p-4 border border-gray-200 shadow-sm flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500 font-mono">APROVEITAMENTO</p>
            <p className="text-lg font-bold text-gray-800">
              {accuracyRate}% de precisão
            </p>
          </div>
          <div className={`text-xs px-2.5 py-1 rounded-full font-bold uppercase tracking-wider ${accuracyRate >= 70 ? 'bg-green-100 text-green-800 border border-green-200' : 'bg-amber-100 text-amber-800 border border-amber-200'}`}>
            {accuracyRate >= 70 ? 'Aprovado' : 'Estude Mais'}
          </div>
        </div>
      </div>

      {/* Category selector */}
      <div className="flex flex-wrap gap-2 items-center bg-white p-3 rounded-xl border border-gray-200 shadow-sm">
        <span className="text-xs text-gray-500 font-mono uppercase px-2 font-bold">Categoria:</span>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
              selectedCategory === cat
                ? 'bg-[#002868] text-white border border-[#002868]'
                : 'text-gray-600 hover:text-[#002868] hover:bg-gray-50 border border-gray-200'
            }`}
          >
            {cat === 'All' ? 'Todas' : cat}
          </button>
        ))}
      </div>

      {/* Main Question Card */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden">
        {/* Header toolbar */}
        <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 bg-[#002868]/10 text-[#002868] rounded-full text-xs font-bold border border-[#002868]/20">
              {currentQuestion.category}
            </span>
            <span className="text-xs text-gray-400 font-mono">
              ID: #{currentQuestion.id}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Audio Recurso 2: Read Entire Screen */}
            <button
              onClick={handleReadEntireScreen}
              className="flex items-center gap-2 px-4 py-2 bg-[#BF9410] hover:bg-[#A67F0E] text-[#002868] rounded font-bold text-xs uppercase transition-colors shadow-sm active:scale-95 cursor-pointer"
              title="Ler em voz alta toda a pergunta e alternativas em inglês"
            >
              <Volume2 className="w-4 h-4" />
              <span>Ler Tela (Áudio)</span>
            </button>

            <button
              onClick={handleResetQuiz}
              className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-gray-100 rounded-lg transition"
              title="Reiniciar Teste"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Question Text */}
        <div className="p-6 md:p-8 space-y-6">
          <div className="space-y-2">
            <div className="flex items-start gap-4">
              <button 
                onClick={() => handleSpeakText(currentQuestion.questionText)}
                className="mt-1 text-[#002868] opacity-60 hover:opacity-100 transition-opacity p-1.5 hover:bg-gray-150 rounded"
                title="Clique para ouvir a pronúncia em inglês"
              >
                <Volume2 className="w-6 h-6 text-[#002868]" />
              </button>
              
              <div 
                onClick={() => handleSpeakText(currentQuestion.questionText)}
                className="group cursor-pointer hover:bg-gray-50 p-2 rounded-xl transition duration-200 grow"
                title="Clique para ouvir a pronúncia em inglês"
              >
                <h2 className="text-xl md:text-2xl font-semibold text-gray-800 leading-tight group-hover:text-[#002868]">
                  "{currentQuestion.questionText}"
                </h2>
                <div className="flex items-center gap-1.5 mt-2 text-xs text-gray-400 group-hover:text-[#002868] font-mono font-semibold">
                  <Volume2 className="w-3.5 h-3.5" />
                  <span>Clique para ouvir pronúncia em inglês</span>
                </div>
              </div>
            </div>
            
            {/* Translation (revealed upon interaction) */}
            <div className="pl-12 text-gray-500 text-sm italic border-l-2 border-gray-300 mt-1">
              Tradução: {currentQuestion.translation}
            </div>
          </div>

          {/* Options (A to D) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {currentQuestion.options.map((option, idx) => {
              const letter = String.fromCharCode(65 + idx); // A, B, C, D
              const isSelected = selectedIndex === idx;
              const isCorrectOpt = currentQuestion.correctAnswerIndex === idx;
              
              let optStyles = "bg-white border-2 border-gray-200 hover:border-[#002868] text-gray-700";
              let icon = null;

              if (isAnswered) {
                if (isCorrectOpt) {
                  optStyles = "border-2 border-green-500 bg-green-50 text-green-900 shadow-sm font-semibold";
                  icon = <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />;
                } else if (isSelected) {
                  optStyles = "border-2 border-red-500 bg-red-50 text-red-900 shadow-sm";
                  icon = <XCircle className="w-5 h-5 text-red-600 shrink-0" />;
                } else {
                  optStyles = "bg-gray-50 border-gray-200 text-gray-400 opacity-60";
                }
              } else if (isSelected) {
                optStyles = "border-2 border-[#002868] bg-blue-50/50 text-[#002868] font-semibold";
              }

              return (
                <div
                  key={idx}
                  onClick={() => handleSelectOption(idx)}
                  className={`w-full text-left p-5 rounded-xl transition-all duration-200 flex items-center justify-between gap-4 relative group ${optStyles} ${isAnswered ? 'cursor-default' : 'cursor-pointer'}`}
                >
                  <div className="flex items-start gap-4 w-full">
                    <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shrink-0 font-mono border ${
                      isAnswered && isCorrectOpt 
                        ? 'bg-green-500 text-white border-green-400' 
                        : isAnswered && isSelected 
                          ? 'bg-red-500 text-white border-red-400'
                          : isSelected 
                            ? 'bg-[#002868] text-white border-[#002868]'
                            : 'bg-gray-100 text-gray-600 border-gray-200 group-hover:bg-[#002868] group-hover:text-white group-hover:border-[#002868]'
                    }`}>
                      {letter}
                    </span>
                    <span className="text-sm md:text-base leading-relaxed grow mt-1 font-medium">
                      {option}
                    </span>
                  </div>
                  
                  {/* Speaker trigger button & status icon */}
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={(e) => handleSpeakText(option, e)}
                      className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-gray-800 transition"
                      title="Ouvir esta alternativa em inglês"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                    {icon}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Interactive feedback & Detailed Explanation */}
          <AnimatePresence>
            {isAnswered && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                className={`p-5 rounded-xl border ${
                  selectedIndex === currentQuestion.correctAnswerIndex
                    ? 'bg-green-50 border-green-200 text-green-900'
                    : 'bg-red-50 border-red-200 text-red-900'
                } space-y-3`}
              >
                <div className="flex items-center gap-2.5">
                  {selectedIndex === currentQuestion.correctAnswerIndex ? (
                    <div className="flex items-center gap-2 text-green-700 font-bold text-sm md:text-base">
                      <CheckCircle2 className="w-5 h-5 shrink-0 text-green-600" />
                      <span>Resposta Correta! Excelente protocolo de segurança diplomática.</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-red-700 font-bold text-sm md:text-base">
                      <XCircle className="w-5 h-5 shrink-0 text-red-600" />
                      <span>Atenção: Resposta incorreta no protocolo de segurança.</span>
                    </div>
                  )}
                </div>

                <div className="border-t border-gray-200 pt-3 mt-1 space-y-2">
                  <div className="flex items-center gap-1.5 text-xs text-[#002868] font-bold uppercase tracking-wider font-mono">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Explicação Técnica de Segurança:</span>
                  </div>
                  <p className="text-sm text-gray-700 leading-relaxed font-sans">
                    {currentQuestion.explanation}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Navigation Actions Footer */}
        <div className="bg-gray-50 px-6 py-4 border-t border-gray-200 flex items-center justify-between">
          <button
            onClick={handlePrevious}
            disabled={currentIndex === 0}
            className={`flex items-center gap-2 px-5 py-3 rounded-lg font-bold shadow-sm transition-all border cursor-pointer ${
              currentIndex === 0
                ? 'text-gray-400 bg-gray-100 border-gray-200 cursor-not-allowed'
                : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50 shadow-xs'
            }`}
          >
            <ChevronLeft className="w-4 h-4" />
            <span>ANTERIOR</span>
          </button>

          <button
            onClick={handleNext}
            disabled={currentIndex === totalQuestions - 1}
            className={`flex items-center gap-2 px-8 py-3 rounded-lg font-bold shadow-md transition-all cursor-pointer ${
              currentIndex === totalQuestions - 1
                ? 'text-gray-400 bg-gray-100 border-gray-200 cursor-not-allowed'
                : 'bg-[#002868] text-white hover:bg-[#001d4d]'
            }`}
          >
            <span>PRÓXIMA QUESTÃO</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* AI Endless Generator Hub */}
      <div className="bg-gradient-to-r from-blue-50 via-white to-blue-50 p-6 rounded-2xl border border-gray-200 shadow-sm space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="space-y-1">
            <h3 className="text-lg font-bold text-[#002868] flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#BF9410]" />
              <span>Treinamento Infinito com IA (Base de 1000+ Questões)</span>
            </h3>
            <p className="text-xs text-gray-600 max-w-xl font-medium">
              Use o modelo de inteligência artificial avançado <span className="text-[#002868] font-bold">Gemini 3.5-Flash</span> para simular cenários de segurança inéditos em tempo real na Embaixada da Praia.
            </p>
          </div>

          <button
            onClick={handleGenerateNextAiQuestion}
            disabled={isAiLoading || apiKeyMissing}
            className={`px-5 py-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-all shadow-md flex items-center gap-2.5 cursor-pointer ${
              apiKeyMissing
                ? 'bg-gray-200 text-gray-400 border border-gray-300 cursor-not-allowed'
                : 'bg-[#BF9410] hover:bg-[#A67F0E] text-[#002868]'
            }`}
          >
            {isAiLoading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Simulando Questão...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Gerar Nova Questão por IA</span>
              </>
            )}
          </button>
        </div>

        {apiKeyMissing && (
          <div className="p-3 bg-amber-50 border border-amber-200 rounded-xl flex items-start gap-2.5 text-xs text-amber-800">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600" />
            <span>
              <strong>Chave API do Gemini ausente:</strong> Para habilitar a simulação infinita de questões por IA e o treinador de segurança, configure a sua <code>GEMINI_API_KEY</code> no painel <strong>Settings &gt; Secrets</strong> do AI Studio.
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
