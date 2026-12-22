// js/mitra/load-languages.js
async function loadLanguages(){
  try{
    const r = await fetch('data/mitra/languages-107.json');
    if(!r.ok) throw new Error('107 not found');
    const data = await r.json();
    return data.languages || data;
  }catch(e){
    const r2 = await fetch('data/mitra/languages.json');
    const data2 = await r2.json();
    return data2.languages || data2;
  }
}
window.KavachLanguages = { loadLanguages };
