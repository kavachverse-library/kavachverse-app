// KAVACH MITRA - COMMON - 107 LANGUAGES - Auto-loads in all shields
(function(){
  if(window.__mitraLoaded) return; window.__mitraLoaded = true;

  // 107 LANGUAGES - [code, name]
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
    ["fy","Frysk - Frisian"],["co","Corsu - Corsican"],["haw2","Hawaiian 2"],["kur","Kurdî - Kurdish"],
    ["sd","سنڌي - Sindhi"],["ug","ئۇيغۇرچە - Uyghur"],["tk","Türkmen - Turkmen"],["bs","Bosanski - Bosnian"]
  ];

  // Greetings - Main 30 translated, rest fallback to Namaste + English (no mistake)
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
    or:'ନମସ୍ତେ! ମୁଁ ଆପଣଙ୍କୁ ସାହାଯ୍ୟ କରିପାରିବି କି? 🛡️ କେଉଁଠାରେ ଅଟକି ଯାଇଛନ୍ତି କି?',
    as:'নমস্তে! মই আপোনাক সহায় কৰিব পাৰোঁ নে? 🛡️ ক'ৰবাত আটকি গৈছে নেকি?',
    ur:'نمستے! کیا میں آپ کی مدد کر سکتا ہوں؟ 🛡️ کہیں اٹک گئے ہیں؟',
    ne:'नमस्ते! के म तपाईंलाई मद्दत गर्न सक्छु? 🛡️ कतै अड्किनुभयो?',
    sa:'नमस्ते! अहं भवतः साहाय्यं कर्तुं शक्नोमि वा? 🛡️ कुत्रचित् बद्धः?',
    es:'¡Namaste! ¿Puedo ayudarte? 🛡️ ¿Atascado en algún lugar?',
    fr:'Namaste! Puis-je vous aider? 🛡️ Coincé quelque part?',
    de:'Namaste! Kann ich Ihnen helfen? 🛡️ Irgendwo festgefahren?',
    it:'Namaste! Posso aiutarti? 🛡️ Bloccato da qualche parte?',
    pt:'Namaste! Posso ajudar você? 🛡️ Preso em algum lugar?',
    ru:'Намасте! Могу ли я вам помочь? 🛡️ Где-то застряли?',
    ja:'ナマステ！お手伝いできますか？🛡️ どこかで困っていますか？',
    ko:'나마스테! 도와드릴까요? 🛡️ 어디에 막히셨나요?',
    zh:'你好！我可以帮你吗？🛡️ 卡在哪里了？',
    ar:'ناماستي! هل يمكنني مساعدتك؟ 🛡️ عالق في مكان ما؟',
    fa:'ناماسته! می‌توانم کمکتان کنم؟ 🛡️ جایی گیر کرده‌اید؟',
    tr:'Namaste! Size yardım edebilir miyim? 🛡️ Bir yerde takıldınız mı?',
    vi:'Namaste! Tôi có thể giúp bạn không? 🛡️ Bị kẹt ở đâu đó à?',
    th:'นมัสเต! ฉันช่วยคุณได้ไหม? 🛡️ ติดอยู่ที่ไหนหรือเปล่า?',
    id:'Namaste! Bisakah saya membantu Anda? 🛡️ Terjebak di mana?',
    sw:'Namaste! Naweza kukusaidia? 🛡️ Umekwama wapi?'
  };

  function initMitra(){
    // Hide OLD pill - Safe - Only small pill
    document.querySelectorAll('button, div, a').forEach(function(el){
      var t=(el.textContent||'').trim();
      if(t.length<40 && t.includes('Ask Kavach') && el.id!=='mitraBtn'){ el.style.display='none'; }
    });

    var style=document.createElement('style');
    style.textContent='#mitraBtn{position:fixed;bottom:20px;right:20px;background:#facc15;width:60px;height:60px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:30px;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.3);z-index:99999} #mitraBox{display:none;position:fixed;bottom:90px;right:15px;width:320px;max-width:92vw;background:#fff;border-radius:16px;box-shadow:0 8px 24px rgba(0,0,0,.3);z-index:99999;overflow:hidden;font-family:inherit} #mitraChat{height:260px;overflow-y:auto;padding:10px;font-size:14px} .mitra-q{background:#eef2ff;padding:8px;border-radius:10px;margin:5px 0} .mitra-btn{padding:7px 10px;border:1px solid #ddd;border-radius:20px;background:#fff;cursor:pointer;font-size:13px}';
    document.head.appendChild(style);

    // Build language options - 107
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
    document.getElementById('mitraSend').onclick=function(){ var i=document.getElementById('mitraInput'); var v=i.value.trim(); if(!v) return; var low=v.toLowerCase(); say('🧑 You: '+v); i.value=''; var k='other'; if(low.includes('login')||low.includes('password'))k='login'; else if(low.includes('vault'))k='vault'; else if(low.includes('add')||low.includes('upload'))k='add book'; else if(low.includes('borrow')||low.includes('read'))k='borrow'; setTimeout(function(){reply(k)},300); };
    box.querySelectorAll('.mitra-btn').forEach(function(b){ b.onclick=function(){ ask(b.dataset.q); }; });
  }
  if(document.readyState==='loading'){ document.addEventListener('DOMContentLoaded', initMitra); } else { initMitra(); }
})();
