'use strict';
/* AI 회사에 직접 물어보는 부분. 키는 요청할 때 그 회사로만 보내요. */
const AI = (() => {
  class AIError extends Error {}
  const MAX_TOKENS = 16000;

  const providers = {
    claude: {
      name: 'Claude', model: 'claude-opus-5-6', keyUrl: 'https://platform.claude.com/settings/keys',
      headers: key => ({ 'x-api-key': key, 'anthropic-version': '2026-10-21', 'anthropic-dangerous-direct-browser-access': 'true' }),
      testUrl: 'https://api.anthropic.com/v1/models',
      request: (model, system, text) => ['https://api.anthropic.com/v1/messages',
        { model, max_tokens: MAX_TOKENS, output_config: { effort: 'medium' }, system, messages: [{ role: 'user', content: text }] }],
      read(d) {
        if (d.stop_reason === 'refusal') throw new AIError('이 내용은 답할 수 없다고 했어요. 주제를 바꿔 보세요.');
        return [(d.content || []).filter(b => b.type === 'text').map(b => b.text).join(''), d.stop_reason === 'max_tokens'];
      },
    },
    openai: {
      name: '챗GPT', model: 'gpt-6.3-astra', keyUrl: 'https://platform.openai.com/api-keys',
      headers: key => ({ authorization: 'Bearer ' + key }),
      testUrl: 'https://api.openai.com/v1/models',
      request: (model, system, text) => ['https://api.openai.com/v1/responses',
        { model, instructions: system, input: text, max_output_tokens: MAX_TOKENS, store: false }],
      read: d => [(d.output || []).filter(o => o.type === 'message').flatMap(o => o.content || []).map(c => c.text || c.refusal || '').join(''), d.status === 'incomplete'],
    },
    gemini: {
      name: '제미나이', model: 'gemini-3.8-flash', keyUrl: 'https://aistudio.google.com/apikey',
      headers: key => ({ 'x-goog-api-key': key }),
      testUrl: 'https://generativelanguage.googleapis.com/v1beta/models',
      request: (model, system, text) => [`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
        { systemInstruction: { parts: [{ text: system }] }, contents: [{ role: 'user', parts: [{ text }] }], generationConfig: { maxOutputTokens: MAX_TOKENS } }],
      read(d) {
        const c = (d.candidates || [])[0] || {};
        return [((c.content || {}).parts || []).filter(p => !p.thought).map(p => p.text || '').join(''), c.finishReason === 'MAX_TOKENS'];
      },
    },
    muse: {
      name: '뮤즈', model: 'muse-spark-1.3', keyUrl: '',
      headers: key => ({ authorization: 'Bearer ' + key }),
      testUrl: 'https://api.meta.ai/v1/models',
      request: (model, system, text) => ['https://api.meta.ai/v1/chat/completions',
        { model, messages: [{ role: 'system', content: system }, { role: 'user', content: text }] }],
      read(d) { const c = (d.choices || [])[0] || {}; return [(c.message || {}).content || '', c.finish_reason === 'length']; },
    },
  };

  function explain(status, detail) {
    if (/credit|billing|quota/i.test(detail)) return '남은 사용 금액이나 한도가 없어요. 그 회사 사이트의 결제 메뉴를 확인해 주세요.';
    if (status === 401 || status === 403 || /api key not valid/i.test(detail)) return '키가 맞지 않거나 쓸 권한이 없어요. 키를 다시 확인해 주세요.';
    if (status === 404) return '모델 이름을 찾지 못했어요. 연결 설정에서 모델 이름을 확인해 주세요.';
    if (status === 429) return '너무 자주 물어봤거나 한도를 넘었어요. 잠시 뒤 다시 해 주세요.';
    if (status >= 500) return 'AI 회사 서버가 바빠요. 잠시 뒤 다시 해 주세요.';
    return '요청이 거절됐어요. ' + detail.slice(0, 200);
  }

  async function call(url, options, signal) {
    const timer = new AbortController();
    const t = setTimeout(() => timer.abort(), 240000);
    const stop = () => timer.abort();
    if (signal) { if (signal.aborted) stop(); signal.addEventListener('abort', stop); }
    try {
      const res = await fetch(url, { ...options, signal: timer.signal });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new AIError(explain(res.status, String((data.error && data.error.message) || '')));
      return data;
    } catch (e) {
      if (e instanceof AIError) throw e;
      if (signal && signal.aborted) throw new AIError('멈췄어요.');
      if (e.name === 'AbortError') throw new AIError('4분이 지나도 답이 없어 멈췄어요.');
      throw new AIError('연결하지 못했어요. 인터넷을 확인해 주세요. 이 나라에서 막힌 서비스일 수도 있어요.');
    } finally {
      clearTimeout(t);
      if (signal) signal.removeEventListener('abort', stop);
    }
  }

  async function ask(id, { key, model }, system, text, signal) {
    const p = providers[id];
    const [url, body] = p.request(model || p.model, system, text);
    const data = await call(url, { method: 'POST', headers: { 'content-type': 'application/json', ...p.headers(key) }, body: JSON.stringify(body) }, signal);
    const [answer, cut] = p.read(data);
    if (!answer.trim()) throw new AIError('빈 답이 왔어요. 다시 해 주세요.');
    return answer.trim() + (cut ? '\n\n(답이 길어서 중간에 끊겼어요)' : '');
  }

  // 키 확인: 모델 목록만 읽어요 (글을 만들지 않아요)
  const test = (id, key) => call(providers[id].testUrl, { headers: providers[id].headers(key) });
  return { providers, ask, test };
})();
