export interface AiTutorConfig {
  enabled: boolean;
  endpoint: string;
  model: string;
}

export interface AiTutorContext {
  lessonId?: string;
  excerpt: string;
  referenceIds: string[];
}

const CONFIG_KEY = 'pelagos.ai-tutor.config';
const defaultConfig: AiTutorConfig = { enabled: false, endpoint: '', model: '' };

export function loadAiTutorConfig(): AiTutorConfig {
  if (typeof window === 'undefined') return defaultConfig;
  try {
    const parsed = JSON.parse(window.localStorage.getItem(CONFIG_KEY) ?? 'null') as Partial<AiTutorConfig> | null;
    return { enabled: parsed?.enabled === true, endpoint: typeof parsed?.endpoint === 'string' ? parsed.endpoint : '', model: typeof parsed?.model === 'string' ? parsed.model : '' };
  } catch {
    return defaultConfig;
  }
}

export function saveAiTutorConfig(config: AiTutorConfig) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(CONFIG_KEY, JSON.stringify({ enabled: config.enabled, endpoint: config.endpoint, model: config.model }));
}

export function redactTutorInput(input: string) {
  return input.replace(/(api[_-]?key|token|password|secret|authorization)\s*[:=]\s*[^\s,;]+/gi, '$1=[redacted]').slice(0, 6000);
}

function isAllowedEndpoint(endpoint: string) {
  try {
    const url = new URL(endpoint);
    return url.protocol === 'https:' || url.hostname === 'localhost' || url.hostname === '127.0.0.1';
  } catch {
    return false;
  }
}

export async function askConfiguredAiTutor(config: AiTutorConfig, apiKey: string, question: string, contexts: AiTutorContext[]) {
  if (!config.enabled) throw new Error('The optional AI tutor is disabled.');
  if (!isAllowedEndpoint(config.endpoint)) throw new Error('Use an HTTPS endpoint or a localhost-compatible provider.');
  if (!apiKey.trim()) throw new Error('Enter a provider key for this session; it is not stored by PELAGOS.');
  const sourceContext = contexts.map((context) => `[${context.lessonId ?? 'local excerpt'} | ${context.referenceIds.join(', ')}]\n${context.excerpt}`).join('\n\n');
  const response = await fetch(config.endpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey.trim()}` }, body: JSON.stringify({ model: config.model, messages: [{ role: 'system', content: 'You are an optional study tutor. Use only the supplied local excerpts, identify uncertainty, cite lesson/reference IDs, and never claim professional accreditation or operational safety.' }, { role: 'user', content: `Question: ${redactTutorInput(question)}\n\nLocal excerpts:\n${redactTutorInput(sourceContext)}` }], temperature: 0.2 }) });
  if (!response.ok) throw new Error(`The configured tutor returned HTTP ${response.status}.`);
  const payload = await response.json() as { choices?: Array<{ message?: { content?: string } }>; answer?: string };
  const answer = payload.choices?.[0]?.message?.content ?? payload.answer;
  if (!answer) throw new Error('The configured tutor returned no readable answer.');
  return answer;
}
