// Hide the floating back button while the project intro (with its own back link) is on screen.
(function(){
  var pi=document.getElementById('pi'),root=document.documentElement;
  if(!pi||!('IntersectionObserver' in window))return;
  root.classList.add('pi-on');
  new IntersectionObserver(function(e){root.classList.toggle('pi-on',e[e.length-1].isIntersecting)},{rootMargin:'-90px 0px 0px 0px'}).observe(pi);
})();
// Type the word inside the parentheses, one Hangul keystroke at a time.
(function(){
  var b=document.querySelector('#pi .pi-t b');
  if(!b||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var word=b.textContent,steps=[''],done='';
  var CHO='ㄱㄲㄴㄷㄸㄹㅁㅂㅃㅅㅆㅇㅈㅉㅊㅋㅌㅍㅎ';
  Array.from(word).forEach(function(ch){
    var c=ch.charCodeAt(0)-0xAC00;
    if(c>=0&&c<11172){
      steps.push(done+CHO[Math.floor(c/588)]);
      if(c%28)steps.push(done+String.fromCharCode(0xAC00+c-c%28));
    }
    done+=ch;steps.push(done);
  });
  // screen readers get the whole word, not the keystrokes
  var sr=document.createElement('span');sr.className='pi-sr';sr.textContent=word;
  b.parentNode.insertBefore(sr,b);b.setAttribute('aria-hidden','true');
  b.textContent='';b.classList.add('is-typing');
  var i=0;
  function next(){
    b.textContent=steps[i++];
    if(i<steps.length)setTimeout(next,135);
    else setTimeout(function(){b.classList.remove('is-typing')},1800);
  }
  var ready=document.fonts&&document.fonts.ready?Promise.race([document.fonts.ready,new Promise(function(r){setTimeout(r,1200)})]):Promise.resolve();
  ready.then(function(){setTimeout(next,600)});
})();
