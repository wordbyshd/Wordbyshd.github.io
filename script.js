const nav=document.querySelector('.nav');
const menu=document.querySelector('.menu');
menu.addEventListener('click',()=>nav.classList.toggle('open'));
document.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
document.querySelectorAll('.heart').forEach(btn=>btn.addEventListener('click',()=>{
  btn.classList.toggle('liked');
  btn.textContent=btn.classList.contains('liked')?'♥':'♡';
}));
