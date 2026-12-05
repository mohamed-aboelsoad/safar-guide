(function(){
var sc=document.getElementById('scene');if(!sc)return;
var RM=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var L=[].slice.call(sc.querySelectorAll('.ly')),px=0,py=0,tx=0,ty=0,p=0,raf=0;
function mix(a,b,t){return a.map(function(v,i){return Math.round(v+(b[i]-v)*t)})}
var D1=[36,140,205],D2=[170,222,238],S1=[255,150,110],S2=[255,214,170];
function draw(){raf=0;px+=(tx-px)*.12;py+=(ty-py)*.12;
 L.forEach(function(g){var d=parseFloat(g.dataset.d);g.setAttribute('transform','translate('+(px*d*14).toFixed(1)+' '+(py*d*6+p*d*40).toFixed(1)+')')});
 var c1=mix(D1,S1,p),c2=mix(D2,S2,p);sc.style.setProperty('--s1','rgb('+c1+')');sc.style.setProperty('--s2','rgb('+c2+')');
 var sun=document.getElementById('sun');if(sun)sun.setAttribute('cy',90+p*120);
 if(Math.abs(tx-px)>.01||Math.abs(ty-py)>.01)raf=requestAnimationFrame(draw)}
function kick(){if(!raf)raf=requestAnimationFrame(draw)}
if(!RM){
 sc.parentNode.addEventListener('pointermove',function(e){var r=sc.getBoundingClientRect();tx=((e.clientX-r.left)/r.width-.5)*2;ty=((e.clientY-r.top)/r.height-.5)*2;kick()});
 window.addEventListener('deviceorientation',function(e){if(e.gamma==null)return;tx=Math.max(-1,Math.min(1,e.gamma/25));ty=Math.max(-1,Math.min(1,(e.beta-45)/25));kick()});
}
window.addEventListener('scroll',function(){p=Math.max(0,Math.min(1,window.scrollY/Math.max(300,sc.offsetHeight)));kick()},{passive:true});
if(location.hash.indexOf('scrolled')>-1){p=.8;}
if(location.hash.indexOf('tilt')>-1){tx=1;ty=-.5;px=tx;py=ty}
draw();
// bubble typing
var T=document.getElementById('bub-t'),B=document.getElementById('bub'),lines=['psst... عايز تسافر فين؟','اضغط وكلمني'],li=0,ci=0;
function type(){if(location.hash.indexOf('fast')>-1){T.textContent=lines[0];return}
 var s=lines[li];ci++;T.textContent=s.slice(0,ci);
 if(ci<s.length)setTimeout(type,70);else setTimeout(function(){li=(li+1)%lines.length;ci=0;type()},2200)}
type();
B.addEventListener('click',function(){var c=document.getElementById('homechat');c.scrollIntoView({behavior:RM?'auto':'smooth',block:'center'});var i=c.querySelector('input');i&&i.focus({preventScroll:true})});
})();
