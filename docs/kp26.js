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
