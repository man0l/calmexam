import { EXAMS, generateSet, topicsFor } from '../../../src/engine';
import { hubCopy } from '../content';
import { MessageKey, locale, t } from '../i18n';
import { CONTACT, ORIGIN, appStoreUrl, hubPath, lp } from '../site';
import { Faq, badges, faqLd, faqSection, page, waitlistForm } from './layout';
import { practiceSection, quizLd } from './practice';
import { gallery, heroPhone } from './screens';
import { esc } from './util';

function homeFaqs(): Faq[] {
  return [1, 2, 3, 4, 5, 6].map((i) => ({ q: t(`home.faq${i}.q` as MessageKey), a: t(`home.faq${i}.a` as MessageKey) }));
}

export function homePage(seed: number, state?: 'joined' | 'error' | 'server'): string {
  const FAQS = homeFaqs();
  const problems = generateSet({ exam: 'sat', count: 3, seed });
  const hubCards = EXAMS.map((e) => {
    const c = hubCopy(e.id);
    return `<a class="card hubcard" href="${lp(hubPath(e.id))}"><span class="tag">${esc(t('home.tag', { region: e.region, n: topicsFor(e.id).length }))}</span>
<h3>${esc(c.h1)}</h3><p class="muted" style="margin:0">${esc(c.description.split('.')[0])}.</p><span class="go">${esc(t('home.go'))}</span></a>`;
  }).join('');

  const body = `<section class="hero" id="join" aria-labelledby="hero-h"><div class="wrap">
<div>
<h1 id="hero-h">${t('home.h1')}</h1>
<p class="lead">${esc(t('home.lead'))}</p>
${badges()}
${waitlistForm('hero', 'home-hero', state)}
</div>
${heroPhone('today', t('home.phone'))}
</div></section>

<section aria-labelledby="how-h"><div class="wrap">
<h2 id="how-h">${esc(t('home.how.h'))}</h2>
<div class="grid g3 steps3" style="margin-top:28px">
${[1, 2, 3].map((i) => `<div class="card"><h3>${esc(t(`home.how${i}.h` as MessageKey))}</h3><p class="muted" style="margin:0">${esc(t(`home.how${i}.p` as MessageKey))}</p></div>`).join('\n')}
</div>
</div></section>

<section class="band" aria-labelledby="screens-h"><div class="wrap">
<h2 id="screens-h">${esc(t('home.screens.h'))}</h2>
<p class="lead">${esc(t('home.screens.p'))}</p>
<div style="margin-top:36px">${gallery()}</div>
</div></section>

<section aria-labelledby="practice"><div class="wrap narrow">
${practiceSection({ exam: 'sat', problems, title: t('home.try.h'), intro: t('home.try.p', { href: lp(hubPath('sat')) }) })}
</div></section>

<section aria-labelledby="exams-h" style="padding-top:0"><div class="wrap">
<h2 id="exams-h">${esc(t('home.exams.h'))}</h2>
<p class="muted">${esc(t('home.exams.p'))}</p>
<div class="grid g3" style="margin-top:24px">${hubCards}</div>
</div></section>

<section aria-labelledby="vs-h" style="padding-top:0"><div class="wrap">
<h2 id="vs-h">${esc(t('home.vs.h'))}</h2>
<p class="lead">${esc(t('home.vs.p'))}</p>
<div class="vs" style="margin-top:28px">
<div class="card them"><h3>${esc(t('home.vs.them'))}</h3><ul>
${[1, 2, 3, 4].map((i) => `<li>${esc(t(`home.vs.t${i}` as MessageKey))}</li>`).join('\n')}</ul></div>
<div class="card us"><h3>CalmExam</h3><ul>
${[1, 2, 3, 4].map((i) => `<li>${esc(t(`home.vs.u${i}` as MessageKey))}</li>`).join('\n')}</ul></div>
</div>
</div></section>

${faqSection(FAQS)}

<section class="cta band" aria-labelledby="cta-h"><div class="wrap narrow">
<h2 id="cta-h">${esc(t('home.cta.h'))}</h2>
<p class="lead" style="margin:0 auto 28px">${esc(t('home.cta.p', { email: CONTACT }))}</p>
<div class="card" style="max-width:600px;margin:0 auto;color:var(--ink)">
${badges()}
${waitlistForm('cta', 'home-bottom')}
</div>
</div></section>`;

  return page({
    path: '/',
    key: 'home',
    title: t('home.title'),
    description: t('home.desc'),
    body,
    jsonLd: [
      { '@context': 'https://schema.org', '@type': 'Organization', name: 'CalmExam', url: ORIGIN, logo: ORIGIN + '/favicon.svg', email: CONTACT },
      { '@context': 'https://schema.org', '@type': 'WebSite', name: 'CalmExam', url: ORIGIN + (lp('/') === '/' ? '' : lp('/')), inLanguage: locale().lang },
      {
        '@context': 'https://schema.org',
        '@type': 'MobileApplication',
        name: 'CalmExam',
        operatingSystem: 'iOS',
        applicationCategory: 'EducationalApplication',
        installUrl: appStoreUrl(),
        url: ORIGIN + (lp('/') === '/' ? '' : lp('/')),
        inLanguage: locale().lang,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      },
      quizLd({ name: t('home.ld.quiz'), url: ORIGIN + lp('/'), about: 'SAT Math', level: 'High school', problems }),
      faqLd(FAQS),
    ],
  });
}
