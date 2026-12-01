import { Problem, Topic, getExam, getTopic } from '../../../src/engine';
import { hubCopy } from '../content';
import { localized, locale, t } from '../i18n';
import { Landing, LandingSection } from '../landing';
import { ORIGIN, hubPath, landingFor, landingPath, lp } from '../site';
import { practicePair, topicLinks } from './exam-pages';
import { breadcrumbLd, ctaSection, faqLd, faqSection, page } from './layout';
import { quizLd } from './practice';
import { esc } from './util';

function section(s: LandingSection, i: number): string {
  const id = `s${i + 1}`;
  return `<h2 id="${id}">${esc(s.h)}</h2>
${(s.p ?? []).map((p) => `<p>${esc(p)}</p>`).join('')}
${s.list ? `<ul>${s.list.map((li) => `<li>${esc(li)}</li>`).join('')}</ul>` : ''}
${s.links ? `<ul>${s.links.map((l) => `<li><a href="${esc(l.href)}" rel="noopener">${esc(l.label)}</a></li>`).join('')}</ul>` : ''}`;
}

export function landingPage(base: Landing, seed: number): string {
  const l = localized(`landing:${base.slug}`, base);
  const exam = getExam(l.exam);
  const c = hubCopy(exam.id);
  const path = landingPath(base);
  let core: Problem[] = [];
  let practice = '';
  if (l.set) {
    const pair = practicePair({
      set: { exam: exam.id, difficulty: l.set.difficulty, style: l.set.style },
      seed,
      coreSeed: l.set.coreSeed,
      coreTitle: l.set.coreTitle,
      dailyTitle: l.set.dailyTitle,
    });
    core = pair.core;
    practice = `<section style="padding-top:24px" aria-labelledby="practice"><div class="wrap narrow">
${pair.html}
<p style="margin-top:28px"><a class="btn ghost" href="${lp(hubPath(exam.id))}">${esc(t('ex.mixed', { h1: c.h1 }))}</a></p>
</div></section>`;
  }
  const guide = `<section aria-labelledby="s1" style="padding-top:${l.guideFirst ? '24px' : '0'}"><div class="wrap narrow prose">
${l.sections.map(section).join('\n')}
</div></section>`;
  const featured = (l.topicIds ?? []).map(getTopic).filter((t): t is Topic => !!t);
  const topics = featured.length
    ? `<section aria-labelledby="by-topic" style="padding-top:0"><div class="wrap">
<h2 id="by-topic">${esc(t('ln.byTopic'))}</h2>
${topicLinks(featured, c.topicNoun)}
</div></section>`
    : '';
  const others = landingFor(exam.id).filter((o) => o.slug !== l.slug).map((o) => ({ path: landingPath(o), ...localized(`landing:${o.slug}`, o) }));
  const more = `<section aria-labelledby="more" style="padding-top:0"><div class="wrap">
<h2 id="more">${esc(t('ln.more', { exam: exam.name }))}</h2>
<div class="tlinks"><a class="tlink" href="${lp(hubPath(exam.id))}"><strong>${esc(c.h1)}</strong><span>${esc(t('ln.mixedCard'))}</span></a>${others
    .map((o) => `<a class="tlink" href="${lp(o.path)}"><strong>${esc(o.h1)}</strong><span>${esc(o.card)}</span></a>`)
    .join('')}</div>
</div></section>`;
  const body = `<div class="wrap">
<nav class="crumbs" aria-label="${esc(t('ex.crumbs'))}"><a href="${lp('/')}">CalmExam</a> / <a href="${lp(hubPath(exam.id))}">${esc(c.h1)}</a> / <span aria-current="page">${esc(l.crumb)}</span></nav>
<div class="pagehead narrow">
<h1>${esc(l.h1)}</h1><p class="lead">${esc(l.lead)}</p></div>
</div>
${l.guideFirst ? guide + practice : practice + guide}
${topics}
${more}
${faqSection(l.faqs, t('ln.faq', { crumb: l.crumb }))}
${ctaSection(path)}`;
  const jsonLd: unknown[] = [
    faqLd(l.faqs),
    breadcrumbLd([
      { name: 'CalmExam', path: '/' },
      { name: c.h1, path: hubPath(exam.id) },
      { name: l.crumb, path },
    ]),
  ];
  if (core.length && l.set) jsonLd.unshift(quizLd({ name: l.set.coreTitle, url: ORIGIN + lp(path), about: exam.name, level: c.level, problems: core }));
  if (l.guideFirst) {
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: l.h1,
      description: l.description,
      url: ORIGIN + lp(path),
      inLanguage: locale().lang,
      publisher: { '@type': 'Organization', name: 'CalmExam', url: ORIGIN },
    });
  }
  return page({ path, key: `landing:${base.slug}`, title: l.title, description: l.description, body, jsonLd, ogType: l.guideFirst ? 'article' : undefined });
}
