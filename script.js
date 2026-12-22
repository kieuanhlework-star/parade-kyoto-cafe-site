const drawer=document.getElementById('drawer');
document.getElementById('menu').addEventListener('click',()=>drawer.classList.add('open'));
document.getElementById('close').addEventListener('click',()=>drawer.classList.remove('open'));
drawer.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>drawer.classList.remove('open')));

if(document.body.classList.contains('vietnamese')){
  const updateFloatingHeader=()=>document.body.classList.toggle('scrolled',window.scrollY>24);
  window.addEventListener('scroll',updateFloatingHeader,{passive:true});
  updateFloatingHeader();
  const closeShipping=document.querySelector('.announcement button');
  closeShipping?.addEventListener('click',()=>document.body.classList.add('notice-closed'));
  const heroPhoto=document.querySelector('.hero-photo');
  const slides=['assets/cake1.jpg','assets/cake2.jpg','assets/cake3.jpg','assets/cake4.jpg'];
  let slide=0;
  slides.forEach(src=>{const image=new Image();image.src=src;});
  window.setInterval(()=>{
    heroPhoto.classList.add('changing');
    window.setTimeout(()=>{
      slide=(slide+1)%slides.length;
      heroPhoto.style.backgroundImage=`linear-gradient(90deg,rgba(255,251,241,.1),rgba(255,250,239,.02)),url('${slides[slide]}')`;
      heroPhoto.classList.remove('changing');
    },450);
  },5000);
}
