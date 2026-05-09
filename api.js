export function getKey() {
  return localStorage.getItem('anthropic_key') || '';
}

export function setKey(key) {
  const v = (key || '').trim();
  if (v) localStorage.setItem('anthropic_key', v);
  else localStorage.removeItem('anthropic_key');
}

export async function callClaude(system, user) {
  const apiKey = getKey();
  if (!apiKey) throw new Error('NO_KEY');
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': apiKey,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-5',
      max_tokens: 800,
      system,
      messages: [{ role: 'user', content: user }],
    }),
  });
  const data = await res.json();
  if (data.error) throw new Error(data.error.message || 'API-fejl');
  const block = data.content && data.content[0];
  if (!block || block.type !== 'text') throw new Error('Uventet svar fra API');
  return block.text;
}
