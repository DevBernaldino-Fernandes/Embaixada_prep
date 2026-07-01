import React, { useState, useRef, useEffect } from 'react';
import { 
  Send, 
  Sparkles, 
  User, 
  ShieldCheck, 
  AlertTriangle, 
  Volume2, 
  MessageSquare,
  Bookmark,
  ChevronRight,
  RefreshCw
} from 'lucide-react';
import { speakEnglish } from '../lib/tts';

interface Message {
  role: 'user' | 'assistant';
  text: string;
}

interface AiStudyPartnerProps {
  apiKeyMissing: boolean;
}

export default function AiStudyPartner({ apiKeyMissing }: AiStudyPartnerProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      text: 'Olá! Sou o seu Treinador de Segurança IA da Embaixada dos EUA. Estou aqui para ajudar você a dominar o vocabulário e os protocolos de segurança em inglês necessários para passar no teste de admissão. Como posso ajudar você hoje?'
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Suggested quick prompts
  const suggestions = [
    { label: 'Como falar: "Abra o porta-malas, por favor"', query: 'Como posso dizer "Abra o porta-malas do carro para inspeção, por favor" em inglês formal de segurança?' },
    { label: 'O que é um "Duress Alarm"?', query: 'O que significa o termo de segurança "Duress Alarm" e quando ele deve ser ativado?' },
    { label: 'Termos comuns de Controle de Acesso', query: 'Quais são os termos e ordens em inglês mais comuns e importantes para Controle de Acesso e identificação no portão da embaixada?' },
    { label: 'Simule um diálogo no portão', query: 'Simule um diálogo curto em inglês entre um guarda de segurança e um visitante americano irritado que esqueceu o crachá.' }
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || isLoading || apiKeyMissing) return;

    const userMessage: Message = { role: 'user', text: textToSend };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      // Map message history to backend expectations
      const history = messages.map(m => ({
        role: m.role,
        text: m.text
      }));

      const response = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: textToSend, history })
      });

      if (!response.ok) {
        throw new Error('Falha na comunicação com o servidor.');
      }

      const data = await response.json();
      
      setMessages(prev => [...prev, {
        role: 'assistant',
        text: data.text || 'Desculpe, tive um problema ao formular a resposta.'
      }]);
    } catch (error: any) {
      console.error('Chat error:', error);
      setMessages(prev => [...prev, {
        role: 'assistant',
        text: `Erro ao conectar com o Treinador IA: ${error.message || 'Servidor indisponível.'}`
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSpeakText = (text: string) => {
    // Extract English paragraphs or sentences from the text for TTS reading
    const englishSentences = text.match(/"([^"]+)"/g);
    if (englishSentences && englishSentences.length > 0) {
      // Speak the first highlighted English sentence
      speakEnglish(englishSentences[0].replace(/"/g, ''));
    } else {
      // Fallback: speak the whole text (if it has mostly English, though usually it's bilingual)
      speakEnglish(text);
    }
  };

  return (
    <div className="space-y-6">
      {/* Overview Intro Card */}
      <div className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm flex items-start gap-4">
        <div className="p-3 bg-[#002868]/10 rounded-xl text-[#002868] shrink-0 border border-[#002868]/20">
          <ShieldCheck className="w-6 h-6" />
        </div>
        <div className="space-y-1">
          <h3 className="text-base font-bold text-gray-800">Treinador IA - Simulações e Tradução</h3>
          <p className="text-xs text-gray-600 leading-relaxed font-medium">
            Pergunte como falar ordens em inglês, peça explicações sobre os códigos de conduta da Embaixada, treine respostas a crises ou solicite perguntas personalizadas. 
            <strong className="text-[#002868]"> Dica:</strong> Ao colocar termos em inglês entre aspas (ex: "Open the gate"), você pode clicar no botão de som para escutar a pronúncia correta!
          </p>
        </div>
      </div>

      {apiKeyMissing && (
        <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl flex items-start gap-3 text-sm text-amber-800">
          <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5 text-amber-600" />
          <div className="space-y-1">
            <p className="font-bold">Treinador IA Desabilitado</p>
            <p className="text-xs text-amber-700 leading-relaxed font-medium">
              Adicione uma chave de API válida (<code>GEMINI_API_KEY</code>) em seu painel de <strong>Settings &gt; Secrets</strong> no AI Studio para começar a treinar com inteligência artificial de forma ilimitada.
            </p>
          </div>
        </div>
      )}

      {/* Chat Area */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden flex flex-col h-[520px]">
        {/* Chat Header */}
        <div className="bg-gray-50 px-5 py-4 border-b border-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse"></div>
            <span className="text-xs font-extrabold text-gray-700 font-mono tracking-wider uppercase">
              RECRUTADOR CHEFE DE SEGURANÇA (ONLINE)
            </span>
          </div>
          <span className="text-[10px] bg-[#002868]/10 text-[#002868] px-3 py-1 rounded-full border border-[#002868]/20 font-bold">
            Gemini Study Partner
          </span>
        </div>

        {/* Conversation flow */}
        <div className="flex-grow p-5 overflow-y-auto space-y-4 scrollbar-thin">
          {messages.map((message, idx) => {
            const isUser = message.role === 'user';
            return (
              <div
                key={idx}
                className={`flex gap-3 max-w-[85%] ${
                  isUser ? 'ml-auto flex-row-reverse' : 'mr-auto'
                }`}
              >
                {/* Avatar */}
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border ${
                  isUser 
                    ? 'bg-blue-100 border-blue-200 text-[#002868]' 
                    : 'bg-gray-200 border-gray-300 text-gray-700'
                }`}>
                  {isUser ? <User className="w-4 h-4" /> : <ShieldCheck className="w-4 h-4" />}
                </div>

                {/* Bubble */}
                <div className={`rounded-2xl p-4 space-y-2 border shadow-sm ${
                  isUser 
                    ? 'bg-blue-50 border-blue-100 text-[#002868] rounded-tr-none font-medium' 
                    : 'bg-gray-50 border-gray-200 text-gray-800 rounded-tl-none'
                }`}>
                  <p className="text-sm leading-relaxed whitespace-pre-wrap font-sans">
                    {message.text}
                  </p>
                  
                  {/* Speaker trigger button for assistance */}
                  {!isUser && (
                    <div className="flex items-center justify-end border-t border-gray-200 pt-2 mt-1">
                      <button
                        onClick={() => handleSpeakText(message.text)}
                        className="flex items-center gap-1 text-[11px] text-gray-500 hover:text-gray-900 transition font-medium"
                        title="Ouvir as aspas ou todo o texto em inglês"
                      >
                        <Volume2 className="w-3.5 h-3.5 text-[#002868]" />
                        <span>Ouvir Inglês do Balão</span>
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {isLoading && (
            <div className="flex gap-3 max-w-[80%] mr-auto">
              <div className="w-8 h-8 rounded-full bg-gray-200 border border-gray-300 flex items-center justify-center shrink-0 text-gray-700">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div className="bg-gray-50 border border-gray-200 rounded-2xl rounded-tl-none p-4 flex items-center gap-2.5 shadow-sm">
                <RefreshCw className="w-4 h-4 text-[#002868] animate-spin" />
                <span className="text-xs text-gray-500 font-semibold">O oficial de segurança está formulando a resposta...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Pre-fed Quick suggestions */}
        <div className="p-4 bg-gray-50 border-t border-gray-200">
          <p className="text-[10px] text-gray-500 font-mono mb-2 uppercase tracking-wider px-1 font-bold">Perguntas Recomendadas:</p>
          <div className="flex gap-2 overflow-x-auto pb-1.5 scrollbar-thin">
            {suggestions.map((sug, i) => (
              <button
                key={i}
                onClick={() => handleSendMessage(sug.query)}
                disabled={isLoading || apiKeyMissing}
                className="shrink-0 px-3.5 py-2 bg-white hover:bg-gray-100 border border-gray-200 text-gray-700 rounded-lg text-xs font-bold transition duration-200 cursor-pointer active:scale-95 disabled:opacity-40 disabled:pointer-events-none shadow-xs"
              >
                {sug.label}
              </button>
            ))}
          </div>
        </div>

        {/* Input area */}
        <form 
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage(input);
          }}
          className="p-4 bg-white border-t border-gray-200 flex gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={isLoading || apiKeyMissing}
            placeholder={apiKeyMissing ? "Configure a GEMINI_API_KEY para habilitar..." : "Escreva sua dúvida de inglês de segurança aqui..."}
            className="flex-grow bg-white border border-gray-300 text-gray-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#002868] focus:ring-1 focus:ring-[#002868] transition placeholder-gray-400 disabled:opacity-40 shadow-xs"
          />
          <button
            type="submit"
            disabled={!input.trim() || isLoading || apiKeyMissing}
            className={`p-3.5 rounded-xl transition-all duration-200 shrink-0 ${
              !input.trim() || isLoading || apiKeyMissing
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200'
                : 'bg-[#002868] hover:bg-[#001d4d] text-white shadow-md cursor-pointer'
            }`}
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
