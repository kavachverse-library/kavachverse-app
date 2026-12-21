let maaCards=[], jeevCards=[];
let currentLang = localStorage.getItem('mitra_lang') || 'en';

async function loadCardsForLang(lang, file){
  try{
    const r = await fetch(`data/mitra/${file}-${lang}.json`);
    if(!r.ok) throw new Error('no file');
    return await r.json();
  }catch(e){
    // FALLBACK: English, never break
    const r = await fetch(`data/mitra/${file}-en.json`);
    return await r.json();
  }
}

async function loadPlaybooks(){
  maaCards = await loadCardsForLang(currentLang, 'maa-actions');
  jeevCards = await loadCardsForLang(currentLang, 'jeev-actions');
}

function renderCard(c){
  return `<div style="border:1px solid #ddd;border-radius:12px;padding:14px;margin:10px 0"><h3>${c.id}: ${c.title}</h3></div>`
}

function showCards(type){
  const list = type==='maa' ? maaCards : jeevCards;
  document.getElementById('cards').innerHTML = list.map(renderCard).join('');
}

function setLang(lang){
  currentLang = lang;
  localStorage.setItem('mitra_lang', lang);
  loadPlaybooks().then(()=>showCards('maa'));
}

loadPlaybooks();
