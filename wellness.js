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
  const now=new Date(),start=new Date(2026,11,14,12);
  const current=new Date(now.getFullYear(),now.getMonth(),now.getDate(),12);
  const delta=Math.round((current-start)/86400000);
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
