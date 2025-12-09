export async function generate(prompt: string) {
  const resp = await fetch('/api/genai/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt }),
  });
  if (!resp.ok) {
    const text = await resp.text();
    throw new Error(text || 'Erro na API genai');
  }
  return resp.json();
}
