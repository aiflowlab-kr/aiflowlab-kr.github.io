(function(){
  // mobile nav
  var t=document.querySelector('.nav-toggle'), n=document.getElementById('site-nav');
  if(t&&n){ t.addEventListener('click',function(){ var o=t.getAttribute('aria-expanded')==='true'; t.setAttribute('aria-expanded',String(!o)); n.classList.toggle('open',!o); }); }

  function num(v){ v=parseFloat(String(v||'').replace(/[^0-9.\-]/g,'')); return isFinite(v)?v:NaN; }
  function won(n){ return n<=0 ? '0원' : Math.round(n).toLocaleString('ko-KR')+'만 원'; }

  // chulgeo calculator: data-calc="chulgeo"
  var cg=document.querySelector('[data-calc="chulgeo"]');
  if(cg){
    var f=function(){
      var area=num(cg.querySelector('#calc-area').value), period=cg.querySelector('#calc-period').value;
      if(!(area>0)){ area=0; }
      var lo=area*10, mid=area*16, hi=area*28;
      var cap = period==='after' ? 600 : 400;
      var sub = Math.min(Math.round(area*20), cap);
      cg.querySelector('#res-range').innerHTML = won(lo)+' ~ '+won(hi);
      cg.querySelector('#res-mid').textContent = '중간값 약 '+won(mid);
      cg.querySelector('#res-sub').textContent = '최대 '+won(sub)+(period==='after'?' (2025.7.11 이후 폐업 기준)':' (2025.7.11 이전 폐업 기준)');
      cg.querySelector('#res-self').textContent = '약 '+won(Math.max(0,mid-sub))+' ~ '+won(Math.max(0,hi-sub));
      cg.querySelector('#res-self').setAttribute('aria-live','polite');
    };
    cg.addEventListener('input',f); cg.addEventListener('change',f); f();
  }

  // bangsu calculator: data-calc="bangsu"
  var bg=document.querySelector('[data-calc="bangsu"]');
  if(bg){
    var rates={urethane:[8,15],sheet:[12,22],polyurea:[18,30],steel:[17,25]};
    var names={urethane:'우레탄 도막',sheet:'복합시트(SBS)',polyurea:'폴리우레아',steel:'스틸방수(칼라강판)'};
    var f2=function(){
      var area=num(bg.querySelector('#calc-area').value); if(!(area>0)) area=0;
      var m=bg.querySelector('#calc-method').value, r=rates[m]||rates.urethane;
      bg.querySelector('#res-range').innerHTML = won(area*r[0])+' ~ '+won(area*r[1]);
      bg.querySelector('#res-method').textContent = names[m]||'';
      bg.querySelector('#res-per').textContent = '평당 '+r[0]+'~'+r[1]+'만 원';
    };
    bg.addEventListener('input',f2); bg.addEventListener('change',f2); f2();
  }
})();
