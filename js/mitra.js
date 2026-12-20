// KAVACH MITRA - CORE - v1.0 FINAL - FROZEN - DO NOT EDIT
// Future ideas (TuluPNG / Roman / Coming Soon) go in SEPARATE file: js/mitra-tulu.js
// If that file fails, this CORE still works.
(function(){
  if(window.__mitraLoaded) return; window.__mitraLoaded = true;
  try{

  var LANGS = [
    ["en","English"],["hi","हिन्दी - Hindi"],["kn","ಕನ್ನಡ - Kannada"],["tu","ತುಳು - Tulu"],
    ["ta","தமிழ் - Tamil"],["te","తెలుగు - Telugu"],["ml","മലയാളം - Malayalam"],["mr","मराठी - Marathi"],
    ["bn","বাংলা - Bengali"],["gu","ગુજરાતી - Gujarati"],["pa","ਪੰਜਾਬੀ - Punjabi"],["or","ଓଡ଼ିଆ - Odia"],
    ["as","অসমীয়া - Assamese"],["ur","اردو - Urdu"],["sa","संस्कृत - Sanskrit"],["ne","नेपाली - Nepali"],
    ["si","සිංහල - Sinhala"],["es","Español - Spanish"],["fr","Français - French"],["de","Deutsch - German"],
    ["it","Italiano - Italian"],["pt","Português - Portuguese"],["ru","Русский - Russian"],["uk","Українська - Ukrainian"],
    ["pl","Polski - Polish"],["nl","Nederlands - Dutch"],["sv","Svenska - Swedish"],["no","Norsk - Norwegian"],
    ["da","Dansk - Danish"],["fi","Suomi - Finnish"],["el","Ελληνικά - Greek"],["tr","Türkçe - Turkish"],
    ["ar","العربية - Arabic"],["fa","فارسی - Persian"],["he","עברית - Hebrew"],["ja","日本語 - Japanese"],
    ["ko","한국어 - Korean"],["zh","中文 - Chinese"],["yue","粵語 - Cantonese"],["id","Bahasa Indonesia"],
    ["ms","Bahasa Melayu - Malay"],["vi","Tiếng Việt - Vietnamese"],["th","ไทย - Thai"],["lo","ລາວ - Lao"],
    ["km","ខ្មែរ - Khmer"],["my","မြန်မာ - Burmese"],["fil","Filipino"],["haw","Hawaiian"],
    ["mi","Māori - Maori"],["sw","Kiswahili - Swahili"],["am","አማርኛ - Amharic"],["ha","Hausa"],
    ["yo","Yorùbá - Yoruba"],["ig","Igbo"],["zu","isiZulu - Zulu"],["xh","isiXhosa - Xhosa"],
    ["so","Soomaali - Somali"],["af","Afrikaans"],["sq","Shqip - Albanian"],["hy","Հայերեն - Armenian"],
    ["az","Azərbaycan - Azerbaijani"],["eu","Euskara - Basque"],["be","Беларуская - Belarusian"],["bg","Български - Bulgarian"],
    ["ca","Català - Catalan"],["hr","Hrvatski - Croatian"],["cs","Čeština - Czech"],["et","Eesti - Estonian"],
    ["gl","Galego - Galician"],["ka","ქართული - Georgian"],["ht","Kreyòl - Haitian"],["hu","Magyar - Hungarian"],
    ["is","Íslenska - Icelandic"],["ga","Gaeilge - Irish"],["jw","Basa Jawa - Javanese"],["kk","Қазақша - Kazakh"],
    ["ky","Кыргызча - Kyrgyz"],["lv","Latviešu - Latvian"],["lt","Lietuvių - Lithuanian"],["lb","Lëtzebuergesch - Luxembourgish"],
    ["mk","Македонски - Macedonian"],["mg","Malagasy"],["mt","Malti - Maltese"],["mn","Монгол - Mongolian"],
    ["ps","پښتو - Pashto"],["ro","Română - Romanian"],["sr","Српски - Serbian"],["sk","Slovenčina - Slovak"],
    ["sl","Slovenščina - Slovenian"],["su","Basa Sunda - Sundanese"],["tg","Тоҷикӣ - Tajik"],["tt","Татарча - Tatar"],
    ["uz","O'zbek - Uzbek"],["cy","Cymraeg - Welsh"],["yi","ייִדיש - Yiddish"],["eo","Esperanto"],
    ["la","Latina - Latin"],["hmn","Hmoob - Hmong"],["ceb","Bisaya - Cebuano"],["ny","Chichewa"],
    ["st","Sesotho - Sotho"],["sn","Shona"],["sm","Samoan"],["gd","Gàidhlig - Scots Gaelic"],
    ["fy","Frysk - Frisian"],["co","Corsu - Corsican"],["kur","Kurdî - Kurdish"],
    ["sd","سنڌي - Sindhi"],["ug","ئۇيغۇرچە - Uyghur"],["tk","Türkmen - Turkmen"],["bs","Bosanski - Bosnian"]
  ];

  var GREET = {
    en:'Namaste! May I help you? 🛡️ Stuck anywhere? Tap a button below or type your problem.',
    hi:'नमस्ते! मैं आपकी मदद कर सकता हूँ? 🛡️ कहीं अटके हैं? नीचे बटन दबाएँ।',
    kn:'ನಮಸ್ತೆ! ನಾನು ನಿಮಗೆ ಸಹಾಯ ಮಾಡಬಹುದೇ? 🛡️ ಎಲ್ಲಾದರೂ ಸಿಲುಕಿಕೊಂಡಿದ್ದೀರಾ? ಕೆಳಗಿನ ಬಟನ್ ಒತ್ತಿ.',
    tu:'ನಮಸ್ಕಾರ್! ಯಾನ್ ನಿಕ್ಕ್ ಸಹಾಯ ಮಲ್ಪುವೆ? 🛡️ ಏರೆಡ್ ಸಿಕ್ಕೊಂಡೆರ್? ತಿರ್ತ್ ಬಟನ್ ಒತ್ತ್ ಲೆ.',
    ta:'வணக்கம்! நான் உங்களுக்கு உதவலாமா? 🛡️ எங்காவது சிக்கிக்கொண்டீர்களா?',
    te:'నమస్తే! నేను మీకు సహాయం చేయగలనా? 🛡️ ఎక్కడైనా చిక్కుకున్నారా?',
    ml:'നമസ്തേ! ഞാൻ നിങ്ങളെ സഹായിക്കട്ടെ? 🛡️ എവിടെയെങ്കിലും കുടുങ്ങിയോ?',
    mr:'नमस्ते! मी तुम्हाला मदत करू का? 🛡️ कुठे अडकलात का?',
    bn:'নমস্তে! আমি কি আপনাকে সাহায্য করতে পারি? 🛡️ কোথাও আটকে গেছেন?',
    gu:'નમસ્તે! શું હું તમને મદદ કરી શકું? 🛡️ ક્યાંક અટકી ગયા છો?',
    pa:'ਨਮਸਤੇ! ਕੀ ਮੈਂ ਤੁਹਾਡੀ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ? 🛡️ ਕਿਤੇ ਫਸ ਗਏ ਹੋ?',
    es:'¡Namaste! ¿Puedo ayudarte? 🛡️ ¿Atascado en algún lugar?',
    fr:'Namaste! Puis-je vous aider? 🛡️ Coincé quelque part?',
    de:'Namaste! Kann ich Ihnen helfen? 🛡️ Irgendwo festgefahren?',
    ar:'ناماستي! هل يمكنني مساعدتك؟ 🛡️ عالق في مكان ما؟',
    ja:'ナマステ！お手伝いできますか？🛡️ どこかで困っていますか？',
    ko:'나마스테! 도와드릴까요? 🛡️ 어디에 막히셨나요?',
    zh:'你好！我可以帮你吗？🛡️ 卡在哪里了？'
  };

  function initMitra(){
    // Hide OLD pill - safe, only small pill
    document.querySelectorAll('button, div, a').forEach(function(el){
      var t=(el.textContent||'').trim();
      if(t.length<40 && t.indexOf('Ask Kavach')!==-1 && el.id!=='mitraBtn'){ el.style.display='none'; }
    });
    var style=document.createElement('style');
    style.textContent='#mitraBtn{position:fixed;bottom:20px;right:20px;background:#facc15;width:60px;height:60px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:30px;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.3);z-index:99999} #mitraBox{display:none;position:fixed;bottom:90px;right:15px;width:320px;max-width:92vw;background:#fff;border-radius:16px;box-shadow:0 8px 24px rgba(0,0,0,.3);z-index:99999;overflow:hidden;font-family:inherit} #mitraChat{height:260px;overflow-y:auto;padding:10px;font-size:14px} .mitra-q{background:#eef2ff;padding:8px;border-radius:10px;margin:5px 0} .mitra-btn{padding:7px 10px;border:1px solid #ddd;border-radius:20px;background:#fff;cursor:pointer;font-size:13px}';
    document.head.appendChild(style);
    var opts=''; LANGS.forEach(function(l){ opts+='<option value="'+l[0]+'">'+l[1]+'</option>'; });
    var btn=document.createElement('div'); btn.id='mitraBtn'; btn.textContent='🛡️';
    var box=document.createElement('div'); box.id='mitraBox';
    box.innerHTML='<div style="background:#1e3a8a;color:#fff;padding:12px;font-weight:bold">🛡️ Kavach Mitra <span style="font-weight:normal;font-size:12px">— Ask me, I will help</span><span id="mitraClose" style="float:right;cursor:pointer">✕</span></div><div style="padding:6px 10px;background:#fff7ed;display:flex;gap:6px;align-items:center"><span style="font-size:13px">🌍</span><select id="mitraLang" style="flex:1;padding:6px;border:1px solid #ddd;border-radius:8px">'+opts+'</select></div><div id="mitraChat"></div><div style="display:flex;flex-wrap:wrap;gap:5px;padding:8px"><button class="mitra-btn" data-q="login">Login Stuck?</button><button class="mitra-btn" data-q="vault">Vault PIN Forgot?</button><button class="mitra-btn" data-q="add book">Add Book?</button><button class="mitra-btn" data-q="borrow">Borrow Book?</button></div><div style="display:flex;padding:8px;border-top:1px solid #eee"><input id="mitraInput" placeholder="Type your problem..." style="flex:1;padding:8px;border:1px solid #ddd;border-radius:8px"><button id="mitraSend" style="background:#1e3a8a;color:#fff;border:none;padding:8px 12px;border-radius:8px;margin-left:5px">Send</button></div>';
    document.body.appendChild(btn); document.body.appendChild(box);
    function say(t){ var c=document.getElementById('mitraChat'); c.innerHTML+='<div class="mitra-q">'+t+'</div>'; c.scrollTop=c.scrollHeight; }
    function reply(k){
      var a={ login:'✅ Login Help:<br>1. Mobile + PIN → Login<br>2. Forgot? Tap Forget PIN → Set new PIN.', vault:'✅ Vault Help:<br>1. Vault PIN is 4-digit, different from Login PIN.<br>2. Forgot? Tap Change Vault PIN → Old → New.<br>3. Old also forgot? Use Generate Backup Code in Maa Vault.', 'add book':'✅ Add Book:<br>1. Add Book → Title + Author + Category<br>2. Upload PDF + Cover → Upload Book.', borrow:'✅ Borrow:<br>1. Catalogue → View PDF / Borrow<br>2. Read in Secure Reader.', other:'I understand 🙂 Try: Login / Vault / Add Book / Borrow<br>Or type in Kannada / Hindi / English.<br>Urgent? WhatsApp Admin.' }[k]||'I understand 🙂 Try: Login / Vault / Add Book / Borrow';
      say('🛡️ Mitra: '+a);
    }
    function ask(k){ say('🧑 You: '+k); setTimeout(function(){reply(k)},300); }
    btn.onclick=function(){ var b=document.getElementById('mitraBox'); var open=b.style.display==='block'; b.style.display=open?'none':'block'; if(!open && !b.dataset.open){ b.dataset.open=1; var ul=(navigator.language||'en').slice(0,2); if(!GREET[ul]) ul='en'; document.getElementById('mitraLang').value=ul; say(GREET[ul]); } };
    document.getElementById('mitraClose').onclick=function(){ document.getElementById('mitraBox').style.display='none'; };
    document.getElementById('mitraLang').onchange=function(){ say(GREET[this.value] || ('Namaste! May I help you? 🛡️')); };
    document.getElementById('mitraSend').onclick=function(){ var i=document.getElementById('mitraInput'); var v=i.value.trim(); if(!v) return; var low=v.toLowerCase(); say('🧑 You: '+v); i.value=''; var k='other'; if(low.indexOf('login')!==-1||low.indexOf('password')!==-1)k='login'; else if(low.indexOf('vault')!==-1)k='vault'; else if(low.indexOf('add')!==-1||low.indexOf('upload')!==-1)k='add book'; else if(low.indexOf('borrow')!==-1||low.indexOf('read')!==-1)k='borrow'; setTimeout(function(){reply(k)},300); };
    box.querySelectorAll('.mitra-btn').forEach(function(b){ b.onclick=function(){ ask(b.dataset.q); }; });

    // SAFE HOOK for future ideas - If mitra-tulu.js loads later, it can add features WITHOUT touching this file
    window.MitraCore = { say: say, reply: reply, lang: function(){ return document.getElementById('mitraLang').value; } };
    if(window.MitraExtensions){ window.MitraExtensions.forEach(function(fn){ try{ fn(window.MitraCore); }catch(e){} }); }
  }
  if(document.readyState==='loading'){ document.addEventListener('DOMContentLoaded', initMitra); } else { initMitra(); }
  }catch(e){ console.log('Mitra core safe - still loading'); }
})();
