let maaCards=[], jeevCards=[];
async function loadPlaybooks(){
  maaCards=await fetch('data/mitra/maa-actions.json').then(r=>r.json());
  jeevCards=await fetch('data/mitra/jeev-actions.json').then(r=>r.json());
}
function renderCard(c){
  return `<div style="border:1px solid #ddd;border-radius:12px;padding:14px;margin:10px 0"><h3>${c.id}: ${c.title}</h3><ol>${c.steps.map(s=>`<li>${s}</li>`).join('')}</ol><button>${c.action}</button><p>📞 ${c.helpline}</p></div>`;
}
function showCards(type){
  const list=type==='maa'?maaCards:jeevCards;
  document.getElementById('cards').innerHTML=list.map(renderCard).join('');
}
loadPlaybooks();
