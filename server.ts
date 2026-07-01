import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

// Enable JSON parse middleware
app.use(express.json());

// API health and key status route
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    apiKeyMissing: !process.env.GEMINI_API_KEY
  });
});

// Lazy-initialized Gemini client
let geminiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!geminiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY is not defined. Please add it in Settings > Secrets.');
    }
    geminiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return geminiClient;
}

// Endpoint to generate a new high-quality simulated English question
app.post('/api/gemini/generate-question', async (req, res) => {
  try {
    const ai = getGeminiClient();
    const categories = ['Access Control', 'Passport & ID', 'Diplomatic Terms', 'Patrol & Rounds', 'Crisis Management', 'Public Interaction'];
    // Pick a random category or use the one requested
    const requestedCategory = req.body.category || categories[Math.floor(Math.random() * categories.length)];

    const prompt = `Você é o recrutador chefe de segurança da Embaixada dos EUA em Cabo Verde (Praia).
Gere uma questão realista e inédita de múltipla escolha para o teste de inglês do corpo de segurança.
A questão deve estar estritamente no contexto da categoria: "${requestedCategory}".

A questão deve testar termos técnicos de segurança em inglês, vocabulário diplomático, controle de acessos ou comportamento sob pressão de um segurança cabo-verdiano que trabalha na Embaixada.

Requisitos técnicos obrigatórios:
1. questionText: Texto da pergunta em inglês. Deve ser formal e realista.
2. options: Um array de exatamente 4 alternativas (A, B, C, D) em inglês. Apenas uma deve ser a correta.
3. correctAnswerIndex: O índice (0 a 3) da opção correta.
4. translation: Tradução detalhada em português do enunciado da pergunta.
5. explanation: Explicação detalhada e formal em português do motivo pelo qual essa alternativa é a correta no contexto da segurança da Embaixada dos EUA na Praia (Cabo Verde).

Retorne os dados estritamente conforme o esquema JSON solicitado.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            category: { type: Type.STRING, description: 'Must be exactly the requested category name.' },
            questionText: { type: Type.STRING, description: 'The english question text.' },
            options: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: 'Exactly 4 option strings in English.'
            },
            correctAnswerIndex: { type: Type.INTEGER, description: '0-based index of correct option.' },
            translation: { type: Type.STRING, description: 'Portuguese translation of the question.' },
            explanation: { type: Type.STRING, description: 'Portuguese detailed context-specific explanation.' }
          },
          required: ['category', 'questionText', 'options', 'correctAnswerIndex', 'translation', 'explanation']
        }
      }
    });

    if (!response.text) {
      throw new Error('Gemini returned an empty response.');
    }

    const data = JSON.parse(response.text.trim());
    // Assign a unique temporary random ID
    data.id = Math.floor(Math.random() * 1000000) + 1000;
    res.json(data);
  } catch (error: any) {
    console.error('Error generating question:', error);
    res.status(500).json({ error: error.message || 'Erro ao gerar questão com IA.' });
  }
});

// Endpoint to interact with the AI Security Study Coach
app.post('/api/gemini/chat', async (req, res) => {
  try {
    const ai = getGeminiClient();
    const { message, history } = req.body;

    const chatHistory = (history || []).map((h: any) => ({
      role: h.role === 'user' ? 'user' : 'model',
      parts: [{ text: h.text }]
    }));

    const systemInstruction = `Você é o "Treinador de Segurança IA" sênior da Embaixada dos EUA em Praia, Cabo Verde. 
Seu papel é treinar cidadãos cabo-verdianos para passarem com sucesso no exame admissional de inglês para a equipe de segurança da embaixada.
Seja encorajador, altamente profissional, formal e conhecedor dos protocolos de segurança diplomática (regras de acesso, controle de perímetro, Convenção de Viena, identificação de IDs, tratamento de VIPs, termos como "Sally port", "Choke point", "Duress alarm", "Marine Security Guards", "Local Guard Force - LGF").

Responda sempre em português de Cabo Verde / Portugal para explicar os conceitos, mas sempre ensine e reforce os termos em inglês necessários. Se o usuário perguntar como falar certa frase ou termo em inglês de segurança, ensine com exemplos claros.`;

    const chat = ai.chats.create({
      model: 'gemini-3.5-flash',
      history: chatHistory,
      config: {
        systemInstruction,
      }
    });

    const response = await chat.sendMessage({ message });
    res.json({ text: response.text });
  } catch (error: any) {
    console.error('Error in AI Coach chat:', error);
    res.status(500).json({ error: error.message || 'Erro ao comunicar com o treinador IA.' });
  }
});

// Setup static serving or Vite middleware
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    // For Express 4, use app.get('*', ...)
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
