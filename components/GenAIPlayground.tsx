import React, { useState } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';

const GenAIPlayground: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async () => {
    setError(null);
    setResult(null);
    if (!prompt.trim()) return setError('Escreva um prompt.');
    
    const apiKey = 'AIzaSyBpHSouiN8Q2m9kyBz1my5OcDtjlQluAIw';
    if (!apiKey) return setError('API key não configurada');
    
    setLoading(true);
    try {
      const client = new GoogleGenerativeAI(apiKey);
      const model = client.getGenerativeModel({ model: 'gemini-1.5-flash' });
      const result = await model.generateContent(prompt);
      setResult(result.response.text());
    } catch (err: any) {
      setError(err?.message || 'Erro ao gerar');
    } finally {
      setLoading(false);
    }
  };

  const exemplos = [
    'Diga um fato interessante sobre inteligência artificial',
    'Escreva uma piada curta',
    'Qual é a capital da França?',
    'Dê 3 dicas para produtividade',
  ];

  const addExemplo = (texto: string) => {
    setPrompt(texto);
  };

  return (
    <div className="p-4 bg-black/20 border border-gray-800 rounded-md max-w-2xl">
      <h3 className="font-mono font-bold mb-2">💬 O que você quer perguntar?</h3>
      <p className="text-xs text-gray-400 mb-3 font-mono">Um "prompt" é simplesmente uma pergunta ou instrução que você dá à IA. Veja exemplos abaixo:</p>
      
      <textarea
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        className="w-full bg-gray-900 p-2 rounded text-sm font-mono h-24"
        placeholder="Digite sua pergunta aqui ou clique em um exemplo abaixo..."
      />
      
      <div className="mt-3 flex flex-wrap gap-2">
        {exemplos.map((ex, i) => (
          <button 
            key={i}
            onClick={() => addExemplo(ex)}
            className="text-xs px-2 py-1 bg-gray-800 hover:bg-gray-700 rounded font-mono text-gray-300"
          >
            📌 {ex.substring(0, 30)}...
          </button>
        ))}
      </div>

      <div className="flex gap-2 mt-3">
        <button onClick={handleSubmit} disabled={loading} className="px-3 py-2 bg-magic-green text-black rounded font-bold text-sm">
          {loading ? '⏳ Gerando...' : '✨ Gerar Resposta'}
        </button>
        <button onClick={() => { setPrompt(''); setResult(null); setError(null); }} className="px-3 py-2 bg-gray-800 text-sm rounded">
          🔄 Limpar
        </button>
      </div>

      {error && <pre className="mt-3 text-red-400 font-mono text-sm">❌ {error}</pre>}
      {result && (
        <div className="mt-3">
          <div className="text-xs text-gray-400 font-mono mb-1">✅ Resposta da IA:</div>
          <pre className="bg-black p-3 rounded text-xs font-mono text-green-200 overflow-auto max-h-64 whitespace-pre-wrap">{result}</pre>
        </div>
      )}
    </div>
  );
};

export default GenAIPlayground;
