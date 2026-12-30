(function(){
  document.documentElement.classList.add('js');
  var b=document.querySelector('.menu-btn'),n=document.querySelector('.nav');
  if(b&&n){b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});}
  var hero=document.querySelector('.hero[data-splash]');
  if(hero){
    var root=document.documentElement,seen=false;
    try{var r=document.referrer?new URL(document.referrer):null;seen=!!(r&&r.host===location.host&&/\.html$/.test(r.pathname)&&r.pathname!==location.pathname)}catch(e){}
    var ev=['mousemove','touchstart','click','keydown'];
    var go=function(){if(hero.classList.contains('go'))return;hero.classList.add('go');root.classList.remove('splash-on');ev.forEach(function(t){hero.removeEventListener(t,arm)})};
    var ready=false,sx=null,sy=null;
    var arm=function(e){
      if(!ready)return;
      if(e.type==='mousemove'){if(sx===null){sx=e.clientX;sy=e.clientY;return}if(Math.abs(e.clientX-sx)+Math.abs(e.clientY-sy)<40)return}
      go();
    };
    if(true){setTimeout(function(){hero.classList.add('go')},root.classList.contains('first')?1000:(root.classList.contains('trans-in')?500:0))}
    else{root.classList.add('splash-on');
      ev.forEach(function(t){hero.addEventListener(t,arm,{passive:true})});
      setTimeout(function(){ready=true},2200);
      setTimeout(go,12000);}
  }
  var f=document.querySelector('form.f');
  if(f){f.addEventListener('submit',function(e){e.preventDefault();
    if(f.querySelector('.hp').value)return;
    var d=new FormData(f);
    var body='Naam: '+d.get('naam')+'\nE-mail: '+d.get('email')+'\n\nWat wil ik laten ontwerpen:\n'+d.get('wat')+'\n\nMijn persoonlijke droom:\n'+(d.get('droom')||'');
    location.href='mailto:florence.beeuwsaert@gmail.com?subject='+encodeURIComponent('Kennismaking via de website')+'&body='+encodeURIComponent(body);
    var n=f.querySelector('.note');if(n)n.textContent='Je mailprogramma opent nu met je bericht. Verstuur het daar nog even.';
  });}
})();

/* projecten filteren */
document.querySelectorAll('.filter button').forEach(function(b){b.addEventListener('click',function(){
  var f=b.getAttribute('data-f');
  document.querySelectorAll('.filter button').forEach(function(x){x.setAttribute('aria-pressed',x===b)});
  document.querySelectorAll('.projecten .card').forEach(function(c){c.hidden=f!=='alle'&&c.getAttribute('data-type').split(' ').indexOf(f)<0});
  if(window.ScrollTrigger)window.ScrollTrigger.refresh();
})});

/* scrollband: pijltjes */
(function(){
  var band=document.querySelector('.band'),btns=document.querySelectorAll('.band-knoppen button');
  if(!band)return;
  function stand(){btns[0].disabled=band.scrollLeft<5;btns[1].disabled=band.scrollLeft>band.scrollWidth-band.clientWidth-5}
  btns.forEach(function(b){b.addEventListener('click',function(){var c=band.querySelector('.card');band.scrollBy({left:(c.offsetWidth+12)*b.getAttribute('data-d'),behavior:'smooth'})})});
  band.addEventListener('scroll',stand,{passive:true});window.addEventListener('resize',stand);window.addEventListener('load',stand);stand();
})();
