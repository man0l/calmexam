import { EXAMS, Exam, Problem, SetOptions, Topic, generateSet, getExam, topicsFor } from '../../../src/engine';
import { BRAND, TOPIC_COPY, hubCopy, topicFaqs } from '../content';
import { localized, t } from '../i18n';
import { ORIGIN, hubPath, landingFor, landingPath, lp, topicPath } from '../site';
import { breadcrumbLd, ctaSection, faqLd, faqSection, page } from './layout';
import { practiceSection, quizLd } from './practice';
import { esc } from './util';

export const CORE_COUNT = 15;
export const DAILY_COUNT = 10;
/** Fixed seed for the core set: the same 15 questions on every crawl and visit. */
export const CORE_SEED = 2026;

/** The fixed core set and a daily set that never repeats a core question. */
export function coreAndDaily(opts: Omit<SetOptions, 'count' | 'seed'>, seed: number, coreSeed = CORE_SEED): { core: Problem[]; daily: Problem[] } {
  const core = generateSet({ ...opts, count: CORE_COUNT, seed: coreSeed });
  const seen = new Set(core.map((p) => p.prompt));
  const daily = generateSet({ ...opts, count: 20, seed })
    .filter((p) => !seen.has(p.prompt))
    .slice(0, DAILY_COUNT);
  return { core, daily };
}

export function practicePair(opts: {
  set: Omit<SetOptions, 'count' | 'seed'>;
  seed: number;
  coreSeed?: number;
  coreTitle: string;
  dailyTitle: string;
}): { html: string; core: Problem[] } {
  const { core, daily } = coreAndDaily(opts.set, opts.seed, opts.coreSeed);
  const common = { exam: opts.set.exam, topicId: opts.set.topicId, difficulty: opts.set.difficulty, style: opts.set.style };
  const html = `${practiceSection({ ...common, problems: core, title: opts.coreTitle, intro: esc(t('ex.core', { n: core.length, intro: t('ex.intro') })) })}
<div style="margin-top:44px">${practiceSection({ ...common, problems: daily, title: opts.dailyTitle, intro: esc(t('ex.daily')), headingId: 'daily' })}</div>`;
  return { html, core };
}

export function topicLinks(topics: Topic[], noun: string): string {
  return `<div class="tlinks">${topics
    .map(
      (tp) =>
        `<a class="tlink" href="${lp(topicPath(tp))}"><strong>${esc(tp.name)} ${noun}</strong><span>${esc(tp.blurb)}</span></a>`,
    )
    .join('')}</div>`;
}

function otherExams(current: Exam): string {
  return EXAMS.filter((e) => e.id !== current.id)
    .map((e) => `<a href="${lp(hubPath(e.id))}">${esc(hubCopy(e.id).h1)}</a>`)
    .join(' · ');
}

function landingLinks(exam: Exam): string {
  const pages = landingFor(exam.id);
  if (!pages.length) return '';
  return `<section aria-labelledby="more-ways" style="padding-top:0"><div class="wrap">
<h2 id="more-ways">${esc(t('ex.moreWays', { exam: exam.name }))}</h2>
<div class="tlinks">${pages
    .map((l) => {
      const c = localized(`landing:${l.slug}`, l);
      return `<a class="tlink" href="${lp(landingPath(l))}"><strong>${esc(c.h1)}</strong><span>${esc(c.card)}</span></a>`;
    })
    .join('')}</div>
</div></section>`;
}

export function hubPage(exam: Exam, seed: number): string {
  const c = hubCopy(exam.id);
  const path = hubPath(exam.id);
  const { html: practice, core } = practicePair({ set: { exam: exam.id }, seed, coreTitle: c.coreTitle, dailyTitle: c.dailyTitle });
  const topics = topicsFor(exam.id);
  const body = `<div class="wrap">
<nav class="crumbs" aria-label="${esc(t('ex.crumbs'))}"><a href="${lp('/')}">CalmExam</a> / <span aria-current="page">${esc(c.h1)}</span></nav>
<div class="pagehead narrow">
<h1>${esc(c.h1)}</h1><p class="lead">${esc(c.lead)}</p></div>
</div>
<section style="padding-top:24px" aria-labelledby="practice"><div class="wrap narrow">
${practice}
</div></section>
<section aria-labelledby="topics" style="padding-top:0"><div class="wrap">
<h2 id="topics">${esc(t('ex.byTopic', { exam: exam.name }))}</h2>
<p class="muted">${esc(t('ex.byTopicP', { n: topics.length, noun: c.topicNoun }))}</p>
${topicLinks(topics, c.topicNoun)}
</div></section>
${landingLinks(exam)}
<section aria-labelledby="about" style="padding-top:0"><div class="wrap narrow prose">
<h2 id="about">${esc(c.about.h)}</h2>
${c.about.p.map((p) => `<p>${esc(p)}</p>`).join('')}
<div class="card"><h3>${esc(t('ex.glance', { exam: exam.name }))}</h3><dl style="margin:0">${c.facts
    .map((f) => `<dt style="font-weight:600">${esc(f.k)}</dt><dd style="margin:0 0 10px;color:var(--muted)">${esc(f.v)}</dd>`)
    .join('')}</dl><p class="faint" style="margin:0">${esc(t('ex.examNote'))}</p></div>
<h2>${esc(t('ex.howTo'))}</h2>
<ol>${c.howTo.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
<p class="muted">${esc(t('ex.morePractice'))} ${otherExams(exam)}</p>
</div></section>
${faqSection(c.faqs, t('ex.faq', { name: exam.name }))}
${ctaSection(path)}`;
  return page({
    path,
    key: `hub:${exam.id}`,
    title: c.title,
    description: c.description,
    body,
    jsonLd: [
      quizLd({ name: c.coreTitle, url: ORIGIN + lp(path), about: exam.name, level: c.level, problems: core }),
      faqLd(c.faqs),
      breadcrumbLd([
        { name: 'CalmExam', path: '/' },
        { name: c.h1, path },
      ]),
    ],
  });
}

export function topicPage(topic: Topic, seed: number): string {
  const exam = getExam(topic.exam);
  const c = hubCopy(exam.id);
  const path = topicPath(topic);
  const copy = localized(`topic:${topic.id}`, TOPIC_COPY[topic.id] ?? ({} as NonNullable<(typeof TOPIC_COPY)[string]>));
  const hasCopy = !!TOPIC_COPY[topic.id];
  const noun = c.topicNoun;
  const Noun = noun.replace(/\b\w/g, (ch) => ch.toUpperCase());
  const vars = { exam: exam.name, topic: topic.name, noun };
  const h1 = t('ex.topicH1', vars);
  const { html: practice, core } = practicePair({
    set: { exam: exam.id, topicId: topic.id },
    seed,
    coreTitle: t('ex.topicCore', { topic: topic.name, n: CORE_COUNT, noun }),
    dailyTitle: t('ex.topicDaily', { topic: topic.name, noun }),
  });
  const faqs = topicFaqs(exam.name, topic.name, noun, copy.faqs);
  const siblings = topicsFor(exam.id).filter((tp) => tp.id !== topic.id);
  const guide = hasCopy
    ? `<div class="card" style="margin-bottom:28px"><h2 style="font-size:20px;margin-bottom:6px">${esc(t('ex.keyIdea'))}</h2><p style="margin:0">${esc(copy.key)}</p></div>`
    : '';
  const mistakes = hasCopy
    ? `<section aria-labelledby="mistakes" style="padding-top:0"><div class="wrap narrow prose">
<h2 id="mistakes">${esc(t('ex.mistakes', { topic: topic.name.toLowerCase() }))}</h2>
<ul>${copy.mistakes.map((m) => `<li>${esc(m)}</li>`).join('')}</ul>
<p><b>${esc(t('ex.tip'))}</b> ${esc(copy.examTip)}</p>
</div></section>`
    : '';
  const body = `<div class="wrap">
<nav class="crumbs" aria-label="${esc(t('ex.crumbs'))}"><a href="${lp('/')}">CalmExam</a> / <a href="${lp(hubPath(exam.id))}">${esc(c.h1)}</a> / <span aria-current="page">${esc(topic.name)}</span></nav>
<div class="pagehead narrow">
<h1>${esc(h1)}</h1>
<p class="lead">${esc(`${(hasCopy ? copy.why : '') || topic.blurb} ${t('ex.topicLead', { n: CORE_COUNT })}`)}</p></div>
</div>
<section style="padding-top:24px" aria-labelledby="practice"><div class="wrap narrow">
${guide}
${practice}
<p style="margin-top:28px"><a class="btn ghost" href="${lp(hubPath(exam.id))}">${esc(t('ex.mixed', { h1: c.h1 }))}</a></p>
</div></section>
${mistakes}
<section aria-labelledby="more" style="padding-top:0"><div class="wrap">
<h2 id="more">${esc(t('ex.moreNoun', { exam: exam.name, noun }))}</h2>
${topicLinks(siblings, noun)}
</div></section>
${faqSection(faqs, t('ex.topicFaq', { topic: topic.name, noun }))}
${ctaSection(path)}`;
  return page({
    path,
    key: `topic:${topic.id}`,
    title: t('ex.topicTitle', { ...vars, Noun, brand: BRAND }),
    description: t('ex.topicDesc', { ...vars, topicLower: topic.name.toLowerCase(), blurb: topic.blurb }),
    body,
    jsonLd: [
      quizLd({ name: h1, url: ORIGIN + lp(path), about: `${exam.name}: ${topic.name}`, level: c.level, problems: core }),
      faqLd(faqs),
      breadcrumbLd([
        { name: 'CalmExam', path: '/' },
        { name: c.h1, path: hubPath(exam.id) },
        { name: topic.name, path },
      ]),
    ],
  });
}
