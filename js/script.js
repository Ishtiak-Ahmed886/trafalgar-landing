// Responsive nav toggling
document.addEventListener('DOMContentLoaded', function(){
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('mainNav');
  hamburger.addEventListener('click', function(){
    const expanded = this.getAttribute('aria-expanded') === 'true';
    this.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('open');
  });

  // Close nav on link click (mobile)
  document.querySelectorAll('#mainNav a').forEach(a=>{
    a.addEventListener('click', ()=> {
      if(window.innerWidth <= 767){
        nav.classList.remove('open');
        hamburger.setAttribute('aria-expanded','false');
      }
    });
  });
});
