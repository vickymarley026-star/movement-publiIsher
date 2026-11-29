(function(){
var LIVE='https://movement-publisher.base44.app';
var S={'ghostwriting':'Ghostwriting','manuscript-critique':'Manuscript Critique','editing':'Editing','formatting':'Formatting','cover-design':'Cover Design','publishing':'Publishing','promotion':'Promotion','marketing':'Marketing'};
var NAV={'about':'/about','services':'/services','case studies':'/case-studies','portfolio':'/portfolio','resources':'/resources','free resources':'/resources','see our work':'/portfolio','see our books':'/portfolio','case studies ':'/case-studies','see the full portfolio':'/portfolio','read the case studies':'/case-studies','read the full case study':'/case-studies','all services':'/services','back to home':'/','sign in':LIVE+'/login','get started':LIVE+'/register','chat with us':LIVE+'/chat'};
function go(u){location.href=u}
function slugFrom(t){t=t.toLowerCase();for(var k in S){if(t.indexOf(S[k].toLowerCase())>-1)return k}return null}
/* hero slider */
var slides=[].slice.call(document.querySelectorAll('[data-slide]')),cur=0,timer;
function show(i){cur=(i+slides.length)%slides.length;slides.forEach(function(s,j){s.hidden=j!==cur})}
function auto(){clearInterval(timer);timer=setInterval(function(){show(cur+1)},6000)}
if(slides.length){slides.forEach(function(s){
 s.querySelectorAll('[aria-label^="Go to slide"]').forEach(function(b,i){b.onclick=function(){show(i);auto()}});
 var p=s.querySelector('[aria-label="Previous slide"]'),n=s.querySelector('[aria-label="Next slide"]');
 if(p)p.onclick=function(){show(cur-1);auto()};if(n)n.onclick=function(){show(cur+1);auto()};
});auto()}
/* services dropdown */
var hdr=document.querySelector('header');
function menuLinks(cls){return '<a class="'+cls+'" href="/services">All services</a>'+Object.keys(S).map(function(k){return '<a class="'+cls+'" href="/services/'+k+'">'+S[k]+'</a>'}).join('')}
if(hdr){
 var sb=hdr.querySelector('button[aria-haspopup]');
 if(sb){var w=sb.parentNode,box=document.createElement('div');box.className='absolute left-1/2 -translate-x-1/2 top-full pt-3 z-50';box.hidden=true;
  box.innerHTML='<div class="w-[540px] rounded-xl border border-slate-200 bg-white shadow-xl p-2 grid grid-cols-2">'+menuLinks('block px-3 py-2 rounded-lg text-sm text-slate-700 hover:bg-slate-50')+'</div>';
  w.appendChild(box);w.onmouseenter=function(){box.hidden=false};w.onmouseleave=function(){box.hidden=true};sb.onclick=function(){box.hidden=!box.hidden}}
 var mb=hdr.querySelector('[aria-label="Open menu"]');
 if(mb){var m=document.createElement('div');m.hidden=true;m.className='md:hidden absolute inset-x-0 top-full bg-white border-b border-slate-200 shadow-lg px-4 py-3 flex flex-col gap-1';
  m.innerHTML=['About|/about','Case Studies|/case-studies','Portfolio|/portfolio','Resources|/resources'].map(function(x){x=x.split('|');return '<a class="block py-2 text-slate-700" href="'+x[1]+'">'+x[0]+'</a>'}).join('')+menuLinks('block py-2 text-slate-600 text-sm pl-3')+'<a class="block py-2 text-slate-700" href="'+LIVE+'/login">Sign in</a>';
  hdr.appendChild(m);mb.onclick=function(){m.hidden=!m.hidden}}
}
/* buttons that were router links */
document.addEventListener('click',function(e){
 var b=e.target.closest('button');if(!b||b.closest('[data-slide] [aria-label]')||b.getAttribute('aria-haspopup'))return;
 var t=(b.textContent||'').trim().toLowerCase().replace(/\s+/g,' ');
 if(NAV[t])return go(NAV[t]);
 var card=b.closest('div,article,li');
 if(/learn more|talk to|start a project|see the work|plan my|do this/.test(t)){
  var c=b.closest('section,article,div[class*=rounded]'),s=slugFrom(((c&&c.querySelector('h1,h2,h3,h4'))||{textContent:''}).textContent+' '+location.pathname);
  if(/see the work|see the full|case study/.test(t)){return}
  if(s&&/learn more/.test(t))return go('/services/'+s);
 }
 if(/book|discovery|talk to|start a project|chat|consult|plan my|do this|work with/.test(t))return go(LIVE+'/chat');
});
document.querySelectorAll('form').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();var p=document.createElement('p');p.className='text-sm text-violet-200 mt-3';p.textContent='Newsletter signup is not connected on this copy yet.';if(!f.nextElementSibling||f.nextElementSibling.textContent.indexOf('not connected')<0)f.after(p)})});
})();
