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
['shrink','KP26 Shrink','Efficiency','Verifiable adaptive preservation storage and reconstruction engine.','How far can storage shrink while reconstruction stays verifiable?'],
['world-ledger','KP26 World Ledger','Signals & society','Global uncertainty, decisions and forecasts for every country.','What is known, what is unknown, and what happens next — for every country?']];
(()=>{const $=(s,r=document)=>r.querySelector(s);
/* project rows wherever a container asks for them */
document.querySelectorAll('[data-projects]').forEach(box=>{const limit=box.dataset.projects==='all'?KP26_PROJECTS.length:+box.dataset.projects||KP26_PROJECTS.length;
 box.innerHTML=KP26_PROJECTS.slice(0,limit).map((p,i)=>'<a class="row" href="projects.html?project='+p[0]+'"><span class="n">'+String(i+1).padStart(2,'0')+'</span><span><h3>'+p[1]+'</h3><p>'+p[3]+'</p></span><span class="tag">'+p[2]+'</span></a>').join('')});
/* detail page */
const slug=new URLSearchParams(location.search).get('project');
const i=KP26_PROJECTS.findIndex(p=>p[0]===slug);const host=$('#project-detail');
if(host&&i>-1){const p=KP26_PROJECTS[i],prev=KP26_PROJECTS[(i+KP26_PROJECTS.length-1)%KP26_PROJECTS.length],next=KP26_PROJECTS[(i+1)%KP26_PROJECTS.length];
 document.title=p[1]+' — KP26 Research Lab';
 host.innerHTML='<p class="eyebrow">Project '+(i+1)+' of '+KP26_PROJECTS.length+' · '+p[2]+'</p><h1>'+p[1]+'</h1><p class="lead">'+p[3]+'</p>'
 +'<figure class="figure"><svg viewBox="0 0 720 240" role="img" aria-label="Prediction sealed before data, outcome measured after"><line x1="40" y1="200" x2="680" y2="200" stroke="#e6e1d6"/><line x1="40" y1="40" x2="40" y2="200" stroke="#e6e1d6"/><polyline points="40,180 160,150 280,158 400,104 520,116 640,58" fill="none" stroke="#c2610a" stroke-width="2.5"/><circle cx="280" cy="158" r="5" fill="#15171c"/><circle cx="640" cy="58" r="5" fill="#c2610a"/><text x="252" y="138" font-family="ui-monospace,monospace" font-size="12" fill="#6b6f78">SEALED</text><text x="596" y="40" font-family="ui-monospace,monospace" font-size="12" fill="#c2610a">OUTCOME</text></svg><figcaption>Prediction sealed first. Outcome measured after. The gap is the result.</figcaption></figure>'
 +'<div class="detail-meta"><div><span>The question</span>'+p[4]+'</div><div><span>Method</span>Preregistered · SHA-256 sealed · OSF registered</div><div><span>Verdict rule</span>Hit, miss or null — reported with equal prominence</div><div><span>Lab record</span>18 projects · 18 OSF · 5 results · 10 papers · 45 ORCID works</div></div>'
 +'<p class="lead">Like every KP26 project, the hypothesis, endpoint and analysis for '+p[1]+' were frozen before data collection. Nothing was tuned after seeing the outcome — that is the whole point.</p>'
 +'<div class="pager"><a href="projects.html?project='+prev[0]+'">← '+prev[1]+'</a><a href="projects.html">All 18 projects</a><a href="projects.html?project='+next[0]+'">'+next[1]+' →</a></div>';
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
"method":["Published · v1.2.6", "Method paper under review at TIME 2027 (Submission 10); kp26kit 1.2.6 on PyPI, 415 tests (107 adversarial); break-it evaluation detected 28 of 34 attacks, 6 missed.", "Freeze the question, hypothesis, endpoint and analysis before outcomes are seen; seal with SHA-256; register on OSF; report hit, miss or null exactly as it lands.", "Sealing stops post-hoc tuning. It cannot rescue a weak question, poor data or a badly chosen endpoint. Nobody outside the lab has rerun a KP26 study yet.", "Invite external reruns and replication."],
"early":["Registered result · live track", "Stage A on hidden years: 11.3% less error than no change three months ahead over 516,400 forecasts in 81 countries; 80% ranges held 80.9% of the time; H4 (rainfall) not supported; red warnings are weak.", "Sealed monthly food-price forecasts, scored in public against a no-change baseline.", "Red warnings came before only 1.7% of spikes.", "Keep the sealed live track scoring month by month."],
"mews":["Registered result (study 1) · study 2 registered", "Study 1: three months ahead the main model beat the baseline on 6 of 6 routes by 29% to 66%, significant on 5 of 6; H1 and H4 supported, H2, H3 and H5 not. Study 2 is registered and scored on 12 sealed 2027 months.", "Monthly totals by route only, never anything about a person; forecasts sealed before outcomes exist.", "Neither local AI model improved the early-warning list in study 1.", "Score study 2 on the sealed 2027 issues; test on or after 1 June 2028."],
"regional":["Registered result", "Registered test run once (19 Dec 2026): 25 comparisons — 4 supported, 13 not supported, 6 uninformative, 2 not testable. ML beat the classic formula for country exports (AUC 0.756 vs 0.691); the AI re-ranker did not beat ML.", "Rank new export products and industries for countries and Indian states with checked numbers only.", "Most comparisons were not supported or uninformative; that is reported, not hidden.", "Robustness checks and external reruns."],
"vidya":["Registered results · v0.2.0", "P1 holds (2 of 1,405 planted false facts confirmed, p = 0.030); P2 holds (0 of 481 genuine lines rejected; 2,010 of 2,023 planted errors caught); H5 mixed (2 of 4 small models); FLORES-200 H5a supported in 14 of 16 languages. 28,614 lessons exist, 10,186 learner-openable.", "Free offline lessons in English and 16 more languages; facts shown only when independent publisher families agree; quote-only tutor.", "No learner testing yet; native-speaker check for Gujarati/Hindi/English only, other languages not native-validated.", "Native validation and learner testing."],
"orchestra":["Registered result", "Full run, 1,152 pieces: MIDI route 3 of 4 hypotheses supported; prompt-only text-to-audio 0 of 4.", "Turn a plain-language music request into a score-like plan before generation.", "Structure helps only when the score is controlled; prompts alone do not carry it.", "Paper built and held for the ISMIR 2027 window."],
"discovery":["Preregistered · confirmatory run in progress", "Pilot on 70 models: none met the foresight rule. Confirmatory run in progress: 75,625 of 76,431 rows, 69 of 70 models (31 Dec 2026); no registered result yet.", "Time-frozen models pick the next real discovery from four options; scored as the lead time H50.", "No locked-item result is reported or claimed yet.", "Finish the confirmatory run, then report exactly what it shows."],
"logic":["Preregistered · confirmatory run started", "Exactly scored by a logic engine, no judges; 1,994 items; scores only after the confirmatory run.", "Plant errors in AI assistance and measure who catches them, by reasoning mode.", "Planted errors are cleaner than natural ones.", "Complete the confirmatory run."],
"meaning":["Preregistered", "Exploratory: pairs of people disagree on probability words 76–80% of the time; no AI beat the plain group average; Meaning Gate passed by 2 of 6 open models.", "Measure, predict and correct the private meanings of vague words.", "Exploratory numbers are first signs, not findings.", "Confirmatory run collecting hosted models' answers."],
"monoculture":["Preregistered · pilot null", "Pilot dose test null (98,495 papers); simulation 84% power for a planted 10% narrowing, 6% false alarms.", "Watch idea diversity across fields and assistant styles with sealed thresholds.", "No numbers until the confirmatory run.", "Run the confirmatory analysis as registered."],
"wake":["Preregistered · confirmatory test running", "Exploratory back-test: hidden paper in top 10 of 1,000 for 8 of 21, vs 1% by luck.", "Predict which sleeping-beauty papers will wake, before they wake.", "Awakenings are rare; most predictions will miss, and misses are reported.", "Confirmatory test on 78 locked papers."],
"replication":["Preregistered · forecasts locked", "Plan locked and registered before any model was run on any target; no results yet.", "Open-weight models as simulated participants forecast which psychology findings replicate, scored against a p + N baseline.", "Forecasts are locked before outcomes; nothing is claimed until outcomes land.", "Score forecasts as replication outcomes arrive."],
"ecg":["Preregistered", "Pilot: AI teacher 92.6%, 6 plain rules 82.0%, placebo rules 46.6%; H1 not supported, H7 +6.6 points.", "Pull an AI teacher's strategy out as plain rules and test whether learners can use them.", "Pilot numbers are exploratory, not a registered result.", "Confirmatory learner experiment as registered."],
"charter":["Preregistered · development runs reported", "Development runs: the Charter's effect was not supported, inconclusive or not meaningful in every run, all reported. Confirmatory Run 8 has not happened.", "Give a model the Universal Ethical Charter as instructions and measure behaviour against UNESCO, OECD, Floridi and Cowls and length-matched controls.", "Judge-scored Run 6 is not tested until human labels validate the judge.", "Run 8 on held-out scenarios, with human labels."],
"fs-ai":["Exploratory · synthetic-validated", "194 automatic checks passed; 15 of 15 simulated runs and 4 of 4 inspections clean; not yet run on the real car. Independent project, no Brunel endorsement.", "Open, tested driverless software for the IMechE FS-AI ADS-DV.", "Evidence level is synthetic-validated only.", "Real-car testing when hardware and track time allow."],
"audit":["Exploratory · frozen public", "Real duties 37/40, testability 8/37, author agreement 6/10, EU–UK 10/74/26 model-labelled. OSF results deposit, not preregistration. Not legal advice.", "Read the EU AI Act, build a checklist, test an AI system and write a report, compared with UK principles.", "Finding duties is not auditing; the limits are stated in the record.", "External reruns and criticism."],
"shrink":["Exploratory + device · registered test not yet run", "v1.4.0, 240 automatic tests. Device test on the author's phone (24 Dec 2026, 6 files, Smart mode, perceptual, not bit-exact): 139.18 MB to 5.93 MB (x23.47).", "Verifiable adaptive preservation storage and reconstruction: exact, perceptual and regenerative modes with measured quality gates and sealed containers.", "All measurements are exploratory; real-phone testing of v1.4.0 is not done.", "Run the registered test as preregistered."],
"world-ledger":["Preregistered + exploratory · v0.1.3", "249 country entries; snapshot 296 entities, 12 series, 120,593 values, 47.77% missing. Exploratory Run A: no-change baseline best in 54/60 cells vs drift 5, an honest null. Probabilities issued 0.", "Every country by name, India special focus; decisions and forecasts in one checkable ledger, unknowns stated and never guessed.", "No registered result yet; no probability until the readiness gate passes.", "Monthly live forecasts under the preregistration, scored in public."]};
const d=D[slug];if(!d)return;const prev=KP26_PROJECTS[(i+KP26_PROJECTS.length-1)%KP26_PROJECTS.length],next=KP26_PROJECTS[(i+1)%KP26_PROJECTS.length];
host.innerHTML='<p class="eyebrow">Project '+(i+1)+' of '+KP26_PROJECTS.length+' · '+p[2]+'</p><h1>'+p[1]+'</h1><p class="lead">'+p[3]+'</p>'
+'<figure class="figure"><svg viewBox="0 0 720 240" role="img" aria-label="Prediction sealed before outcome"><line x1="40" y1="200" x2="680" y2="200" stroke="#e5e5e0"/><polyline points="40,190 180,150 320,160 460,90 600,70 680,40" fill="none" stroke="#c2610a" stroke-width="2.5"/><circle cx="460" cy="90" r="5" fill="#c2610a"/><text x="460" y="64" text-anchor="middle" font-size="13" fill="#6e6e73">sealed</text><text x="640" y="64" text-anchor="middle" font-size="13" fill="#6e6e73">outcome</text></svg><figcaption>Prediction sealed before outcome. The verdict is reported either way.</figcaption></figure>'
+'<div class="detail-meta"><div><span>The question</span>'+p[4]+'</div><div><span>Status</span>'+d[0]+'</div><div><span>Method</span>'+(/^(fs-ai|audit)$/.test(slug)?'Not preregistered; the status says what is known':'Preregistered · SHA-256 sealed · OSF timestamped')+'</div><div><span>Lab record</span>18 OSF registrations · 5 results · 10 papers · 45 ORCID works</div></div>'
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
+'<p><a class="btn" href="method.html">Read the method</a> <a class="btn ghost" href="projects.html">See it applied to 18 projects</a></p></div>';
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
"method":["kp26-method", "The KP26 Method itself — blueprint and kp26kit 1.2.6 on PyPI."],
"early":["early-act-kp26", "Registered result: 11.3% less error than no change, 516,400 forecasts, 81 countries; live sealed track."],
"mews":["MEWS", "Study 1 registered result (6 of 6 routes); study 2 registered, scored on sealed 2027 issues."],
"regional":["regional-opportunity-finder-kp26", "Registered result: 4 of 25 comparisons supported; ML AUC 0.756 vs classic 0.691."],
"vidya":["Vidya-Open", "Registered results v0.2.0: P1 and P2 hold, H5 mixed; 28,614 lessons, 10,186 openable."],
"orchestra":["keyurtattva-orchestra", "Registered result: MIDI route 3 of 4 hypotheses, prompt-only 0 of 4 (1,152 pieces)."],
"discovery":["discovery-horizon", "Confirmatory run in progress: 75,625 of 76,431 rows, 69 of 70 models (31 Dec 2026)."],
"logic":["logic-x-ai", "Preregistered; confirmatory run started; exactly scored planted errors."],
"meaning":["meaning-translator", "Preregistered; exploratory disagreement 76–80%; Meaning Gate 2 of 6 models pass."],
"monoculture":["monoculture-alarm", "Preregistered; pilot dose test null."],
"wake":["wakeup-engine", "Preregistered; confirmatory test on 78 locked papers running."],
"replication":["Replication-Oracle", "Preregistered; forecasts locked before outcomes; no results yet."],
"ecg":["ai-to-learner-ecg-age", "Preregistered; pilot teacher 92.6%, plain rules 82.0%, placebo 46.6%."],
"charter":["Charter-Eval", "Preregistered; development runs not supported/inconclusive/not meaningful; Run 8 not run."],
"fs-ai":["FS-AI-OPEN", "Synthetic-validated driverless software; 194 checks; independent, no Brunel endorsement."],
"audit":["AI-Audit-Early-Act-Kp26", "Frozen public; duties 37/40, testability 8/37; OSF results deposit, not preregistration."],
"shrink":["kp26-shrink", "Verifiable adaptive preservation storage and reconstruction engine; v1.4.0, 240 tests, exploratory."],
"world-ledger":["kp26-world-ledger", "Preregistered + exploratory v0.1.3; 249 countries, probabilities issued 0, no registered result yet."]};
const row=(name,href,repo,fact)=>'<div class="repo-row"><a href="'+href+'"><strong>'+name+'</strong></a> · <a class="repo" href="https://github.com/keyur140/'+repo+'">keyur140/'+repo+'</a><small>'+fact+'</small></div>';
const book=document.querySelector('#book-projects');
if(book){book.innerHTML=KP26_PROJECTS.map(p=>row(p[1],'projects.html?project='+p[0],R[p[0]][0],R[p[0]][1])).join('')
+row('KP26 Research Lab — profile and this site','index.html','keyur140','The lab record: this site, BENCHMARKS.md, 18 OSF registrations, 5 results, 10 papers, 45 ORCID works. 19 public repositories in total (18 projects plus this profile); private repositories are not listed.')}
const detail=document.querySelector('#project-detail');const slug=new URLSearchParams(location.search).get('project');
if(detail&&R[slug]&&!detail.querySelector('.repo')){const meta=detail.querySelector('.detail-meta');if(meta)meta.insertAdjacentHTML('beforeend','<div><span>Repository</span><a class="repo" href="https://github.com/keyur140/'+R[slug][0]+'">keyur140/'+R[slug][0]+'</a></div>')}
})();


/* Each project: live GitHub Pages where it exists, repo, docs, wiki, OSF. Facts corrected from repos. */
(()=>{const L={
method:['kp26-method',null,'https://osf.io/xte3m/'],early:['early-act-kp26','https://keyur140.github.io/early-act-kp26/','https://doi.org/10.17605/OSF.IO/8EYXK'],mews:['MEWS','https://keyur140.github.io/MEWS/','https://doi.org/10.17605/OSF.IO/24W5N'],regional:['regional-opportunity-finder-kp26','https://keyur140.github.io/regional-opportunity-finder-kp26/','https://doi.org/10.17605/OSF.IO/CSDQ5'],vidya:['Vidya-Open','https://keyur140.github.io/Vidya-Open/','https://doi.org/10.17605/OSF.IO/2GE6C'],orchestra:['keyurtattva-orchestra',null,'https://doi.org/10.17605/OSF.IO/AMBGF'],discovery:['discovery-horizon','https://keyur140.github.io/discovery-horizon/',null],logic:['logic-x-ai',null,'https://doi.org/10.17605/OSF.IO/6H89J'],meaning:['meaning-translator',null,'https://doi.org/10.17605/OSF.IO/839BN'],monoculture:['monoculture-alarm',null,'https://osf.io/wvuc7/'],wake:['wakeup-engine',null,'https://doi.org/10.17605/OSF.IO/H948R'],replication:['Replication-Oracle','https://keyur140.github.io/Replication-Oracle/','https://doi.org/10.17605/OSF.IO/DZWGQ'],ecg:['ai-to-learner-ecg-age','https://keyur140.github.io/ai-to-learner-ecg-age/','https://doi.org/10.17605/OSF.IO/S8RDX'],charter:['Charter-Eval',null,'https://osf.io/2thbc/'], 'fs-ai':['FS-AI-OPEN',null,null],audit:['AI-Audit-Early-Act-Kp26','https://keyur140.github.io/AI-Audit-Early-Act-Kp26/','https://doi.org/10.17605/OSF.IO/8AP4S'],shrink:['kp26-shrink','https://keyur140.github.io/kp26-shrink/','https://doi.org/10.17605/OSF.IO/SBDA3'],'world-ledger':['kp26-world-ledger','https://keyur140.github.io/kp26-world-ledger/','https://doi.org/10.17605/OSF.IO/EJZV4']};
const links=slug=>{const[repo,live,osf]=L[slug];return (live?'<a href="'+live+'">Live site ↗</a> · ':'')+'<a href="https://github.com/keyur140/'+repo+'">Repo ↗</a> · <a href="https://github.com/keyur140/'+repo+'/blob/main/README.md">Docs ↗</a> · <a href="https://github.com/keyur140/'+repo+'/wiki">Wiki ↗</a>'+(osf?' · <a href="'+osf+'">OSF ↗</a>':'')};
const detail=document.querySelector('#project-detail');const slug=new URLSearchParams(location.search).get('project');
if(detail&&L[slug]&&!detail.querySelector('.project-links')){const pager=detail.querySelector('.pager');const div=document.createElement('div');div.className='detail-meta project-links';div.innerHTML='<div><span>Live · Repo · Docs · Wiki</span>'+links(slug)+'</div>';if(pager)pager.before(div);else detail.appendChild(div)}
document.querySelectorAll('#book-projects .repo-row').forEach((el,i)=>{const p=KP26_PROJECTS[i];if(p&&L[p[0]])el.insertAdjacentHTML('beforeend','<small>'+links(p[0])+'</small>')});
const fixes=[['Open lessons in 16 languages.','Free, open lessons in English and 16 more languages, zero tracking.'],['Can open lessons stay accurate across 16 languages?','Can open lessons stay accurate in English and 16 more languages?'],['Driverless-safety claims, audited openly.','Open driverless software for IMechE Formula Student AI (ADS-DV).'],['Are driverless claims calibrated to evidence?','Can student driverless software be built openly, end to end?'],['Preservation-aware model compression for phones.','Adaptive storage and reconstruction for neural networks.'],['How far can a model shrink before it breaks?','How far can a network shrink before reconstruction breaks?'],['Every audit tool measured against the EU AI Act.','ML systems audited against the EU AI Act and UK law.'],['Do audit tools measure what the Act requires?','Do audit tools measure what the Act and UK law require?'],['Planted errors in arguments, caught or missed.','Reasoning amplifies knowledge-gains in 28 open-weight models; planted errors, caught or missed.']];
const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=walker.nextNode()){fixes.forEach(f=>{if(n.nodeValue.includes(f[0]))n.nodeValue=n.nodeValue.split(f[0]).join(f[1])})}
})();


/* Book fix: correct container (#projects .rows), all 18 projects + profile repo, linked with facts. */
(()=>{if(!/book\.html$/.test(location.pathname))return;const box=document.querySelector('#projects .rows');if(!box)return;
const D=[["kp26-method", null, "https://osf.io/xte3m/", "The KP26 Method itself — blueprint and kp26kit 1.2.6 on PyPI."], ["early-act-kp26", "https://keyur140.github.io/early-act-kp26/", "https://doi.org/10.17605/OSF.IO/8EYXK", "Registered result: 11.3% less error than no change, 516,400 forecasts, 81 countries; live sealed track."], ["MEWS", "https://keyur140.github.io/MEWS/", "https://doi.org/10.17605/OSF.IO/24W5N", "Study 1 registered result (6 of 6 routes); study 2 registered, scored on sealed 2027 issues."], ["regional-opportunity-finder-kp26", "https://keyur140.github.io/regional-opportunity-finder-kp26/", "https://doi.org/10.17605/OSF.IO/CSDQ5", "Registered result: 4 of 25 comparisons supported; ML AUC 0.756 vs classic 0.691."], ["Vidya-Open", "https://keyur140.github.io/Vidya-Open/", "https://doi.org/10.17605/OSF.IO/2GE6C", "Registered results v0.2.0: P1 and P2 hold, H5 mixed; 28,614 lessons, 10,186 openable."], ["keyurtattva-orchestra", null, "https://doi.org/10.17605/OSF.IO/AMBGF", "Registered result: MIDI route 3 of 4 hypotheses, prompt-only 0 of 4 (1,152 pieces)."], ["discovery-horizon", "https://keyur140.github.io/discovery-horizon/", "https://doi.org/10.17605/OSF.IO/AEVJ8", "Confirmatory run in progress: 75,625 of 76,431 rows, 69 of 70 models (31 Dec 2026)."], ["logic-x-ai", null, "https://doi.org/10.17605/OSF.IO/6H89J", "Preregistered; confirmatory run started; exactly scored planted errors."], ["meaning-translator", null, "https://doi.org/10.17605/OSF.IO/839BN", "Preregistered; exploratory disagreement 76–80%; Meaning Gate 2 of 6 models pass."], ["monoculture-alarm", null, "https://osf.io/wvuc7/", "Preregistered; pilot dose test null."], ["wakeup-engine", null, "https://doi.org/10.17605/OSF.IO/H948R", "Preregistered; confirmatory test on 78 locked papers running."], ["Replication-Oracle", "https://keyur140.github.io/Replication-Oracle/", "https://doi.org/10.17605/OSF.IO/DZWGQ", "Preregistered; forecasts locked before outcomes; no results yet."], ["ai-to-learner-ecg-age", "https://keyur140.github.io/ai-to-learner-ecg-age/", "https://doi.org/10.17605/OSF.IO/S8RDX", "Preregistered; pilot teacher 92.6%, plain rules 82.0%, placebo 46.6%."], ["Charter-Eval", null, "https://osf.io/2thbc/", "Preregistered; development runs not supported/inconclusive/not meaningful; Run 8 not run."], ["FS-AI-OPEN", null, null, "Synthetic-validated driverless software; 194 checks; independent, no Brunel endorsement."], ["AI-Audit-Early-Act-Kp26", "https://keyur140.github.io/AI-Audit-Early-Act-Kp26/", "https://doi.org/10.17605/OSF.IO/8AP4S", "Frozen public; duties 37/40, testability 8/37; OSF results deposit, not preregistration."], ["kp26-shrink", "https://keyur140.github.io/kp26-shrink/", "https://doi.org/10.17605/OSF.IO/SBDA3", "Verifiable adaptive preservation storage and reconstruction engine; v1.4.0, 240 tests, exploratory."], ["kp26-world-ledger", "https://keyur140.github.io/kp26-world-ledger/", "https://doi.org/10.17605/OSF.IO/EJZV4", "Preregistered + exploratory v0.1.3; 249 countries, probabilities issued 0, no registered result yet."]];
const links=d=>(d[1]?'<a href="'+d[1]+'">Live site ↗</a> · ':'')+'<a href="https://github.com/keyur140/'+d[0]+'">Repo ↗</a> · <a href="https://github.com/keyur140/'+d[0]+'/blob/main/README.md">Docs ↗</a> · <a href="https://github.com/keyur140/'+d[0]+'/wiki">Wiki ↗</a>'+(d[2]?' · <a href="'+d[2]+'">OSF ↗</a>':'');
box.innerHTML=KP26_PROJECTS.map((p,i)=>'<div class="repo-row"><a href="projects.html?project='+p[0]+'"><strong>'+p[1]+'</strong></a> · <a class="repo" href="https://github.com/keyur140/'+D[i][0]+'">keyur140/'+D[i][0]+'</a><small>'+D[i][3]+'</small><small>'+links(D[i])+'</small></div>').join('')
+'<div class="repo-row"><a href="index.html"><strong>KP26 Research Lab — profile and this site</strong></a> · <a class="repo" href="https://github.com/keyur140/keyur140">keyur140/keyur140</a><small>The lab record: this site, BENCHMARKS.md, 18 OSF registrations, 5 results, 10 papers, 45 ORCID works. 19 public repositories in total (18 projects plus this profile); private repositories are not listed.</small><small><a href="https://keyur140.github.io/keyur140/">Live site ↗</a> · <a href="https://github.com/keyur140/keyur140">Repo ↗</a> · <a href="https://github.com/keyur140/keyur140/blob/main/README.md">Docs ↗</a> · <a href="https://github.com/keyur140/keyur140/wiki">Wiki ↗</a></small></div>'})();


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
