/* ---------- Réseau : relais MQTT publics, messages chiffrés ----------
   Tout passe par deux relais à la fois, pour que la partie continue si l'un tombe.
   Un premier chiffrement utilise le code de la partie. Un second, propre à chaque
   joueur (ECDH), empêche les autres joueurs de lire son rôle. */
const RELAIS=window.JDS_RELAIS||['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt'];
const te=new TextEncoder,td=new TextDecoder;
const hex=n=>[...crypto.getRandomValues(new Uint8Array(n))].map(b=>b.toString(16).padStart(2,'0')).join('');
const cat=(...a)=>{const r=new Uint8Array(a.reduce((n,x)=>n+x.length,0));let o=0;for(const x of a){r.set(x,o);o+=x.length}return r};
const str=s=>{const b=te.encode(s);return cat([b.length>>8,b.length&255],b)};
const packet=(type,...body)=>{const b=cat(...body),l=[];let n=b.length;do{let d=n%128;n=n>>7;if(n)d|=128;l.push(d)}while(n);return cat([type],l,b)};
class Relay{
 constructor(url,subs,onmsg,onstate){Object.assign(this,{url,subs,onmsg,onstate,up:false,wait:800});this.open()}
 open(){if(this.dead)return;clearTimeout(this.re);let ws;try{ws=new WebSocket(this.url,'mqtt')}catch{return this.retry()}
  this.ws=ws;ws.binaryType='arraybuffer';let buf=new Uint8Array;const cur=()=>this.ws===ws;
  this.guard=setTimeout(()=>cur()&&!this.up&&this.reset(),9000);
  ws.onopen=()=>ws.send(packet(0x10,str('MQTT'),[4,2,0,40],str('jds'+hex(8))));
  ws.onmessage=e=>{if(!cur())return;this.heard=Date.now();buf=cat(buf,new Uint8Array(e.data));
   for(;;){let n=0,s=0,i=1,b;do{if(i>=buf.length)return;b=buf[i++];n|=(b&127)<<s;s+=7}while(b&128);if(buf.length<i+n)return;
    const t=buf[0]>>4,body=buf.slice(i,i+n);buf=buf.slice(i+n);
    if(t==2){if(body[1])return this.reset();this.up=true;this.wait=800;ws.send(packet(0x82,[0,1],...this.subs.map(x=>cat(str(x),[0]))));}
    else if(t==9){this.onstate()}
    else if(t==3){const l=body[0]<<8|body[1];this.onmsg(td.decode(body.slice(2,2+l)),body.slice(2+l))}}};
  ws.onclose=ws.onerror=()=>cur()&&this.retry();
  clearInterval(this.ping);this.ping=setInterval(()=>{if(!this.up)return;if(Date.now()-this.heard>45000)return this.reset();try{ws.send(packet(0xC0))}catch{}},15000)}
 retry(){this.up=false;this.ws=null;clearTimeout(this.guard);clearTimeout(this.re);this.onstate();if(!this.dead)this.re=setTimeout(()=>this.open(),this.wait=Math.min(8000,this.wait*1.6))}
 reset(){const w=this.ws;this.ws=null;try{w?.close()}catch{}this.retry()}
 wake(){if(!this.up||Date.now()-this.heard>20000){this.wait=100;this.reset()}}
 pub(t,data){if(this.up&&this.ws?.readyState==1)this.ws.send(packet(0x30,str(t),data))}
 close(){this.dead=true;clearInterval(this.ping);clearTimeout(this.re);clearTimeout(this.guard);const w=this.ws;this.ws=null;this.up=false;try{w?.close()}catch{}}
}
const EC={name:'ECDH',namedCurve:'P-256'};
const seal=async(key,o)=>{const iv=crypto.getRandomValues(new Uint8Array(12));return cat(iv,new Uint8Array(await crypto.subtle.encrypt({name:'AES-GCM',iv},key,te.encode(JSON.stringify(o)))))};
const unseal=async(key,b)=>JSON.parse(td.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12)},key,b.slice(12))));
const b64=b=>btoa(String.fromCharCode(...b)), unb64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt());
const newKeys=async()=>{const k=await crypto.subtle.generateKey(EC,true,['deriveKey']);return{priv:await crypto.subtle.exportKey('jwk',k.privateKey),pub:b64(new Uint8Array(await crypto.subtle.exportKey('raw',k.publicKey)))}};
const shared=async(priv,pub)=>crypto.subtle.deriveKey({name:'ECDH',public:await crypto.subtle.importKey('raw',unb64(pub),EC,false,[])},await crypto.subtle.importKey('jwk',priv,EC,false,['deriveKey']),{name:'AES-GCM',length:256},false,['encrypt','decrypt']);
const roomKeys=async code=>{const base=await crypto.subtle.importKey('raw',te.encode(code),'PBKDF2',false,['deriveBits']);
 const b=new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:te.encode('jeux-de-soiree-1'),iterations:200000},base,384));
 return{key:await crypto.subtle.importKey('raw',b.slice(0,32),'AES-GCM',false,['encrypt','decrypt']),topic:'jds1/'+[...b.slice(32)].map(x=>x.toString(16).padStart(2,'0')).join('')}};
