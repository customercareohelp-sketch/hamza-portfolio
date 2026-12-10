const P=location.pathname.split('/').pop()||'index.html';
const L=[['index.html','Home'],['about.html','About'],['contact.html','Contact']];
document.body.insertAdjacentHTML('afterbegin',`<header><div class="w"><a class="logo" href="index.html"><img src="hamza.jpg" alt="Hamza Aziz logo" width="38" height="38">Hamza Aziz</a><nav>${L.map(l=>`<a href="${l[0]}" class="${P==l[0]?'on':''}">${l[1]}</a>`).join('')}<a class="btn" href="contact.html">Hire me</a></nav></div></header>`);
document.body.insertAdjacentHTML('beforeend',`<footer><div class="w"><span>© ${new Date().getFullYear()} Hamza Aziz · SEO &amp; Web Designer</span><span><a href="https://wa.me/923135535656">WhatsApp</a> · <a href="mailto:hamza.aziz.chk@gmail.com">Email</a> · <a href="https://www.facebook.com/search/top?q=Hamza%20Aziz" target="_blank" rel="noopener">Facebook</a></span></div></footer>`);
const fine=matchMedia('(pointer:fine)').matches;
if(fine)document.querySelectorAll('.tilt').forEach(c=>{c.onmousemove=e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`rotateY(${x*14}deg) rotateX(${-y*14}deg) translateY(-4px)`};c.onmouseleave=()=>c.style.transform=''});
const st=document.querySelector('.stage');
if(st&&fine){const c=st.querySelector('.card3d');st.onmousemove=e=>{const r=st.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`rotateY(${x*18}deg) rotateX(${-y*18}deg)`};st.onmouseleave=()=>c.style.transform=''}
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');e.target.querySelectorAll('[data-n]').forEach(n=>{const t=+n.dataset.n;let i=0;const s=setInterval(()=>{i+=Math.ceil(t/40);if(i>=t){i=t;clearInterval(s)}n.textContent=i+(n.dataset.s||'')},30)});e.target.querySelectorAll('[data-w]').forEach(b=>b.style.width=b.dataset.w+'%');io.unobserve(e.target)}),{threshold:.2});
document.querySelectorAll('.rv').forEach(e=>io.observe(e));
const f=document.getElementById('f');
if(f){const get=()=>{const d=new FormData(f),sv=d.getAll('s').join(', ')||'Not selected';return{n:d.get('n'),e:d.get('e'),sv,m:d.get('m')}};
const body=d=>`Name: ${d.n}\nEmail: ${d.e}\nServices: ${d.sv}\n\n${d.m}`;
f.onsubmit=e=>{e.preventDefault();const d=get();location.href=`mailto:hamza.aziz.chk@gmail.com?subject=${encodeURIComponent('New project enquiry from '+d.n)}&body=${encodeURIComponent(body(d))}`;document.getElementById('msg').textContent='Your email app is opening. Press send there to reach Hamza.'};
document.getElementById('wa').onclick=()=>{if(!f.reportValidity())return;location.href='https://wa.me/923135535656?text='+encodeURIComponent(body(get()))}}
