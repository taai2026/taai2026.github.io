(function(){
  var q=document.getElementById('q');
  if(q){document.querySelectorAll('.search-box').forEach(function(b){b.classList.remove('hidden');});q.addEventListener('input',function(){
    var t=q.value.trim().toLowerCase(),n=0;
    document.querySelectorAll('ol.toc li.paper').forEach(function(li){var ok=!t||li.textContent.toLowerCase().indexOf(t)>-1;li.classList.toggle('hidden',!ok);if(ok)n++;});
    document.querySelectorAll('section.part').forEach(function(s){s.classList.toggle('hidden',!!t&&!s.querySelector('li.paper:not(.hidden)'));});
    var c=document.getElementById('count');if(c)c.textContent=t?(n===1?'1 paper matches':n+' papers match'):'';});}
  document.querySelectorAll('[data-copy]').forEach(function(b){b.classList.remove('hidden');b.addEventListener('click',function(){
    var el=document.getElementById(b.getAttribute('data-copy'));if(!el||!navigator.clipboard)return;
    navigator.clipboard.writeText(el.textContent).then(function(){var o=b.textContent;b.textContent='Copied';setTimeout(function(){b.textContent=o;},1500);});});});
})();
