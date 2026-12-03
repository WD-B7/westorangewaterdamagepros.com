(function(){
var b=document.querySelector('.burger'),m=document.getElementById('mnav');
if(b&&m){b.addEventListener('click',function(){var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');b.innerHTML=o?'&#10005;':'&#9776;';});}
document.querySelectorAll('.menu>li>button').forEach(function(btn){
btn.addEventListener('click',function(){var li=btn.parentNode,o=li.classList.toggle('open');btn.setAttribute('aria-expanded',o?'true':'false');});
});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){document.querySelectorAll('.menu>li.open').forEach(function(li){li.classList.remove('open');});}});
})();
