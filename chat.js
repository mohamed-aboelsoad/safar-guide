(function(){
var FAST=location.hash.indexOf('fast')>-1,D=FAST?0:650;
var PAGE=(location.pathname.split('/').pop()||'index.html');
var F=[['fl','سعر تذكرة الطيران للفرد كام؟ اكتب الرقم بس (من حجز شفته انت).'],['n','عدد المسافرين؟'],['ho','سعر الليلة في الفندق كام؟'],['nt','كام ليلة؟'],['fd','هتصرف كام في اليوم للفرد على أكل ومشاوير؟ (تقدير منك)'],['tr','مواصلات محلية إجمالي كام؟ لو مش عارف اكتب 0'],['vi','رسوم الفيزا للفرد؟ لو مش عارف اكتب 0 وشوفها من الموقع الرسمي']];
function num(t){var x=parseFloat(String(t).replace(/[٠-٩]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.indexOf(d)}).replace(/[,،]/g,''));return isNaN(x)||x<0?null:x}
function make(root,opt){
 root.innerHTML='<div class="msgs" aria-live="polite"></div><div class="qr"></div><form class="cin" onsubmit="return false"><input placeholder="أو اكتب سؤالك هنا..." autocomplete="off"><button type="submit" aria-label="ارسل">&#10148;</button></form>';
 var M=root.querySelector('.msgs'),QR=root.querySelector('.qr'),IN=root.querySelector('input'),FORM=root.querySelector('form');
 var state=null,ctx={},busy=false,queue=[];
 function sc(){M.scrollTop=M.scrollHeight;setTimeout(function(){M.scrollTop=M.scrollHeight},0)}
 function bubble(t,w){var d=document.createElement('div');d.className='b '+w;d.textContent=t;M.appendChild(d);sc();return d}
 function say(lines,cb){busy=true;root.dataset.busy='1';QR.innerHTML='';var i=0;(function nx(){if(i>=lines.length){busy=false;root.dataset.busy='';cb&&cb();var q=queue.shift();if(q)q();return}
  var ty=bubble('','bot typing');ty.innerHTML='<i></i><i></i><i></i>';
  setTimeout(function(){ty.className='b bot';ty.textContent=lines[i++];sc();nx()},D)})()}
 function opts(l){QR.innerHTML='';l.forEach(function(o){var b=document.createElement('button');b.type='button';b.textContent=o[0];b.onclick=function(){if(busy)return;bubble(o[0],'me');o[1]()};QR.appendChild(b)});sc()}
 function go(url){return function(){say(['تمام، هفتحلك الصفحة.'],function(){location.href=url})}}
 function toSearch(){if(PAGE==='index.html'||PAGE===''){say(['نزّلتك على كارت البحث. اختار التبويب والتواريخ. نتايج الأسعار لسه مش شغالة لحد ما يتربط مزوّد الحجز، ومش هقولك أرقام من عندي.'],menu);var s=document.getElementById('sw');if(s&&!FAST)s.scrollIntoView({behavior:'smooth'})}else{location.href='index.html#sw'}}
 function start(){say(opt.greet,where)}
 function where(){state=null;var l=(window.DEST||[]).map(function(d){return [d.ar,function(){fly(d)}]});l.push(['لسه مش عارف',unsure]);opts(l)}
 function fly(d){say(['حلو! '+d.ar+'. اربط الحزام، هنطير على صفحة الوجهة.'],function(){window.planeGo(d.url)})}
 function find(s){var r=null;(window.DEST||[]).forEach(function(d){d.kw.concat([d.ar]).forEach(function(k){if(!r&&k&&s.indexOf(k.toLowerCase())>-1)r=d})});return r}
 function gulf(){say(['لسه مراجعتش شروط السفر للخليج من مصادر رسمية، ومش هقولك معلومة مش مؤكدة. الأفضل تراجع موقع سفارة أو وزارة خارجية البلد.','أنا مجهّز بالكامل لتركيا. تحب نكمل عليها؟'],function(){opts([['أيوه، تركيا',turkey],['لا شكراً',function(){say(['تمام. لو احتجت أي حاجة أنا هنا.'],where)}]])})}
 function unsure(){say(['مفيش مشكلة. اتفرج على الوجهات في الصفحة، أو أقدر أحسبلك ميزانية من أرقامك انت.'],menu)}
 function turkey(){say(['حلو! تركيا. اربط الحزام، هنطير على صفحة تركيا.'],function(){window.planeGo('turkey.html')})}
 function menu(){state=null;opts([['فيزا تركيا: أقدر أطلعها؟',visa],['احسب تكلفة رحلتي',plan],['أدلة وقراية',guides],['ابحث عن طيران أو فندق',toSearch],['سؤال تاني',other]])}
 function guides(){say(['عندنا دليل فيزا تركيا للمصريين، ومعاه تواريخ مراجعة ومصادر. أدلة التكلفة وأفضل الشهور والفنادق لسه جاية.'],function(){opts([['افتح دليل الفيزا',go('turkey-visa-egyptians.html')],['رجوع',function(){say(['تمام.'],menu)}]])})}
 function visa(){ctx={};say(['تمام. هسألك كام سؤال بسيط، والرد من شروط وزارة الخارجية التركية.','جوازك إيه؟'],function(){opts([['مصري عادي',function(){ctx.pass='ord';vAge()}],['رسمي (دبلوماسي/خدمة/خاص/رسمي)',function(){ctx.pass='off';vDone()}]])})}
 function vAge(){say(['سنك كام؟'],function(){opts([['أقل من 15',function(){ctx.age=10;vDone()}],['من 15 لـ 45',function(){ctx.age=30;vDoc()}],['أكتر من 45',function(){ctx.age=50;vDone()}]])})}
 function vDoc(){say(['معاك تأشيرة سارية أو إقامة سارية من أمريكا أو بريطانيا أو أيرلندا أو دول شنغن؟'],function(){opts([['أيوه',function(){ctx.doc='y';vAir()}],['لأ',function(){ctx.doc='n';vAir()}]])})}
 function vAir(){say(['هتسافر على أنهي شركة طيران؟'],function(){opts([['التركية / AJet / بيجاسوس / مصر للطيران / إير كايرو',function(){ctx.air='y';vDone()}],['شركة تانية',function(){ctx.air='n';vDone()}]])})}
 function vDone(){var r=window.visaCheck(ctx);say([r.t,'قدّم من الموقع الرسمي فقط: evisa.gov.tr. متدفعش لأي موقع تاني. (آخر مراجعة 5 ديسمبر 2026)','تحب نعمل حاجة تانية؟'],menu)}
 function plan(){ctx={};say(['حلو! هسألك عن أرقامك انت، أنا مبحطش أسعار من عندي.'],function(){state={k:'plan',i:0};ask()})}
 function ask(){say([F[state.i][1]],function(){IN.focus()})}
 function planIn(t){var x=num(t);if(x===null){say(['اكتب رقم بس لو سمحت، مثلاً 5000']);return}
  ctx[F[state.i][0]]=x;state.i++;if(state.i<F.length){ask();return}
  var c=window.calcCost({fl:ctx.fl,n:ctx.n||1,ho:ctx.ho,nt:ctx.nt,fd:ctx.fd,tr:ctx.tr,vi:ctx.vi}),f=function(v){return Math.round(v).toLocaleString('en-US')};
  state=null;say(['حسبتها من أرقامك: الإجمالي '+f(c.total)+' والفرد '+f(c.perPerson)+'.','التفاصيل: طيران '+f(c.flights)+'، فندق '+f(c.hotel)+'، أكل ومصاريف ('+c.days+' يوم) '+f(c.food)+'، مواصلات '+f(c.tr)+'، فيزا '+f(c.visa)+'.','دي مجرد جمع للي كتبته، مش أسعار حقيقية.','تحب نعمل حاجة تانية؟'],menu)}
 function other(){say(['اسألني عن فيزا تركيا أو التكلفة أو الطيران والفنادق، أو اكتب سؤالك.'],menu)}
 function fb(){say(['معنديش معلومة مؤكدة عن ده، ومش هخمّن. راجع المصدر الرسمي: evisa.gov.tr أو mfa.gov.tr.','أقدر أساعدك في شروط فيزا تركيا أو حساب التكلفة.'],menu)}
 function free(t){var s=t.toLowerCase();
  var dd0=find(s);if(/فيز|تأشير|تاشير|visa|شروط/.test(s)){if(dd0&&dd0.id!=='turkey'){return say(['قواعد الدخول لـ'+dd0.ar+' في صفحتها لو اتراجعت من مصدر رسمي، ولو لأ مكتوب فيها راجع الموقع الرسمي.'],function(){opts([['افتح صفحة '+dd0.ar,function(){fly(dd0)}],['رجوع',menu]])})}return visa()}
  if(/تكلف|حساب|ميزاني|cost|budget|كام/.test(s))return plan();
  if(/طيران|تذكر|فندق|فنادق|حجز|ابحث/.test(s))return toSearch();
  var dd=find(s);if(dd)return fly(dd);
  fb()}
 FORM.addEventListener('submit',function(){var t=IN.value.trim();if(!t)return;IN.value='';var run=function(){bubble(t,'me');if(state&&state.k==='plan')planIn(t);else free(t)};if(busy){queue.push(run)}else run()});
 start();
}
var hc=document.getElementById('homechat');
if(hc)make(hc,{greet:['أهلاً بيك! أنا مساعد رحلتك.','عايز تسافر فين؟']});
var ac=document.getElementById('assistant-inline');
if(ac)make(ac,{greet:['أهلاً بيك! أنا مساعد رحلتك.','عايز تسافر فين؟']});
if(!ac){
 var fab=document.createElement('button');fab.className='fab';fab.type='button';fab.innerHTML='<span>اسألني</span>';
 var panel=document.createElement('div');panel.className='fpanel';panel.hidden=true;panel.innerHTML='<div class="fh"><b>مساعد رحلتك</b><button type="button" aria-label="اقفل">&times;</button></div><div class="fb"></div>';
 document.body.appendChild(panel);document.body.appendChild(fab);var made=false;
 var greet=PAGE==='turkey-visa-egyptians.html'?['أهلاً! بتقرا عن فيزا تركيا؟','أقدر أقولك لو تنطبق عليك الفيزا الإلكترونية في كام سؤال. عايز تسافر فين بالظبط؟']:['أهلاً بيك! أنا مساعد رحلتك.','عايز تسافر فين؟'];
 function open(){panel.hidden=false;fab.style.display='none';if(!made){made=true;make(panel.querySelector('.fb'),{greet:greet})}}
 fab.onclick=open;panel.querySelector('.fh button').onclick=function(){panel.hidden=true;fab.style.display=''};
 if(location.hash.indexOf('openchat')>-1)open();
}
})();
