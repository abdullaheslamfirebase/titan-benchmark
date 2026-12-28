(function(){
  var $=function(s,r){return (r||document).querySelector(s)},all=function(s){return [].slice.call(document.querySelectorAll(s))};
  // The site starts in English for everyone; only a language the visitor chose here before opens instead.
  var file={en:'index.html',ar:'ar.html',ur:'ur.html',es:'es.html',fr:'fr.html',de:'de.html'},page=document.documentElement.lang,saved=null;
  try{saved=localStorage.getItem('titan-lang')}catch(e){}
  var main=$('#levels');
  if(page==='en'&&main&&!location.hash){if(saved&&saved!=='en'&&file[saved]){location.replace(file[saved]);return}}
  all('a[hreflang]').forEach(function(a){a.addEventListener('click',function(){try{localStorage.setItem('titan-lang',a.hreflang)}catch(e){}})});
  var box=$('#lang');$('.lang').addEventListener('click',function(){box.showModal()});
  box.addEventListener('click',function(e){if(e.target===box)box.close()});
  if(!main)return;
  var nav=$('#nav'),burger=$('.burger');
  function menu(open){nav.classList.toggle('open',open);burger.setAttribute('aria-expanded',open)}
  burger.addEventListener('click',function(){menu(!nav.classList.contains('open'))});
  nav.addEventListener('click',function(e){if(e.target.closest('a'))menu(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&nav.classList.contains('open')){menu(false);burger.focus()}});
  function show(){
    var l=$('[name=level]:checked'),t=+$('[name=time]:checked').value,short=t<+l.dataset.min;
    all('.panel').forEach(function(p){p.hidden=p.dataset.level!==l.value;$('.short',p).hidden=!short});
    $('.ok').hidden=short;
  }
  all('[name=level],[name=time]').forEach(function(i){i.addEventListener('change',show)});show();
  var links=all('#nav a'),parts=links.map(function(a){return $(a.getAttribute('href'))}),busy=false;
  function mark(){busy=false;var at=-1;parts.forEach(function(p,i){if(p.getBoundingClientRect().top<innerHeight*.35)at=i});links.forEach(function(a,i){a.classList.toggle('on',i===at)})}
  addEventListener('scroll',function(){if(!busy){busy=true;requestAnimationFrame(mark)}},{passive:true});mark();
})();
