// The only JavaScript the site ships: a small inline script (no framework, no bundle).
// - waitlist forms: fetch JSON POST, inline success message (forms still work without JS)
// - practice problems: check answer in the browser, reveal verified answer/steps/pitfalls,
//   "Explain my mistake" -> POST /api/explain, "New set" -> GET /api/problems
// Markup produced by renderProblem() here must mirror problemHtml() in practice.ts.
import { LOCALES, isPublished, locale, t } from '../i18n';
import { jsonForScript } from './util';

const js = String.raw`
(function(){
var d=document,L="ABCD";
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function post(u,b){return fetch(u,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(b)}).then(function(r){return r.json().then(function(j){j._s=r.status;return j})})}
d.querySelectorAll("form[data-wl]").forEach(function(f){
  f.addEventListener("submit",function(e){
    e.preventDefault();
    var m=f.querySelector(".msg"),b=f.querySelector("button[type=submit]"),fd=new FormData(f),o={};
    fd.forEach(function(v,k){o[k]=String(v)});
    m.className="msg";m.textContent=T.joining;b.disabled=true;
    post("/api/waitlist",o).then(function(j){
      if(j.ok){m.className="msg ok";m.textContent=j.already?T.already:T.joined;f.reset()}
      else{m.className="msg err";m.textContent=j.error==="invalid_email"?T.invalid:T.wrong}
    }).catch(function(){m.className="msg err";m.textContent=T.network}).then(function(){b.disabled=false});
  });
});
function renderProblem(p,i,names){
  var h='<li class="problem" data-id="'+esc(p.id)+'" data-answer="'+p.answerIndex+'">'
  +'<p class="pmeta"><span>'+T.question.replace("{n}",i+1)+'</span><span aria-hidden="true">·</span><span>'+esc(names[p.topicId]||"")+'</span><span class="lvl">'+["",T.warm,T.core,T.stretch][p.difficulty]+'</span>'+(p.style==="frq"?'<span class="lvl">'+T.frq+'</span>':'')+'</p>'
  +'<p class="prompt">'+esc(p.prompt)+'</p><div class="choices" role="group" aria-label="'+T.choices.replace("{n}",i+1)+'">';
  p.choices.forEach(function(c,k){h+='<button type="button" class="choice" data-i="'+k+'" aria-pressed="false"><span class="l" aria-hidden="true">'+L[k]+'</span><span class="t">'+esc(c)+'</span></button>'});
  h+='</div><p class="fb" aria-live="polite"></p><details class="sol"><summary>'+T.show+'</summary>'
  +'<p class="verified"><b>'+T.verified+'</b> <span>'+L[p.answerIndex]+') '+esc(p.answer)+'</span></p><ol>';
  p.steps.forEach(function(s){h+='<li>'+esc(s)+'</li>'});
  h+='</ol>';
  if(p.pitfalls.length){h+='<div class="pit"><h3>'+T.pitfalls+'</h3><ul>';p.pitfalls.forEach(function(s){h+='<li>'+esc(s)+'</li>'});h+='</ul></div>'}
  return h+'</details><div class="explain" hidden><button type="button" class="btn ghost sm" data-explain>'+T.explain+'</button><div class="out" aria-live="polite"></div></div></li>';
}
function score(list){
  var s=list.closest("[data-practice]");if(!s)return;var el=s.querySelector(".score");if(!el)return;
  var all=list.querySelectorAll(".problem"),done=0,ok=0;
  all.forEach(function(p){if(p.dataset.done){done++;if(p.dataset.done==="1")ok++}});
  el.textContent=done?T.score.replace("{ok}",ok).replace("{n}",done):T.count.replace("{n}",all.length);
}
d.addEventListener("click",function(e){
  var t=e.target.closest?e.target.closest("button"):null;if(!t)return;
  if(t.hasAttribute("data-share")){
    var su=location.origin+t.dataset.url,st=t.dataset.text||"",sm=d.querySelector("[data-share-msg]");
    if(navigator.share){navigator.share({title:d.title,text:st,url:su}).catch(function(){});return}
    if(navigator.clipboard){navigator.clipboard.writeText(st+" "+su).then(function(){if(sm)sm.textContent=T.copied}).catch(function(){if(sm)sm.textContent=su})}
    else if(sm)sm.textContent=su;
    return;
  }
  var p=t.closest(".problem");
  if(t.classList.contains("choice")&&p&&!p.dataset.done){
    var i=+t.dataset.i,a=+p.dataset.answer,ok=i===a,bs=p.querySelectorAll(".choice");
    bs.forEach(function(b,k){b.disabled=true;if(k===a)b.classList.add("good");if(k===i){b.setAttribute("aria-pressed","true");if(!ok)b.classList.add("bad")}});
    p.dataset.done=ok?"1":"0";p.dataset.chosen=bs[i].querySelector(".t").textContent;
    var fb=p.querySelector(".fb");fb.className="fb "+(ok?"ok":"no");
    fb.textContent=ok?T.correct:T.wrongAns.replace("{l}",L[a]);
    p.querySelector("details.sol").open=true;
    if(!ok)p.querySelector(".explain").hidden=false;
    score(p.parentNode);return;
  }
  if(t.hasAttribute("data-explain")&&p){
    var out=p.querySelector(".explain .out");t.disabled=true;out.textContent=T.looking;
    post("/api/explain",{problemId:p.dataset.id,chosen:p.dataset.chosen||""}).then(function(j){
      if(!j.ok)throw 0;
      out.innerHTML=esc(j.explanation)+'<span class="src">'+(j.source==="ai"?T.srcAi:T.srcSteps)+'</span>';
    }).catch(function(){out.textContent=T.noExplain;t.disabled=false});
    return;
  }
  if(t.hasAttribute("data-newset")){
    var s=t.closest("[data-practice]"),list=s.querySelector(".problems"),q="exam="+encodeURIComponent(s.dataset.exam)+(s.dataset.topic?"&topic="+encodeURIComponent(s.dataset.topic):"")+(s.dataset.difficulty?"&difficulty="+encodeURIComponent(s.dataset.difficulty):"")+(s.dataset.style?"&style="+encodeURIComponent(s.dataset.style):"")+"&count="+s.dataset.count+"&seed="+Math.floor(Math.random()*1e9);
    var names={};try{names=JSON.parse(s.dataset.names||"{}")}catch(_){}
    t.disabled=true;
    fetch("/api/problems?"+q).then(function(r){return r.json()}).then(function(j){
      list.innerHTML=j.problems.map(function(p,i){return renderProblem(p,i,names)}).join("");score(list);
      var f=list.querySelector(".choice");if(f)f.focus();
    }).catch(function(){var el=s.querySelector(".score");if(el)el.textContent=T.noSet}).then(function(){t.disabled=false});
  }
});
var lb=d.querySelector("[data-langbar]");
if(lb&&B){try{
  if(localStorage.getItem("ce-lang-dismissed"))throw 0;
  var want=(navigator.languages||[navigator.language||""]).map(function(x){return String(x).toLowerCase()});
  function pick(l){var b=l.split("-")[0],r=null;B.items.forEach(function(it){var h=it.hl.toLowerCase();if(h===l){r=it}else if(!r&&h.split("-")[0]===b&&(l===b||h===b))r=it});if(!r)B.items.forEach(function(it){if(!r&&it.hl.toLowerCase().split("-")[0]===b)r=it});return r}
  var picks=want.map(pick).filter(Boolean);
  if(picks.length&&!picks.some(function(it){return it.code===B.cur})){
    var hit=picks[0],base=location.pathname;
    if(B.curPrefix&&(base==="/"+B.curPrefix||base.indexOf("/"+B.curPrefix+"/")===0))base=base.slice(B.curPrefix.length+1)||"/";
    var a=lb.querySelector("[data-langbar-link]");
    lb.querySelector("[data-langbar-text]").textContent=hit.text;a.textContent=hit.cta;
    a.href=(hit.prefix?"/"+hit.prefix+(base==="/"?"":base):base)+location.search;a.setAttribute("hreflang",hit.hl);
    lb.setAttribute("lang",hit.hl);lb.setAttribute("dir",hit.dir);lb.hidden=false;
    lb.querySelector("[data-langbar-close]").addEventListener("click",function(){lb.hidden=true;try{localStorage.setItem("ce-lang-dismissed","1")}catch(_){}});
  }
}catch(_){}}
})();
`;

const BODY = js.trim().replace(/\n\s*/g, '\n');

const cache = new Map<string, string>();

/** The inline script with the active locale's UI strings and the language-suggestion data prepended. */
export function clientJs(): string {
  const loc = locale();
  const offered = LOCALES.filter((l) => isPublished(l, 'home'));
  const key = `${loc.code}|${offered.map((l) => l.code).join()}`;
  const hit = cache.get(key);
  if (hit) return hit;
  const T = {
    joining: t('js.joining'), already: t('js.already'), joined: t('wl.joined'), invalid: t('js.invalid'), wrong: t('js.wrong'), network: t('js.network'),
    question: t('q.question'), warm: t('q.warm'), core: t('q.core'), stretch: t('q.stretch'), frq: t('q.frq'), choices: t('q.choices'),
    show: t('q.show'), verified: t('q.verified'), pitfalls: t('q.pitfalls'), explain: t('q.explain'),
    score: t('js.score'), count: t('js.count'), copied: t('js.copied'), correct: t('js.correct'), wrongAns: t('js.wrongAns'),
    looking: t('js.looking'), srcAi: t('js.srcAi'), srcSteps: t('js.srcSteps'), noExplain: t('js.noExplain'), noSet: t('js.noSet'),
  };
  const B = {
    cur: loc.code,
    curPrefix: loc.prefix,
    items: offered.map((l) => ({
      code: l.code,
      hl: l.hreflang,
      prefix: l.prefix,
      dir: l.dir,
      text: t('lang.suggest', { language: l.label }, l.code),
      cta: t('lang.switch', undefined, l.code),
    })),
  };
  const out = `var T=${jsonForScript(T)},B=${jsonForScript(B)};\n${BODY}`;
  cache.set(key, out);
  return out;
}
