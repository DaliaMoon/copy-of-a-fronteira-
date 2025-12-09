import React from 'react';
import GenAIPlayground from '../components/GenAIPlayground';

const GenAITest: React.FC = () => {
  return (
    <div className="min-h-screen pt-24 pb-12 px-4 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold text-white font-mono mb-4">Teste GenAI</h1>
      <div className="bg-black/50 border border-gray-700 rounded-lg p-6 mb-8">
        <h2 className="text-lg font-bold text-magic-green mb-2">Instruções</h2>
        <ol className="text-gray-300 text-sm space-y-2 list-decimal list-inside font-mono">
          <li>Abra dois terminais.</li>
          <li>Terminal 1: <code className="bg-gray-900 px-2 py-1 rounded">npm run start:proxy</code></li>
          <li>Terminal 2: <code className="bg-gray-900 px-2 py-1 rounded">npm run dev</code></li>
          <li>Defina a variável de ambiente antes de rodar o proxy (veja README na pasta server/).</li>
          <li>Escreva um prompt abaixo e clique em "Gerar".</li>
        </ol>
      </div>
      <GenAIPlayground />
    </div>
  );
};

export default GenAITest;
