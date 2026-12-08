(function(){
var S=window.SITE,$=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
var lang=localStorage.getItem('lang')||'en';
function msg(en,bn){return lang==='bn'?bn:en}
function setLang(l){lang=l;try{localStorage.setItem('lang',l)}catch(e){}
 document.documentElement.lang=l;document.body.classList.toggle('bn',l==='bn');
 $$('[data-bn]').forEach(function(e){if(!e.hasAttribute('data-en'))e.setAttribute('data-en',e.innerHTML);e.innerHTML=l==='bn'?e.getAttribute('data-bn'):e.getAttribute('data-en')});
 $$('[data-bn-ph]').forEach(function(e){if(!e.hasAttribute('data-en-ph'))e.setAttribute('data-en-ph',e.getAttribute('aria-label')||'');e.setAttribute('aria-label',l==='bn'?e.getAttribute('data-bn-ph'):e.getAttribute('data-en-ph'))});
 $$('.lang button').forEach(function(b){b.classList.toggle('on',b.dataset.l===l)});
 if(window.refreshReview)window.refreshReview()}
$$('.lang button').forEach(function(b){b.onclick=function(){setLang(b.dataset.l)}});
// links
$$('[data-wa]').forEach(function(a){a.href='https://wa.me/'+S.WHATSAPP;a.target='_blank';a.rel='noopener'});
$$('[data-call]').forEach(function(a){a.href='tel:'+S.PHONE});
$$('[data-fbm]').forEach(function(a){a.href=S.FACEBOOK_MESSAGE_URL;a.target='_blank';a.rel='noopener'});
$$('[data-fb]').forEach(function(a){a.href=S.FACEBOOK_URL;a.target='_blank';a.rel='noopener'});
// menu
var mm=$('#mm'),hb=$('.hb');
hb.onclick=function(){var o=mm.classList.toggle('open');hb.textContent=o?'✕':'☰';document.body.style.overflow=o?'hidden':''};
$$('.dd').forEach(function(d){var b=$('.more',d);b.onclick=function(e){e.stopPropagation();var o=d.classList.toggle('open');b.setAttribute('aria-expanded',o)}});
document.addEventListener('click',function(){$$('.dd').forEach(function(d){d.classList.remove('open')})});
// scroll
var pr=$('#prog'),tp=$('#top');
function sc(){var h=document.documentElement,m=h.scrollHeight-h.clientHeight;pr.style.width=(m>0?h.scrollTop/m*100:0)+'%';tp.style.display=h.scrollTop>600?'block':'none'}
addEventListener('scroll',sc,{passive:true});sc();tp.onclick=function(){scrollTo({top:0,behavior:'smooth'})};
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);if(e.target.dataset.count)cnt(e.target)}})},{threshold:.15});
$$('.rv').forEach(function(e){io.observe(e)});
function cnt(e){var n=+e.dataset.count,i=0,t=setInterval(function(){i++;e.textContent=Math.round(n*i/30);if(i>=30)clearInterval(t)},35)}
// cards / steps
$$('.card,.st').forEach(function(c){c.tabIndex=0;c.onclick=function(e){if(e.target.closest('a'))return;c.classList.toggle('open')};c.onkeydown=function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();c.classList.toggle('open')}}});
// lightbox
var lb=$('.lb');$$('[data-zoom]').forEach(function(i){i.onclick=function(){$('img',lb).src=i.src;lb.classList.add('open')}});
if(lb){lb.onclick=function(){lb.classList.remove('open')};addEventListener('keydown',function(e){if(e.key==='Escape')lb.classList.remove('open')})}
// particles
var cv=$('#fx');if(cv&&!matchMedia('(prefers-reduced-motion:reduce)').matches){var x=cv.getContext('2d'),P=[],W,H;
 function rs(){W=cv.width=innerWidth;H=cv.height=innerHeight}rs();addEventListener('resize',rs);
 for(var i=0;i<(innerWidth<600?22:45);i++)P.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.6+.4,v:Math.random()*.3+.08});
 (function f(){x.clearRect(0,0,W,H);x.fillStyle='#D9B978';P.forEach(function(p){p.y-=p.v;if(p.y<0){p.y=H;p.x=Math.random()*W}x.globalAlpha=.5;x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill()});requestAnimationFrame(f)})()}
// intro
var it=$('#intro');if(it){if(sessionStorage.getItem('seen')){it.remove()}else{var go=function(){sessionStorage.setItem('seen',1);it.classList.add('out');setTimeout(function(){it.remove()},900)};setTimeout(go,2200);$('button',it).onclick=go}}
// form
var F=$('#wiz');
if(F){var step=1,N=4,sub=$$('.step',F),pg=$$('.pg i',F);
 function show(n){step=n;sub.forEach(function(s,i){s.hidden=i+1!==n});pg.forEach(function(p,i){p.classList.toggle('on',i<n)});$('#prev').style.visibility=n===1?'hidden':'visible';$('#next').hidden=n===N;$('#submit').hidden=n!==N;if(n===N)window.refreshReview();$('#wiz').scrollIntoView({behavior:'smooth',block:'start'})}
 function vals(n){return $$('[name='+n+']:checked',F).map(function(e){return e.value})}
 function v(n){var e=$('[name='+n+']',F);return e?e.value.trim():''}
 function bad(el,on,en,bn){var f=el.closest('.fld')||el.parentNode;f.classList.toggle('bad',on);var r=$('.err',f);if(r&&on)r.textContent=msg(en,bn);return on}
 function check(n){var ok=true;
  if(n===1){var g=$('[name=guardian]'),c=$('[name=phone]'),r=$('[name=relation]');
   if(bad(g,g.value.trim().length<2,'Please enter the guardian name.','অভিভাবকের নাম লিখুন।'))ok=false;
   if(bad(c,!/^(\+?88)?01[3-9]\d{8}$/.test(c.value.replace(/[\s-]/g,'')),'Enter a valid Bangladeshi mobile number (e.g. 01XXXXXXXXX).','সঠিক মোবাইল নম্বর দিন (যেমন 01XXXXXXXXX)।'))ok=false;
   if(bad(r,!r.value,'Please select a relationship.','সম্পর্ক নির্বাচন করুন।'))ok=false}
  if(n===2){var e1=$('#e-class'),e2=$('#e-sub');e1.classList.toggle('show',!vals('class').length);e2.classList.toggle('show',!vals('subject').length);if(!vals('class').length||!vals('subject').length)ok=false}
  if(n===3){var l=$('[name=location]');if(bad(l,l.value.trim().length<2,'Please enter a preferred location.','পছন্দের এলাকা লিখুন।'))ok=false;
   var m=$('#e-mode');m.classList.toggle('show',!vals('mode').length);if(!vals('mode').length)ok=false}
  if(n===4){var cs=$('[name=consent]'),e=$('#e-cons');e.classList.toggle('show',!cs.checked);if(!cs.checked)ok=false}
  return ok}
 $('#next').onclick=function(){if(check(step))show(step+1)};$('#prev').onclick=function(){show(step-1)};
 // all-subjects chip
 var all=$('[name=subject][value=All]');if(all)$$('[name=subject]').forEach(function(i){i.onchange=function(){if(i===all){$$('[name=subject]').forEach(function(o){o.checked=all.checked})}else if(!i.checked){all.checked=false}else{var rest=$$('[name=subject]').filter(function(o){return o!==all});all.checked=rest.every(function(o){return o.checked})}}});
 function build(){var s=vals('subject').filter(function(x){return x!=='All'}),dd=vals('day');
  var L=['*New Tutor Request* (via website)','','*Guardian:* '+v('guardian'),'*Contact:* '+v('phone'),'*Relation:* '+v('relation'),'',
  '*Student:* '+(v('student')||'-'),'*Class:* '+(vals('class')[0]||'-'),'*Subjects:* '+(s.join(', ')||'-')+(vals('subject').indexOf('All')>-1?' (All subjects except English)':''),'*Challenges:* '+(v('challenge')||'-'),'',
  '*Location:* '+v('location'),'*Mode:* '+(vals('mode')[0]||'-'),'*Days:* '+(dd.join(', ')||'Flexible'),'*Time:* '+(v('time')||'Flexible'),'*Start date:* '+(v('start')||'-'),'',
  '*Message:* '+(v('message')||'-'),'*Extra needs:* '+(v('extra')||'-')];return L.join('\n')}
 window.refreshReview=function(){var r=$('#review');if(r&&step===N)r.textContent=build()};
 $('#submit').onclick=function(){if(!check(4))return;var t=build(),url='https://wa.me/'+S.WHATSAPP+'?text='+encodeURIComponent(t);
  $('#wiz-form').hidden=true;var d=$('#done');d.hidden=false;$('#msgtxt').value=t;$('#go').href=url;$('#go').target='_blank';$('#go').rel='noopener';
  window.open(url,'_blank');d.scrollIntoView({behavior:'smooth'})};
 $('#copy').onclick=function(){var a=$('#msgtxt');a.select();try{navigator.clipboard.writeText(a.value)}catch(e){document.execCommand('copy')}this.textContent=msg('Copied ✓','কপি হয়েছে ✓')};
 show(1)}
setLang(lang);
})();
