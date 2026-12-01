import { Problem, getExam, getTopic } from '../../../src/engine';
import { HUB_COPY } from '../content';
import { t } from '../i18n';
import { hubPath, lp, topicPath } from '../site';
import { badges, page } from './layout';
import { problemHtml } from './practice';
import { esc } from './util';

export function challengePath(p: Pick<Problem, 'templateId' | 'seed'>): string {
  return `/c/${p.templateId}/${p.seed}`;
}

export function parseChallenge(path: string): { templateId: string; seed: number } | null {
  const m = path.match(/^\/c\/([a-z0-9-]{1,64})\/(\d{1,9})$/);
  return m ? { templateId: m[1], seed: Number(m[2]) } : null;
}

export function challengePage(p: Problem): string {
  const exam = getExam(p.exam);
  const topic = getTopic(p.topicId);
  const c = HUB_COPY[exam.id];
  const path = challengePath(p);
  const more = lp(topic ? topicPath(topic) : hubPath(exam.id));
  const title = t('ch.title', { exam: exam.name });
  const body = `<div class="wrap narrow">
<div class="pagehead">
<h1>${esc(title)}</h1>
<p class="lead">${esc(t('ch.lead', { topic: topic?.name.toLowerCase() ?? t('ch.math') }))}</p>
</div>
<div data-practice data-exam="${esc(exam.id)}" data-count="1">
<ol class="problems">${problemHtml(p, 0)}</ol>
</div>
<div class="setbar" style="margin-top:20px">
<a class="btn" href="${more}">${esc(t('ch.more'))}</a>
<button type="button" class="btn ghost sm" data-share data-url="${esc(path)}" data-text="${esc(t('ch.share', { exam: exam.shortName }))}">${esc(t('ch.send'))}</button>
</div>
<p class="muted" data-share-msg aria-live="polite"></p>
<div class="card" style="margin-top:32px">
<h2 style="margin-top:0">${esc(t('ch.h2'))}</h2>
<p class="muted">${esc(t('ch.pitch', { noun: c.topicNoun }))}</p>
${badges()}
</div>
</div>`;
  return page({ path, title: `${title} | CalmExam`, description: t('ch.desc', { exam: exam.name, topic: topic?.name ?? exam.name }), body, noindex: true });
}
