'use strict';
const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s));
function el(tag,txt,cls){const n=document.createElement(tag);if(txt)n.textContent=txt;if(cls)n.className=cls;return n}
const arrow='<svg class="ne" aria-hidden="true"><use href="#arr"/></svg>';
function update(){ $('header').classList.toggle('solid',scrollY>30) }
window.addEventListener('scroll',update,{passive:true});
function initPage(){
update();
if($('#cards')){
 const movie=$('#movie'),frame=movie.querySelector('iframe');
 const exitFilm=e=>{if(e.source===frame.contentWindow&&e.data==='dismiss-video')movie.close()};
 $('#film').onclick=e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  e.preventDefault();
  frame.src=$('#film').getAttribute('href');
  movie.showModal();
  window.addEventListener('message',exitFilm);
 };
 movie.onclose=()=>{
  window.removeEventListener('message',exitFilm);
  frame.removeAttribute('src');
 };

research.forEach((r,i)=>{
 const b=el('button',null,'card');
 b.innerHTML='<img src="assets/r'+(i+1)+'.webp" alt=""><span class="no">0'+(i+1)+'</span><strong>'+r.title+'</strong><small>'+r.en+'</small><span class="open">'+arrow+'</span>';
 b.setAttribute('aria-haspopup','dialog');
 b.onclick=()=>{
  $('#topic').textContent=r.title;$('#body').replaceChildren();
  r.topics.forEach((item,j)=>{
   const d=el('details'),s=el('summary');s.append(el('small','0'+(j+1)),item.title);d.append(s);
   item.text.forEach(t=>d.append(el('p',t)));d.open=j===0;
   $('#body').append(d)
  });
  $('#details').showModal();$('#details').scrollTop=0;
 };
 $('#cards').append(b)
});
all('dialog').forEach(d=>{
 d.querySelector('.close').onclick=()=>d.close();
 d.onclick=e=>{let r=d.getBoundingClientRect();if(e.target===d&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))d.close()}
});

}
if($('#papers')){
const years=Array.from(new Set(papers.map(p=>p.year))).sort().reverse();let selected='全部';
function citation(p){
 const a=el('article'),title=el('h3'),authors=el('p'),url='https://doi.org/'+p.doi;
 const link=el('a',p.title);link.href=url;link.target='_blank';link.rel='noopener';title.append(link);
 p.authors.forEach((name,i)=>{if(i)authors.append(', ');authors.append(name==='Wei Zhang'?el('b',name):name)});
 const doi=link.cloneNode(false);doi.className='doi';doi.innerHTML='DOI '+arrow;doi.title=p.doi;doi.setAttribute('aria-label','打开 DOI '+p.doi);
 a.append(title,authors,el('em',p.journal),doi);return a
}
function show(){
 const data=papers.filter(p=>selected==='全部'||p.year===selected);
 $('#results').replaceChildren();$('#status').textContent='共 '+data.length+' 篇论文';
 all('#filters button').forEach(b=>b.setAttribute('aria-pressed',String(selected===b.textContent)));
 years.forEach(year=>{
  const group=data.filter(p=>p.year===year);if(!group.length)return;
  const d=el('details'),s=el('summary',year);s.append(el('small',group.length+' 篇'));d.append(s);d.open=true;
  group.forEach(p=>d.append(citation(p)));$('#results').append(d)
 });
}
['全部',...years].forEach(y=>{const b=el('button',y);b.onclick=()=>{selected=y;show()};$('#filters').append(b)});
show();
}
if($('#mesh')){
const canvas=$('#mesh'),ctx=canvas.getContext('2d'),still=matchMedia('(prefers-reduced-motion: reduce)');
let seed=137;function rnd(){seed=seed*16807%2147483647;return seed/2147483647}
const dust=Array.from({length:350},()=>[rnd(),rnd(),rnd()]);let W,H;
function resize(){W=canvas.clientWidth;H=canvas.clientHeight;let r=Math.min(devicePixelRatio,2);canvas.width=W*r;canvas.height=H*r;ctx.setTransform(r,0,0,r,0,0);draw(0)}
function draw(t){
 ctx.clearRect(0,0,W,H);
 for(const [x,y,s] of dust){
  if(x<.41&&y>.26&&y<.78)continue;
  ctx.fillStyle='rgba(140,237,255,'+(.16+.34*s+.12*Math.cos(t+120*x))+')';
  ctx.beginPath();ctx.arc(W*x,H*y+Math.sin(t+32*x)*5,s*1.2,0,7);ctx.fill()
 }
 const n=W<650?90:202;
 for(let i=0;i<22;i++){
  ctx.fillStyle='rgba(69,231,214,'+(.14+.34*Math.pow(Math.sin(i*.14),2))+')';
  for(let j=0;j<n;j++){
   const u=j/n,v=i/21,x=u*W,y=H*(.963+.088*Math.sin(6.9*u+1.6*v+.23*t)+.054*Math.cos(11*u-.9*v-.29*t)-.24*Math.pow(u,4)+.037*v);
   if(x<W*.42&&y<H*.88)continue;
   ctx.fillRect(x,y,1.65,1.65)
  }
 }
}
let prev=0;function tick(t){if(!canvas.isConnected){window.removeEventListener("resize",resize);return;}if(!still.matches&&scrollY<H&&t-prev>48){draw(t*.001);prev=t}requestAnimationFrame(tick)}
resize();window.addEventListener('resize',resize);requestAnimationFrame(tick);

}

}
initPage();
