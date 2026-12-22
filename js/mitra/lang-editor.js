// js/mitra/lang-editor.js
// Shared 107-Language Editor - Edit, Copy, Paste, Delete
// Works on: index.html, mitra.html, tulu-test.html, earthquake-kavach.html, volcano-kavach.html
// OFFLINE: drafts in localStorage. ONLINE: same editor.

(function(){
  'use strict';

  const HISTORY_LIMIT = 20;

  // --- State ---
  let languages = [];
  let currentLang = null;
  let historyStack = []; // per-language, keyed below
  let historyByLang = {}; // { langId: [snapshots] }
  let isLocked = false;

  function getKey(page, shield, langId){
    return `kavach-draft:${page||'mitra'}:${shield||'general'}:${langId||'en'}`;
  }

  function getPageShield(){
    const el = document.querySelector('[data-kavach-editor]');
    return {
      page: el?.dataset.page || document.body.dataset.page || 'mitra',
      shield: el?.dataset.shield || document.body.dataset.shield || 'general'
    };
  }

  // --- Toast ---
  function toast(msg){
    let t = document.querySelector('.kavach-toast');
    if(!t){
      t = document.createElement('div');
      t.className = 'kavach-toast';
      t.style.cssText = 'position:fixed;bottom:20px;left:50%;transform:translateX(-50%);background:#111;color:#fff;padding:10px 16px;border-radius:999px;font-size:14px;z-index:9999;';
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.style.display = 'block';
    clearTimeout(t._timer);
    t._timer = setTimeout(()=> t.style.display='none', 2200);
  }

  // --- History / Undo ---
  function pushHistory(langId, value){
    if(!historyByLang[langId]) historyByLang[langId] = [];
    const stack = historyByLang[langId];
    if(stack[stack.length-1] === value) return;
    stack.push(value);
    if(stack.length > HISTORY_LIMIT) stack.shift();
  }
  function undo(langId){
    const stack = historyByLang[langId];
    if(!stack || stack.length < 2) { toast('Nothing to undo'); return null; }
    stack.pop(); // current
    const prev = stack[stack.length-1];
    return prev;
  }

  // --- Clipboard Helpers ---
  async function copyText(text){
    try{
      if(navigator.clipboard && navigator.clipboard.writeText){
        await navigator.clipboard.writeText(text);
        return true;
      }
      throw new Error('no clipboard');
    }catch(e){
      // Fallback for WebViews
      try{
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position='fixed'; ta.style.opacity='0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        return true;
      }catch(err){ return false; }
    }
  }

  async function pasteText(){
    try{
      if(navigator.clipboard && navigator.clipboard.readText){
        return await navigator.clipboard.readText();
      }
    }catch(e){}
    return null; // caller shows manual fallback
  }

  // --- Apply Language to Textarea ---
  function applyLanguage(lang, textarea){
    if(!lang || !textarea) return;
    currentLang = lang;
    textarea.lang = lang.bcp47 || lang.code;
    textarea.dir = lang.dir || 'ltr';
    textarea.spellcheck = true;
    // Font class
    textarea.className = textarea.className.replace(/\bscript-[a-z0-9]+\b/gi,'').trim();
    if(lang.fontClass) textarea.classList.add(lang.fontClass);
    if(lang.fontFamily) textarea.style.fontFamily = `'${lang.fontFamily}', system-ui, sans-serif`;
    // Update label if exists
    const label = document.querySelector('[data-lang-label]');
    if(label) label.textContent = `${lang.nativeName} • ${lang.label} (${lang.bcp47})`;
    // Load draft for this lang
    const {page, shield} = getPageShield();
    const saved = localStorage.getItem(getKey(page, shield, lang.id));
    if(saved !== null && textarea.dataset.userTyped !== '1'){
      textarea.value = saved;
    }
    pushHistory(lang.id, textarea.value);
  }

  // --- Build Picker ---
  function buildPicker(pickerEl, textarea){
    if(!pickerEl) return;
    pickerEl.innerHTML = `
      <input type="search" data-lang-search placeholder="Search 107 languages... English / ಕನ್ನಡ / Tulu" style="width:100%;padding:10px;border-radius:10px;border:1px solid #ddd;margin-bottom:8px;" />
      <div data-lang-list style="max-height:240px;overflow:auto;display:flex;flex-direction:column;gap:4px;"></div>
    `;
    const search = pickerEl.querySelector('[data-lang-search]');
    const list = pickerEl.querySelector('[data-lang-list]');

    function render(filter=''){
      const q = filter.toLowerCase().trim();
      const pinned = ['en','kn','tul-Tutg','tul-Knda','hi'];
      const sorted = [...languages].sort((a,b)=>{
        const ai = pinned.indexOf(a.id), bi = pinned.indexOf(b.id);
        if(ai!==-1 && bi!==-1) return ai-bi;
        if(ai!==-1) return -1;
        if(bi!==-1) return 1;
        return a.label.localeCompare(b.label);
      });
      const filtered = sorted.filter(l=>{
        if(!q) return true;
        return l.label.toLowerCase().includes(q) || l.nativeName.toLowerCase().includes(q) || l.code.toLowerCase().includes(q) || (l.bcp47||'').toLowerCase().includes(q);
      });
      list.innerHTML = filtered.map(l=>`
        <button type="button" data-lang-id="${l.id}" style="text-align:left;padding:9px 10px;border-radius:10px;border:1px solid #eee;background:${currentLang?.id===l.id?'#111':'#fff'};color:${currentLang?.id===l.id?'#fff':'#111'};cursor:pointer;">
          <b>${l.nativeName}</b> — ${l.label} <span style="opacity:.6">(${l.bcp47})</span> ${l.script==='Tutg'?' • 𑎡':''}
        </button>
      `).join('') || '<p style="padding:10px;opacity:.6;">No language found</p>';
      list.querySelectorAll('[data-lang-id]').forEach(btn=>{
        btn.onclick = ()=>{
          const lang = languages.find(x=>x.id===btn.dataset.langId);
          // Save current draft before switch
          saveDraft(textarea);
          applyLanguage(lang, textarea);
          render(search.value);
          toast(`Language: ${lang.label}`);
        };
      });
    }
    search.addEventListener('input', ()=> render(search.value));
    render();
  }

  // --- Draft Save ---
  function saveDraft(textarea){
    if(!currentLang) return;
    const {page, shield} = getPageShield();
    const val = textarea.value.normalize('NFC');
    localStorage.setItem(getKey(page, shield, currentLang.id), val);
  }

  // --- Init Editor ---
  async function init(){
    const textarea = document.querySelector('[data-kavach-editor] textarea, textarea[data-lang-editor], #langEditorTextarea');
    // Support both: container with data-kavach-editor OR textarea itself
    const editorTextarea = textarea;
    if(!editorTextarea) return;

    const container = editorTextarea.closest('[data-kavach-editor]') || editorTextarea.parentElement;

    // Load languages
    try{
      if(window.KavachLanguages?.loadLanguages){
        languages = await window.KavachLanguages.loadLanguages();
      } else {
        const r = await fetch('data/mitra/languages-107.json');
        const j = await r.json();
        languages = j.languages || j;
      }
    }catch(e){ languages = [{id:'en',code:'en',label:'English',nativeName:'English',bcp47:'en',script:'Latn',dir:'ltr',fontClass:'script-latn'}]; }

    // Picker
    const pickerEl = document.querySelector('[data-lang-picker]');
    buildPicker(pickerEl, editorTextarea);

    // Default lang: tul-Tutg if on tulu page else en
    const defaultId = document.body.dataset.defaultLang || 'en';
    const defLang = languages.find(l=>l.id===defaultId) || languages[0];
    applyLanguage(defLang, editorTextarea);

    // Auto-save + History
    editorTextarea.addEventListener('input', ()=>{
      editorTextarea.dataset.userTyped = '1';
      pushHistory(currentLang.id, editorTextarea.value);
      saveDraft(editorTextarea);
    });

    // Paste interception - strip HTML, NFC, insert at cursor
    editorTextarea.addEventListener('paste', (e)=>{
      e.preventDefault();
      const text = (e.clipboardData.getData('text/plain') || '').normalize('NFC');
      const start = editorTextarea.selectionStart;
      const end = editorTextarea.selectionEnd;
      const v = editorTextarea.value;
      editorTextarea.value = v.slice(0,start) + text + v.slice(end);
      editorTextarea.selectionStart = editorTextarea.selectionEnd = start + text.length;
      pushHistory(currentLang.id, editorTextarea.value);
      saveDraft(editorTextarea);
    });

    // --- Buttons ---
    // Edit / Lock
    document.querySelectorAll('[data-action="edit-lock"]').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        isLocked = !isLocked;
        editorTextarea.readOnly = isLocked;
        btn.textContent = isLocked ? '🔒 Locked - Tap to Edit' : '✏️ Edit';
        toast(isLocked ? 'Locked - Read only' : 'Editing enabled');
      });
    });

    // Copy
    document.querySelectorAll('[data-action="copy"]').forEach(btn=>{
      btn.addEventListener('click', async ()=>{
        const ok = await copyText(editorTextarea.value.normalize('NFC'));
        toast(ok ? '✅ Copied!' : 'Copy failed - select manually');
      });
    });
    // Copy with script tag
    document.querySelectorAll('[data-action="copy-tag"]').forEach(btn=>{
      btn.addEventListener('click', async ()=>{
        const tagged = `[${currentLang?.bcp47||'en'}] ${editorTextarea.value.normalize('NFC')}`;
        const ok = await copyText(tagged);
        toast(ok ? '✅ Copied with script tag!' : 'Copy failed');
      });
    });
    // Copy Bilingual
    document.querySelectorAll('[data-action="copy-bilingual"]').forEach(btn=>{
      btn.addEventListener('click', async ()=>{
        const {page, shield} = getPageShield();
        const enVal = localStorage.getItem(getKey(page, shield, 'en')) || '';
        const bilingual = enVal && currentLang?.id!=='en' ? `${enVal}\n---\n${editorTextarea.value}` : editorTextarea.value;
        const ok = await copyText(bilingual.normalize('NFC'));
        toast(ok ? '✅ Copied Bilingual!' : 'Copy failed');
      });
    });

    // Paste button
    document.querySelectorAll('[data-action="paste"]').forEach(btn=>{
      btn.addEventListener('click', async ()=>{
        const text = await pasteText();
        if(text===null){ toast('Long-press in box to Paste'); editorTextarea.focus(); return; }
        const clean = text.normalize('NFC');
        const s = editorTextarea.selectionStart, e2 = editorTextarea.selectionEnd;
        const v = editorTextarea.value;
        editorTextarea.value = v.slice(0,s) + clean + v.slice(e2);
        editorTextarea.selectionStart = editorTextarea.selectionEnd = s + clean.length;
        pushHistory(currentLang.id, editorTextarea.value);
        saveDraft(editorTextarea);
        toast('✅ Pasted');
      });
    });

    // Delete Selection / Last line
    document.querySelectorAll('[data-action="delete-selection"]').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        pushHistory(currentLang.id, editorTextarea.value);
        const s = editorTextarea.selectionStart, e2 = editorTextarea.selectionEnd;
        if(s!==e2){
          editorTextarea.value = editorTextarea.value.slice(0,s) + editorTextarea.value.slice(e2);
        } else {
          // Delete last line if nothing selected
          const lines = editorTextarea.value.split('\n');
          lines.pop();
          editorTextarea.value = lines.join('\n');
        }
        saveDraft(editorTextarea);
        toast('Deleted - Undo available');
      });
    });

    // Clear All
    document.querySelectorAll('[data-action="clear-all"]').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        if(!confirm('Clear all text for this language? You can Undo.')) return;
        pushHistory(currentLang.id, editorTextarea.value);
        editorTextarea.value = '';
        saveDraft(editorTextarea);
        toast('Cleared - Tap Undo to restore');
      });
    });

    // Undo
    document.querySelectorAll('[data-action="undo"]').forEach(btn=>{
      btn.addEventListener('click', ()=>{
        const prev = undo(currentLang.id);
        if(prev!==null){ editorTextarea.value = prev; saveDraft(editorTextarea); toast('↩️ Undone'); }
      });
    });

    // Character Pad for Kannada / Tigalari
    const pad = document.querySelector('[data-char-pad]');
    if(pad){
      const chars = currentLang?.script==='Tutg' ? ['𑎡','𑎢','𑎣','𑎤','𑎥','𑎦','𑎧'] : ['ಅ','ಆ','ಇ','ಈ','ಉ','ಊ','ಕ','ಖ','ಗ','ಘ','ಚ','ಜ','ಟ','ತ','ದ','ನ','ಪ','ಬ','ಮ','ಯ','ರ','ಲ','ವ','ಶ','ಷ','ಸ','ಹ','ಳ'];
      pad.innerHTML = chars.map(c=>`<button type="button" data-char="${c}" style="padding:8px 10px;border-radius:10px;border:1px solid #ddd;background:#fff;font-size:18px;">${c}</button>`).join('');
      pad.querySelectorAll('[data-char]').forEach(b=>{
        b.onclick = ()=>{
          const s = editorTextarea.selectionStart;
          editorTextarea.value = editorTextarea.value.slice(0,s) + b.dataset.char + editorTextarea.value.slice(editorTextarea.selectionEnd);
          editorTextarea.selectionStart = editorTextarea.selectionEnd = s + b.dataset.char.length;
          editorTextarea.focus();
        };
      });
    }
  }

  window.KavachEditor = { init, copyText, toast, getLanguages: ()=> languages, getCurrentLang: ()=> currentLang };
  document.addEventListener('DOMContentLoaded', init);
  // If DOM already loaded
  if(document.readyState!=='loading') init();

})();
