(function(){
  var el=document.querySelector('.dream .woord');
  if(!el||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var w=['conversation pit','disco toilet','wine cellar','home bar','breakfast nook','walk-in closet','home cinema','fireplace'],i=0;
  setInterval(function(){
    el.classList.add('weg');
    setTimeout(function(){i=(i+1)%w.length;el.textContent=w[i];el.classList.remove('weg')},300);
  },2200);
})();
