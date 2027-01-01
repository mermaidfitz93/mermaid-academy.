/* Restore optional fields saved by the training diary. */
(()=>{
 try{
  const saved=JSON.parse(localStorage.getItem(key));
  if(!saved||typeof saved!=='object')return;
  if(parseStart(saved.startDate)){
   data.startDate=saved.startDate;start=parseStart(saved.startDate);
   w=0;d=0;month=start.getMonth();year=start.getFullYear();
   document.getElementById('startDate').value=data.startDate;
  }
  if(saved.weeklyReviews&&typeof saved.weeklyReviews==='object')data.weeklyReviews=saved.weeklyReviews;
  if(saved.academyExtras&&typeof saved.academyExtras==='object')data.academyExtras=saved.academyExtras;
  render();
 }catch{}
})();
/* Mermaid Academy wellness dashboard — plain water + supportive accountability */
(()=>{
const storageKey='mermaid-academy-wellness-v1';
const today=()=>{const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')};
let state={goal:80,days:{}};
try{const saved=JSON.parse(localStorage.getItem(storageKey));if(saved&&typeof saved==='object'){state.goal=Number(saved.goal)||80;state.days=saved.days&&typeof saved.days==='object'?saved.days:{}}}catch{}
const persist=()=>{try{localStorage.setItem(storageKey,JSON.stringify(state))}catch{}};
const entry=()=>state.days[today()]??={water:0,meals:{},note:''};
const style=document.createElement('style');
style.textContent=`
.wellness{margin:24px auto;padding:24px;border:1px solid rgba(153,231,232,.35);border-radius:22px;background:linear-gradient(135deg,rgba(12,66,83,.94),rgba(21,49,75,.95));color:#efffff;box-shadow:0 12px 40px #071b2940}
.wellness h2{margin:0 0 7px;color:#e9ffff}.wellness p{color:#c9e2e9}.wellness-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:18px;margin-top:16px}
.wellness-panel{border:1px solid #a2d8dd55;background:#ffffff0c;border-radius:16px;padding:18px}.wellness-panel h3{margin:0 0 10px;color:#dcfbff}
.wellness button{cursor:pointer;border:1px solid #8ed7e4;border-radius:12px;padding:10px 14px;background:#14546b;color:white;font:inherit;margin:3px}
.wellness button:hover{background:#1b738a}.wellness button:focus-visible,.wellness input:focus-visible,.wellness textarea:focus-visible{outline:3px solid #f1d88a;outline-offset:2px}
.wellness .water-track{height:13px;background:#092c3b;border-radius:30px;overflow:hidden;margin:12px 0}.wellness .water-fill{height:100%;background:linear-gradient(90deg,#40b6db,#9df0ef);transition:width .2s}
.wellness label{display:block;margin:12px 0;color:#e9ffff}.wellness textarea,.wellness select,.wellness input[type=number],.wellness input[type=text]{box-sizing:border-box;width:100%;max-width:100%;background:#082e40;color:white;border:1px solid #80c7d3;border-radius:10px;padding:10px;font:inherit}
.wellness input[type=checkbox]{accent-color:#66d7d7;margin-right:9px}.wellness .small{font-size:.85rem;color:#b9d7de}.wellness .coach{margin-top:18px;padding:14px;border-left:3px solid #9bdcdd;background:#ffffff0b;border-radius:8px}
.wellness .weekdays{display:flex;gap:6px;flex-wrap:wrap}.wellness .weekdays span{font-size:.8rem;background:#ffffff16;border-radius:9px;padding:6px 9px}
@media print{.wellness button{display:none}}
`;
document.head.append(style);
const section=document.createElement('section');section.className='wellness shell';section.id='wellness';
section.innerHTML=`<h2>💧 Mermaid Wellness</h2><p>Build the habit, one day at a time. Your entries stay on this device.</p>
<div class="wellness-grid">
<div class="wellness-panel"><h3>Plain Water Tracker</h3><div id="ma-water-total" aria-live="polite"></div><div class="water-track"><div class="water-fill" id="ma-water-fill"></div></div><div id="ma-water-buttons"><button type="button" data-add="8">+8 oz</button><button type="button" data-add="12">+12 oz</button><button type="button" data-add="16">+16 oz</button><button type="button" data-add="24">+24 oz</button></div><label>Daily water target (oz)<input id="ma-goal" type="number" min="8" max="256" step="8" value="80"></label><button type="button" id="ma-undo">Undo 8 oz</button><p class="small">Plain water only. Set a comfortable personal target; this isn't a required amount.</p></div>
<div class="wellness-panel"><h3>Food Journal</h3><p class="small">Record meals, snacks, and how you felt. No calorie counting required.</p>
<label>Breakfast<textarea id="ma-food-breakfast" rows="2" placeholder="What did you have?"></textarea></label>
<label>Lunch<textarea id="ma-food-lunch" rows="2" placeholder="What did you have?"></textarea></label>
<label>Dinner<textarea id="ma-food-dinner" rows="2" placeholder="What did you have?"></textarea></label>
<label>Snacks<textarea id="ma-food-snacks" rows="2" placeholder="Snacks and drinks"></textarea></label>
<label>How did you feel today?<textarea id="ma-note" rows="3" placeholder="Energy, hunger, enjoyment, anything you noticed..."></textarea></label>
</div></div>
<div class="wellness-panel" style="margin-top:18px"><h3>My Reminders</h3><p class="small">Write your own gentle reminders or goals. They appear here whenever you open the Academy. This does not send phone notifications.</p>
<label>What would you like to remember?<textarea id="ma-reminders" rows="3" placeholder="For example: Pack my swim bag, eat lunch, stretch after practice..."></textarea></label>
<div id="ma-week" class="weekdays" aria-label="Last seven days of water tracking"></div>
<p class="small">Your journal and reminders are saved only in this browser. Avoid sensitive notes on shared devices.</p></div>`;
const anchor=document.querySelector('.footer');if(anchor)anchor.before(section);else document.body.append(section);
const $=id=>document.getElementById(id);
const render=()=>{
const e=entry();$('ma-water-total').textContent=e.water+' oz of plain water logged today';$('ma-water-fill').style.width=Math.min(100,100*e.water/state.goal)+'%';
$('ma-goal').value=state.goal;
for(const meal of ['breakfast','lunch','dinner','snacks'])$('ma-food-'+meal).value=(e.meals&&e.meals[meal])||'';
$('ma-note').value=e.note||'';$('ma-reminders').value=state.reminders||'';
const dates=[];for(let i=6;i>=0;i--){const d=new Date();d.setDate(d.getDate()-i);const k=[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');const v=state.days[k];dates.push('<span>'+d.toLocaleDateString('en-US',{weekday:'short'})+': '+(v?(v.water||0)+' oz · '+(v.meals&&Object.values(v.meals).some(Boolean)?'✓ food journal':'no food entry'):'—')+'</span>')}
$('ma-week').innerHTML=dates.join('');
};
section.querySelectorAll('[data-add]').forEach(b=>b.addEventListener('click',()=>{entry().water+=Number(b.dataset.add);persist();render()}));
$('ma-undo').onclick=()=>{entry().water=Math.max(0,entry().water-8);persist();render()};
$('ma-goal').onchange=e=>{state.goal=Math.min(256,Math.max(8,Number(e.target.value)||80));persist();render()};
for(const meal of ['breakfast','lunch','dinner','snacks'])$('ma-food-'+meal).oninput=ev=>{const e=entry();e.meals??={};e.meals[meal]=ev.target.value;persist()};
$('ma-reminders').oninput=ev=>{state.reminders=ev.target.value;persist()};
$('ma-note').oninput=ev=>{entry().note=ev.target.value;persist()};
render();
})();

/* Collapsible Academy sections and automatic current-day selection. */
(()=>{
  const css=document.createElement('style');
  css.textContent=`
  .ma-fold{width:100%;min-width:0}
  .ma-fold>summary{cursor:pointer;list-style:none;display:flex;align-items:center;justify-content:space-between;gap:12px;font-weight:700;font-size:1.12rem;padding:4px 0 12px;color:inherit}
  .ma-fold>summary::-webkit-details-marker{display:none}
  .ma-fold>summary::after{content:'⌄';font-size:1.5rem;line-height:1;transition:transform .15s}
  .ma-fold[open]>summary::after{transform:rotate(180deg)}
  .ma-fold>summary:focus-visible{outline:3px solid #f1d88a;outline-offset:4px;border-radius:6px}
  .ma-fold-body{min-width:0}
  .ma-fold-body>.row:first-child>h2,.ma-fold-body>h2:first-child,.ma-fold-body>h3:first-child{display:none}
  .ma-fold-body>.row:first-child{margin-top:0}
  @media print{.ma-fold:not([open])>.ma-fold-body{display:block!important}}
  `;
  document.head.append(css);
  const fold=(host,title,open=false)=>{
    if(!host||host.querySelector(':scope > .ma-fold'))return;
    const details=document.createElement('details');details.className='ma-fold';details.open=open;
    const summary=document.createElement('summary');summary.textContent=title;
    const body=document.createElement('div');body.className='ma-fold-body';
    while(host.firstChild)body.append(host.firstChild);
    details.append(summary,body);host.append(details);
    return details;
  };
  const sections=[...document.querySelectorAll('section.shell')];
  const find=phrase=>sections.find(el=>el.textContent.includes(phrase));
  fold(find('Training progress'),'Training progress');
  fold(find('Training calendar'),'Training calendar');
  const workout=document.getElementById('workTitle')?.closest('.shell');
  const workoutFold=fold(workout,'Today’s workout',true);
  fold(document.getElementById('energy')?.closest('.shell'),'Mermaid journal');
  fold(find('Water safety & technique'),'Water safety & technique');
  fold(find('Keep your progress'),'Keep your progress');
  fold(document.getElementById('wellness'),'Mermaid wellness');
  // The training gallery already has a native expandable section.
  // Select the actual calendar date, not simply the first day of the week.
  const now=new Date(),trainingStart=start;
  const current=new Date(now.getFullYear(),now.getMonth(),now.getDate(),12);
  const delta=Math.round((current-trainingStart)/86400000);
  if(delta>=0&&delta<56){
    document.getElementById('today')?.click();
    if(workoutFold)workoutFold.open=true;
  }
})();


/* Optional visitor setup: preferences stay in this browser. */
(()=>{
const key='mermaid-academy-visitor-v1';
let profile={name:'',level:'beginner',days:[2,5]};
try{const saved=JSON.parse(localStorage.getItem(key));if(saved&&Array.isArray(saved.days))profile={...profile,...saved}}catch{}
const style=document.createElement('style');
style.textContent=`
.ma-visitor{margin:20px auto;padding:20px;border:1px solid #80c7d366;border-radius:18px;background:#0b3447;color:#efffff}
.ma-visitor h2{color:#efffff;margin:0 0 8px}.ma-visitor p{color:#d0e8ee}
.ma-visitor label{display:block;margin:10px 0}.ma-visitor input[type=text],.ma-visitor select{padding:9px;border-radius:8px;border:1px solid #80c7d3;background:#092b3c;color:white;max-width:100%;box-sizing:border-box}
.ma-visitor button{padding:9px 14px;margin:5px 5px 5px 0;border:1px solid #9adfe4;border-radius:9px;background:#15566a;color:white;cursor:pointer}
.ma-visitor .ma-day-options{display:flex;flex-wrap:wrap;gap:10px}
.ma-visitor .ma-day-options label{white-space:nowrap}
.ma-visitor :focus-visible{outline:3px solid #f1d88a;outline-offset:3px}
`;
document.head.append(style);
const section=document.createElement('section');section.className='ma-visitor shell';section.id='visitor-preferences';
section.innerHTML=`<h2>🐚 Make the Academy yours</h2><p>Choose your training preferences. No account needed. These settings stay in this browser.</p>
<label>Display name (optional) <input id="ma-visitor-name" type="text" maxlength="50" placeholder="Your mermaid name"></label>
<label>Training level <select id="ma-visitor-level"><option value="beginner">Beginner</option><option value="intermediate">Intermediate</option><option value="advanced">Advanced</option></select></label>
<p>Preferred training days</p><div class="ma-day-options" id="ma-visitor-days"></div>
<button type="button" id="ma-visitor-save">Save my preferences</button><button type="button" id="ma-visitor-reset">Reset preferences</button>
<p id="ma-visitor-status" aria-live="polite"></p>
<p style="font-size:.85rem">Your preferences are separate from the shared exercise library. Existing workout calendar and journal features keep their current schedules until personalized scheduling is connected. Browser data can be cleared, and other people using this device may see your entries. Never log sensitive information on a shared device.</p>`;
const anchor=document.querySelector('#wellness');if(anchor)anchor.before(section);else document.body.append(section);
const names=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const days=section.querySelector('#ma-visitor-days');
days.innerHTML=names.map((n,i)=>'<label><input type="checkbox" value="'+i+'"> '+n+'</label>').join('');
const name=section.querySelector('#ma-visitor-name'),level=section.querySelector('#ma-visitor-level'),status=section.querySelector('#ma-visitor-status');
const render=()=>{name.value=profile.name||'';level.value=profile.level||'beginner';days.querySelectorAll('input').forEach(c=>c.checked=profile.days.includes(Number(c.value)))};
section.querySelector('#ma-visitor-save').onclick=()=>{
profile={name:name.value.trim().slice(0,50),level:level.value,days:[...days.querySelectorAll('input:checked')].map(c=>Number(c.value))};
try{localStorage.setItem(key,JSON.stringify(profile));status.textContent='Preferences saved on this device.'}catch{status.textContent='This browser did not allow saving. Check your storage settings.'}
};
section.querySelector('#ma-visitor-reset').onclick=()=>{profile={name:'',level:'beginner',days:[2,5]};localStorage.removeItem(key);render();status.textContent='Preferences reset.'};
render();
})();


/* Public academy safety guidance and venue-neutral wording. */
(()=>{
const scrub=()=>{
const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
const nodes=[];while(walker.nextNode())nodes.push(walker.currentNode);
nodes.forEach(node=>{if(/YMCA|Rocky Mount/i.test(node.nodeValue)){node.nodeValue=node.nodeValue.replace(/(?:the )?Rocky Mount YMCA/gi,'your local pool').replace(/(?:the )?YMCA/gi,'your local pool').replace(/Rocky Mount/gi,'your area')}});
};
scrub();
const section=document.createElement('section');section.className='shell ma-visitor';section.id='academy-extra-safety';
section.innerHTML=`<details class="ma-fold"><summary>More water safety tips</summary><div class="ma-fold-body">
<p>Mermaid swimming is a skill to build gradually, not a breath-holding contest. Choose a supervised pool that permits monofins and mermaid tails.</p>
<ul>
<li><strong>Never swim alone.</strong> Have an attentive, capable swimming buddy and follow lifeguard instructions.</li>
<li><strong>No underwater breath-holding challenges.</strong> Avoid hyperventilating, prolonged underwater swims, and competing to stay submerged. Shallow-water blackout can happen without warning.</li>
<li><strong>Practice without the tail first.</strong> Be comfortable floating, rolling onto your back, and swimming normally before using a monofin. Learn how to release the tail and fin quickly.</li>
<li><strong>Stay within your ability.</strong> Start in water where you feel confident, take frequent breaks, and stop for dizziness, chest discomfort, unusual breathlessness, cramps, or fatigue.</li>
<li><strong>Keep exits clear.</strong> Know pool depth, rules, entry and exit points. Never use a tail in crowded lanes or where it could snag.</li>
<li><strong>For children:</strong> A responsible adult must actively supervise in the water. Mermaid equipment is not a flotation device or a substitute for swimming lessons.</li>
<li><strong>Use clean, well-fitting gear.</strong> Check straps and fabric for damage and rinse equipment after use.</li>
</ul><p><strong>Training reminder:</strong> This Academy is educational, not a substitute for supervised swimming instruction or professional mermaid certification.</p>
</div></details>`;
const target=[...document.querySelectorAll('section.shell')].find(e=>e.textContent.includes('Water safety & technique'));
if(target)target.after(section);else document.querySelector('#wellness')?.before(section);
})();


/* Public layout: visitor setup first, one consolidated safety section last. */
(()=>{
const preferences=document.getElementById('visitor-preferences');
const first=document.querySelector('main > section, main > .shell, body > .shell, body > main');
if(preferences){
 const main=document.querySelector('main');
 if(main)main.prepend(preferences);
 else {const header=document.querySelector('header');if(header)header.after(preferences);else document.body.prepend(preferences)}
}
const extra=document.getElementById('academy-extra-safety');
const original=[...document.querySelectorAll('section.shell')].find(el=>el!==extra&&el.textContent.includes('Water safety & technique'));
if(extra){
 const details=extra.querySelector('details');
 const body=details?.querySelector('.ma-fold-body');
 if(details&&body){
   const heading=details.querySelector('summary');if(heading)heading.textContent='Water safety & technique';
   const list=body.querySelector('ul');
   if(original){
     const source=original.querySelector('.ma-fold-body')||original;
     const text=source.innerText||source.textContent||'';
     const lines=text.split(/\n+/).map(s=>s.trim()).filter(Boolean);
     const seen=new Set([...list.querySelectorAll('li')].map(li=>li.textContent.toLowerCase()));
     for(const line of lines){
       if(/^(water safety|technique|safety tips)$/i.test(line)||line.length<12||line.length>450)continue;
       const normalized=line.toLowerCase();
       if([...seen].some(s=>s.includes(normalized)||normalized.includes(s)))continue;
       const li=document.createElement('li');li.textContent=line;list.append(li);seen.add(normalized);
     }
     original.remove();
   }
   body.querySelectorAll(':scope > p').forEach(p=>{
      const li=document.createElement('li');li.textContent=p.textContent;
      list.prepend(li);p.remove();
   });
 }
 const footer=document.querySelector('.footer, footer');
 if(footer)footer.before(extra);else document.body.append(extra);
}
})();

/* The Enchanted Waters: voyage, achievements, passport and personal memories. */
(()=>{
const byId=id=>document.getElementById(id);
const dateKey=()=>{const n=new Date();return [n.getFullYear(),String(n.getMonth()+1).padStart(2,'0'),String(n.getDate()).padStart(2,'0')].join('-')};
const monthKey=()=>dateKey().slice(0,7);
const own=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{};
const money=x=>Math.min(100000,Math.max(0,Math.round((Number(x)||0)*100)/100));
function extras(){
 const e=data.academyExtras=own(data.academyExtras);
 e.skills=own(e.skills);e.photos=own(e.photos);e.recovery=own(e.recovery);e.treasure=own(e.treasure);
 e.treasure.goal=money(e.treasure.goal)||250;e.treasure.saved=money(e.treasure.saved);return e;
}
const skills=[
 ['surface','Surface swimming','Comfortable surface lengths with normal breathing.'],
 ['float','Float & roll','Comfortably float and roll onto your back with supervision.'],
 ['kick','Dolphin kick','Smooth, comfortable kicks without fins at the surface.'],
 ['fin','Monofin control','Short supervised surface practice and a practiced quick release.'],
 ['turn','Graceful turns','Controlled surface turns without breath-holding.'],
 ['arms','Mermaid arm flow','Soft hand shapes and flowing arm movements.'],
 ['pose','Siren posing','Comfortable seated poses and fluid transitions.'],
 ['choreo','Choreography','A short flowing sequence on land or at the surface.'],
 ['safety','Water safety','Pool rules, buddy checks, equipment fit and safe release.']
];
const ranks=[['Hatchling',0,4,'🐚'],['Tide Apprentice',4,12,'🌊'],['Reef Wanderer',12,24,'🪸'],['Ocean Siren',24,48,'🧜‍♀️'],['Master Mermaid',48,48,'👑']];
const coach=[
 'A little ripple is still movement. Today, do what feels right.',
 'Keep it slow, smooth and safe. The ocean is not handing out speeding tickets.',
 'Rest is training too. Even mermaids have an off-duty tide.',
 'Small, steady steps. Or small, steady fin kicks, if we are being technical.',
 'Celebrate what your body can do, not what the calendar says it should do.',
 'Pack the gear, take a breath, and let the day unfold. No heroics.',
 'Mermaid rule number one: no comparing your chapter one to anyone else’s chapter twenty.',
 'If the land goblins interrupt your plans, adjust the tide. You do not owe the calendar anything.',
 'Find one little victory and give it the credit it deserves.',
 'Grace is built one comfortable movement at a time. Also, snacks are perfectly acceptable.',
 'You are allowed to take up space, take a break, and take your time.',
 'Your tail may be fabulous, but your safety buddy is the real MVP.',
 'The sea will be here tomorrow. So will Coach Finn. Probably with coffee.',
 'A tiny bit of practice is worth celebrating. No bonus points for exhausting yourself.'
];
const style=document.createElement('style');style.textContent="#academy-voyage{background:radial-gradient(ellipse at 95% 0%,#26667599,transparent 65%),linear-gradient(145deg,#143a4c,#071f32);border-color:#d6bd8266;padding:20px}#academy-voyage h2,#academy-voyage h3{color:#f4dfaa}.voyage-rank{display:flex;align-items:center;gap:12px;background:#e8d39a14;border:1px solid #e8d39a55;border-radius:14px;padding:13px;margin:12px 0}.voyage-rank-icon{font-size:30px}.voyage-rank strong{display:block;font:23px Georgia,serif;color:#fff0cc}.voyage-rank small{color:#bcd5d6}.voyage-ocean{position:relative;height:54px;margin:14px 0 5px;border:1px solid #8fc9c755;border-radius:14px;background:linear-gradient(180deg,#214c5a,#09293b);overflow:hidden}.voyage-ocean:before{content:\"\";position:absolute;left:-10%;right:-10%;bottom:5px;height:22px;border-radius:50%;background:#61c8bc26;transform:rotate(-3deg)}.voyage-water{position:absolute;inset:0 auto 0 0;width:0%;background:linear-gradient(90deg,#40a8a85c,#c0cd9c70);transition:width .5s ease}.voyage-marker{position:absolute;top:8px;font-size:25px;line-height:36px;transition:left .5s ease;animation:mermaid-bob 2.9s ease-in-out infinite}@keyframes mermaid-bob{0%,100%{transform:translate(-50%,0)}50%{transform:translate(-50%,-4px)}}@media(prefers-reduced-motion:reduce){.voyage-marker{animation:none;transform:translateX(-50%)}.voyage-marker,.voyage-water{transition:none}}.voyage-coach{padding:14px;border-left:3px solid #dec78c;border-radius:10px;background:#f3dba809;margin:14px 0 18px}.voyage-coach p{margin:5px 0 0;color:#ebf3eb}.voyage-fold{border-top:1px solid #b5d1c72b;padding:12px 0}.voyage-fold summary{cursor:pointer;display:flex;align-items:center;justify-content:space-between;gap:9px;color:#f2e3ba;font-weight:650;list-style:none;min-height:37px}.voyage-fold summary::-webkit-details-marker{display:none}.voyage-fold summary:after{content:\"+\";font-size:21px;color:#d8c38f}.voyage-fold[open] summary:after{content:\"−\"}.voyage-body{padding:9px 0 2px}.voyage-badges{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:9px}.voyage-badge{background:#ffffff08;border:1px solid #a9d1c433;border-radius:12px;padding:12px;min-width:0}.voyage-badge.earned{background:#c9ae7219;border-color:#d7c187}.voyage-badge span{font-size:23px}.voyage-badge strong{display:block;margin:5px 0;font-size:13px;color:#edf3ea}.voyage-badge small{display:block;line-height:1.35;color:#b5d0cf}.voyage-badge em{display:block;color:#e7d5a6;font-size:11px;font-style:normal;margin-top:7px}.voyage-skill{display:flex;align-items:flex-start;gap:10px;padding:12px 3px;border-bottom:1px solid #ffffff18;cursor:pointer}.voyage-skill input{width:20px;height:20px;accent-color:#dec78c;flex:none;margin:1px 0}.voyage-skill b{display:block;color:#e8f1e9;font-size:14px}.voyage-skill small{color:#bfd2d2;line-height:1.45}.voyage-treasure-controls{display:grid;grid-template-columns:1fr 1fr;gap:12px}.voyage-photo-preview{max-width:100%;max-height:320px;object-fit:contain;border:1px solid #e6d09d55;border-radius:12px;display:block;margin:10px auto}.voyage-photo-preview[hidden]{display:none}#academy-voyage input[type=file]{max-width:100%;display:block;margin:8px 0;color:#d0e1dd}.voyage-status{font-size:13px;color:#c7e2d6;min-height:1.2em;margin:9px 0 0}@media(max-width:450px){#academy-voyage{padding:15px}.voyage-badges{grid-template-columns:repeat(2,minmax(0,1fr))}.voyage-badge{padding:10px}.voyage-treasure-controls{gap:8px}.voyage-rank strong{font-size:20px}}@media print{#academy-voyage{display:none!important}}";document.head.append(style);
const section=document.createElement('section');section.className='shell';section.id='academy-voyage';section.innerHTML="<div class=\"row\"><h2>✧ Your Mermaid Voyage</h2><span class=\"pill\" id=\"voyage-badge-count\">Achievements</span></div>\n<div class=\"voyage-rank\" aria-live=\"polite\"><span class=\"voyage-rank-icon\" id=\"voyage-rank-icon\" aria-hidden=\"true\">🐚</span><div><strong id=\"voyage-rank-name\">Hatchling</strong><small id=\"voyage-rank-next\"></small></div></div>\n<div class=\"voyage-ocean\" role=\"progressbar\" aria-label=\"Training voyage\" aria-valuemin=\"0\" aria-valuemax=\"48\" aria-valuenow=\"0\" id=\"voyage-ocean\"><div class=\"voyage-water\" id=\"voyage-water\"></div><span class=\"voyage-marker\" id=\"voyage-marker\" aria-hidden=\"true\">🧜‍♀️</span></div><p class=\"muted\" id=\"voyage-distance\"></p>\n<div class=\"voyage-coach\"><h3>⚓ A note from Coach Finn</h3><p id=\"voyage-coach-note\"></p></div>\n<details class=\"voyage-fold\"><summary>🏅 Achievements <span class=\"muted\" id=\"voyage-achievement-label\"></span></summary><div class=\"voyage-body\"><p class=\"muted\">Earn milestones at your own pace. Missed days never cost you points.</p><div class=\"voyage-badges\" id=\"voyage-badges\"></div></div></details>\n<details class=\"voyage-fold\"><summary>📜 Skill Passport <span class=\"muted\" id=\"voyage-skill-count\"></span></summary><div class=\"voyage-body\"><p class=\"muted\">Check off a skill once you can do it comfortably and safely. These are self-assessments, not a certification.</p><div id=\"voyage-skills\"></div></div></details>\n<details class=\"voyage-fold\"><summary>🪙 The Treasure Chest <span class=\"muted\" id=\"voyage-chest-label\"></span></summary><div class=\"voyage-body\"><h3>Dream tail savings</h3><p class=\"muted\">Set your own treasure goal and update your saved amount whenever you like.</p><form id=\"voyage-chest-form\"><div class=\"voyage-treasure-controls\"><label class=\"field\">Goal ($)<input id=\"voyage-goal\" type=\"number\" min=\"1\" max=\"100000\" step=\".01\" required></label><label class=\"field\">Saved ($)<input id=\"voyage-saved\" type=\"number\" min=\"0\" max=\"100000\" step=\".01\" required></label></div><button type=\"submit\">Save treasure</button></form><div class=\"progress\" role=\"progressbar\" id=\"voyage-chest-progress\" aria-label=\"Savings progress\" aria-valuemin=\"0\" aria-valuemax=\"100\" aria-valuenow=\"0\"><div id=\"voyage-chest-fill\"></div></div><p class=\"muted\" id=\"voyage-chest-remaining\"></p><p id=\"voyage-chest-status\" class=\"voyage-status\" aria-live=\"polite\"></p></div></details>\n<details class=\"voyage-fold\"><summary>📸 Monthly Photo Journal</summary><div class=\"voyage-body\"><p class=\"muted\">Keep one favorite picture and caption each month, up to 12 months. Photos are compressed and saved in this browser; nothing is posted online.</p><label class=\"field\">Month<input type=\"month\" id=\"voyage-photo-month\"></label><img class=\"voyage-photo-preview\" id=\"voyage-photo-preview\" alt=\"Your saved monthly mermaid photo\" hidden><label class=\"field\">Choose a photo<input type=\"file\" id=\"voyage-photo-file\" accept=\"image/*\"></label><label class=\"field\">Monthly memory<textarea id=\"voyage-photo-note\" maxlength=\"600\" placeholder=\"A new skill, a costume, a little win...\"></textarea></label><div class=\"actions\"><button type=\"button\" id=\"voyage-photo-save\">Save memory</button><button type=\"button\" id=\"voyage-photo-delete\">Delete this month</button></div><p class=\"voyage-status\" id=\"voyage-photo-status\" aria-live=\"polite\"></p></div></details>\n<details class=\"voyage-fold\"><summary>🌙 The Mermaid’s Sanctuary</summary><div class=\"voyage-body\"><p>Some days the best thing you can do is float through life at your own pace.</p><ul><li>Settle somewhere comfortable and take a few normal, unforced breaths.</li><li>Rest or try gentle movement only if it feels good.</li><li>Have a snack, sip some water, or simply enjoy a quiet moment.</li></ul><button type=\"button\" id=\"voyage-recovery\">Log a recovery moment today</button><p class=\"voyage-status\" id=\"voyage-recovery-status\" aria-live=\"polite\"></p></div></details>\n<p class=\"muted\">Your voyage, skills, treasure and monthly memories are included in your training backup. Keep a copy if you switch devices.</p>";
const profile=byId('visitor-preferences');if(profile)profile.after(section);else document.querySelector('header').after(section);
const x=id=>section.querySelector('#'+id),moneyText=n=>n.toLocaleString('en-US',{style:'currency',currency:'USD'});
const skillRoot=x('voyage-skills');
for(const [id,name,desc] of skills){
 const label=document.createElement('label');label.className='voyage-skill';
 const cb=document.createElement('input');cb.type='checkbox';cb.dataset.skill=id;
 const info=document.createElement('span'),b=document.createElement('b'),small=document.createElement('small');
 b.textContent=name;small.textContent=desc;info.append(b,small);label.append(cb,info);skillRoot.append(label);
 cb.onchange=()=>{extras().skills[id]=cb.checked;save()};
}
function totals(){
 let active=0,rests=0,swims=0,flow=0,fullWeeks=0,goblin=false,notes=0;
 for(let i=0;i<8;i++){let weeklySwims=0;for(let j=0;j<7;j++){
  const id=i+'-'+j,n=data.notes[id]||{};
  if(n.strong||n.next||n.energy)notes++;
  if((j===1||j===4)&&n.nonSwim)goblin=true;
  if(!data.done[id])continue;
  if(j===6){rests++;continue}active++;
  if((j===1||j===4)&&!n.nonSwim){swims++;weeklySwims++}
  if(j===5)flow++;
 }if(weeklySwims===2)fullWeeks++}
 return {active,rests,swims,flow,fullWeeks,goblin,notes};
}
function badgeList(t,e){
 const s=skills.filter(([id])=>e.skills[id]===true).length;
 const recovered=Object.values(e.recovery).filter(v=>v===true).length;
 const entries=Object.values(e.photos).filter(p=>p&&(p.image||p.note)).length;
 return [
 ['🌊','First Splash','Complete your first scheduled swim.',t.swims>=1],
 ['🐚','Finding Your Fins','Check off three passport skills.',s>=3],
 ['🪸','Tide Dancer','Complete three siren movement sessions.',t.flow>=3],
 ['⭐','Pearl Collector','Complete four active training sessions.',t.active>=4],
 ['🫧','Steady Tides','Complete both planned swims in one week.',t.fullWeeks>=1],
 ['🌙','Sanctuary Keeper','Log three recovery moments or rest days.',recovered+t.rests>=3],
 ['🛟','Ocean Guardian','Check off water safety and float & roll.',e.skills.safety===true&&e.skills.float===true],
 ['📜','Mermaid Chronicler','Record three daily journal entries.',t.notes>=3],
 ['📸','Sea of Memories','Save your first monthly memory.',entries>=1],
 ['🪙','Treasure Hunter','Reach your dream tail savings goal.',e.treasure.saved>=e.treasure.goal],
 ['🧌',t.goblin?'The Land Goblins Stole My Schedule':'Secret achievement',t.goblin?'You adapted a swim day to land training or rest.':'A little mystery beneath the waves…',t.goblin]
 ];
}
function renderVoyage(){
 const e=extras(),t=totals(),rank=[...ranks].reverse().find(r=>t.active>=r[1]);
 x('voyage-rank-icon').textContent=rank[3];x('voyage-rank-name').textContent=rank[0];
 x('voyage-rank-next').textContent=t.active>=48?'All training milestones reached!':(rank[2]-t.active)+' active session'+(rank[2]-t.active===1?'':'s')+' to the next rank';
 const percent=Math.round(t.active/48*100);x('voyage-ocean').setAttribute('aria-valuenow',t.active);
 x('voyage-water').style.width=percent+'%';x('voyage-marker').style.left='clamp(18px,'+percent+'%,calc(100% - 18px))';
 x('voyage-distance').textContent=t.active+' of 48 active sessions · '+t.rests+' planned rest day'+(t.rests===1?'':'s')+' logged';
 byId('count').textContent=t.active+' / 48';byId('pct').textContent=percent+'%';byId('bar').style.width=percent+'%';
 const n=new Date(),day=Math.floor(Date.UTC(n.getFullYear(),n.getMonth(),n.getDate())/86400000);
 x('voyage-coach-note').textContent=coach[day%coach.length];
 const badges=badgeList(t,e),earned=badges.filter(b=>b[3]).length;
 x('voyage-badge-count').textContent=earned+' / '+badges.length+' earned';x('voyage-achievement-label').textContent=earned+' / '+badges.length;
 const root=x('voyage-badges');root.replaceChildren();
 badges.forEach(([emoji,title,description,won])=>{
  const card=document.createElement('div');card.className='voyage-badge'+(won?' earned':'');
  const icon=document.createElement('span');icon.textContent=won?emoji:'○';icon.setAttribute('aria-hidden','true');
  const name=document.createElement('strong');name.textContent=title;
  const desc=document.createElement('small');desc.textContent=description;
  const status=document.createElement('em');status.textContent=won?'✓ Earned':'Not yet earned';
  card.append(icon,name,desc,status);root.append(card);
 });
 x('voyage-skill-count').textContent=skills.filter(([id])=>e.skills[id]===true).length+' / '+skills.length;
 skillRoot.querySelectorAll('input').forEach(box=>box.checked=e.skills[box.dataset.skill]===true);
 const chest=e.treasure,pct=Math.min(100,Math.round(chest.saved/chest.goal*100));
 x('voyage-chest-fill').style.width=pct+'%';x('voyage-chest-progress').setAttribute('aria-valuenow',pct);x('voyage-chest-label').textContent=pct+'%';
 x('voyage-chest-remaining').textContent=chest.saved>=chest.goal?'Treasure goal reached!':moneyText(chest.saved)+' saved · '+moneyText(chest.goal-chest.saved)+' to go';
 const logged=e.recovery[dateKey()]===true;
 x('voyage-recovery').disabled=logged;x('voyage-recovery').textContent=logged?'✓ Recovery logged today':'Log a recovery moment today';
 x('voyage-recovery-status').textContent=logged?'A little rest is a victory.':Object.values(e.recovery).filter(v=>v===true).length+' sanctuary moments logged';
}
function renderChestInputs(){const chest=extras().treasure;x('voyage-goal').value=chest.goal;x('voyage-saved').value=chest.saved}
x('voyage-chest-form').onsubmit=ev=>{
 ev.preventDefault();const goal=money(x('voyage-goal').value),saved=money(x('voyage-saved').value);
 if(!goal){x('voyage-chest-status').textContent='Choose a goal above zero.';return}
 extras().treasure={goal,saved};save();renderChestInputs();x('voyage-chest-status').textContent='Treasure chest updated.';
};
x('voyage-recovery').onclick=()=>{extras().recovery[dateKey()]=true;save()};
let pendingImage=null,generation=0;
const isPhoto=v=>typeof v==='string'&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(v)&&v.length<=125000;
function renderPhoto(){
 generation++;pendingImage=null;const m=x('voyage-photo-month').value,p=own(extras().photos[m]);
 x('voyage-photo-note').value=typeof p.note==='string'?p.note:'';x('voyage-photo-file').value='';x('voyage-photo-save').disabled=false;
 const img=x('voyage-photo-preview');if(isPhoto(p.image)){img.src=p.image;img.hidden=false}else{img.removeAttribute('src');img.hidden=true}
 x('voyage-photo-delete').disabled=!Object.hasOwn(extras().photos,m);x('voyage-photo-status').textContent='';
}
async function compressPhoto(file){
 const url=URL.createObjectURL(file);
 try{
  const img=new Image();await new Promise((resolve,reject)=>{img.onload=resolve;img.onerror=reject;img.src=url});
  if(!img.naturalWidth||!img.naturalHeight)throw Error('Unreadable photo');
  const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
  for(const [max,q] of [[720,.72],[560,.62],[420,.5],[320,.42]]){
   const scale=Math.min(1,max/Math.max(img.naturalWidth,img.naturalHeight));
   canvas.width=Math.max(1,Math.round(img.naturalWidth*scale));canvas.height=Math.max(1,Math.round(img.naturalHeight*scale));
   ctx.fillStyle='#082838';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);
   const result=canvas.toDataURL('image/jpeg',q);if(isPhoto(result))return result;
  }throw Error('Photo too large')
 }finally{URL.revokeObjectURL(url)}
}
x('voyage-photo-month').value=monthKey();x('voyage-photo-month').onchange=renderPhoto;
x('voyage-photo-file').onchange=async ev=>{
 const file=ev.target.files[0];if(!file)return;const g=++generation;pendingImage=null;
 const status=x('voyage-photo-status');status.textContent='Preparing photo…';x('voyage-photo-save').disabled=true;
 try{
  if(file.size>30*1024*1024)throw Error('Photo too large');
  const result=await compressPhoto(file);if(g!==generation)return;
  pendingImage=result;const preview=x('voyage-photo-preview');preview.src=result;preview.hidden=false;status.textContent='Photo ready. Save your memory to keep it.';
 }catch{if(g===generation)status.textContent='Could not open this image. Try a JPG or PNG under 30 MB.'}
 finally{if(g===generation)x('voyage-photo-save').disabled=false}
};
x('voyage-photo-save').onclick=()=>{
 const m=x('voyage-photo-month').value,status=x('voyage-photo-status');
 if(!/^\d{4}-\d{2}$/.test(m)){status.textContent='Choose a month first.';return}
 const e=extras(),old=own(e.photos[m]),note=x('voyage-photo-note').value.trim().slice(0,600),image=pendingImage||(isPhoto(old.image)?old.image:null);
 if(!image&&!note){status.textContent='Choose a photo or write a memory first.';return}
 if(!Object.hasOwn(e.photos,m)&&Object.keys(e.photos).length>=12){status.textContent='Your journal has 12 months. Back up and remove a month before adding another.';return}
 e.photos[m]={image,note};save();renderPhoto();status.textContent='Monthly memory saved.';
};
x('voyage-photo-delete').onclick=()=>{const m=x('voyage-photo-month').value;if(!confirm('Delete this month’s saved photo and note?'))return;delete extras().photos[m];save();renderPhoto();x('voyage-photo-status').textContent='Monthly memory deleted.'};
const priorRender=render;render=function(){priorRender();renderVoyage()};
const priorSave=save;save=function(){priorSave();renderVoyage()};
// Restore all backed-up training fields, including voyage extras.
byId('file').onchange=async ev=>{
 const file=ev.target.files[0];if(!file)return;
 try{
  const backup=JSON.parse(await file.text());if(backup.app!=='mermaid-academy'||!backup.data||typeof backup.data!=='object'||Array.isArray(backup.data))throw Error('Invalid backup');
  if(!confirm('Replace current training progress and voyage with this backup?'))return;
  const incoming=backup.data;
  data={checks:own(incoming.checks),notes:own(incoming.notes),done:own(incoming.done),weeklyReviews:own(incoming.weeklyReviews),academyExtras:own(incoming.academyExtras)};
  start=parseStart(incoming.startDate)||new Date(2027,0,4,12);if(parseStart(incoming.startDate))data.startDate=incoming.startDate;
  byId('startDate').value=data.startDate||'2027-01-04';w=0;d=0;month=start.getMonth();year=start.getFullYear();
  save();render();renderChestInputs();renderPhoto();
 }catch{alert('This does not look like a Mermaid Academy backup.')}
 finally{ev.target.value=''}
};
renderChestInputs();renderPhoto();renderVoyage();
})();
