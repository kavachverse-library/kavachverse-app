// js/mitra/first-aid-kavach.js - First Aid Kavach
(function(){
  let data=null, currentId='bleeding', lang='en', timerInt=null, timerStart=0, timerTarget=0, elapsedPaused=0;
  const CACHE='kavach_first_aid_sop_cache_v1', NOTE='kavach_first_aid_note_v1';
  async function load(){
    try{ const r=await fetch('data/mitra/first-aid-sop.json'); data=await r.json(); localStorage.setItem(CACHE, JSON.stringify(data)); }
    catch(e){ const c=localStorage.getItem(CACHE); if(c) data=JSON.parse(c); }
    if(!data) return;
    lang = localStorage.getItem('kavach_first_aid_lang') || 'en';
    renderList(); renderModule();
    const note=document.querySelector('#faNote'); if(note){ note.value=localStorage.getItem(NOTE)||''; }
  }
  function getText(mod){ return mod[lang] || mod.en; }
  function renderList(){
    const bar=document.querySelector('#faModuleBar'); if(!bar) return;
    bar.innerHTML=data.modules.map(m=>`<button onclick="KavachFirstAid.select('${m.id}')" style="padding:9px 12px;border-radius:999px;border:1px solid #ddd;background:${m.id===currentId?'#111':'#fff'};color:${m.id===currentId?'#fff':'#111'};cursor:pointer;">${getText(m).title}</button>`).join('');
  }
  function renderModule(){
    const mod=data.modules.find(m=>m.id===currentId); if(!mod) return;
    const t=getText(mod);
    const panel=document.querySelector('#faPanel'); if(!panel) return;
    // Tigalari auto note
    const tigNote = lang==='tul_tutg' ? '<p><small>⚠️ Auto-Transliterated Tigalari via knda-to-tigalari.js</small></p>' : '';
    panel.innerHTML=`
      <h2>${t.title}</h2>${tigNote}
      <p><b>Diagram:</b> <img src="${mod.diagram}" alt="${t.title}" style="max-width:100%;border-radius:12px;" onerror="this.style.display='none'"><small> ${mod.diagram} - Text fallback if image fails</small></p>
      <h3>Steps 1-5</h3><ol>${t.steps.map(s=>`<li style="margin:8px 0;">${s}</li>`).join('')}</ol>
      <div style="display:flex;gap:10px;flex-wrap:wrap;"><div style="flex:1;background:#E8F5E9;padding:12px;border-radius:12px;"><b>✅ TO DO</b><ul>${t.do.map(x=>`<li>${x}</li>`).join('')}</ul></div><div style="flex:1;background:#FFEBEE;padding:12px;border-radius:12px;"><b>❌ NOT TO DO</b><ul>${t.dont.map(x=>`<li>${x}</li>`).join('')}</ul></div></div>
      <div style="margin-top:12px;"><b>⏱️ ${mod.timer.label||'Timer'}:</b> <span id="faTimer">00:00</span> <button onclick="KavachFirstAid.startTimer(${mod.timer.defaultSeconds||0},'${mod.timer.mode||'elapsed'}')">Start</button> <button onclick="KavachFirstAid.pauseTimer()">Pause</button> <button onclick="KavachFirstAid.resetTimer()">Reset</button> <span id="faBeepNote"></span></div>
    `;
    renderList();
  }
  function fmt(s){ s=Math.max(0,Math.floor(s)); return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0'); }
  function startTimer(defSec, mode){
    stopTimer(); timerStart=Date.now(); timerTarget = mode==='countdown' ? Date.now()+defSec*1000 : 0;
    timerInt=setInterval(()=>{
      const el=document.querySelector('#faTimer'); if(!el) return;
      if(mode==='countdown'){ const left=(timerTarget-Date.now())/1000; el.textContent=fmt(left); if(left<=0){ stopTimer(); el.textContent='DONE - Check patient'; try{navigator.vibrate&&navigator.vibrate([200,100,200]);}catch(e){} } }
      else { el.textContent=fmt((Date.now()-timerStart)/1000); }
    },250);
  }
  function pauseTimer(){ clearInterval(timerInt); }
  function stopTimer(){ clearInterval(timerInt); timerInt=null; }
  function resetTimer(){ stopTimer(); const el=document.querySelector('#faTimer'); if(el) el.textContent='00:00'; }
  function select(id){ currentId=id; renderModule(); }
  function setLang(l){ lang=l; localStorage.setItem('kavach_first_aid_lang',l); renderModule(); }
  function sos(){ const note=document.querySelector('#faNote')?.value||''; alert(`🆘 SOS - First Aid: ${currentId}\nNote: ${note}\nCall 108 / 112 now!`); }
  // 107-Language Support for First Aid
async function translateFirstAid(mod, targetLang){
  // If verified language, return as-is
  if(['en','kn','tul_knda','tul_tutg'].includes(targetLang)) return mod[targetLang] || mod.en;
  // Try online translation
  try{
    const res = await fetch('/api/translate', {
      method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({ text: mod.en.steps.join('\n'), from:'en', to: targetLang })
    });
    if(!res.ok) throw new Error('translate failed');
    const j = await res.json();
    // Expect j.translatedText - split back to steps
    return { title: mod.en.title + ` [${targetLang}]`, steps: (j.translatedText||'').split('\n').filter(Boolean), do: mod.en.do, dont: mod.en.dont };
  }catch(e){
    // Offline fallback - NEVER blank
    return { ...mod.en, title: mod.en.title + ' [English Fallback - Connect internet for your language]', fallback: true };
  }
}

// Listen to 107 picker from lang-editor.js
document.addEventListener('DOMContentLoaded', ()=>{
  // lang-editor.js already builds picker - hook into it
  const observer = new MutationObserver(()=>{
    const label = document.querySelector('[data-lang-label]');
    if(label && window.KavachEditor?.getCurrentLang){
      const cur = window.KavachEditor.getCurrentLang();
      if(cur && cur.id !== lang){ setLang(cur.id); }
    }
  });
  observer.observe(document.body, {childList:true, subtree:true});
});
  window.KavachFirstAid={load,selec
  window.KavachFirstAid={load,select,setLang,startTimer,pauseTimer,resetTimer,sos,translateFirstAid};
  document.addEventListener('DOMContentLoaded', load);
  if(document.readyState!=='loading') load();
})();
