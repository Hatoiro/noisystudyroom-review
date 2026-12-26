(async()=>{
const S='nsr-preview',f=document.querySelector('form'),m=document.getElementById('m'),un=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const store={get(){try{return localStorage.getItem(S)}catch{}},set(v){try{v?localStorage.setItem(S,v):localStorage.removeItem(S)}catch{}}};
const data=fetch('page.bin').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()});data.catch(()=>{});
const open=async p=>{
 const buf=new Uint8Array(await data);
 const b=await crypto.subtle.importKey('raw',new TextEncoder().encode(p),'PBKDF2',false,['deriveKey']);
 const k=await crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:un('xWdrAipEqpX8WpJeWnsBnA=='),iterations:600000},b,{name:'AES-GCM',length:256},false,['decrypt']);
 const d=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:buf.slice(0,12)},k,buf.slice(12))));
 store.set(p);let h=d.html;
 for(const[n,v]of Object.entries(d.img))h=h.split(n).join(URL.createObjectURL(new Blob([un(v)],{type:'image/webp'})));
 document.open();document.write(h);document.close();
};
const h=decodeURIComponent(location.hash.slice(1)),given=h.startsWith('k=')?h.slice(2):'';
if(given)history.replaceState(null,'',location.pathname);
const p=given||store.get();
if(p){try{return await open(p)}catch{store.set('')}}
f.hidden=false;if(given)m.textContent='リンクの合言葉が違うようです。';
f.addEventListener('submit',async e=>{e.preventDefault();m.textContent='開いています…';try{await open(document.getElementById('k').value.trim())}catch{m.textContent='合言葉が違うようです。'}});
})();
