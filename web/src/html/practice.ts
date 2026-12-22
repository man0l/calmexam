import { Difficulty, ExamId, Problem, QuestionStyle, getTopic, topicsFor } from '../../../src/engine';
import { locale, t } from '../i18n';
import { localizeProblem } from '../i18n/problems';
import { esc } from './util';

const L = 'ABCD';

function level(d: number): string {
  return ['', t('q.warm'), t('q.core'), t('q.stretch')][d];
}

/** Server-rendered problem. Must mirror renderProblem() in client.ts. */
export function problemHtml(src: Problem, i: number): string {
  const p = localizeProblem(src, locale().code);
  const choices = p.choices
    .map(
      (c, k) =>
        `<button type="button" class="choice" data-i="${k}" aria-pressed="false"><span class="l" aria-hidden="true">${L[k]}</span><span class="t" dir="auto">${esc(c)}</span></button>`,
    )
    .join('');
  const pit = p.pitfalls.length
    ? `<div class="pit"><h3>${esc(t('q.pitfalls'))}</h3><ul>${p.pitfalls.map((s) => `<li>${esc(s)}</li>`).join('')}</ul></div>`
    : '';
  return (
    `<li class="problem" data-id="${esc(p.id)}" data-answer="${p.answerIndex}">` +
    `<p class="pmeta"><span>${esc(t('q.question', { n: i + 1 }))}</span><span aria-hidden="true">·</span><span>${esc(getTopic(p.topicId)?.name ?? '')}</span><span class="lvl">${esc(level(p.difficulty))}</span>${p.style === 'frq' ? `<span class="lvl">${esc(t('q.frq'))}</span>` : ''}</p>` +
    `<p class="prompt">${esc(p.prompt)}</p>` +
    `<div class="choices" role="group" aria-label="${esc(t('q.choices', { n: i + 1 }))}">${choices}</div>` +
    `<p class="fb" aria-live="polite"></p>` +
    `<details class="sol"><summary>${esc(t('q.show'))}</summary>` +
    `<p class="verified"><b>${esc(t('q.verified'))}</b> <span>${L[p.answerIndex]}) ${esc(p.answer)}</span></p>` +
    `<ol>${p.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>${pit}</details>` +
    `<div class="explain" hidden><button type="button" class="btn ghost sm" data-explain>${esc(t('q.explain'))}</button><div class="out" aria-live="polite"></div></div>` +
    `</li>`
  );
}

export function practiceSection(opts: {
  exam: ExamId;
  topicId?: string;
  difficulty?: Difficulty[];
  style?: QuestionStyle;
  problems: Problem[];
  title: string;
  intro: string;
  headingId?: string;
}): string {
  const names: Record<string, string> = {};
  for (const t of topicsFor(opts.exam)) names[t.id] = t.name;
  const hid = opts.headingId ?? 'practice';
  return `<div data-practice data-exam="${esc(opts.exam)}" data-topic="${esc(opts.topicId ?? '')}" data-difficulty="${esc((opts.difficulty ?? []).join(','))}" data-style="${esc(opts.style ?? '')}" data-count="${opts.problems.length}" data-names="${esc(JSON.stringify(names))}">
<h2 id="${hid}">${esc(opts.title)}</h2>
<p class="muted">${opts.intro}</p>
<div class="setbar"><span class="score" aria-live="polite">${esc(t('js.count', { n: opts.problems.length }))}</span><button type="button" class="btn ghost sm" data-newset>${esc(t('q.newSet'))}</button></div>
<ol class="problems">${opts.problems.map(problemHtml).join('')}</ol>
</div>`;
}

/** schema.org Quiz (a LearningResource subtype) for a practice set. */
export function quizLd(opts: { name: string; url: string; about: string; level: string; problems: Problem[] }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Quiz',
    name: opts.name,
    url: opts.url,
    about: { '@type': 'Thing', name: opts.about },
    educationalLevel: opts.level,
    learningResourceType: 'Practice problems',
    isAccessibleForFree: true,
    inLanguage: locale().lang,
    provider: { '@type': 'Organization', name: 'CalmExam', url: 'https://calmexam.com' },
    hasPart: opts.problems.map((src) => localizeProblem(src, locale().code)).map((p) => ({
      '@type': 'Question',
      eduQuestionType: 'Multiple choice',
      learningResourceType: 'Practice problem',
      text: p.prompt,
      suggestedAnswer: p.choices
        .filter((_, k) => k !== p.answerIndex)
        .map((c) => ({ '@type': 'Answer', text: c })),
      acceptedAnswer: {
        '@type': 'Answer',
        text: p.answer,
        answerExplanation: { '@type': 'Comment', text: p.steps.join(' ') },
      },
    })),
  };
}
