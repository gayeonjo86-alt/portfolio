// Hide the floating back button while the project intro (with its own back link) is on screen.
(function(){
  var pi=document.getElementById('pi'),root=document.documentElement;
  if(!pi||!('IntersectionObserver' in window))return;
  root.classList.add('pi-on');
  new IntersectionObserver(function(e){root.classList.toggle('pi-on',e[e.length-1].isIntersecting)},{rootMargin:'-90px 0px 0px 0px'}).observe(pi);
})();
