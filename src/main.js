import './style.css';

const state = {
  page: 'home',
  completed: JSON.parse(localStorage.getItem('dca_completed') || '[]'),
  questionsUsed: Number(localStorage.getItem('dca_questions_used') || 0),
  volume: Number(localStorage.getItem('dca_volume') || 70)
};

const lessons = [
  {id:1,title:'Computer Fundamentals',desc:'कंप्यूटर का परिचय, हार्डवेयर और सॉफ्टवेयर',days:1},
  {id:2,title:'Operating System',desc:'Windows, files, folders और settings',days:2},
  {id:3,title:'MS Word',desc:'Document बनाना और formatting',days:3},
  {id:4,title:'MS Excel',desc:'Spreadsheet, formulas और charts',days:4},
  {id:5,title:'PowerPoint',desc:'Presentation और slide design',days:5},
  {id:6,title:'Internet & Email',desc:'Browser, search और email basics',days:6},
  {id:7,title:'Digital Skills',desc:'Online safety और practical skills',days:7}
];

function save() {
  localStorage.setItem('dca_completed', JSON.stringify(state.completed));
  localStorage.setItem('dca_questions_used', String(state.questionsUsed));
  localStorage.setItem('dca_volume', String(state.volume));
}
function header() {
  return `<header><div class="brand"><div class="logo">D</div><div><b>DCA PRO</b><small>Smart Computer Learning</small></div></div><button class="avatar" data-page="settings">Y</button></header>`;
}
function nav() {
  const items=[['home','⌂','Home'],['course','▤','Course'],['tutor','✦','AI Tutor'],['progress','◷','Progress'],['settings','⚙','Settings']];
  return `<nav>${items.map(([id,ic,label])=>`<button class="${state.page===id?'active':''}" data-page="${id}"><span>${ic}</span>${label}</button>`).join('')}</nav>`;
}
function home() {
  const done=state.completed.length, pct=Math.round(done/lessons.length*100);
  return `<section class="welcome"><span class="eyebrow">NAMASTE</span><h1>Welcome, Yogesh</h1><p>आज कुछ नया सीखते हैं। आपकी DCA learning journey यहाँ से शुरू होती है।</p><div class="progress-line"><i style="width:${pct}%"></i></div><small>${done} / ${lessons.length} lessons completed · ${pct}%</small></section>
  <h2>Continue Learning</h2><article class="feature"><div class="feature-icon">💻</div><div class="grow"><b>${lessons.find(x=>!state.completed.includes(x.id))?.title || 'Course completed!'}</b><p>अपना अगला lesson जारी रखें।</p></div><button class="primary" data-page="course">Open</button></article>
  <h2>Your Learning Tools</h2><div class="grid">
  <button class="tile" data-page="course"><span>📚</span><b>14-Day Course</b><small>Daily lessons & tasks</small></button>
  <button class="tile" data-page="tutor"><span>✦</span><b>Personal AI Tutor</b><small>Ask learning questions</small></button>
  <button class="tile" data-page="progress"><span>📈</span><b>Progress Report</b><small>Scores & weak areas</small></button>
  <button class="tile" data-page="settings"><span>🎧</span><b>Study Settings</b><small>Sound & preferences</small></button></div>
  <footer>Made by <b>Yogesh</b></footer>`;
}
function course() {
  return `<h1>14-Day Learning Course</h1><p class="muted">हर दिन lesson पढ़ें और task पूरा करके progress बढ़ाएँ।</p>
  ${lessons.map((l)=>`<article class="lesson"><div class="day">DAY ${String(l.days).padStart(2,'0')}</div><div class="grow"><b>${l.title}</b><p>${l.desc}</p></div><button class="${state.completed.includes(l.id)?'done':'outline'}" data-complete="${l.id}">${state.completed.includes(l.id)?'Done ✓':'Complete'}</button></article>`).join('')}
  <footer>Made by <b>Yogesh</b></footer>`;
}
function tutor() {
  return `<h1>Personal AI Tutor</h1><p class="muted">अपना DCA से जुड़ा सवाल लिखें। इस शुरुआती build में demo answers हैं; असली AI जोड़ने के लिए सुरक्षित backend/API setup अगला चरण होगा।</p>
  <div class="chatbox" id="chat"><div class="bubble bot">नमस्ते Yogesh! आज आप क्या सीखना चाहते हैं?</div></div>
  <form id="askForm"><textarea id="question" placeholder="अपना सवाल लिखें..." required></textarea><button class="primary wide">Ask Tutor</button></form>
  <small class="muted">Demo limit: ${state.questionsUsed}/3 questions used</small><footer>Made by <b>Yogesh</b></footer>`;
}
function progress() {
  const pct=Math.round(state.completed.length/lessons.length*100);
  return `<h1>Your Progress</h1><div class="score"><strong>${pct}%</strong><span>Course completion</span><div class="progress-line"><i style="width:${pct}%"></i></div></div>
  <div class="stats"><article><b>${state.completed.length}</b><small>Completed</small></article><article><b>${lessons.length-state.completed.length}</b><small>Remaining</small></article><article><b>${state.questionsUsed}</b><small>Tutor questions</small></article></div>
  <h2>Learning Areas</h2>${lessons.map(l=>`<div class="area"><span>${l.title}</span><b>${state.completed.includes(l.id)?'Completed':'Pending'}</b></div>`).join('')}
  <footer>Made by <b>Yogesh</b></footer>`;
}
function settings() {
  return `<h1>Settings</h1><article class="setting"><div><b>Study sound volume</b><p>Background audio control will be connected in a later step.</p></div><b>${state.volume}%</b></article><input id="volume" type="range" min="0" max="100" value="${state.volume}"><article class="setting"><div><b>App information</b><p>YOGESH DCA PRO · Version 1.0</p><small>Made by Yogesh</small></div></article><button class="outline wide" id="reset">Reset learning progress</button><footer>Made by <b>Yogesh</b></footer>`;
}
function render() {
  const pages={home,course,tutor,progress,settings};
  document.querySelector('#app').innerHTML=`<div class="shell">${header()}<main>${pages[state.page]()}</main>${nav()}</div>`;
  document.querySelectorAll('[data-page]').forEach(b=>b.addEventListener('click',()=>{state.page=b.dataset.page;render()}));
  document.querySelectorAll('[data-complete]').forEach(b=>b.addEventListener('click',()=>{const id=Number(b.dataset.complete);state.completed=state.completed.includes(id)?state.completed.filter(x=>x!==id):[...state.completed,id];save();render()}));
  const form=document.querySelector('#askForm');
  if(form) form.addEventListener('submit',e=>{e.preventDefault();const q=document.querySelector('#question').value.trim();if(!q)return;if(state.questionsUsed>=3){alert('Demo limit reached.');return;}state.questionsUsed++;save();const chat=document.querySelector('#chat');chat.insertAdjacentHTML('beforeend',`<div class="bubble user">${escapeHtml(q)}</div><div class="bubble bot">यह demo mode है। असली AI उत्तर के लिए Gemini API को सुरक्षित backend से जोड़ना बाकी है। अभी आप Course सेक्शन में संबंधित lesson पढ़ सकते हैं।</div>`);document.querySelector('#question').value='';});
  const vol=document.querySelector('#volume'); if(vol)vol.addEventListener('input',()=>{state.volume=Number(vol.value);save();});
  const reset=document.querySelector('#reset');if(reset)reset.addEventListener('click',()=>{if(confirm('क्या progress reset करना है?')){state.completed=[];state.questionsUsed=0;save();render()}});
}
function escapeHtml(s){return s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
render();
