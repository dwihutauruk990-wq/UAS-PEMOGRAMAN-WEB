const page=document.body.dataset.page;
const kartu=p=>`<article class="card rv"><a href="detail.html?id=${p.id}"><img src="${p.foto}" alt="${p.alt}" width="400" height="300" loading="lazy"></a><div class="pad"><span class="tag">${p.kategori}</span><h3><a href="detail.html?id=${p.id}">${p.nama}</a></h3><p class="price">${rp(p.harga)}</p></div></article>`;

if(page==="beranda"){$("#unggulan").innerHTML=PRODUK.filter(p=>p.unggulan).map(kartu).join("")}

if(page==="katalog"){
const q=$("#q"),k=$("#kat"),out=$("#hasil"),info=$("#info"),kosong=$("#kosong");
k.innerHTML='<option value="">Semua kategori</option>'+[...new Set(PRODUK.map(p=>p.kategori))].map(c=>`<option>${c}</option>`).join("");
const draw=()=>{const t=q.value.trim().toLowerCase();
const r=PRODUK.filter(p=>(!k.value||p.kategori===k.value)&&(p.nama+" "+p.deskripsi).toLowerCase().includes(t));
out.innerHTML=r.map(kartu).join("");kosong.hidden=r.length>0;info.textContent=r.length+" produk ditemukan";reveal()};
q.addEventListener("input",draw);k.addEventListener("change",draw);draw()}

if(page==="detail"){
const id=+new URLSearchParams(location.search).get("id"),p=PRODUK.find(x=>x.id===id),box=$("#detail");
if(!p){box.innerHTML='<p>Produk tidak ditemukan. Pilih produk dari katalog.</p>';$("#terkait-wrap").hidden=true}
else{document.title=p.nama+" | Gabe Farma";
box.innerHTML=`<img src="${p.foto}" alt="${p.alt}" width="800" height="600"><div><span class="tag">${p.kategori}</span><h1>${p.nama}</h1><p class="price" style="font-size:1.5rem">${rp(p.harga)}</p><p class="muted">${p.satuan}</p><p>${p.deskripsi}</p><button class="btn-2" id="tambah" type="button">Tambah ke keranjang</button><p class="saved" id="status" role="status"></p></div>`;
$("#tambah").onclick=()=>{cart.add(p.id);$("#status").textContent="Ditambahkan. Lihat di halaman Fitur."};
const rel=PRODUK.filter(x=>x.id!==id&&x.kategori===p.kategori).concat(PRODUK.filter(x=>x.id!==id&&x.kategori!==p.kategori)).slice(0,3);
$("#terkait").innerHTML=rel.map(kartu).join("")}}

if(page==="galeri"){
const g=$("#galeri"),lb=$("#lb"),img=$("#lb-img"),cap=$("#lb-cap");let i=0,opener=null;
g.innerHTML=GALERI.map((f,n)=>`<figure class="rv" style="margin:0"><button class="thumb" data-i="${n}" type="button"><img src="${f.foto}" alt="${f.alt}" width="300" height="300" loading="lazy"><small>${f.lokasi}, ${f.tanggal}. Foto: ${f.fotografer}</small></button></figure>`).join("");
const show=n=>{i=(n+GALERI.length)%GALERI.length;const f=GALERI[i];img.src=f.foto;img.alt=f.alt;cap.textContent=`${f.lokasi}, ${f.tanggal}. Foto oleh ${f.fotografer}.`};
const open=n=>{opener=document.activeElement;show(n);lb.classList.add("open");$("#lb-close").focus()};
const close=()=>{lb.classList.remove("open");opener&&opener.focus()};
g.addEventListener("click",e=>{const b=e.target.closest(".thumb");if(b)open(+b.dataset.i)});
$("#lb-close").onclick=close;$("#lb-prev").onclick=()=>show(i-1);$("#lb-next").onclick=()=>show(i+1);
lb.addEventListener("click",e=>{if(e.target===lb)close()});
document.addEventListener("keydown",e=>{if(!lb.classList.contains("open"))return;
if(e.key==="Escape")close();if(e.key==="ArrowLeft")show(i-1);if(e.key==="ArrowRight")show(i+1)})}

if(page==="fitur"){
const list=$("#produk"),box=$("#isi"),tot=$("#total"),st=$("#simpan");
list.innerHTML=PRODUK.map(p=>`<div class="row"><div><p><strong>${p.nama}</strong></p><p class="muted">${rp(p.harga)} / ${p.satuan}</p></div><button class="btn-2" type="button" data-act="add" data-id="${p.id}" aria-label="Tambah ${p.nama} ke keranjang">Tambah</button></div>`).join("");
const draw=()=>{const c=cart.get();let sum=0;
const rows=Object.keys(c).map(id=>{const p=PRODUK.find(x=>x.id==id);if(!p)return"";sum+=p.harga*c[id];
return `<div class="row"><div><p><strong>${p.nama}</strong></p><p class="muted">${rp(p.harga*c[id])}</p></div><div class="qty"><button class="btn-2" type="button" data-act="dec" data-id="${id}" aria-label="Kurangi ${p.nama}">-</button><span aria-live="polite">${c[id]}</span><button class="btn-2" type="button" data-act="inc" data-id="${id}" aria-label="Tambah ${p.nama}">+</button></div></div>`}).join("");
box.innerHTML=rows||'<p class="muted">Keranjang masih kosong. Tekan Tambah pada produk di sebelah kiri.</p>';
tot.textContent=rp(sum);const d=new Date();
st.textContent=Object.keys(c).length?`Tersimpan otomatis di perangkat ini, ${d.toLocaleTimeString("id-ID",{hour:"2-digit",minute:"2-digit"})}.`:"Isi keranjang akan tersimpan otomatis."};
document.addEventListener("click",e=>{const b=e.target.closest("[data-act]");if(!b)return;const c=cart.get(),id=b.dataset.id,a=b.dataset.act;
if(a==="add"||a==="inc")c[id]=(c[id]||0)+1;if(a==="dec")c[id]=(c[id]||0)-1;if(a==="clear")Object.keys(c).forEach(k=>delete c[k]);
cart.set(c);draw()});draw()}

if(page==="kontak"){
const f=$("#form"),hist=$("#riwayat"),ok=$("#sukses");
const aturan={nama:v=>v.trim().length<2?"Nama wajib diisi, minimal 2 huruf.":"",
hp:v=>/^08\d{8,11}$/.test(v.trim())?"":"Nomor HP harus diawali 08 dan terdiri dari 10 sampai 13 digit angka, tanpa spasi.",
pesan:v=>v.trim().length<10?"Pesan minimal 10 karakter.":""};
const cek=n=>{const el=f.elements[n],m=aturan[n](el.value);$("#err-"+n).textContent=m;el.setAttribute("aria-invalid",!!m);return!m};
Object.keys(aturan).forEach(n=>f.elements[n].addEventListener("input",()=>{if(f.elements[n].getAttribute("aria-invalid")==="true")cek(n)}));
const gambar=()=>{const d=load("gabefarma_pesan",[]);hist.textContent="";
if(!d.length){const p=document.createElement("p");p.className="muted";p.textContent="Belum ada pesan terkirim.";hist.append(p);return}
d.slice().reverse().forEach(m=>{const w=document.createElement("div");w.className="msg";
const a=document.createElement("p"),b=document.createElement("p"),c=document.createElement("p");
a.innerHTML="<strong></strong>";a.firstChild.textContent=m.nama+" ("+m.hp+")";b.textContent=m.pesan;c.className="saved";c.textContent=m.waktu;w.append(a,b,c);hist.append(w)})};
f.addEventListener("submit",e=>{e.preventDefault();const hasil=Object.keys(aturan).map(cek);
if(hasil.includes(false)){ok.textContent="";f.querySelector("[aria-invalid=true]").focus();return}
const d=load("gabefarma_pesan",[]);d.push({nama:f.nama.value.trim(),hp:f.hp.value.trim(),pesan:f.pesan.value.trim(),waktu:new Date().toLocaleString("id-ID")});
save("gabefarma_pesan",d);f.reset();ok.textContent="Pesan terkirim dan tersimpan di perangkat ini.";gambar()});
$("#hapus").onclick=()=>{save("gabefarma_pesan",[]);ok.textContent="";gambar()};gambar()}
reveal();
