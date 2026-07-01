import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldCheck, 
  BookOpen, 
  Sparkles, 
  GraduationCap, 
  HelpCircle, 
  Volume2, 
  Compass, 
  Award, 
  MessageSquare, 
  CheckCircle2, 
  AlertTriangle,
  ExternalLink,
  ChevronRight,
  Info
} from 'lucide-react';
import { Question } from './types';
import { curatedQuestions } from './data/questions';
import { curatedFlashcards } from './data/flashcards';
import QuizView from './components/QuizView';
import FlashcardsView from './components/FlashcardsView';
import AiStudyPartner from './components/AiStudyPartner';
import VerbsView from './components/VerbsView';

export default function App() {
  const [activeTab, setActiveTab] = useState<'quiz' | 'flashcards' | 'verbs' | 'coach' | 'guide'>('quiz');
  const [questions, setQuestions] = useState<Question[]>(curatedQuestions);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [apiKeyMissing, setApiKeyMissing] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Health check to verify API key status
  useEffect(() => {
    async function checkHealth() {
      try {
        const res = await fetch('/api/health');
        if (res.ok) {
          const data = await res.json();
          setApiKeyMissing(data.apiKeyMissing);
        } else {
          setApiKeyMissing(true);
        }
      } catch (err) {
        console.warn("Backend health check failed, defaulting to offline mode:", err);
        setApiKeyMissing(true);
      }
    }
    checkHealth();
  }, []);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Calls the backend to generate a brand new, highly specific exam question with AI
  const handleGenerateAiQuestion = async (category?: string) => {
    if (apiKeyMissing) {
      triggerToast("Configure a GEMINI_API_KEY no painel de Secrets para gerar novas questões por IA.");
      return;
    }

    setIsAiLoading(true);
    try {
      const res = await fetch('/api/gemini/generate-question', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ category })
      });

      if (!res.ok) {
        throw new Error('Falha do servidor ao gerar questão.');
      }

      const newQuestion: Question = await res.json();
      
      // Append newly generated question to state
      setQuestions(prev => [...prev, newQuestion]);
      triggerToast(`Nova questão sobre "${newQuestion.category}" adicionada com sucesso!`);
    } catch (err: any) {
      console.error(err);
      triggerToast("Erro ao gerar questão. Verifique a conexão com o servidor e os Secrets.");
    } finally {
      setIsAiLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F3F4F6] text-gray-800 flex flex-col font-sans selection:bg-[#002868]/30 selection:text-white">
      {/* Main Header / Branding Panel */}
      <header className="bg-[#002868] text-white border-b-4 border-[#BF9410] shadow-md shrink-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4 text-center md:text-left">
            {/* Elegant United States / Cape Verde Guard Seal Badge */}
            <div className="w-14 h-14 rounded-full bg-white border-2 border-[#002868] flex items-center justify-center shadow-md shrink-0 relative overflow-hidden p-1">
              <ShieldCheck className="w-8 h-8 text-[#002868]" />
              <div className="absolute inset-0 bg-[#002868]/5 rounded-full"></div>
            </div>
            
            <div className="space-y-0.5">
              <div className="flex items-center gap-2 justify-center md:justify-start">
                <span className="text-[10px] uppercase font-mono tracking-widest text-[#BF9410] font-bold bg-white/10 px-2.5 py-0.5 rounded-full border border-white/10">
                  U.S. Embassy Praia
                </span>
                <span className="text-[10px] uppercase font-mono tracking-widest text-sky-300 font-bold bg-white/10 px-2.5 py-0.5 rounded-full border border-white/10">
                  Cabo Verde
                </span>
              </div>
              <h1 className="text-xl md:text-2xl font-bold text-white tracking-tight">
                Preparatório de Admissão LGF • Segurança Diplomática
              </h1>
              <p className="text-xs text-white/80">
                Plataforma oficial de simulação e treinamento de inglês para o Exame de Admissão LGF (Local Guard Force)
              </p>
            </div>
          </div>

          {/* Quick Stats Summary / Actions */}
          <div className="flex items-center gap-3">
            <div className="bg-white/10 px-4 py-2 rounded-xl border border-white/10 text-right shrink-0">
              <span className="block text-[9px] text-white/70 font-mono">BASE DE QUESTÕES</span>
              <span className="text-sm font-semibold text-[#BF9410] flex items-center gap-1.5 justify-end">
                <Compass className="w-4 h-4" />
                <span>{questions.length} Questões</span>
              </span>
            </div>

            <div className="bg-white/10 px-4 py-2 rounded-xl border border-white/10 text-right shrink-0">
              <span className="block text-[9px] text-white/70 font-mono">SISTEMA DE ÁUDIO</span>
              <span className="text-xs font-semibold text-emerald-300 flex items-center gap-1.5 justify-end">
                <Volume2 className="w-4 h-4 animate-bounce" />
                <span>TTS Ativo</span>
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col lg:flex-row gap-8">
        {/* Navigation Sidebar panel */}
        <nav className="w-full lg:w-64 shrink-0 space-y-4">
          <div className="bg-white rounded-2xl p-4 border border-gray-200 shadow-sm space-y-4">
            <p className="text-[10px] text-gray-400 font-mono tracking-widest uppercase px-2">Painel de Estudo</p>
            
            <div className="space-y-1">
              <button
                onClick={() => setActiveTab('quiz')}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition duration-150 flex items-center gap-3 cursor-pointer ${
                  activeTab === 'quiz'
                    ? 'bg-[#002868] text-white shadow-md shadow-[#002868]/15'
                    : 'text-gray-700 hover:text-[#002868] hover:bg-gray-50'
                }`}
              >
                <HelpCircle className="w-4 h-4" />
                <span>Simulado Oficial</span>
              </button>

              <button
                onClick={() => setActiveTab('flashcards')}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition duration-150 flex items-center gap-3 cursor-pointer ${
                  activeTab === 'flashcards'
                    ? 'bg-[#002868] text-white shadow-md shadow-[#002868]/15'
                    : 'text-gray-700 hover:text-[#002868] hover:bg-gray-50'
                }`}
              >
                <BookOpen className="w-4 h-4" />
                <span>Cartões Flash</span>
              </button>

              <button
                onClick={() => setActiveTab('verbs')}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition duration-150 flex items-center gap-3 cursor-pointer ${
                  activeTab === 'verbs'
                    ? 'bg-[#002868] text-white shadow-md shadow-[#002868]/15'
                    : 'text-gray-700 hover:text-[#002868] hover:bg-gray-50'
                }`}
              >
                <GraduationCap className="w-4 h-4" />
                <span>Teste de Verbos</span>
              </button>

              <button
                onClick={() => setActiveTab('coach')}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition duration-150 flex items-center gap-3 cursor-pointer relative ${
                  activeTab === 'coach'
                    ? 'bg-[#002868] text-white shadow-md shadow-[#002868]/15'
                    : 'text-gray-700 hover:text-[#002868] hover:bg-gray-50'
                }`}
              >
                <MessageSquare className="w-4 h-4" />
                <span>Treinador IA (Coach)</span>
                {!apiKeyMissing && (
                  <span className="absolute right-3 top-4 w-2 h-2 bg-emerald-500 rounded-full"></span>
                )}
              </button>

              <button
                onClick={() => setActiveTab('guide')}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition duration-150 flex items-center gap-3 cursor-pointer ${
                  activeTab === 'guide'
                    ? 'bg-[#002868] text-white shadow-md shadow-[#002868]/15'
                    : 'text-gray-700 hover:text-[#002868] hover:bg-gray-50'
                }`}
              >
                <GraduationCap className="w-4 h-4" />
                <span>Manual do Exame</span>
              </button>
            </div>
          </div>

          {/* Quick study alert banner */}
          <div className="bg-[#002868] text-white p-5 rounded-2xl border border-[#BF9410]/20 space-y-2 text-center lg:text-left shadow-sm">
            <div className="flex items-center gap-1.5 justify-center lg:justify-start">
              <Award className="w-4 h-4 text-[#BF9410]" />
              <span className="text-xs font-bold text-white uppercase tracking-wider">Meta de Desempenho</span>
            </div>
            <p className="text-xs text-white/90 leading-relaxed font-medium">
              Para passar no exame real da Embaixada dos EUA, você precisa acertar no mínimo <strong className="text-[#BF9410]">70% das questões</strong>. Mantenha as rondas ativas e estude todos os flashcards!
            </p>
          </div>
        </nav>

        {/* Primary View Container */}
        <section className="flex-grow min-w-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === 'quiz' && (
                <QuizView
                  questions={questions}
                  onAddGeneratedQuestion={(q) => setQuestions(prev => [...prev, q])}
                  isAiLoading={isAiLoading}
                  onGenerateAiQuestion={handleGenerateAiQuestion}
                  apiKeyMissing={apiKeyMissing}
                />
              )}

              {activeTab === 'flashcards' && (
                <FlashcardsView cards={curatedFlashcards} />
              )}

              {activeTab === 'verbs' && (
                <VerbsView />
              )}

              {activeTab === 'coach' && (
                <AiStudyPartner apiKeyMissing={apiKeyMissing} />
              )}

              {activeTab === 'guide' && (
                <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8 space-y-6 shadow-sm">
                  <div className="space-y-2 border-b border-gray-150 pb-5">
                    <h2 className="text-xl md:text-2xl font-bold text-gray-900 flex items-center gap-2.5">
                      <GraduationCap className="w-6 h-6 text-[#002868]" />
                      <span>Estrutura do Exame de Inglês (LGF)</span>
                    </h2>
                    <p className="text-sm text-gray-500">
                      Entenda como funciona o processo seletivo oficial de proficiência em inglês da Embaixada de Praia.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-gray-50 p-5 rounded-xl border border-gray-200 space-y-3">
                      <h3 className="text-sm font-bold text-[#BF9410] uppercase font-mono flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full bg-[#BF9410]/10 text-[#BF9410] flex items-center justify-center text-[10px] font-bold">1</span>
                        <span>Seção Escrita e Gramática</span>
                      </h3>
                      <p className="text-xs text-gray-600 leading-relaxed">
                        Avalia a compreensão de termos de segurança, ordens formais e regras gerais. Você deve ser capaz de interpretar manuais de segurança, sinalizações de perigo e relatórios de ronda diários.
                      </p>
                      <ul className="text-gray-500 text-xs space-y-1 pl-2">
                        <li>• Múltipla escolha (A a D)</li>
                        <li>• Tradução e preenchimento de lacunas</li>
                        <li>• Vocabulário diplomático e de controle</li>
                      </ul>
                    </div>

                    <div className="bg-gray-50 p-5 rounded-xl border border-gray-200 space-y-3">
                      <h3 className="text-sm font-bold text-[#002868] uppercase font-mono flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full bg-[#002868]/10 text-[#002868] flex items-center justify-center text-[10px] font-bold">2</span>
                        <span>Seção Oral e Entrevista</span>
                      </h3>
                      <p className="text-xs text-gray-600 leading-relaxed">
                        Durante a fase de entrevista com os oficiais de segurança, você será testado na sua capacidade de interagir polidamente com visitantes, recusar acessos de forma firme e relatar perigos em rádio.
                      </p>
                      <ul className="text-gray-500 text-xs space-y-1 pl-2">
                        <li>• Comando oral e clareza</li>
                        <li>• Pronúncia de termos técnicos</li>
                        <li>• Resposta sob pressão e gerenciamento</li>
                      </ul>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                      <span>Termos de Maior Relevância Acadêmica</span>
                    </h3>
                    <div className="p-4 bg-gray-50 rounded-xl border border-gray-200 text-xs text-gray-700 space-y-2 leading-relaxed">
                      <p>
                        A equipe de segurança diplomática da Embaixada da Praia (Cabo Verde) opera sob os mais estritos regulamentos mundiais de segurança do Departamento de Estado Americano (DoS). Domine os seguintes códigos de comportamento:
                      </p>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-gray-600 font-mono text-[11px] pt-2">
                        <div className="p-2 bg-white border border-gray-200 rounded shadow-xs text-gray-700">• Sally Port (Eclusa)</div>
                        <div className="p-2 bg-white border border-gray-200 rounded shadow-xs text-gray-700">• Choke Point (Estrangulamento)</div>
                        <div className="p-2 bg-white border border-gray-200 rounded shadow-xs text-gray-700">• Badge Verification (Crachá)</div>
                        <div className="p-2 bg-white border border-gray-200 rounded shadow-xs text-gray-700">• Suspicious Package (Bomba)</div>
                        <div className="p-2 bg-white border border-gray-200 rounded shadow-xs text-gray-700">• Radio Log (Livro de Rádio)</div>
                        <div className="p-2 bg-white border border-gray-200 rounded shadow-xs text-gray-700">• Host Country (Anfitrião)</div>
                      </div>
                    </div>
                  </div>

                  {/* Informational warning */}
                  <div className="p-4 bg-blue-50 border-l-4 border-[#002868] rounded-r-xl text-xs text-[#002868] flex items-start gap-2.5">
                    <Info className="w-4.5 h-4.5 mt-0.5 shrink-0" />
                    <p className="leading-relaxed text-gray-700">
                      Este simulador é uma ferramenta autônoma de apoio acadêmico para o corpo cabo-verdiano de segurança da Embaixada e não possui vínculo corporativo institucional direto com o Departamento de Estado dos EUA. Use os recursos de áudio interativos e o Treinador de Segurança com IA para acelerar seus estudos.
                    </p>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </section>
      </main>

      {/* Footer Branding Area */}
      <footer className="bg-white border-t border-gray-200 py-6 text-center text-xs text-gray-500 mt-auto">
        <div className="max-w-7xl mx-auto px-4 space-y-1">
          <p className="font-semibold text-gray-600">© 2026 Preparatório de Admissão LGF Embaixada EUA Praia. Todos os direitos reservados.</p>
          <p className="font-mono text-[10px] text-gray-400">
            SYSTEM STATUS: <span className="text-emerald-600 font-bold uppercase">Operational</span> | DATABASE: V4.0.1 (PRAIA_LGF) | Official U.S. Government Prep Support
          </p>
        </div>
      </footer>

      {/* Toast Notification Container */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-6 right-6 z-50 bg-[#002868] border border-[#BF9410]/30 text-white px-5 py-3 rounded-xl shadow-2xl flex items-center gap-2.5 max-w-md text-sm"
          >
            <Sparkles className="w-4 h-4 text-[#BF9410] shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
