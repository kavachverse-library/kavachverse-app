// KAVACH MITRA - COMMON - Auto-loads in all shields - DO NOT COPY TO HTML
(function(){
  if(window.__mitraLoaded) return; window.__mitraLoaded = true;

  function initMitra(){
    // Hide OLD Ask Kavach pill - Safe - Only small pill, not big div
document.querySelectorAll('button, div, a').forEach(function(el){
  var t = (el.textContent || '').trim();
  // Only if text is SHORT (pill) + contains Ask Kavach + no big children
  if(t.length < 40 && t.includes('Ask Kavach') && el.id !== 'mitraBtn'){
    el.style.display = 'none';
  }
});

    // 1. CSS - No clash
    var style = document.createElement('style');
    style.textContent = '#mitraBtn{position:fixed;bottom:20px;right:20px;background:#facc15;width:60px;height:60px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:30px;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.3);z-index:99999} #mitraBox{display:none;position:fixed;bottom:90px;right:15px;width:320px;max-width:92vw;background:#fff;border-radius:16px;box-shadow:0 8px 24px rgba(0,0,0,.3);z-index:99999;overflow:hidden;font-family:inherit} #mitraChat{height:280px;overflow-y:auto;padding:10px;font-size:14px} .mitra-q{background:#eef2ff;padding:8px;border-radius:10px;margin:5px 0} .mitra-btn{padding:7px 10px;border:1px solid #ddd;border-radius:20px;background:#fff;cursor:pointer;font-size:13px}';
    document.head.appendChild(style);

    // 2. HTML - Auto-injected
    var btn = document.createElement('div'); btn.id='mitraBtn'; btn.textContent='🛡️';
    var box = document.createElement('div'); box.id='mitraBox';
    box.innerHTML = '<div style="background:#1e3a8a;color:#fff;padding:12px;font-weight:bold">🛡️ Kavach Mitra <span style="font-weight:normal;font-size:12px">— Ask me, I will help</span><span id="mitraClose" style="float:right;cursor:pointer">✕</span></div><div id="mitraChat"></div><div style="display:flex;flex-wrap:wrap;gap:5px;padding:8px"><button class="mitra-btn" data-q="login">Login Stuck?</button><button class="mitra-btn" data-q="vault">Vault PIN Forgot?</button><button class="mitra-btn" data-q="add book">Add Book?</button><button class="mitra-btn" data-q="borrow">Borrow Book?</button></div><div style="display:flex;padding:8px;border-top:1px solid #eee"><input id="mitraInput" placeholder="Type your problem..." style="flex:1;padding:8px;border:1px solid #ddd;border-radius:8px"><button id="mitraSend" style="background:#1e3a8a;color:#fff;border:none;padding:8px 12px;border-radius:8px;margin-left:5px">Send</button></div>';
    document.body.appendChild(btn); document.body.appendChild(box);

    function say(t){ var c=document.getElementById('mitraChat'); c.innerHTML+='<div class="mitra-q">'+t+'</div>'; c.scrollTop=c.scrollHeight; }
    function reply(k){
      var a={ login:'✅ Login Help:<br>1. Mobile + PIN → Login<br>2. Forgot? Tap Forget PIN → Set new PIN.', vault:'✅ Vault Help:<br>1. Vault PIN is 4-digit, different from Login PIN.<br>2. Forgot? Tap Change Vault PIN → Old → New.<br>3. Old also forgot? Use Generate Backup Code in Maa Vault.', 'add book':'✅ Add Book:<br>1. Add Book → Title + Author + Category<br>2. Upload PDF + Cover → Upload Book.', borrow:'✅ Borrow:<br>1. Catalogue → View PDF / Borrow<br>2. Read in Secure Reader.', other:'I understand 🙂 Try: Login / Vault / Add Book / Borrow<br>Or type in Kannada / Hindi / English.<br>Urgent? WhatsApp Admin.' }[k]||'I understand 🙂 Try: Login / Vault / Add Book / Borrow';
      say('🛡️ Mitra: '+a);
    }
    function ask(k){ say('🧑 You: '+k); setTimeout(function(){reply(k)},300); }

    btn.onclick=function(){ var b=document.getElementById('mitraBox'); var open=b.style.display==='block'; b.style.display=open?'none':'block'; if(!open && !b.dataset.open){ b.dataset.open=1; say('Namaste! I am Kavach Mitra 🛡️. Stuck anywhere? Tap a button below or type your problem.'); } };
    document.getElementById('mitraClose').onclick=function(){ document.getElementById('mitraBox').style.display='none'; };
    document.getElementById('mitraSend').onclick=function(){ var i=document.getElementById('mitraInput'); var v=i.value.trim(); if(!v) return; var low=v.toLowerCase(); say('🧑 You: '+v); i.value=''; var k='other'; if(low.includes('login')||low.includes('password'))k='login'; else if(low.includes('vault'))k='vault'; else if(low.includes('add')||low.includes('upload'))k='add book'; else if(low.includes('borrow')||low.includes('read'))k='borrow'; setTimeout(function(){reply(k)},300); };
    box.querySelectorAll('.mitra-btn').forEach(function(b){ b.onclick=function(){ ask(b.dataset.q); }; });
  }

  // Wait for body - Fixes Maa no-button issue
  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', initMitra);
  } else {
    initMitra();
  }
})();
