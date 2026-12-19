// Mobile menu
const btn=document.querySelector('.menu-btn'),menu=document.getElementById('menu');
btn.addEventListener('click',()=>{const o=menu.classList.toggle('open');btn.setAttribute('aria-expanded',o)});
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.classList.remove('open');btn.setAttribute('aria-expanded',false)}));

// Typing effect
const words=['Computer Engineering Student','Web Developer','Problem Solver'];let w=0,c=0,del=false;
const typed=document.querySelector('.typed');
(function type(){const t=words[w];typed.textContent=t.slice(0,c);
  if(!del&&c<t.length)c++;else if(del&&c>0)c--;else{del=!del;if(!del)w=(w+1)%words.length}
  setTimeout(type,del?50:c===t.length?1400:90)})();

// Reveal on scroll + skill bars + active nav link
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('show');
  e.target.querySelectorAll('.bar').forEach(b=>b.querySelector('i').style.setProperty('--w',b.dataset.level+'%'))}}),{threshold:.15});
document.querySelectorAll('section').forEach(s=>{if(s.id!=='home')s.classList.add('reveal');io.observe(s)});
const links=[...menu.querySelectorAll('a')];
addEventListener('scroll',()=>{let cur='home';document.querySelectorAll('section').forEach(s=>{if(scrollY>=s.offsetTop-120)cur=s.id});
  links.forEach(l=>l.classList.toggle('active',l.hash==='#'+cur));
  document.getElementById('top').style.display=scrollY>500?'block':'none'});
document.getElementById('top').addEventListener('click',()=>scrollTo({top:0}));

// Gallery lightbox
const lb=document.getElementById('lightbox');
document.querySelectorAll('.zoom').forEach(z=>z.addEventListener('click',()=>{lb.querySelector('img').src=z.dataset.src;lb.showModal()}));
document.getElementById('close-lb').addEventListener('click',()=>lb.close());
lb.addEventListener('click',e=>{if(e.target===lb)lb.close()});

document.getElementById('year').textContent=new Date().getFullYear();
