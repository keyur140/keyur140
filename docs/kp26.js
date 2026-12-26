/* KP26 — quiet script: project index, detail pages, gentle reveal, PWA. */
const KP26_PROJECTS=[
['method','KP26 Method','Meta-science','The sealed method itself — blueprint and kp26kit package.','Can preregistration be made structurally impossible to game?'],
['early','EARLY-ACT KP26','Signals & society','Early warning for food-price shocks.','Can price shocks be flagged before they bite?'],
['mews','MEWS KP26','Signals & society','Migration early-warning signals.','Do migration signals warn before flows move?'],
['regional','Regional Opportunity Finder','Economics','Export opportunity, mapped by region.','Where should a region sell next?'],
['vidya','Vidya Open KP26','Education','Open lessons in 16 languages.','Can open lessons stay accurate across 16 languages?'],
['orchestra','KeyurTattva Orchestra','Creativity','AI music diversity, measured.','How diverse is AI-generated music, really?'],
['discovery','Discovery Horizon H50','AI for science','The measurable horizon of AI-assisted discovery.','How far ahead can discovery see?'],
['logic','Logic × AI KP26','Reasoning','Planted errors in arguments, caught or missed.','Do models catch errors planted in arguments?'],
['meaning','Meaning Translator KP26','Language','Vague words translated into testable meaning.','Can vague language be made precise?'],
['monoculture','Monoculture Alarm KP26','Systems','Model diversity, watched with sealed thresholds.','When does model monoculture become a risk?'],
['wake','Wake-up Engine KP26','Meta-science','Sleeping-beauty papers, predicted before they wake.','Can dormant papers be predicted in advance?'],
['replication','Replication Oracle KP26','Meta-science','Which psychology claims will replicate.','Can replication outcomes be predicted before results?'],
['ecg','AI-to-learner KP26','Clinical AI','ECG age and perceptual bias in learners.','Does an ECG-age number bias the person reading it?'],
['charter','Charter-Eval KP26','Governance','AI charters, evaluated against behaviour.','Do charters change measurable model behaviour?'],
['fs-ai','FS-AI-OPEN KP26','Transport AI','Driverless-safety claims, audited openly.','Are driverless claims calibrated to evidence?'],
['audit','AI AUDIT ACT KP26','Governance','Every audit tool measured against the EU AI Act.','Do audit tools measure what the Act requires?'],
['shrink','KP26 Shrink','Efficiency','Preservation-aware model compression for phones.','How far can a model shrink before it breaks?']];
(()=>{const $=(s,r=document)=>r.querySelector(s);
/* project rows wherever a container asks for them */
document.querySelectorAll('[data-projects]').forEach(box=>{const limit=box.dataset.projects==='all'?17:+box.dataset.projects||17;
 box.innerHTML=KP26_PROJECTS.slice(0,limit).map((p,i)=>'<a class="row" href="projects.html?project='+p[0]+'"><span class="n">'+String(i+1).padStart(2,'0')+'</span><span><h3>'+p[1]+'</h3><p>'+p[3]+'</p></span><span class="tag">'+p[2]+'</span></a>').join('')});
/* detail page */
const slug=new URLSearchParams(location.search).get('project');
const i=KP26_PROJECTS.findIndex(p=>p[0]===slug);const host=$('#project-detail');
if(host&&i>-1){const p=KP26_PROJECTS[i],prev=KP26_PROJECTS[(i+16)%17],next=KP26_PROJECTS[(i+1)%17];
 document.title=p[1]+' — KP26 Research Lab';
 host.innerHTML='<p class="eyebrow">Project '+(i+1)+' of 17 · '+p[2]+'</p><h1>'+p[1]+'</h1><p class="lead">'+p[3]+'</p>'
 +'<figure class="figure"><svg viewBox="0 0 720 240" role="img" aria-label="Prediction sealed before data, outcome measured after"><line x1="40" y1="200" x2="680" y2="200" stroke="#e6e1d6"/><line x1="40" y1="40" x2="40" y2="200" stroke="#e6e1d6"/><polyline points="40,180 160,150 280,158 400,104 520,116 640,58" fill="none" stroke="#c2610a" stroke-width="2.5"/><circle cx="280" cy="158" r="5" fill="#15171c"/><circle cx="640" cy="58" r="5" fill="#c2610a"/><text x="252" y="138" font-family="ui-monospace,monospace" font-size="12" fill="#6b6f78">SEALED</text><text x="596" y="40" font-family="ui-monospace,monospace" font-size="12" fill="#c2610a">OUTCOME</text></svg><figcaption>Prediction sealed first. Outcome measured after. The gap is the result.</figcaption></figure>'
 +'<div class="detail-meta"><div><span>The question</span>'+p[4]+'</div><div><span>Method</span>Preregistered · SHA-256 sealed · OSF registered</div><div><span>Verdict rule</span>Hit, miss or null — reported with equal prominence</div><div><span>Lab record</span>17 projects · 17 OSF · 5 results · 7 papers · 43 ORCID works</div></div>'
 +'<p class="lead">Like every KP26 project, the hypothesis, endpoint and analysis for '+p[1]+' were frozen before data collection. Nothing was tuned after seeing the outcome — that is the whole point.</p>'
 +'<div class="pager"><a href="projects.html?project='+prev[0]+'">← '+prev[1]+'</a><a href="projects.html">All 17 projects</a><a href="projects.html?project='+next[0]+'">'+next[1]+' →</a></div>';
 const list=$('#project-list');if(list)list.style.display='none'}
/* gentle reveal */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
/* PWA */
if('serviceWorker' in navigator)addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
})();


/* Motion: staggered reveal, SVG line draw, subtle parallax, floating ambience. */
(()=>{
const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll('.reveal').forEach(el=>{const sib=[...el.parentElement.children].filter(c=>c.classList&&c.classList.contains('reveal'));el.style.setProperty('--d',Math.min(Math.max(sib.indexOf(el),0),5)*70+'ms')});
if(rm)return;
const amb=document.createElement('div');amb.className='ambient';amb.setAttribute('aria-hidden','true');
[[8,12,340],[82,8,280],[68,62,420],[14,78,300],[46,38,220]].forEach((o,i)=>{const el=document.createElement('i');el.style.cssText='left:'+o[0]+'%;top:'+o[1]+'%;width:'+o[2]+'px;height:'+o[2]+'px;animation-delay:'+(-i*4)+'s';amb.appendChild(el)});
for(let i=0;i<22;i++){const d=document.createElement('b');d.style.cssText='left:'+((i*47)%100)+'%;top:'+((i*31)%100)+'%;animation-delay:'+(-i*1.7)+'s;animation-duration:'+(14+(i%5)*4)+'s';amb.appendChild(d)}
document.body.prepend(amb);
const svgs=document.querySelectorAll('main svg');
svgs.forEach(svg=>{let i=0;svg.querySelectorAll('polyline,path,line,circle').forEach(s=>{try{const L=s.getTotalLength();if(!L)return;s.classList.add('draw');s.style.setProperty('--len',L);s.style.setProperty('--d',(i++*140)+'ms')}catch(e){}})});
const io2=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io2.unobserve(e.target)}}),{threshold:.25});
svgs.forEach(s=>io2.observe(s));
const px=[...document.querySelectorAll('.seal,.figure svg')];
px.forEach(el=>el.dataset.parallax='');
let ticking=false;
const update=()=>{ticking=false;const mid=innerHeight/2;px.forEach(el=>{const r=el.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;const off=Math.max(-10,Math.min(10,(mid-(r.top+r.height/2))*.035));el.style.setProperty('--py',off.toFixed(1)+'px')})};
addEventListener('scroll',()=>{if(!ticking){ticking=true;requestAnimationFrame(update)}},{passive:true});
update();
})();


/* Deep project details: full facts from BENCHMARKS.md and the lab record. */
(()=>{const host=document.querySelector('#project-detail');if(!host)return;const slug=new URLSearchParams(location.search).get('project');const i=KP26_PROJECTS.findIndex(p=>p[0]===slug);if(i<0)return;const p=KP26_PROJECTS[i];
const D={
method:["Published","Method paper and kp26kit package published; the method runs across 17 OSF registrations.","Freeze the question, hypothesis, endpoint and analysis before outcomes are seen; seal the design with a SHA-256 hash; timestamp it on OSF; then report the verdict exactly as it lands — hit, miss or null.","Sealing stops post-hoc tuning. It cannot rescue a weak question, poor data or a badly chosen endpoint.","Apply the same discipline to every project in the portfolio and invite external replication."],
early:["Design locked · 100% design · 0% result","The only project whose design is fully locked: 20 country–commodity pairs, WFP food-price data and three pre-committed alert rules.","Watch staple food prices across the 20 pairs and raise an early warning only when one of the three frozen rules fires — before a price shock lands, not after.","No result yet. A rule that fires too often creates false alarms; one that fires too late is useless. Both failure modes count.","Run the frozen rules over the outcome window and publish the verdict, hit or miss."],
mews:["Registration in progress · 80% design · 0% result","Migration Early Warning System: registration is under way and no outcome data has been used.","Test whether migration signals move early enough to warn before flows themselves change, using signals and thresholds fixed in the registration.","Migration data arrive late and are politically sensitive; a signal can be real yet arrive too late to act on.","Complete the registration before any outcome access, then score the warnings against what actually moved."],
regional:["Design · 90% design · 0% result","Regional Opportunity Finder: export opportunity mapped by region, design nearly complete.","Rank region–product export opportunities with a scoring rule fixed in advance, so the map is a prediction rather than a story told afterwards.","Opportunity is not demand, and demand is not local capacity to supply. The ranking must survive contact with later trade data.","Lock the scoring rule, then validate the ranking against subsequent exports."],
vidya:["Design · 90% design · 0% result","Vidya Open: open lessons in 16 languages, design nearly complete.","Publish the same lesson across 16 languages and check accuracy language by language against a frozen rubric, not by fluency alone.","A fluent translation can still be wrong, and a correct one can still miss local context. Both are measured separately.","Freeze the accuracy rubric and test every language against it."],
orchestra:["Design · 70% design · 0% result","KeyurTattva Orchestra: AI music diversity, measured rather than asserted.","Generate music under fixed conditions and measure how diverse the output really is, using diversity metrics chosen before listening to results.","Diversity metrics are proxies. A high score is not the same as good music, and the project does not claim it is.","Lock the corpus and the metrics, then measure."],
discovery:["Design · 60% design · 0% result","Discovery Horizon H50: the measurable horizon of AI-assisted discovery.","Define, in advance, how far ahead AI-assisted discovery can reliably see, then test that horizon against outcomes as they arrive.","The horizon depends on how discovery is defined; the definition is therefore frozen before any scoring.","Lock the horizon definition and endpoint, then start the clock."],
logic:["Design · 80% design · 0% result","Logic × AI: planted errors in arguments, caught or missed.","Insert known errors into arguments and measure whether models catch them, miss them, or invent errors that are not there.","Planted errors are cleaner than natural ones, so catch rates here are an upper bound on real-world performance.","Freeze the argument set and scoring, then run the models."],
meaning:["Design · 70% design · 0% result","Meaning Translator: vague words translated into testable meaning.","Turn vague claims into precise, testable statements and check whether independent readers agree on the translation.","Precision can strip nuance. The test is whether the precise version still says what the vague one meant.","Freeze the translation rules and agreement test."],
monoculture:["Design · 70% design · 0% result","Monoculture Alarm: model diversity watched with sealed thresholds.","Monitor how similar models are becoming and raise an alarm only when diversity crosses a threshold sealed in advance.","The alarm is only as good as the diversity measure behind it; that measure is fixed before monitoring begins.","Seal the thresholds, then watch."],
wake:["Design · 70% design · 0% result","Wake-up Engine: sleeping-beauty papers predicted before they wake.","Identify dormant papers and seal predictions about which will suddenly be cited, before any of them wake.","Awakenings are rare, so base rates are brutal: most predictions will miss, and the misses are reported.","Seal the prediction list and wait for the outcome window."],
replication:["Design · 80% design · 0% result","Replication Oracle: which psychology claims will replicate, predicted in advance.","Seal a prediction for each claim before its replication outcome is known, then score every prediction, right or wrong.","Past replication attempts are a biased sample; the oracle is scored only on predictions sealed before outcomes.","Seal the predictions, then score them as outcomes land."],
ecg:["Design · 60% design · 0% result · ethics-gated","AI-to-learner: ECG age and perceptual bias in learners. No human data is collected before ethics approval.","Test whether showing a learner an ECG-age number biases how they perceive their own learning, under an ethics-approved protocol.","This is human-subject research: consent, ethics approval and learner welfare come before any measurement.","Secure ethics approval first; only then lock the protocol and recruit."],
charter:["Design · 80% design · 0% result","Charter-Eval: AI charters evaluated against behaviour, not intentions.","Compare model behaviour with and without a charter, using behavioural measures fixed before the comparison runs.","Behavioural tests are proxies for charter compliance, not proof of it; the gap is stated, not hidden.","Freeze the evaluation, then measure behaviour against it."],
"fs-ai":["Design · 70% design · 0% result","FS-AI-OPEN: driverless-safety claims audited openly.","Collect public driverless-safety claims and audit each against the evidence offered for it, using criteria fixed in advance.","Public claims are an incomplete record; the audit judges calibration to evidence, not the underlying technology.","Lock the claim set and audit criteria, then publish the audit."],
audit:["Design · 80% design · 0% result","AI AUDIT ACT: every audit tool measured against the EU AI Act.","Map what each audit tool actually checks against what the EU AI Act requires, and publish the gaps.","The Act is still being interpreted; the mapping is dated and versioned so changes are visible.","Freeze the requirement mapping, then score the tools against it."],
shrink:["Design · 50% design · 0% result","KP26 Shrink: preservation-aware model compression for phones.","Compress a model for phone hardware while measuring exactly what capability is preserved — and where it breaks.","Preserved benchmark scores are not preserved usefulness; both are measured, and the break point is the finding.","Lock the model, task set and size budget, then compress." ]};
const d=D[slug];if(!d)return;const prev=KP26_PROJECTS[(i+16)%17],next=KP26_PROJECTS[(i+1)%17];
host.innerHTML='<p class="eyebrow">Project '+(i+1)+' of 17 · '+p[2]+'</p><h1>'+p[1]+'</h1><p class="lead">'+p[3]+'</p>'
+'<figure class="figure"><svg viewBox="0 0 720 240" role="img" aria-label="Prediction sealed before outcome"><line x1="40" y1="200" x2="680" y2="200" stroke="#e5e5e0"/><polyline points="40,190 180,150 320,160 460,90 600,70 680,40" fill="none" stroke="#c2610a" stroke-width="2.5"/><circle cx="460" cy="90" r="5" fill="#c2610a"/><text x="460" y="64" text-anchor="middle" font-size="13" fill="#6e6e73">sealed</text><text x="640" y="64" text-anchor="middle" font-size="13" fill="#6e6e73">outcome</text></svg><figcaption>Prediction sealed before outcome. The verdict is reported either way.</figcaption></figure>'
+'<div class="detail-meta"><div><span>The question</span>'+p[4]+'</div><div><span>Status</span>'+d[0]+'</div><div><span>Method</span>Preregistered · SHA-256 sealed · OSF timestamped</div><div><span>Lab record</span>17 OSF registrations · 5 results · 7 papers · 43 ORCID works</div></div>'
+'<h2>Evidence so far</h2><p>'+d[1]+'</p><h2>How it works</h2><p>'+d[2]+'</p><h2>Honest limit</h2><p>'+d[3]+'</p><h2>What happens next</h2><p>'+d[4]+'</p>'
+'<p>Nothing was tuned after seeing outcomes. Facts on this page come from the public lab record: <a href="https://github.com/keyur140/keyur140/blob/main/BENCHMARKS.md">BENCHMARKS.md</a>, <a href="https://osf.io/search/?q=KP26">OSF registrations</a> and <a href="https://github.com/keyur140/keyur140">the GitHub record</a>.</p>'
+'<div class="pager"><a href="projects.html?project='+prev[0]+'">← '+prev[1]+'</a><a href="projects.html">All projects</a><a href="projects.html?project='+next[0]+'">'+next[1]+' →</a></div>';
const svg=host.querySelector('svg');if(svg&&!matchMedia('(prefers-reduced-motion: reduce)').matches){let n=0;svg.querySelectorAll('polyline,line,circle').forEach(s=>{try{const L=s.getTotalLength();s.classList.add('draw');s.style.setProperty('--len',L);s.style.setProperty('--d',(n++*140)+'ms')}catch(e){}});requestAnimationFrame(()=>svg.classList.add('in'))}
})();


/* Drifting science symbols in the ambient layer. */
(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const amb=document.querySelector('.ambient');if(!amb)return;[['Σ',6,18,30],['π',88,22,26],['Δ',14,64,24],['λ',80,72,28],['∞',62,12,30],['φ',34,84,24],['√',92,52,22],['θ',44,30,20]].forEach((s,i)=>{const el=document.createElement('span');el.textContent=s[0];el.style.cssText='left:'+s[1]+'%;top:'+s[2]+'%;font-size:'+s[3]+'px;animation-delay:'+(-i*2.3)+'s;animation-duration:'+(14+i*2)+'s';amb.appendChild(el)})})();


/* CS/AI computational research doodles: 3D floating, subtle. */
(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const amb=document.querySelector('.ambient');if(!amb)return;const S='fill="none" stroke="currentColor" stroke-width="1.6"';
const D=[
['<svg viewBox="0 0 120 90" '+S+'><path d="M18 20 L58 14 L100 30 M18 20 L58 45 L100 30 M18 45 L58 14 M18 45 L58 45 L100 62 M18 70 L58 45 M18 70 L58 76 L100 62 M58 14 L100 62" opacity=".55"/><circle cx="18" cy="20" r="6"/><circle cx="18" cy="45" r="6"/><circle cx="18" cy="70" r="6"/><circle cx="58" cy="14" r="7"/><circle cx="58" cy="45" r="7"/><circle cx="58" cy="76" r="7"/><circle cx="100" cy="30" r="6"/><circle cx="100" cy="62" r="6"/></svg>',3,15,118],
['<svg viewBox="0 0 90 90" '+S+'><rect x="24" y="24" width="42" height="42" rx="7"/><rect x="36" y="36" width="18" height="18" rx="3"/><path d="M34 24 V10 M45 24 V10 M56 24 V10 M34 66 V80 M45 66 V80 M56 66 V80 M24 34 H10 M24 45 H10 M24 56 H10 M66 34 H80 M66 45 H80 M66 56 H80"/></svg>',85,13,84],
['<svg viewBox="0 0 110 80" '+S+'><path d="M8 14 H52 V42 H92 M8 66 H34 V42 M66 66 V26 H102" opacity=".7"/><circle cx="8" cy="14" r="4"/><circle cx="92" cy="42" r="4"/><circle cx="8" cy="66" r="4"/><circle cx="102" cy="26" r="4"/><circle cx="52" cy="42" r="3"/></svg>',86,57,104],
['<svg viewBox="0 0 90 90" '+S+'><path d="M24 30 L58 16 L76 34 L42 48 Z M24 30 V62 L42 76 V48 M42 76 L76 62 V34 M24 62 L58 48"/></svg>',4,57,82],
['<svg viewBox="0 0 110 80" '+S+'><path d="M12 8 V68 H102" opacity=".6"/><path d="M16 14 C42 18 52 52 96 62"/><circle cx="34" cy="26" r="3"/><circle cx="58" cy="48" r="3"/><circle cx="84" cy="59" r="3"/></svg>',76,83,102],
['<svg viewBox="0 0 80 90" '+S+'><ellipse cx="40" cy="18" rx="28" ry="11"/><path d="M12 18 V70 C12 82 68 82 68 70 V18 M12 44 C12 56 68 56 68 44"/></svg>',7,83,66],
['&lt;/&gt;',91,35,30],['{ AI }',1,37,24],['0101',63,7,17],['λx.f x',30,91,18]];
D.forEach((d,i)=>{const el=document.createElement('div');el.className='doodle';el.innerHTML=d[0];el.style.cssText='left:'+d[1]+'%;top:'+d[2]+'%;width:'+d[3]+'px;font-size:'+d[3]+'px;animation-delay:'+(-i*2.6)+'s;animation-duration:'+(16+i*2.2)+'s';amb.appendChild(el)})})();


/* Hello, KP26 World: the method in one tiny example, home page only. */
(()=>{if(!/(\/|index\.html)$/.test(location.pathname))return;const main=document.querySelector('main');if(!main||document.querySelector('.hello'))return;const s=document.createElement('section');s.className='hello reveal';s.innerHTML='<div class="wrap"><p class="eyebrow">Example</p><h2>Hello, KP26 World</h2><p class="lead">Every field starts with hello world. KP26 starts by sealing the prediction before the world answers.</p>'
+'<pre><span class="c"># 1 · say it before you see it</span>\n<span class="k">hypothesis</span> = <span class="s">"Hello, KP26 World"</span>\n<span class="k">endpoint</span>   = <span class="s">"the world replies, or it does not"</span>\n\n<span class="c"># 2 · seal it</span>\nseal = sha256(hypothesis + endpoint)  <span class="c"># timestamped on OSF</span>\n\n<span class="c"># 3 · run it, then report exactly what happened</span>\nverdict = run()  <span class="c"># hit · miss · null — all three publish</span>\nprint(<span class="s">"Hello, KP26 World →"</span>, verdict)</pre>'
+'<div class="detail-meta"><div><span>Say it first</span>Hypothesis and endpoint frozen before outcomes</div><div><span>Seal it</span>SHA-256 hash, OSF timestamp</div><div><span>Run it</span>No tuning after seeing results</div><div><span>Report it</span>Hit, miss or null — published either way</div></div>'
+'<p><a class="btn" href="method.html">Read the method</a> <a class="btn ghost" href="projects.html">See it applied to 17 projects</a></p></div>';
const secs=main.querySelectorAll(':scope > section');if(secs.length>1)main.insertBefore(s,secs[secs.length-1]);else main.appendChild(s);
new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');o.disconnect()}}),{threshold:.12}).observe(s)})();


/* Big words: heading words rise in 3D, one by one. */
(()=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;document.querySelectorAll('h1').forEach(h=>{if(h.children.length)return;h.innerHTML=h.textContent.trim().split(/\s+/).map((w,i)=>'<span class="w" style="--i:'+i+'">'+w+'</span>').join(' ')})})();


/* Creative layer: pointer parallax + scroll progress. */
(()=>{const bar=document.createElement('div');bar.className='progress';bar.setAttribute('aria-hidden','true');document.body.appendChild(bar);
const onScroll=()=>{const h=document.documentElement;const max=h.scrollHeight-innerHeight;h.style.setProperty('--scroll',max>0?Math.min(1,scrollY/max):0)};
addEventListener('scroll',onScroll,{passive:true});onScroll();
if(matchMedia('(prefers-reduced-motion: reduce)').matches||!matchMedia('(pointer: fine)').matches)return;
addEventListener('pointermove',e=>{const h=document.documentElement;h.style.setProperty('--mx',(e.clientX/innerWidth-.5)*2);h.style.setProperty('--my',(e.clientY/innerHeight-.5)*2)},{passive:true})})();


/* Book corrected: every project linked, every public repo named and linked, facts from the repos. */
(()=>{const R={
method:['kp26-method','The KP26 Method itself — blueprint and kp26kit package. Published.'],
early:['early-act-kp26','Design locked: 20 country–commodity pairs, WFP food prices, three pre-committed alert rules. 100% design, 0% result.'],
mews:['MEWS','Migration Early Warning System. Registration in progress: 80% design, 0% result.'],
regional:['regional-opportunity-finder-kp26','Export opportunity mapped by region. 90% design, 0% result.'],
vidya:['Vidya-Open','Free, open, accessible lessons in English and 16 more languages, with zero tracking. 90% design, 0% result.'],
orchestra:['keyurtattva-orchestra','AI music diversity, measured. 70% design, 0% result.'],
discovery:['discovery-horizon','Discovery Horizon H50: the measurable horizon of AI-assisted discovery. 60% design, 0% result.'],
logic:['logic-x-ai','Reasoning amplifies knowledge-gains in 28 open-weight models; planted errors in arguments, caught or missed. 80% design, 0% result.'],
meaning:['meaning-translator','Vague words translated into testable meaning. 70% design, 0% result.'],
monoculture:['monoculture-alarm','Model diversity watched with sealed thresholds. 70% design, 0% result.'],
wake:['wakeup-engine','Sleeping-beauty papers predicted before they wake. 70% design, 0% result.'],
replication:['Replication-Oracle','Which psychology claims will replicate, predicted in advance. 80% design, 0% result.'],
ecg:['ai-to-learner-ecg-age','ECG age and perceptual bias in learners. Ethics-gated: 60% design, 0% result, no human data before approval.'],
charter:['Charter-Eval','AI charters evaluated against behaviour. 80% design, 0% result.'],
'fs-ai':['FS-AI-OPEN','Open driverless software for IMechE Formula Student AI (ADS-DV). 70% design, 0% result.'],
audit:['AI-Audit-Early-Act-Kp26','LLM pipeline auditing ML systems against the EU AI Act and UK law. 80% design, 0% result.'],
shrink:['kp26-shrink','Adaptive storage and reconstruction for neural networks. 50% design, 0% result.']};
const row=(name,href,repo,fact)=>'<div class="repo-row"><a href="'+href+'"><strong>'+name+'</strong></a> · <a class="repo" href="https://github.com/keyur140/'+repo+'">keyur140/'+repo+'</a><small>'+fact+'</small></div>';
const book=document.querySelector('#book-projects');
if(book){book.innerHTML=KP26_PROJECTS.map(p=>row(p[1],'projects.html?project='+p[0],R[p[0]][0],R[p[0]][1])).join('')
+row('KP26 Research Lab — profile and this site','index.html','keyur140','The lab record: this site, BENCHMARKS.md, 17 OSF registrations, 5 results, 7 papers, 43 ORCID works. 18 public repositories in total; private repositories are not listed.')}
const detail=document.querySelector('#project-detail');const slug=new URLSearchParams(location.search).get('project');
if(detail&&R[slug]&&!detail.querySelector('.repo')){const meta=detail.querySelector('.detail-meta');if(meta)meta.insertAdjacentHTML('beforeend','<div><span>Repository</span><a class="repo" href="https://github.com/keyur140/'+R[slug][0]+'">keyur140/'+R[slug][0]+'</a></div>')}
})();


/* Each project: live GitHub Pages where it exists, repo, docs, wiki, OSF. Facts corrected from repos. */
(()=>{const L={
method:['kp26-method',null,'https://osf.io/xte3m/'],early:['early-act-kp26','https://keyur140.github.io/early-act-kp26/',null],mews:['MEWS','https://keyur140.github.io/MEWS/',null],regional:['regional-opportunity-finder-kp26','https://keyur140.github.io/regional-opportunity-finder-kp26/',null],vidya:['Vidya-Open','https://keyur140.github.io/Vidya-Open/',null],orchestra:['keyurtattva-orchestra',null,'https://doi.org/10.17605/OSF.IO/AMBGF'],discovery:['discovery-horizon','https://keyur140.github.io/discovery-horizon/',null],logic:['logic-x-ai',null,'https://doi.org/10.17605/OSF.IO/6H89J'],meaning:['meaning-translator',null,'https://doi.org/10.17605/OSF.IO/839BN'],monoculture:['monoculture-alarm',null,'https://osf.io/wvuc7/'],wake:['wakeup-engine',null,'https://doi.org/10.17605/OSF.IO/H948R'],replication:['Replication-Oracle','https://keyur140.github.io/Replication-Oracle/',null],ecg:['ai-to-learner-ecg-age','https://keyur140.github.io/ai-to-learner-ecg-age/',null],charter:['Charter-Eval',null,'https://osf.io/2thbc/'], 'fs-ai':['FS-AI-OPEN',null,null],audit:['AI-Audit-Early-Act-Kp26','https://keyur140.github.io/AI-Audit-Early-Act-Kp26/',null],shrink:['kp26-shrink','https://keyur140.github.io/kp26-shrink/',null]};
const links=slug=>{const[repo,live,osf]=L[slug];return (live?'<a href="'+live+'">Live site ↗</a> · ':'')+'<a href="https://github.com/keyur140/'+repo+'">Repo ↗</a> · <a href="https://github.com/keyur140/'+repo+'/blob/main/README.md">Docs ↗</a> · <a href="https://github.com/keyur140/'+repo+'/wiki">Wiki ↗</a>'+(osf?' · <a href="'+osf+'">OSF ↗</a>':'')};
const detail=document.querySelector('#project-detail');const slug=new URLSearchParams(location.search).get('project');
if(detail&&L[slug]&&!detail.querySelector('.project-links')){const pager=detail.querySelector('.pager');const div=document.createElement('div');div.className='detail-meta project-links';div.innerHTML='<div><span>Live · Repo · Docs · Wiki</span>'+links(slug)+'</div>';if(pager)pager.before(div);else detail.appendChild(div)}
document.querySelectorAll('#book-projects .repo-row').forEach((el,i)=>{const p=KP26_PROJECTS[i];if(p&&L[p[0]])el.insertAdjacentHTML('beforeend','<small>'+links(p[0])+'</small>')});
const fixes=[['Open lessons in 16 languages.','Free, open lessons in English and 16 more languages, zero tracking.'],['Can open lessons stay accurate across 16 languages?','Can open lessons stay accurate in English and 16 more languages?'],['Driverless-safety claims, audited openly.','Open driverless software for IMechE Formula Student AI (ADS-DV).'],['Are driverless claims calibrated to evidence?','Can student driverless software be built openly, end to end?'],['Preservation-aware model compression for phones.','Adaptive storage and reconstruction for neural networks.'],['How far can a model shrink before it breaks?','How far can a network shrink before reconstruction breaks?'],['Every audit tool measured against the EU AI Act.','ML systems audited against the EU AI Act and UK law.'],['Do audit tools measure what the Act requires?','Do audit tools measure what the Act and UK law require?'],['Planted errors in arguments, caught or missed.','Reasoning amplifies knowledge-gains in 28 open-weight models; planted errors, caught or missed.']];
const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=walker.nextNode()){fixes.forEach(f=>{if(n.nodeValue.includes(f[0]))n.nodeValue=n.nodeValue.split(f[0]).join(f[1])})}
})();


/* Book fix: correct container (#projects .rows), all 17 projects + profile repo, linked with facts. */
(()=>{if(!/book\.html$/.test(location.pathname))return;const box=document.querySelector('#projects .rows');if(!box)return;
const D=[['kp26-method',null,'https://osf.io/xte3m/','The KP26 Method itself — blueprint and kp26kit package. Published.'],['early-act-kp26','https://keyur140.github.io/early-act-kp26/',null,'Design locked: 20 country–commodity pairs, WFP food prices, three pre-committed alert rules. 100% design, 0% result.'],['MEWS','https://keyur140.github.io/MEWS/',null,'Migration Early Warning System. Registration in progress: 80% design, 0% result.'],['regional-opportunity-finder-kp26','https://keyur140.github.io/regional-opportunity-finder-kp26/',null,'Export opportunity mapped by region. 90% design, 0% result.'],['Vidya-Open','https://keyur140.github.io/Vidya-Open/',null,'Free, open lessons in English and 16 more languages, zero tracking. 90% design, 0% result.'],['keyurtattva-orchestra',null,'https://doi.org/10.17605/OSF.IO/AMBGF','AI music diversity, measured. 70% design, 0% result.'],['discovery-horizon','https://keyur140.github.io/discovery-horizon/',null,'Discovery Horizon H50. 60% design, 0% result.'],['logic-x-ai',null,'https://doi.org/10.17605/OSF.IO/6H89J','Reasoning amplifies knowledge-gains in 28 open-weight models. 80% design, 0% result.'],['meaning-translator',null,'https://doi.org/10.17605/OSF.IO/839BN','Vague words translated into testable meaning. 70% design, 0% result.'],['monoculture-alarm',null,'https://osf.io/wvuc7/','Model diversity watched with sealed thresholds. 70% design, 0% result.'],['wakeup-engine',null,'https://doi.org/10.17605/OSF.IO/H948R','Sleeping-beauty papers predicted before they wake. 70% design, 0% result.'],['Replication-Oracle','https://keyur140.github.io/Replication-Oracle/',null,'Which psychology claims will replicate. 80% design, 0% result.'],['ai-to-learner-ecg-age','https://keyur140.github.io/ai-to-learner-ecg-age/',null,'ECG age and perceptual bias in learners. Ethics-gated: 60% design, 0% result.'],['Charter-Eval',null,'https://osf.io/2thbc/','AI charters evaluated against behaviour. 80% design, 0% result.'],['FS-AI-OPEN',null,null,'Open driverless software for IMechE Formula Student AI (ADS-DV). 70% design, 0% result.'],['AI-Audit-Early-Act-Kp26','https://keyur140.github.io/AI-Audit-Early-Act-Kp26/',null,'ML systems audited against the EU AI Act and UK law. 80% design, 0% result.'],['kp26-shrink','https://keyur140.github.io/kp26-shrink/',null,'Adaptive storage and reconstruction for neural networks. 50% design, 0% result.']];
const links=d=>(d[1]?'<a href="'+d[1]+'">Live site ↗</a> · ':'')+'<a href="https://github.com/keyur140/'+d[0]+'">Repo ↗</a> · <a href="https://github.com/keyur140/'+d[0]+'/blob/main/README.md">Docs ↗</a> · <a href="https://github.com/keyur140/'+d[0]+'/wiki">Wiki ↗</a>'+(d[2]?' · <a href="'+d[2]+'">OSF ↗</a>':'');
box.innerHTML=KP26_PROJECTS.map((p,i)=>'<div class="repo-row"><a href="projects.html?project='+p[0]+'"><strong>'+p[1]+'</strong></a> · <a class="repo" href="https://github.com/keyur140/'+D[i][0]+'">keyur140/'+D[i][0]+'</a><small>'+D[i][3]+'</small><small>'+links(D[i])+'</small></div>').join('')
+'<div class="repo-row"><a href="index.html"><strong>KP26 Research Lab — profile and this site</strong></a> · <a class="repo" href="https://github.com/keyur140/keyur140">keyur140/keyur140</a><small>The lab record: this site, BENCHMARKS.md, 17 OSF registrations, 5 results, 7 papers, 43 ORCID works. 18 public repositories in total; private repositories are not listed.</small><small><a href="https://keyur140.github.io/keyur140/">Live site ↗</a> · <a href="https://github.com/keyur140/keyur140">Repo ↗</a> · <a href="https://github.com/keyur140/keyur140/blob/main/README.md">Docs ↗</a> · <a href="https://github.com/keyur140/keyur140/wiki">Wiki ↗</a></small></div>'})();


/* Remaining fact wording, corrected from the repositories. */
(()=>{const fixes=[['Vidya Open: open lessons in 16 languages','Vidya Open: free, open lessons in English and 16 more languages, zero tracking'],['Publish the same lesson across 16 languages','Publish the same lesson in English and 16 more languages'],['FS-AI-OPEN: driverless-safety claims audited openly.','FS-AI-OPEN: open driverless software for IMechE Formula Student AI (ADS-DV).'],['Collect public driverless-safety claims and audit each against the evidence offered for it, using criteria fixed in advance.','Build the driverless software openly, end to end, with design decisions recorded before testing.'],['Public claims are an incomplete record; the audit judges calibration to evidence, not the underlying technology.','Student hardware and track time limit testing; limits are stated, not hidden.'],['Lock the claim set and audit criteria, then publish the audit.','Lock the design, then test and publish what happened.'],['KP26 Shrink: preservation-aware model compression for phones.','KP26 Shrink: adaptive storage and reconstruction for neural networks.'],['Compress a model for phone hardware while measuring exactly what capability is preserved — and where it breaks.','Store a network adaptively and reconstruct it, measuring exactly what capability is preserved — and where it breaks.'],['AI AUDIT ACT: every audit tool measured against the EU AI Act.','AI AUDIT ACT: ML systems audited against the EU AI Act and UK law.'],['Map what each audit tool actually checks against what the EU AI Act requires, and publish the gaps.','Map what each audit actually checks against what the EU AI Act and UK law require, and publish the gaps.']];
const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode())fixes.forEach(f=>{if(n.nodeValue.includes(f[0]))n.nodeValue=n.nodeValue.split(f[0]).join(f[1])})})();


/* Shrink fact corrected: verifiable adaptive preservation storage and reconstruction engine — not neural networks. */
(()=>{const fixes=[['Adaptive storage and reconstruction for neural networks.','Verifiable adaptive preservation storage and reconstruction engine.'],['KP26 Shrink: adaptive storage and reconstruction for neural networks.','KP26 Shrink: a verifiable adaptive preservation storage and reconstruction engine.'],['Preservation-aware model compression for phones.','Verifiable adaptive preservation storage and reconstruction engine.'],['How far can a model shrink before it breaks?','How far can storage shrink while reconstruction stays verifiable?'],['How far can a network shrink before reconstruction breaks?','How far can storage shrink while reconstruction stays verifiable?'],['Store a network adaptively and reconstruct it, measuring exactly what capability is preserved — and where it breaks.','Store data adaptively with preservation guarantees, then reconstruct it verifiably — measuring exactly what is preserved and where it breaks.'],['Preserved benchmark scores are not preserved usefulness; both are measured, and the break point is the finding.','Preservation must be verifiable, not asserted; the break point is the finding.'],['Lock the model, task set and size budget, then compress.','Lock the data set, preservation rule and size budget, then shrink and verify reconstruction.']];
const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode())fixes.forEach(f=>{if(n.nodeValue.includes(f[0]))n.nodeValue=n.nodeValue.split(f[0]).join(f[1])})})();


/* Research lab only: no brand wording anywhere visible. */
(()=>{const fixes=[['02 · Brand','02 · Research lab'],['Brand, method, platform and record','Research lab, method, platform and record'],['Brand','Research lab'],['brand','research lab']];
const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode())fixes.forEach(f=>{if(n.nodeValue.includes(f[0]))n.nodeValue=n.nodeValue.split(f[0]).join(f[1])});
document.querySelectorAll('a[href="#brand"]').forEach(a=>a.setAttribute('href','#lab'));
const sec=document.querySelector('#brand');if(sec)sec.id='lab';
const meta=document.querySelector('meta[name="description"]');if(meta)meta.content=meta.content.replace(/Brand/g,'Research lab').replace(/brand/g,'research lab');
if(document.title.includes('Brand'))document.title=document.title.replace(/Brand/g,'Research lab')})();
