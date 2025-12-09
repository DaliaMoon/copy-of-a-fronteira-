# GenAI Proxy (local)

Este pequeno servidor proxy encaminha chamadas do frontend para a API Generativa do Google.

Importante: NÃO coloque sua chave (`GOOGLE_API_KEY`) no repositório. Use variáveis de ambiente ou um arquivo `.env` que esteja no `.gitignore`.

Instalação e execução (PowerShell):

```powershell
cd server
npm install express node-fetch dotenv
# configure a chave em sessão (válida só para a sessão atual do PowerShell):
$env:GOOGLE_API_KEY = "SEU_API_KEY_AQUI"
# ou criar um arquivo .env na pasta raiz com: GOOGLE_API_KEY=seu_valor
node proxy.js
```

Endpoints
- `POST /api/genai/generate` — corpo JSON: `{ "prompt": "texto" }`.

Notas
- Adapte a URL `googleUrl` em `proxy.js` para o endpoint exato do produto Google que você usa (Generative Language / Vertex AI).
- Para produção, implemente autenticação, um rate-limiter robusto, logging e monitoramento de custos.
