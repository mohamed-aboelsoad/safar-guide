(function(){
function $(i){return document.getElementById(i)}
// search card
var sw=$('sw');
if(sw){
 var tab='f';
 var d1=$('sw-d1'),d2=$('sw-d2');var t=new Date();var iso=function(x){return x.toISOString().slice(0,10)};d1.min=iso(t);d2.min=iso(t);
 d1.addEventListener('change',function(){d2.min=d1.value||iso(t);if(d2.value&&d2.value<d1.value)d2.value=''});
 function setTab(x){tab=x;[].forEach.call(sw.querySelectorAll('.t'),function(b){b.classList.toggle('on',b.dataset.tab===x)});
  var h=x==='h';document.querySelectorAll('#swf .fl')[0].style.display=h?'none':'';
  $('sw-tolabel').textContent=h?'الوجهة':'إلى';$('sw-d1l').textContent=h?'تاريخ الوصول':'تاريخ الذهاب';$('sw-d2l').textContent=h?'تاريخ المغادرة':'تاريخ العودة';
  $('sw-to').value=h?'إسطنبول':'إسطنبول';}
 [].forEach.call(sw.querySelectorAll('.t'),function(b){b.addEventListener('click',function(){setTab(b.dataset.tab)})});
 $('sw-go').addEventListener('click',function(){var m=$('sw-msg');
  if(!d1.value){m.textContent='اختار التاريخ الأول.';return}
  m.textContent='تم تسجيل بحثك ('+(tab==='f'?'طيران':'فنادق')+'). النتائج الحية هتظهر هنا بعد ربط مزوّد الحجز، ولسه مش متاحة.'});
}
// visa checker
window.visaCheck=function(p){
 if(p.pass==='off')return{k:'ok',t:'أصحاب الجوازات الرسمية المصرية معفيين من التأشيرة لحد 90 يوم، حسب وزارة الخارجية التركية.'};
 var a=p.age;if(!(a>=0&&a<=120))return{k:'warn',t:'اكتب السن بشكل صحيح.'};
 if(a<15||a>45)return{k:'ok',t:'سنك أقل من 15 أو أكتر من 45: حسب وزارة الخارجية التركية تقدر تقدم على الفيزا الإلكترونية من غير شروط إضافية. قدّم من الموقع الرسمي فقط.'};
 if(!p.doc||!p.air)return{k:'warn',t:'جاوب على كل الأسئلة.'};
 if(p.doc==='y'&&p.air==='y')return{k:'ok',t:'مطابق للشروط المعلنة: عمرك بين 15 و45، ومعاك تأشيرة أو إقامة سارية مقبولة، وهتسافر على شركة طيران من المعتمدة. تقدر تقدم على الفيزا الإلكترونية (30 يوم، دخول واحد). راجع شروط مستندك على الموقع الرسمي.'};
 var m=[];if(p.doc!=='y')m.push('مفيش تأشيرة أو إقامة سارية مقبولة (أمريكا/بريطانيا/أيرلندا/شنغن)');if(p.air!=='y')m.push('شركة الطيران مش من المعتمدة (التركية، AJet، بيجاسوس، مصر للطيران، إير كايرو)');
 return{k:'no',t:'مش مطابق لشروط الفيزا الإلكترونية: '+m.join('، ')+'. الحل المعلن: التقديم عن طريق القنصلية التركية.'};
};
var cg=$('c-go');
if(cg)cg.addEventListener('click',function(){var r=visaCheck({pass:$('c-pass').value,age:parseInt($('c-age').value,10),doc:$('c-doc').value,air:$('c-air').value});
 var e=$('c-res');e.hidden=false;e.className='res '+r.k;e.textContent=r.t;});
// cost calc
window.calcCost=function(v){var n=Math.max(1,v.n||1),nt=v.nt||0,days=nt+1;
 var flights=(v.fl||0)*n,hotel=(v.ho||0)*nt,food=(v.fd||0)*n*days,visa=(v.vi||0)*n;
 var total=flights+hotel+food+(v.tr||0)+visa+(v.in||0)+(v.ot||0);
 return{flights:flights,hotel:hotel,food:food,tr:v.tr||0,visa:visa,ins:v.in||0,ot:v.ot||0,total:total,perPerson:total/n,days:days};};
function num(i){var x=parseFloat($(i).value);return isNaN(x)||x<0?0:x}
function upd(){var c=calcCost({fl:num('k-fl'),n:Math.floor(num('k-n'))||1,ho:num('k-ho'),nt:Math.floor(num('k-nt')),fd:num('k-fd'),tr:num('k-tr'),vi:num('k-vi'),in:num('k-in'),ot:num('k-ot')});
 var u=$('k-cur').value||'',f=function(x){return Math.round(x).toLocaleString('en-US')+' '+u};
 $('k-res').innerHTML='<div class="tot"><small>الإجمالي</small><b>'+f(c.total)+'</b></div><div class="tot"><small>للفرد</small><b>'+f(c.perPerson)+'</b></div><ul><li>طيران: '+f(c.flights)+'</li><li>فندق: '+f(c.hotel)+'</li><li>أكل ومصاريف ('+c.days+' يوم): '+f(c.food)+'</li><li>مواصلات: '+f(c.tr)+'</li><li>فيزا: '+f(c.visa)+'</li><li>تأمين: '+f(c.ins)+'</li><li>تانية: '+f(c.ot)+'</li></ul>';}
if($('calc')){[].forEach.call($('calc').querySelectorAll('input'),function(i){i.addEventListener('input',upd)});upd();}
// demo hook for screenshots
if(location.hash==='#demo'){
 if(sw){setTab&&0}
}

// plane transition
var RMq=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var PL='<svg viewBox="0 0 120 60" width="96" height="48"><path d="M10 30 L96 30 Q112 30 114 34 Q112 38 96 38 L10 38Z" fill="#fff"/><path d="M52 31 L28 4 L38 4 L72 31Z" fill="#e8f0f4"/><path d="M52 37 L28 62 L38 62 L72 37Z" fill="#cfdde5"/><path d="M12 31 L2 14 L10 14 L22 31Z" fill="#d6453d"/><circle cx="86" cy="33" r="1.8" fill="#0a2b45"/><circle cx="76" cy="33" r="1.8" fill="#0a2b45"/><circle cx="66" cy="33" r="1.8" fill="#0a2b45"/></svg>';
function fx(){var d=document.createElement('div');d.id='fx';d.innerHTML='<div class="fxp">'+PL+'</div>';document.body.appendChild(d);return d}
window.planeGo=function(url){
 if(RMq||document.documentElement.dataset.noanim){location.href=url;return}
 var d=fx();d.style.transform='translateX(100%)';d.getBoundingClientRect();
 d.style.transition='transform .75s cubic-bezier(.6,0,.3,1)';d.style.transform='translateX(0)';
 try{sessionStorage.setItem('fly','1')}catch(e){}
 setTimeout(function(){location.href=url},800)};
document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[data-fly]');if(!a||e.metaKey||e.ctrlKey)return;e.preventDefault();window.planeGo(new URL(a.getAttribute('href'),document.URL).href)});
try{if(sessionStorage.getItem('fly')&&!RMq&&location.hash.indexOf('nofly')<0){sessionStorage.removeItem('fly');var d2=fx();d2.style.transform='translateX(0)';d2.getBoundingClientRect();d2.style.transition='transform .7s cubic-bezier(.5,0,.2,1) .1s';d2.style.transform='translateX(-105%)';setTimeout(function(){d2.remove()},1000)}}catch(e){}
// hotels label
(function(){var hc=document.getElementById('hcity2');if(!hc||!window.DEST)return;var q=function(k){return((location.search.match(new RegExp('[?&]'+k+'=(\\w+)'))||[])[1])};var d=window.DEST.filter(function(x){return x.id===q('d')})[0];if(!d)return;var n=d.places[q('p')]||d.ar;hc.textContent=n;document.getElementById('hcity').textContent='فنادق '+n;var b=document.getElementById('hback');b.href=d.url;b.textContent=d.ar})();
// home search
(function(){var q=document.getElementById('dq');if(!q)return;q.addEventListener('input',function(){var v=q.value.trim().toLowerCase(),n=0;[].forEach.call(document.querySelectorAll('#dcgrid .dc'),function(c){var m=!v||c.dataset.kw.indexOf(v)>-1||c.textContent.toLowerCase().indexOf(v)>-1;c.style.display=m?'':'none';if(m)n++});document.getElementById('dnone').hidden=n>0})})();
(function(){var f=document.getElementById('hform');if(!f)return;f.addEventListener('submit',function(){var v=[].filter.call(document.querySelectorAll('#dcgrid .dc'),function(c){return c.style.display!=='none'})[0];if(v)window.planeGo(new URL(v.getAttribute('href'),document.URL).href);else{var s=document.getElementById('dest');s&&s.scrollIntoView()}})})();
})();
