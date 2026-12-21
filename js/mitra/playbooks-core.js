let maaCards=[
{id:"M1",title:"Followed on Foot"},
{id:"M2",title:"Cab / Auto Route Deviation"},
{id:"M3",title:"Online Harassment"},
{id:"M4",title:"Domestic Safety"},
{id:"M5",title:"Workplace Safety"},
{id:"M6",title:"Night Travel"},
{id:"M7",title:"Stalking / Repeated Contact"},
{id:"M8",title:"Medical Emergency"},
{id:"M9",title:"Child Safety"},
{id:"M10",title:"Elder Safety"}
];
let jeevCards=[
{id:"J1",title:"Road-Hit Dog / Cat"},
{id:"J2",title:"Injury / Bleeding"},
{id:"J3",title:"Stray Dog Bite"},
{id:"J4",title:"Snake in Home"},
{id:"J5",title:"Abandoned Puppy / Kitten"},
{id:"J6",title:"Poisoning"},
{id:"J7",title:"Heatstroke / Dehydration"},
{id:"J8",title:"Trapped Animal"},
{id:"J9",title:"Bird Fall / Injury"},
{id:"J10",title:"Cattle / Large Animal"}
];

function renderCard(c){
  return `<div style="border:1px solid #ddd;border-radius:12px;padding:14px;margin:10px 0;background:#fff"><h3>${c.id}: ${c.title}</h3><button style="background:#075E54;color:#fff;border:none;padding:10px 16px;border-radius:8px">SOS + GPS</button></div>`
}
function showCards(type){
  const list = type==='maa' ? maaCards : jeevCards;
  document.getElementById('cards').innerHTML = list.map(renderCard).join('');
}
