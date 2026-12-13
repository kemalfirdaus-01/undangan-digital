/* Mesin undangan bersama: membaca window.U (data pesanan) lalu menyusun halaman. */
{
const U=window.U, T=U.tema||{};
const $=s=>document.querySelector(s);
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),1900)};
const tglLokal=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const hari=d=>{const h=d.toLocaleDateString('id-ID',{weekday:'long'});return U.ahad&&h==='Minggu'?'Ahad':h}, bulan=d=>d.toLocaleDateString('id-ID',{month:'long'});
const P=U.pria,W=U.wanita, duluan=U.wanitaDulu?[W,P]:[P,W];
const inisial=duluan.map(o=>o.panggil[0]).join('&');
const ikonMusik='<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>';

let tamu='';try{tamu=(new URLSearchParams(location.search).get('to')||'').slice(0,60)}catch(e){}

const kalender=()=>{const a=new Date(U.mulai),b=new Date(U.selesai||a.getTime()+3*36e5),f=d=>d.toISOString().replace(/[-:]/g,'').split('.')[0]+'Z';
 return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent('Pernikahan '+duluan[0].panggil+' & '+duluan[1].panggil)+'&dates='+f(a)+'/'+f(b)+'&location='+encodeURIComponent(U.acara[0].tempat+', '+U.acara[0].alamat)};
const org=(o,ket)=>`<div class="org muncul">${o.foto?`<div class="foto"><img src="${esc(o.foto)}" alt="${esc(o.lengkap)}"></div>`:''}
 <h3>${esc(o.panggil)}</h3><p class="lengkap">${esc(o.lengkap)}</p><p>${esc(o.ortu)}</p>${o.ig?`<a href="https://instagram.com/${esc(o.ig)}" target="_blank" rel="noopener">@${esc(o.ig)}</a>`:''}</div>`;

const acara=a=>{const d=tglLokal(a.tgl);return `<div class="kartu acara muncul"><h3>${esc(a.nama)}</h3>
 <div class="kal"><span>${hari(d)}</span><b class="tg">${d.getDate()}</b><span>${bulan(d)}<br>${d.getFullYear()}</span></div>
 <p>${esc(a.jam)}</p><p class="tempat">${esc(a.tempat)}</p><p class="alamat">${esc(a.alamat)}</p>
 <a class="btn" href="${esc(a.peta)}" target="_blank" rel="noopener">Buka Google Maps</a></div>`};

document.body.innerHTML=`
<div id="sampul"${U.pintu?' class="pintu"':''}>${U.pintu?'<div class="daun ki"></div><div class="daun ka"></div>':''}<div class="hiasan ka">${T.hiasan||''}</div><div class="hiasan ki">${T.hiasan||''}</div>
 <div class="isi"><p class="kpd" style="letter-spacing:.25em;text-transform:uppercase;font-size:12px">The Wedding of</p>
  <p class="pas">${esc(duluan[0].panggil)} &amp; ${esc(duluan[1].panggil)}</p>
  <p class="kpd">Kepada Yth. Bapak/Ibu/Saudara/i</p><p class="tamu">${esc(tamu||'Tamu Undangan')}</p>
  <p class="hormat">Tanpa mengurangi rasa hormat, kami mengundang Anda untuk hadir di acara kami.</p>
  <button class="btn" id="buka" type="button">Buka Undangan</button></div></div>

<header class="hero"><div class="hiasan ka">${T.hiasan||''}</div><div class="hiasan ki">${T.hiasan||''}</div>
 <div class="isi">${U.fotoUtama?`<div class="foto-utama"><img src="${esc(U.fotoUtama)}" alt="Foto ${esc(P.panggil)} dan ${esc(W.panggil)}"></div>`:`<div class="monogram">${esc(inisial)}</div>`}
  <p class="kecil">The Wedding of</p><h1>${esc(duluan[0].panggil)}<span class="amp">&amp;</span>${esc(duluan[1].panggil)}</h1>
  <p class="tgl">${esc(U.tglTeks)}</p>
  <div class="cd"><div><b id="cdh">0</b><span>Hari</span></div><div><b id="cdj">0</b><span>Jam</span></div><div><b id="cdm">0</b><span>Menit</span></div><div><b id="cdd">0</b><span>Detik</span></div></div></div></header>

<main>
<section class="band alt"><div class="wrap muncul">
 ${U.salam?`<p class="arab" style="font-size:22px">${esc(U.salam)}</p>`:''}
 <p>${esc(U.pembuka)}</p><div class="orn">${T.pembatas||''}</div>
 ${U.ayat?`<p class="arab">${esc(U.ayat.arab)}</p><p class="ayat">"${esc(U.ayat.arti)}"</p><p class="sub" style="margin-top:8px">${esc(U.ayat.sumber)}</p>`:''}</div></section>

<section class="band"><div class="wrap"><h2 class="judul">Mempelai</h2><div class="orn">${T.pembatas||''}</div>
 ${org(duluan[0])}<p class="dan">&amp;</p>${org(duluan[1])}</div></section>

<section class="band alt"><div class="wrap"><h2 class="judul">Save the Date</h2><div class="orn">${T.pembatas||''}</div>
 ${U.acara.map(acara).join('')}${U.kalender?`<a class="btn ghost" href="${esc(kalender())}" target="_blank" rel="noopener">Simpan ke Google Calendar</a>`:''}</div></section>
${U.live?`<section class="band"><div class="wrap muncul"><h2 class="judul">Live Streaming</h2><div class="orn">${T.pembatas||''}</div><p class="sub">${esc(U.live.teks)}</p><a class="btn" href="${esc(U.live.url)}" target="_blank" rel="noopener">Tonton siaran langsung</a></div></section>`:''}

${U.kisah&&U.kisah.length?`<section class="band"><div class="wrap"><h2 class="judul">Kisah Kami</h2><div class="orn">${T.pembatas||''}</div>
 <ul class="kisah muncul">${U.kisah.map(k=>`<li><b>${esc(k.judul)}</b><p>${esc(k.teks)}</p></li>`).join('')}</ul></div></section>`:''}

${U.galeri&&U.galeri.length?`<section class="band alt"><div class="wrap"><h2 class="judul">Galeri</h2><div class="orn">${T.pembatas||''}</div>
 <div class="gal" id="gal">${U.galeri.map((g,i)=>`<figure><img src="${esc(g)}" alt="Foto galeri ${i+1}" loading="lazy"></figure>`).join('')}</div>
 <div class="galnav"><button class="btn ghost" id="gprev" type="button" aria-label="Foto sebelumnya">‹</button><button class="btn ghost" id="gnext" type="button" aria-label="Foto berikutnya">›</button></div></div></section>`:''}

${U.amplop&&U.amplop.length?`<section class="band"><div class="wrap"><h2 class="judul">Amplop Digital</h2><div class="orn">${T.pembatas||''}</div>
 <p class="sub">Doa restu Anda adalah karunia yang sangat berarti. Bila ingin memberi tanda kasih, dapat melalui:</p>
 <button class="btn ghost" id="lihatRek" type="button" aria-expanded="false">Lihat rekening</button>
 <div id="rek" hidden>${U.amplop.map(r=>`<div class="rek"><div><small>${esc(r.bank)}</small><div class="no">${esc(r.no)}</div><small>a.n. ${esc(r.an)}</small></div><button class="btn" type="button" data-salin="${esc(r.no.replace(/\s/g,''))}">Salin</button></div>`).join('')}
 ${U.alamatKado?`<div class="rek"><div><small>Kirim kado ke</small><div style="font-weight:600">${esc(U.alamatKado)}</div></div><button class="btn" type="button" data-salin="${esc(U.alamatKado)}">Salin</button></div>`:''}</div></div></section>`:''}

${U.rsvp===false?'':`<section class="band alt"><div class="wrap"><h2 class="judul">Ucapan &amp; Kehadiran</h2><div class="orn">${T.pembatas||''}</div>
 <div class="kartu"><form id="rsvp">
  <label for="rn">Nama</label><input id="rn" required maxlength="50" autocomplete="name">
  <label for="rh">Kehadiran</label><select id="rh"><option>Hadir</option><option>Masih ragu</option><option>Tidak hadir</option></select>
  <label for="rj">Jumlah orang</label><select id="rj"><option>1</option><option>2</option><option>3</option><option>4</option></select>
  <label for="ru">Ucapan &amp; doa</label><textarea id="ru" rows="3" required maxlength="400"></textarea>
  <button class="btn" type="submit" id="rkirim">Kirim ucapan</button></form>
  <div class="stat"><span id="sUcap">0 ucapan</span><span id="sHadir">0 orang hadir</span></div>
  <div class="ucapan" id="ucapan"></div></div></div></section>`}
</main>

<footer><div class="wrap"><p>Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.</p>
 <p>${esc(U.penutup||'Kami yang berbahagia,')}</p><p class="pas">${esc(duluan[0].panggil)} &amp; ${esc(duluan[1].panggil)}</p><div class="orn">${T.pembatas||''}</div>
 ${U.kredit?`<p class="kredit">${U.kredit}</p>`:''}</div></footer>
<button class="btn" id="musik" type="button" aria-label="Putar atau hentikan musik">${ikonMusik}</button>
<div class="toast" id="toast" role="status"></div>`;
document.title=`Undangan ${duluan[0].panggil} & ${duluan[1].panggil}`;

/* hitung mundur */
const target=new Date(U.mulai).getTime();
const tick=()=>{const x=Math.max(0,target-Date.now())/1000;$('#cdh').textContent=Math.floor(x/86400);$('#cdj').textContent=Math.floor(x%86400/3600);$('#cdm').textContent=Math.floor(x%3600/60);$('#cdd').textContent=Math.floor(x%60)};
tick();setInterval(tick,1000);

/* muncul saat discroll */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('on');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.muncul').forEach(el=>io.observe(el));

/* galeri */
const g=$('#gal');if(g){$('#gprev').onclick=()=>g.scrollBy({left:-g.clientWidth*.8,behavior:'smooth'});$('#gnext').onclick=()=>g.scrollBy({left:g.clientWidth*.8,behavior:'smooth'})}

/* amplop */
const lr=$('#lihatRek');if(lr)lr.onclick=()=>{const r=$('#rek');r.hidden=!r.hidden;lr.setAttribute('aria-expanded',!r.hidden);lr.textContent=r.hidden?'Lihat rekening':'Sembunyikan'};
document.addEventListener('click',e=>{const b=e.target.closest('[data-salin]');if(!b)return;navigator.clipboard.writeText(b.dataset.salin).then(()=>toast('Berhasil disalin'),()=>toast('Salin manual ya'))});

/* ucapan: Google Sheet bila U.rsvpUrl diisi, selain itu tersimpan di HP tamu */
const KEY='ucapan-'+location.pathname;
let L=[];
const gambar=()=>{const hadir=L.filter(x=>x.h==='Hadir').reduce((a,x)=>a+(+x.j||1),0);$('#sUcap').textContent=L.length+' ucapan';$('#sHadir').textContent=hadir+' orang hadir';
 $('#ucapan').innerHTML=L.map(x=>`<div><b>${esc(x.n)}</b> <small>· ${esc(x.h)}</small><p>${esc(x.u)}</p></div>`).join('')};
const muat=async()=>{if(U.rsvpUrl){try{L=await (await fetch(U.rsvpUrl)).json()}catch(e){L=[]}}else{try{L=JSON.parse(localStorage.getItem(KEY))||U.contohUcapan||[]}catch(e){L=U.contohUcapan||[]}}gambar()};
if($('#rsvp')){muat();
$('#rsvp').onsubmit=async e=>{e.preventDefault();const x={n:$('#rn').value.trim(),h:$('#rh').value,j:$('#rj').value,u:$('#ru').value.trim()};if(!x.n||!x.u)return;
 $('#rkirim').disabled=true;
 if(U.rsvpUrl){try{await fetch(U.rsvpUrl,{method:'POST',mode:'no-cors',body:new URLSearchParams(x)})}catch(err){toast('Gagal mengirim, coba lagi');$('#rkirim').disabled=false;return}}
 else{try{localStorage.setItem(KEY,JSON.stringify([x,...L]))}catch(err){}}
 L.unshift(x);gambar();e.target.reset();$('#rkirim').disabled=false;toast('Terima kasih atas doanya')}}

/* kelopak berguguran (Eksklusif) */
if(U.kelopak&&!matchMedia('(prefers-reduced-motion: reduce)').matches){for(let i=0;i<16;i++){const k=document.createElement('i');k.className='kelopak';
 k.style.cssText=`left:${Math.random()*100}vw;animation-duration:${10+Math.random()*10}s;animation-delay:${-Math.random()*18}s;--dx:${Math.random()*140-70}px;--s:${.6+Math.random()*.8}`;document.body.appendChild(k)}}

/* musik: file lagu bila ada, selain itu lagu instrumental buatan sendiri (WebAudio) */
let main=false,au=null,ac,mst,tmr,langkah=0,tNext=0;
const S=U.synth||{};
const nada=m=>440*Math.pow(2,(m-69)/12);
const akor=S.akor||[[60,64,67],[57,60,64],[53,57,60],[55,59,62]];
const mel=S.melodi||[76,74,72,74,76,76,76,0,74,74,74,0,76,79,79,0, 76,74,72,74,76,76,76,76,74,74,76,74,72,0,0,0];
function petik(f,t,v,d,tipe){const o=ac.createOscillator(),g=ac.createGain();o.type=tipe;o.frequency.value=nada(f);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g).connect(mst);o.start(t);o.stop(t+d+.05)}
function jadwal(){const k=60/(S.tempo||76)/2;while(tNext<ac.currentTime+.4){const i=langkah%32,ak=akor[Math.floor(langkah/8)%akor.length];
 if(mel[i])petik(mel[i]+(S.geser||0),tNext,.13,1.6,S.suara||'sine');
 if(i%2===0)petik(ak[(i/2)%3]+(S.geser||0)-12,tNext,.07,2.2,'triangle');
 if(i%8===0)petik(ak[0]+(S.geser||0)-24,tNext,.08,3,'sine');
 langkah++;tNext+=k}}
function mulai(){if(U.lagu){au=au||Object.assign(new Audio(U.lagu),{loop:true});au.play().then(()=>{main=true;$('#musik').classList.add('on')}).catch(()=>{});return}
 try{if(!ac){ac=new (window.AudioContext||window.webkitAudioContext)();mst=ac.createGain();mst.gain.value=.55;const dl=ac.createDelay(),fb=ac.createGain();dl.delayTime.value=.33;fb.gain.value=.28;mst.connect(ac.destination);mst.connect(dl);dl.connect(fb).connect(dl);dl.connect(ac.destination)}
 ac.resume();tNext=ac.currentTime+.1;clearInterval(tmr);tmr=setInterval(jadwal,100);main=true;$('#musik').classList.add('on')}catch(e){}}
function henti(){if(au)au.pause();clearInterval(tmr);if(ac)ac.suspend();main=false;$('#musik').classList.remove('on')}
$('#musik').onclick=()=>main?henti():mulai();
$('#buka').onclick=()=>{$('#sampul').classList.add('buka');document.body.style.overflow='';mulai();setTimeout(()=>$('#sampul').remove(),1600)};
document.body.style.overflow='hidden';
}
