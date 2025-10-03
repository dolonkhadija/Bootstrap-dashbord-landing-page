AnimationEffect
document.addEventListener("DOMContentLoaded", function() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add("show");
      }
    });
  }, { threshold: 0.1 });

  const elements = document.querySelectorAll(".fade-in-left, .fade-in-right, .fade-in-up");
  elements.forEach(el => observer.observe(el));
});


const navbarCollapse = document.getElementById('navbarNav');
const header = document.querySelector('header');

navbarCollapse.addEventListener('show.bs.collapse', () => {
  header.classList.add('menu-open');
});

navbarCollapse.addEventListener('hide.bs.collapse', () => {
  header.classList.remove('menu-open');
});
;

