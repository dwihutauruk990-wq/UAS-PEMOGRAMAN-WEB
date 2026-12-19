document.documentElement.classList.add("js");
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
function load(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}}
function save(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}
const cart={get:()=>load("gabefarma_cart",{}),
set(c){Object.keys(c).forEach(k=>{if(c[k]<=0)delete c[k]});return save("gabefarma_cart",c)},
add(id,n=1){const c=this.get();c[id]=(c[id]||0)+n;this.set(c);return c}};
const burger=$(".burger"),nav=$("#nav");
burger.addEventListener("click",()=>{const o=nav.classList.toggle("open");burger.setAttribute("aria-expanded",o)});
let io;
function reveal(){const els=$$(".rv:not(.in)");if(!("IntersectionObserver"in window)){els.forEach(e=>e.classList.add("in"));return}
io=io||new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.1});els.forEach(e=>io.observe(e))}
