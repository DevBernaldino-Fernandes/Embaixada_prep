import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Volume2, 
  BookOpen, 
  CheckCircle2, 
  XCircle, 
  Award, 
  RotateCcw, 
  GraduationCap, 
  ShieldAlert, 
  Check, 
  Play, 
  Search,
  Sparkles,
  ChevronRight,
  Info
} from 'lucide-react';
import { speakEnglish, speakDualLanguage } from '../lib/tts';

interface VerbItem {
  verb: string;
  pronunciation: string;
  translation: string;
  definition: string;
  englishExample: string;
  portugueseExample: string;
  category: 'Comando' | 'Ronda' | 'Controle' | 'Ação Rápida';
}

interface VerbQuestion {
  id: number;
  questionText: string;
  translationText: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
  verbTested: string;
}

export default function VerbsView() {
  const [activeSubTab, setActiveSubTab] = useState<'glossary' | 'challenge'>('glossary');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Todos');
  const [playingVerb, setPlayingVerb] = useState<string | null>(null);

  // Challenge state
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [userAnswers, setUserAnswers] = useState<{ [key: number]: number }>({});
  const [challengeFinished, setChallengeFinished] = useState(false);

  const securityVerbs: VerbItem[] = [
    {
      verb: 'Halt',
      pronunciation: 'hɒlt',
      translation: 'Parar / Deter-se',
      definition: 'Interromper o movimento ou a marcha imediatamente.',
      englishExample: 'Halt! State your name and the purpose of your visit.',
      portugueseExample: 'Pare! Declare seu nome e o propósito de sua visita.',
      category: 'Comando'
    },
    {
      verb: 'Inspect',
      pronunciation: 'ɪnˈspɛkt',
      translation: 'Inspecionar / Examinar',
      definition: 'Examinar detalhadamente um objeto, veículo ou pessoa à procura de ameaças.',
      englishExample: 'We must inspect all bags and trunks before allowing entry.',
      portugueseExample: 'Devemos inspecionar todas as bolsas e porta-malas antes de permitir a entrada.',
      category: 'Controle'
    },
    {
      verb: 'Escort',
      pronunciation: 'ɪˈskɔːt',
      translation: 'Escoltar / Acompanhar',
      definition: 'Acompanhar uma pessoa para garantir que chegue com segurança ou não saia da área autorizada.',
      englishExample: 'You must escort this technician to the server room.',
      portugueseExample: 'Você deve escoltar este técnico até a sala de servidores.',
      category: 'Controle'
    },
    {
      verb: 'Log',
      pronunciation: 'lɒɡ',
      translation: 'Registrar',
      definition: 'Escrever ou inserir dados de um evento ou de uma pessoa no livro de registros oficial.',
      englishExample: 'Please log the license plate of every incoming vehicle.',
      portugueseExample: 'Por favor, registre a placa de todos os veículos que entram.',
      category: 'Ronda'
    },
    {
      verb: 'Secure',
      pronunciation: 'sɪˈkjʊə',
      translation: 'Proteger / Trancar / Garantir',
      definition: 'Tornar um local ou objeto seguro, trancando ou protegendo contra ameaças externas.',
      englishExample: 'Secure the rear gate immediately during an emergency.',
      portugueseExample: 'Proteja/tranque o portão traseiro imediatamente durante uma emergência.',
      category: 'Ação Rápida'
    },
    {
      verb: 'Report',
      pronunciation: 'rɪˈpɔːt',
      translation: 'Reportar / Relatar',
      definition: 'Fornecer uma descrição oficial de um incidente ou observação aos superiores ou ao rádio.',
      englishExample: 'Report any suspicious package to the Chief of Guard immediately.',
      portugueseExample: 'Relate qualquer pacote suspeito ao Chefe da Guarda imediatamente.',
      category: 'Ronda'
    },
    {
      verb: 'Patrol',
      pronunciation: 'pəˈtrəʊl',
      translation: 'Patrulhar',
      definition: 'Percorrer uma área de forma sistemática para manter a segurança e detectar problemas.',
      englishExample: 'Guards will patrol the outer perimeter fences every hour.',
      portugueseExample: 'Os guardas patrulharão as cercas do perímetro externo a cada hora.',
      category: 'Ronda'
    },
    {
      verb: 'Detain',
      pronunciation: 'dɪˈteɪn',
      translation: 'Deter / Reter',
      definition: 'Manter alguém sob custódia temporária enquanto se aguarda as autoridades ou esclarecimento.',
      englishExample: 'Do not detain individuals without a clear security violation.',
      portugueseExample: 'Não detenha indivíduos sem uma violação de segurança clara.',
      category: 'Ação Rápida'
    },
    {
      verb: 'Deny',
      pronunciation: 'dɪˈnaɪ',
      translation: 'Negar / Recusar',
      definition: 'Recusar o acesso, permissão ou entrada de alguém.',
      englishExample: 'Deny entry to anyone who does not present a valid diplomatic badge.',
      portugueseExample: 'Recuse a entrada a qualquer pessoa que não apresente um crachá diplomático válido.',
      category: 'Controle'
    },
    {
      verb: 'Clear',
      pronunciation: 'klɪə',
      translation: 'Desobstruir / Liberar / Autorizar',
      definition: 'Remover obstruções ou pessoas de uma área; ou dar permissão para passagem.',
      englishExample: 'We need to clear the lobby before the Ambassador arrives.',
      portugueseExample: 'Precisamos esvaziar/liberar o saguão antes que o Embaixador chegue.',
      category: 'Ação Rápida'
    },
    {
      verb: 'Monitor',
      pronunciation: 'ˈmɒnɪtə',
      translation: 'Monitorar / Observar',
      definition: 'Observar e checar de forma contínua o andamento de câmeras de segurança, alarmes ou fluxos.',
      englishExample: 'Monitor the CCTV screens for any unauthorized movement.',
      portugueseExample: 'Monitore as telas de CFTV para qualquer movimento não autorizado.',
      category: 'Ronda'
    },
    {
      verb: 'Authorize',
      pronunciation: 'ˈɔːθəraɪz',
      translation: 'Autorizar / Permitir',
      definition: 'Dar aprovação formal ou autorização oficial para uma pessoa ou ação.',
      englishExample: 'Only the Regional Security Officer can authorize this clearance.',
      portugueseExample: 'Apenas o Oficial Regional de Segurança pode autorizar esta liberação.',
      category: 'Controle'
    },
    {
      verb: 'Announce',
      pronunciation: 'əˈnaʊns',
      translation: 'Anunciar',
      definition: 'Informar a presença de um visitante ou dar um aviso pelo rádio/alto-falante.',
      englishExample: 'Always announce visitors to the host office before allowing them inside.',
      portugueseExample: 'Sempre anuncie os visitantes ao escritório anfitrião antes de deixá-los entrar.',
      category: 'Controle'
    },
    {
      verb: 'Enforce',
      pronunciation: 'ɪnˈfɔːs',
      translation: 'Impor / Fazer cumprir',
      definition: 'Garantir que as regras, leis ou regulamentos de segurança sejam obedecidos por todos.',
      englishExample: 'Our job is to enforce the security regulations of the embassy.',
      portugueseExample: 'Nosso trabalho é fazer cumprir os regulamentos de segurança da embaixada.',
      category: 'Comando'
    },
    {
      verb: 'Check',
      pronunciation: 'tʃɛk',
      translation: 'Verificar / Checar',
      definition: 'Examinar algo para confirmar sua veracidade, validade ou estado.',
      englishExample: 'Make sure to check the expiry date of all visitor IDs.',
      portugueseExample: 'Certifique-se de verificar a data de validade de todas as identidades dos visitantes.',
      category: 'Controle'
    }
  ];

  const verbQuestions: VerbQuestion[] = [
    {
      id: 1,
      questionText: '"____! Step back from the gate and show me your identification badge."',
      translationText: '"____! Dê um passo atrás em relação ao portão e mostre-me o seu crachá de identificação."',
      options: ['Secure', 'Halt', 'Escort', 'Log'],
      correctAnswerIndex: 1,
      explanation: 'O comando correto para ordenar que alguém pare imediatamente é "Halt!" (Pare/Alto!). É uma das ordens mais críticas de segurança portuária ou de perímetro.',
      verbTested: 'Halt'
    },
    {
      id: 2,
      questionText: '"We must carefully ____ the interior of the visitor\'s bag for prohibited items."',
      translationText: '"Devemos ____ cuidadosamente o interior da bolsa do visitante em busca de itens proibidos."',
      options: ['deny', 'inspect', 'detain', 'patrol'],
      correctAnswerIndex: 1,
      explanation: '"Inspect" significa examinar detalhadamente ou inspecionar à procura de ameaças ou objetos proibidos.',
      verbTested: 'Inspect'
    },
    {
      id: 3,
      questionText: '"Guards are required to ____ all VIP guests from the security gate to the Ambassador\'s suite."',
      translationText: '"Os guardas são obrigados a ____ todos os convidados VIP do portão de segurança até a suíte do Embaixador."',
      options: ['escort', 'monitor', 'deny', 'enforce'],
      correctAnswerIndex: 0,
      explanation: '"Escort" significa escoltar ou acompanhar pessoas, essencial para convidados que não possuem credenciais de livre circulação na embaixada.',
      verbTested: 'Escort'
    },
    {
      id: 4,
      questionText: '"Please ____ the name, entrance time, and vehicle plate in the duty logbook."',
      translationText: '"Por favor, ____ o nome, horário de entrada e placa do veículo no livro de registro de serviço."',
      options: ['clear', 'halt', 'log', 'detain'],
      correctAnswerIndex: 2,
      explanation: 'O verbo "to log" refere-se à ação de registrar dados ou ocorrências de segurança de forma oficial e escrita.',
      verbTested: 'Log'
    },
    {
      id: 5,
      questionText: '"During an emergency lockdown, your first duty is to ____ all access points and doors."',
      translationText: '"Durante um confinamento de emergência, seu primeiro dever é ____ todos os pontos de acesso e portas."',
      options: ['report', 'check', 'secure', 'announce'],
      correctAnswerIndex: 2,
      explanation: '"To secure" neste contexto significa trancar, vedar ou garantir a proteção física absoluta das entradas.',
      verbTested: 'Secure'
    },
    {
      id: 6,
      questionText: '"You must ____ any security breaches or damaged perimeter fences to the Supervisor."',
      translationText: '"Você deve ____ quaisquer violações de segurança ou cercas de perímetro danificadas ao Supervisor."',
      options: ['deny', 'patrol', 'report', 'authorize'],
      correctAnswerIndex: 2,
      explanation: '"Report" significa relatar, reportar ou notificar de forma imediata ocorrências relevantes para a segurança.',
      verbTested: 'Report'
    },
    {
      id: 7,
      questionText: '"Officers on duty will ____ the grounds of the embassy compound at regular intervals during the night."',
      translationText: '"Os oficiais de serviço irão ____ o terreno do complexo da embaixada em intervalos regulares durante a noite."',
      options: ['patrol', 'log', 'inspect', 'announce'],
      correctAnswerIndex: 0,
      explanation: '"To patrol" é fazer patrulha ativa, rondas preventivas caminhando ou circulando pelo complexo.',
      verbTested: 'Patrol'
    },
    {
      id: 8,
      questionText: '"If a person attempts to force entry, you are authorized to ____ them until the local police arrive."',
      translationText: '"Se uma pessoa tentar forçar a entrada, você está autorizado a ____-la até que a polícia local chegue."',
      options: ['clear', 'escort', 'detain', 'monitor'],
      correctAnswerIndex: 2,
      explanation: '"Detain" significa deter ou reter temporariamente indivíduos que violam gravemente os protocolos de segurança física.',
      verbTested: 'Detain'
    },
    {
      id: 9,
      questionText: '"If a visitor refuses to pass through the metal detector, you must ____ them entry."',
      translationText: '"Se um visitante se recusar a passar pelo detector de metais, você deve ____ a sua entrada."',
      options: ['deny', 'authorize', 'enforce', 'check'],
      correctAnswerIndex: 0,
      explanation: '"To deny entry" significa recusar ou negar a entrada por falta de cumprimento dos protocolos obrigatórios.',
      verbTested: 'Deny'
    },
    {
      id: 10,
      questionText: '"Before the VIP motorcade arrives, guards must ____ the driveway of all vehicles and obstructions."',
      translationText: '"Antes que a comitiva VIP chegue, os guardas devem ____ a via de todos os veículos e obstruções."',
      options: ['monitor', 'clear', 'log', 'inspect'],
      correctAnswerIndex: 1,
      explanation: '"To clear" significa limpar, desobstruir ou evacuar um local para permitir uma passagem segura ou o tráfego regular.',
      verbTested: 'Clear'
    }
  ];

  const handlePlayVoice = async (text: string, translation: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setPlayingVerb(text);
    try {
      await speakDualLanguage(text, translation);
    } catch (err) {
      console.error(err);
    } finally {
      setPlayingVerb(null);
    }
  };

  const handleSpeakExample = async (text: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    try {
      await speakEnglish(text);
    } catch (err) {
      console.error(err);
    }
  };

  const filteredVerbs = securityVerbs.filter(v => {
    const matchesSearch = v.verb.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          v.translation.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          v.definition.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'Todos' || v.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = ['Todos', 'Comando', 'Ronda', 'Controle', 'Ação Rápida'];

  const handleSelectAnswer = (questionId: number, optionIdx: number) => {
    if (challengeFinished) return;
    setUserAnswers(prev => ({ ...prev, [questionId]: optionIdx }));
  };

  const handleNextQuestion = () => {
    if (currentQuestionIdx < verbQuestions.length - 1) {
      setCurrentQuestionIdx(prev => prev + 1);
    } else {
      setChallengeFinished(true);
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestionIdx > 0) {
      setCurrentQuestionIdx(prev => prev - 1);
    }
  };

  const handleResetChallenge = () => {
    setUserAnswers({});
    setCurrentQuestionIdx(0);
    setChallengeFinished(false);
  };

  const getScore = () => {
    let score = 0;
    verbQuestions.forEach(q => {
      if (userAnswers[q.id] === q.correctAnswerIndex) {
        score++;
      }
    });
    return score;
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6 md:p-8 space-y-6 shadow-sm">
      {/* Header tab structure */}
      <div className="space-y-2 border-b border-gray-150 pb-5">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 flex items-center gap-2.5">
              <GraduationCap className="w-6 h-6 text-[#002868]" />
              <span>Domínio de Verbos de Segurança</span>
            </h2>
            <p className="text-sm text-gray-500">
              Aprenda, pratique a pronúncia oficial e teste sua compreensão sobre os verbos de ação do vocabulário LGF.
            </p>
          </div>
          
          {/* Sub tabs switches */}
          <div className="flex bg-gray-100 p-1 rounded-xl border border-gray-200">
            <button
              onClick={() => setActiveSubTab('glossary')}
              className={`px-4 py-2 text-xs font-bold rounded-lg transition duration-150 cursor-pointer ${
                activeSubTab === 'glossary'
                  ? 'bg-white text-[#002868] shadow-xs border border-gray-200'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Glossário de Verbos
            </button>
            <button
              onClick={() => setActiveSubTab('challenge')}
              className={`px-4 py-2 text-xs font-bold rounded-lg transition duration-150 cursor-pointer ${
                activeSubTab === 'challenge'
                  ? 'bg-white text-[#002868] shadow-xs border border-gray-200'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Desafio Técnico
            </button>
          </div>
        </div>
      </div>

      {activeSubTab === 'glossary' ? (
        <div className="space-y-6">
          {/* Filters Bar */}
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Pesquisar verbo ou significado..."
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-300 rounded-xl text-xs font-medium focus:outline-none focus:border-[#002868] focus:ring-1 focus:ring-[#002868]"
              />
            </div>

            {/* Category Pills */}
            <div className="flex flex-wrap gap-2 items-center w-full md:w-auto justify-start md:justify-end">
              <span className="text-[10px] text-gray-500 font-mono uppercase font-bold px-1">Filtro:</span>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition border cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-[#002868] text-white border-[#002868] shadow-sm'
                      : 'text-gray-600 hover:text-[#002868] hover:bg-gray-50 border-gray-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Verbs List / Grid */}
          {filteredVerbs.length === 0 ? (
            <div className="text-center py-12 border-2 border-dashed border-gray-200 rounded-2xl bg-gray-50">
              <Info className="w-10 h-10 text-gray-300 mx-auto mb-2" />
              <p className="text-sm font-semibold text-gray-500">Nenhum verbo correspondente à sua pesquisa.</p>
              <button 
                onClick={() => { setSearchQuery(''); setSelectedCategory('Todos'); }}
                className="mt-3 text-xs font-bold text-[#002868] hover:underline"
              >
                Limpar filtros de busca
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredVerbs.map((v) => (
                <div 
                  key={v.verb}
                  className="bg-gray-50 border border-gray-200 p-5 rounded-2xl space-y-3.5 hover:border-[#002868]/40 transition duration-200 relative group shadow-xs"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-lg font-bold text-gray-800 tracking-tight group-hover:text-[#002868]">
                          {v.verb}
                        </h3>
                        <span className="text-xs font-mono text-gray-500 bg-white px-2 py-0.5 rounded border border-gray-200">
                          /{v.pronunciation}/
                        </span>
                      </div>
                      <p className="text-xs font-mono font-bold text-[#BF9410] uppercase mt-1">
                        {v.translation}
                      </p>
                    </div>
                    <span className="text-[9px] bg-[#002868]/10 text-[#002868] border border-[#002868]/20 px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider">
                      {v.category}
                    </span>
                  </div>

                  <p className="text-xs text-gray-600 leading-relaxed font-medium bg-white p-2.5 rounded-xl border border-gray-150">
                    {v.definition}
                  </p>

                  <div className="space-y-1.5 text-xs">
                    <div className="flex items-start gap-2">
                      <button
                        onClick={(e) => handleSpeakExample(v.englishExample, e)}
                        className="p-1 hover:bg-gray-200 rounded text-[#002868] mt-0.5"
                        title="Ouvir exemplo em inglês"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                      <p className="italic font-bold text-gray-800 grow">
                        "{v.englishExample}"
                      </p>
                    </div>
                    <p className="pl-6 text-gray-500 font-medium">
                      Tradução: "{v.portugueseExample}"
                    </p>
                  </div>

                  {/* Actions Bar inside card */}
                  <div className="flex justify-end pt-1 border-t border-gray-200">
                    <button
                      onClick={(e) => handlePlayVoice(v.verb, v.translation, e)}
                      disabled={playingVerb === v.verb}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-[#BF9410]/10 hover:bg-[#BF9410]/20 text-[#002868] rounded-lg text-[10px] font-extrabold uppercase tracking-wider transition cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>{playingVerb === v.verb ? 'Pronunciando...' : 'Ouvir Pronúncia'}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Warning Help Indicator */}
          <div className="p-4 bg-blue-50 rounded-xl border border-blue-150 text-xs text-gray-700 flex items-start gap-2.5">
            <Info className="w-4 h-4 text-[#002868] mt-0.5 shrink-0" />
            <div>
              <p className="font-bold text-[#002868]">Instruções de Pronúncia Dinâmica:</p>
              <p className="leading-relaxed mt-0.5">
                Utilize os botões de som para treinar sua compreensão oral. O sistema reproduzirá o termo em inglês nativo americano pausado e, em seguida, explicará em português técnico. Ideal para as entrevistas da Embaixada da Praia.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {!challengeFinished ? (
            <div className="space-y-6">
              {/* Challenge Header Stats */}
              <div className="flex items-center justify-between bg-gray-50 border border-gray-200 p-4 rounded-xl flex-wrap gap-2">
                <span className="text-xs font-bold text-gray-600 font-mono uppercase">
                  Desafio de Compreensão de Verbos
                </span>
                <span className="text-xs font-bold text-white bg-[#002868] px-3 py-1 rounded-full">
                  Questão {currentQuestionIdx + 1} de {verbQuestions.length}
                </span>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div 
                  className="bg-[#BF9410] h-2 rounded-full transition-all duration-300"
                  style={{ width: `${((currentQuestionIdx + 1) / verbQuestions.length) * 100}%` }}
                ></div>
              </div>

              {/* Question container */}
              {(() => {
                const q = verbQuestions[currentQuestionIdx];
                const selectedOption = userAnswers[q.id];
                const hasBeenAnswered = selectedOption !== undefined;

                return (
                  <div className="space-y-5">
                    {/* Prompt Box */}
                    <div className="p-6 bg-gray-50 rounded-2xl border border-gray-200 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] text-gray-400 font-mono uppercase tracking-wider font-semibold">
                          Complete a Sentença de Segurança
                        </span>
                        <button
                          onClick={() => handleSpeakExample(q.questionText.replace('____', q.verbTested))}
                          className="flex items-center gap-1 text-[11px] text-[#002868] hover:bg-[#002868]/5 px-2 py-1 rounded transition"
                          title="Ouvir frase completa de exemplo em inglês"
                        >
                          <Volume2 className="w-4 h-4" />
                          <span>Ouvir Frase</span>
                        </button>
                      </div>

                      <h3 className="text-lg md:text-xl font-bold text-gray-800 leading-relaxed font-sans">
                        {q.questionText}
                      </h3>
                      <p className="text-xs text-gray-500 italic border-l-2 border-gray-200 pl-3">
                        Tradução: {q.translationText}
                      </p>
                    </div>

                    {/* Options list */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {q.options.map((opt, oIdx) => {
                        const letter = String.fromCharCode(65 + oIdx);
                        const isSelected = selectedOption === oIdx;
                        
                        let optStyle = "border-2 border-gray-200 bg-white hover:border-[#002868] text-gray-700";
                        if (isSelected) {
                          optStyle = "border-2 border-[#002868] bg-blue-50/50 text-[#002868] font-bold";
                        }

                        return (
                          <div
                            key={oIdx}
                            onClick={() => handleSelectAnswer(q.id, oIdx)}
                            className={`w-full text-left p-5 rounded-xl transition-all duration-150 flex items-center justify-between gap-4 cursor-pointer relative group ${optStyle}`}
                          >
                            <div className="flex items-center gap-3">
                              <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shrink-0 font-mono border ${
                                isSelected 
                                  ? 'bg-[#002868] text-white border-[#002868]' 
                                  : 'bg-gray-100 text-gray-600 border-gray-200 group-hover:bg-[#002868] group-hover:text-white group-hover:border-[#002868]'
                              }`}>
                                {letter}
                              </span>
                              <span className="text-sm font-semibold">{opt}</span>
                            </div>
                            <button
                              onClick={(e) => handleSpeakExample(opt, e)}
                              className="p-1 hover:bg-gray-100 rounded text-gray-400 hover:text-gray-800"
                              title="Ouvir esta palavra"
                            >
                              <Volume2 className="w-4 h-4" />
                            </button>
                          </div>
                        );
                      })}
                    </div>

                    {/* Navigation buttons inside test */}
                    <div className="flex items-center justify-between pt-4 border-t border-gray-150">
                      <button
                        onClick={handlePreviousQuestion}
                        disabled={currentQuestionIdx === 0}
                        className={`flex items-center gap-1 px-4 py-2.5 border rounded-lg text-xs font-bold transition cursor-pointer ${
                          currentQuestionIdx === 0 
                            ? 'text-gray-400 bg-gray-50 border-gray-200 cursor-not-allowed'
                            : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        Anterior
                      </button>

                      <button
                        onClick={handleNextQuestion}
                        disabled={selectedOption === undefined}
                        className={`flex items-center gap-1.5 px-6 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider transition cursor-pointer ${
                          selectedOption === undefined
                            ? 'bg-gray-200 text-gray-400 border border-gray-300 cursor-not-allowed'
                            : 'bg-[#002868] text-white hover:bg-[#001d4d] shadow-sm'
                        }`}
                      >
                        <span>{currentQuestionIdx === verbQuestions.length - 1 ? 'Finalizar Desafio' : 'Próxima'}</span>
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })()}
            </div>
          ) : (
            /* Challenge Completed / Score report card */
            <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 md:p-8 text-center space-y-6">
              <div className="w-16 h-16 rounded-full bg-yellow-50 border-2 border-yellow-400 text-yellow-500 flex items-center justify-center mx-auto shadow-sm">
                <Award className="w-10 h-10 animate-pulse" />
              </div>

              <div className="space-y-2">
                <h3 className="text-xl md:text-2xl font-bold text-gray-800">
                  Desafio de Verbos Concluído!
                </h3>
                <p className="text-xs text-gray-500 max-w-sm mx-auto font-medium">
                  Confira abaixo o seu aproveitamento técnico para o vocabulário oficial LGF da Embaixada.
                </p>
              </div>

              {/* Big Score indicator */}
              <div className="inline-block bg-white border border-gray-200 p-6 rounded-2xl shadow-xs space-y-1">
                <p className="text-[10px] font-mono text-gray-400 uppercase tracking-widest font-semibold">Pontuação do Aluno</p>
                <p className="text-4xl font-extrabold text-[#002868]">
                  {getScore()} <span className="text-lg font-medium text-gray-400">/ {verbQuestions.length}</span>
                </p>
                <div className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider mt-2 inline-block ${
                  getScore() >= 7 ? 'bg-green-100 text-green-800' : 'bg-amber-100 text-amber-800'
                }`}>
                  {getScore() >= 7 ? 'Excelente (Aprovado)' : 'Precisa Estudar Mais'}
                </div>
              </div>

              {/* Review of all questions with explanation */}
              <div className="text-left space-y-4 pt-4 border-t border-gray-200">
                <h4 className="text-sm font-bold text-gray-800 font-mono uppercase">Revisão das Questões:</h4>
                <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2 scrollbar-thin">
                  {verbQuestions.map((q, idx) => {
                    const userAns = userAnswers[q.id];
                    const isCorrect = userAns === q.correctAnswerIndex;

                    return (
                      <div 
                        key={idx}
                        className={`p-4 rounded-xl border text-xs space-y-2 ${
                          isCorrect ? 'bg-green-50/50 border-green-200' : 'bg-red-50/50 border-red-200'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <span className="font-bold text-gray-800">
                            Questão {idx + 1}: "{q.questionText.replace('____', `[${q.options[q.correctAnswerIndex]}]`)}"
                          </span>
                          {isCorrect ? (
                            <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />
                          ) : (
                            <XCircle className="w-5 h-5 text-red-600 shrink-0" />
                          )}
                        </div>
                        <p className="text-gray-500 italic">Tradução: {q.translationText}</p>
                        <div className="text-[11px] text-gray-700 bg-white p-2.5 rounded-lg border border-gray-200 space-y-1">
                          <p>
                            <strong className="text-gray-800">Sua Resposta:</strong>{' '}
                            <span className={isCorrect ? 'text-green-700 font-semibold' : 'text-red-700 font-semibold'}>
                              {userAns !== undefined ? q.options[userAns] : 'Sem resposta'}
                            </span>
                          </p>
                          <p>
                            <strong className="text-gray-800">Resposta Correta:</strong>{' '}
                            <span className="text-green-700 font-semibold">{q.options[q.correctAnswerIndex]}</span>
                          </p>
                          <p className="text-[11px] text-gray-600 italic pt-1 border-t border-gray-100">
                            <strong>Explicação:</strong> {q.explanation}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Reset button */}
              <div className="pt-2">
                <button
                  onClick={handleResetChallenge}
                  className="inline-flex items-center gap-2 px-5 py-3 bg-[#002868] hover:bg-[#001d4d] text-white font-bold rounded-xl text-xs uppercase tracking-wider transition cursor-pointer shadow-md"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Refazer Teste de Verbos</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
