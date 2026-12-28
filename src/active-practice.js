// Active Recall & Production Trainer:
// 1. Sentence Builder (word-bank scramble from authentic lesson dialogues)
// 2. Dictation & Typing Drill (native ArboTTS audio + word-level diff feedback)
// 3. Affix & BIPA Grammar Cloze (auto-targets meN-/di-/ber-/ter-/ke-..-an/-kan/-i & key connectors)
import {at} from './active-i18n.js?v=1.2.0';

const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

export function normalizeIndonesian(text) {
  return String(text || '')
    .normalize('NFC')
    .toLowerCase()
    .replace(/[.,!?;:"'“”‘’()—–]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function tokenizeSentence(text) {
  return String(text || '').trim().split(/\s+/).filter(Boolean);
}

// Deterministic Fisher-Yates shuffle seeded by lesson id + index so UI & tests stay reproducible.
function seededShuffle(items, seedStr) {
  const arr = items.map((word, index) => ({word, index}));
  let h = 2166136261;
  for (let i = 0; i < seedStr.length; i++) {
    h ^= seedStr.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  for (let i = arr.length - 1; i > 0; i--) {
    h ^= h << 13; h ^= h >>> 17; h ^= h << 5;
    const j = Math.abs(h) % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  // Ensure scrambled order differs from original when > 1 token
  if (arr.length > 1 && arr.every((x, i) => x.index === i)) {
    [arr[0], arr[1]] = [arr[1], arr[0]];
  }
  return arr;
}

export function buildSentenceExercises(lesson) {
  return lesson.dialogue.map(([speaker, id, en], idx) => {
    const tokens = tokenizeSentence(id);
    return {
      index: idx,
      speaker,
      target: id,
      prompt: en,
      tokens,
      bank: seededShuffle(tokens, `${lesson.id}-builder-${idx}`)
    };
  });
}

export function buildDictationExercises(lesson) {
  return lesson.dialogue.map(([speaker, id, en], idx) => ({
    index: idx,
    speaker,
    target: id,
    translation: en
  }));
}

const GRAMMAR_MARKERS = new Set([
  'bukan', 'tidak', 'belum', 'sudah', 'sedang', 'akan', 'pernah',
  'sebaiknya', 'sedangkan', 'padahal', 'melainkan', 'meskipun', 'meski',
  'apabila', 'sehingga', 'asalkan', 'sekaligus', 'namun', 'karena', 'supaya', 'agar'
]);

const AFFIX_RE = /^(me[mnngy]?|di|ber|be|ter|pe[mnngy]?|ke|se)[a-z-]{3,}(kan|i|an|nya|lah|kah)?$/i;

function classifyClozeHint(word) {
  const clean = normalizeIndonesian(word);
  if (GRAMMAR_MARKERS.has(clean)) return 'grammar marker / connector';
  if (/^ke[a-z-]+an$/i.test(clean)) return 'ke-…-an circumfix';
  if (/^pe[mnngy]?[a-z-]+an$/i.test(clean)) return 'peN-…-an nominalization';
  if (/^me[mnngy]?[a-z-]+kan$/i.test(clean)) return 'meN-…-kan verb';
  if (/^me[mnngy]?[a-z-]+i$/i.test(clean)) return 'meN-…-i verb';
  if (/^di[a-z-]+(kan|i)?$/i.test(clean)) return 'di- passive verb';
  if (/^ter[a-z-]+$/i.test(clean)) return 'ter- stative/accidental';
  if (/^ber[a-z-]+$/i.test(clean)) return 'ber- verb';
  if (/^me[mnngy]?[a-z-]+$/i.test(clean)) return 'meN- active verb';
  return 'key lesson word';
}

export function buildAffixClozeExercises(lesson) {
  const vocabSet = new Set(lesson.words.map(([w]) => normalizeIndonesian(w)));
  return lesson.dialogue.map(([speaker, id, en], idx) => {
    const rawTokens = tokenizeSentence(id);
    let chosenIdx = -1;
    // Priority 1: Affixed Indonesian verb/noun (>= 6 chars)
    chosenIdx = rawTokens.findIndex(tok => {
      const c = normalizeIndonesian(tok);
      return c.length >= 6 && AFFIX_RE.test(c);
    });
    // Priority 2: Key BIPA grammar marker / connector
    if (chosenIdx === -1) {
      chosenIdx = rawTokens.findIndex(tok => GRAMMAR_MARKERS.has(normalizeIndonesian(tok)));
    }
    // Priority 3: Lesson vocabulary word inside dialogue
    if (chosenIdx === -1) {
      chosenIdx = rawTokens.findIndex(tok => vocabSet.has(normalizeIndonesian(tok)));
    }
    // Fallback: longest content word
    if (chosenIdx === -1) {
      let bestLen = -1;
      rawTokens.forEach((tok, i) => {
        const len = normalizeIndonesian(tok).length;
        if (len > bestLen) { bestLen = len; chosenIdx = i; }
      });
    }
    const rawAnswer = rawTokens[chosenIdx] || rawTokens[0] || '';
    const answer = normalizeIndonesian(rawAnswer);
    const punct = rawAnswer.match(/[.,!?;:"'”’)]+$/)?.[0] || '';
    const leadPunct = rawAnswer.match(/^[("'“‘]+/)?.[0] || '';
    const maskedTokens = rawTokens.map((tok, i) => i === chosenIdx ? `${leadPunct}_____${punct}` : tok);
    const hint = `${classifyClozeHint(rawAnswer)} (${answer.slice(0, 2)}…, ${answer.length} letters)`;
    return {
      index: idx,
      speaker,
      sentence: id,
      masked: maskedTokens.join(' '),
      translation: en,
      answer,
      displayAnswer: rawAnswer.replace(/^[("'“‘]+|[.,!?;:"'”’)]+$/g, ''),
      hint
    };
  });
}

export function evaluateTypedAnswer(input, target) {
  const userNorm = normalizeIndonesian(input);
  const targetNorm = normalizeIndonesian(target);
  if (!userNorm) return {exact: false, score: 0, tokens: targetNorm.split(' ').filter(Boolean).map(w => ({word: w, status: 'missing'}))};
  if (userNorm === targetNorm) {
    return {exact: true, score: 100, tokens: targetNorm.split(' ').filter(Boolean).map(w => ({word: w, status: 'ok'}))};
  }
  const userWords = userNorm.split(' ').filter(Boolean);
  const targetWords = targetNorm.split(' ').filter(Boolean);
  let matches = 0;
  const tokens = targetWords.map((word, i) => {
    if (userWords[i] === word) { matches++; return {word, status: 'ok'}; }
    if (userWords.includes(word)) { matches += 0.5; return {word, status: 'moved'}; }
    return {word, status: 'missing'};
  });
  const score = targetWords.length ? Math.round((matches / targetWords.length) * 100) : 0;
  return {exact: false, score, tokens};
}

export function renderActivePracticePanel(lesson, state) {
  const tab = state.tab || 'builder';
  const idx = (state.index || 0) % lesson.dialogue.length;
  const builders = buildSentenceExercises(lesson);
  const dictations = buildDictationExercises(lesson);
  const clozes = buildAffixClozeExercises(lesson);

  let body = '';
  if (tab === 'builder') {
    const ex = builders[idx];
    const picked = state.picked || [];
    const builtText = picked.map(i => ex.bank[i]?.word).filter(Boolean).join(' ');
    const checked = state.checked;
    const evalRes = checked ? evaluateTypedAnswer(builtText, ex.target) : null;
    body = `
      <p class="small muted">${esc(at('builderPrompt'))}</p>
      <div class="ap-prompt-card"><strong>${esc(ex.prompt)}</strong></div>
      <div class="ap-answer-tray" aria-live="polite">
        ${picked.length ? picked.map((bankIdx, pos) => `<button type="button" class="ap-chip picked" data-ap-unpick="${pos}">${esc(ex.bank[bankIdx].word)}</button>`).join('') : `<span class="small muted">${esc(at('typePlaceholder'))}</span>`}
      </div>
      <div class="ap-bank">
        ${ex.bank.map((item, i) => `<button type="button" class="ap-chip" data-ap-pick="${i}" ${picked.includes(i) ? 'disabled' : ''}>${esc(item.word)}</button>`).join('')}
      </div>
      <div class="ap-actions">
        <button type="button" class="primary" data-ap-check ${picked.length ? '' : 'disabled'}>${esc(at('check'))}</button>
        <button type="button" class="secondary" data-ap-reset>${esc(at('reset'))}</button>
        <button type="button" class="secondary" data-speak="${esc(ex.target)}" data-speaker="${esc(ex.speaker)}">${esc(at('listenNormal'))}</button>
        <button type="button" class="secondary" data-ap-next>${esc(at('nextItem'))} (${idx + 1}/${builders.length})</button>
      </div>
      ${evalRes ? renderFeedback(evalRes, ex.target) : ''}
    `;
  } else if (tab === 'dictation') {
    const ex = dictations[idx];
    const evalRes = state.checked ? evaluateTypedAnswer(state.typed || '', ex.target) : null;
    body = `
      <p class="small muted">${esc(at('dictationPrompt'))}</p>
      <div class="ap-actions">
        <button type="button" class="primary" data-speak="${esc(ex.target)}" data-speaker="${esc(ex.speaker)}">${esc(at('listenNormal'))}</button>
        <button type="button" class="secondary" data-ap-slow="${esc(ex.target)}" data-speaker="${esc(ex.speaker)}">${esc(at('listenSlow'))}</button>
      </div>
      <input type="text" class="ap-input" id="ap-dictation-input" lang="id" dir="ltr" autocomplete="off" spellcheck="false" value="${esc(state.typed || '')}" placeholder="${esc(at('typePlaceholder'))}">
      <div class="ap-actions">
        <button type="button" class="primary" data-ap-check>${esc(at('check'))}</button>
        <button type="button" class="secondary" data-ap-reveal>${esc(at('showAnswer'))}</button>
        <button type="button" class="secondary" data-ap-next>${esc(at('nextItem'))} (${idx + 1}/${dictations.length})</button>
      </div>
      ${evalRes ? renderFeedback(evalRes, ex.target, ex.translation) : (state.revealed ? `<div class="ap-feedback"><p><strong>${esc(at('answerLabel'))}</strong> <span lang="id" dir="ltr">${esc(ex.target)}</span></p><p class="small muted">${esc(ex.translation)}</p></div>` : '')}
    `;
  } else {
    const ex = clozes[idx];
    const evalRes = state.checked ? evaluateTypedAnswer(state.typed || '', ex.answer) : null;
    body = `
      <p class="small muted">${esc(at('clozePrompt'))}</p>
      <div class="ap-prompt-card">
        <strong lang="id" dir="ltr">${esc(ex.masked)}</strong>
        <p class="small muted">${esc(ex.translation)}</p>
        <p class="small muted"><strong>${esc(at('hintLabel'))}</strong> ${esc(ex.hint)}</p>
      </div>
      <input type="text" class="ap-input" id="ap-cloze-input" lang="id" dir="ltr" autocomplete="off" spellcheck="false" value="${esc(state.typed || '')}" placeholder="${esc(at('typePlaceholder'))}">
      <div class="ap-actions">
        <button type="button" class="primary" data-ap-check>${esc(at('check'))}</button>
        <button type="button" class="secondary" data-speak="${esc(ex.sentence)}" data-speaker="${esc(ex.speaker)}">${esc(at('listenNormal'))}</button>
        <button type="button" class="secondary" data-ap-reveal>${esc(at('showAnswer'))}</button>
        <button type="button" class="secondary" data-ap-next>${esc(at('nextItem'))} (${idx + 1}/${clozes.length})</button>
      </div>
      ${evalRes ? renderFeedback(evalRes, ex.displayAnswer, ex.sentence) : (state.revealed ? `<div class="ap-feedback"><p><strong>${esc(at('answerLabel'))}</strong> <span lang="id" dir="ltr">${esc(ex.displayAnswer)}</span></p><p class="small muted" lang="id" dir="ltr">${esc(ex.sentence)}</p></div>` : '')}
    `;
  }

  return `<section class="panel mar-top active-practice" id="active-practice-studio" data-active-studio>
    <div class="section-head"><div><h2>${esc(at('activeTitle'))}</h2><p class="small muted">${esc(at('activeSub'))}</p></div></div>
    <div class="ap-tabs" role="tablist">
      <button type="button" role="tab" class="${tab === 'builder' ? 'primary' : 'secondary'}" aria-selected="${tab === 'builder'}" data-ap-tab="builder">${esc(at('tabBuilder'))}</button>
      <button type="button" role="tab" class="${tab === 'dictation' ? 'primary' : 'secondary'}" aria-selected="${tab === 'dictation'}" data-ap-tab="dictation">${esc(at('tabDictation'))}</button>
      <button type="button" role="tab" class="${tab === 'cloze' ? 'primary' : 'secondary'}" aria-selected="${tab === 'cloze'}" data-ap-tab="cloze">${esc(at('tabCloze'))}</button>
    </div>
    <div class="ap-body">${body}</div>
  </section>`;
}

function renderFeedback(evalRes, modelAnswer, subNote = '') {
  const cls = evalRes.exact ? 'ok' : evalRes.score >= 70 ? 'almost' : 'miss';
  const msg = evalRes.exact ? at('correctMsg') : evalRes.score >= 70 ? at('almostMsg') : at('tryAgainMsg');
  const diffHtml = evalRes.exact ? '' : `<div class="ap-diff" lang="id" dir="ltr">${evalRes.tokens.map(t => `<span class="ap-tok ${t.status}">${esc(t.word)}</span>`).join(' ')}</div>`;
  return `<div class="ap-feedback ${cls}" role="status">
    <p><strong>${esc(msg)}</strong></p>
    ${diffHtml}
    <p class="small"><strong>${esc(at('answerLabel'))}</strong> <span lang="id" dir="ltr">${esc(modelAnswer)}</span></p>
    ${subNote ? `<p class="small muted">${esc(subNote)}</p>` : ''}
  </div>`;
}
