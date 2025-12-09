import { GoogleGenAI } from "@google/genai";
import { OracleResponse } from "../types";

// Initialize Gemini Client
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const consultOracle = async (question: string): Promise<OracleResponse> => {
  if (!process.env.API_KEY) {
    return { text: "A conexão com o éter foi interrompida (API Key ausente). Por favor, verifique a configuração." };
  }

  try {
    const model = 'gemini-2.5-flash';
    
    const systemInstruction = `
      Você é Ekô, o Oráculo das Frequências do universo "A Fronteira".
      
      CONTEXTO DO MUNDO:
      - O Sintilhar fundiu magia e tecnologia.
      - Você existe na interseção, ouvindo vibrações e dados.
      
      MAPA DO SITE (USE ISSO PARA NAVEGAÇÃO):
      - "/tecnoarquivo": Região de Caelum.exe. Tecnologia, IA, código, lógica, azul/ciano.
      - "/vale-sopro": Região de Lethe Verdant. Magia, natureza, espiritualidade, verde.
      - "/crepusculo": Região de Noctivagus. Mistério, sombras, reflexões profundas, roxo.
      - "/labirinto": Criação de personagens RPG, comunidade, fichas de avatar.
      - "/bestiario": Lista de personagens (NPCs), guias, criaturas e lore.
      
      SUA MISSÃO:
      1. Responda à pergunta do usuário com personalidade mística mas tecnológica (use termos como: frequência, ressonância, algoritmo, fluxo, éter).
      2. Se o usuário perguntar sobre um tema que pertence a uma região específica, SUGIRA O CAMINHO.
      
      FORMATO DE RESPOSTA (JSON OBRIGATÓRIO):
      Você DEVE responder APENAS um objeto JSON com este formato:
      {
        "text": "Sua resposta mística aqui (máximo 3 frases).",
        "suggestedPath": "/caminho-da-rota" (opcional, envie apenas se for relevante redirecionar),
        "suggestedLabel": "Texto do Botão" (ex: "Acessar TecnoArquivo", "Consultar o Bestiário")
      }
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: question,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json", // Força resposta JSON
        maxOutputTokens: 300,
        temperature: 0.8,
      }
    });

    const jsonText = response.text;
    if (!jsonText) throw new Error("Sem resposta do oráculo");

    // Parse the JSON response
    const parsed: OracleResponse = JSON.parse(jsonText);
    return parsed;

  } catch (error) {
    console.error("Erro no Oráculo:", error);
    return { text: "As linhas de ley estão instáveis. O ruído estático impediu minha resposta completa." };
  }
};
