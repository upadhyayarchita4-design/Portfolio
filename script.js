const header = document.getElementById('siteHeader');
const progress = document.getElementById('scrollProgress');
const ctaText = document.getElementById('ctaText');

const sectionCtas = [
  { id: 'top', text: "Let's work" },
  { id: 'social', text: 'Social support' },
  { id: 'work', text: 'View work' },
  { id: 'about', text: 'About me' },
  { id: 'contact', text: "Let's talk" }
];

function updateScrollUI(){
  const scrollTop = window.scrollY;
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = (max > 0 ? (scrollTop / max) * 100 : 0) + '%';
  header.classList.toggle('scrolled', scrollTop > 30);

  const point = scrollTop + window.innerHeight * 0.35;
  let current = sectionCtas[0];
  sectionCtas.forEach(item => {
    const el = document.getElementById(item.id);
    if (el && el.offsetTop <= point) current = item;
  });
  ctaText.textContent = current.text;
}
window.addEventListener('scroll', updateScrollUI, {passive:true});
window.addEventListener('resize', updateScrollUI);
updateScrollUI();

const revealItems = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries)=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
},{threshold:.08});
revealItems.forEach(el=>observer.observe(el));

document.querySelectorAll('a[href^="#"]').forEach(link=>{
  link.addEventListener('click', e=>{
    const target = document.querySelector(link.getAttribute('href'));
    if(target){
      e.preventDefault();
      target.scrollIntoView({behavior:'smooth', block:'start'});
    }
  });
});
