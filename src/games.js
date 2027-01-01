/* ---------- Règles, exécutées sur le téléphone de l'hôte ---------- */
const rnd=n=>Math.floor(Math.random()*n), one=a=>a[rnd(a.length)];
const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const range=n=>[...Array(n).keys()];
const num=(k,l,a,b,d,x={})=>({k,l,a,b,d,...x}), tog=(k,l,h,d=1)=>({k,l,h,d,t:1});
const wolves=n=>n<8?1:n<12?2:n<16?3:4;
const teamsBad=(o,n)=>o.t*2>n?'Il faut au moins deux joueurs par équipe.':'';
const GAMES={
loup:{n:'Loup-Garou',c:'#22406b',k:'#fff3d6',min:5,max:18,p:'Des loups se cachent dans le village. Démasquez-les avant d’être dévorés.',time:'20 à 40 min',
 opt:[num('w','Loups-garous',1,5,wolves),tog('voyante','Voyante','Découvre un rôle chaque nuit'),tog('sorciere','Sorcière','Une potion de vie, une potion de mort'),tog('chasseur','Chasseur','Emporte quelqu’un en mourant'),tog('salvateur','Salvateur','Protège un joueur chaque nuit',n=>n>7?1:0),tog('love','Amoureux','Deux joueurs tirés au sort : si l’un meurt, l’autre aussi',0),num('m','Débat, en minutes',1,10,3)],
 rules:['Chacun découvre son rôle sur son téléphone.','La nuit, tout le monde touche un nom, même les villageois, pour que personne ne se trahisse. Les loups voient leurs choix en direct et doivent se mettre d’accord.','Au matin, les victimes sont annoncées. Débattez à voix haute, puis votez chacun sur votre téléphone. En cas d’égalité, personne n’est éliminé.','Le village gagne s’il n’y a plus de loup. Les loups gagnent dès qu’ils sont aussi nombreux que les autres.','Deux amoureux de camps opposés gagnent ensemble s’ils sont les deux derniers.'],
 bad:(o,n)=>{const sp=['voyante','sorciere','chasseur','salvateur'].filter(k=>o[k]).length;return o.w*2>=n?'Trop de loups pour ce nombre de joueurs.':o.w+sp>n?'Trop de rôles spéciaux pour ce nombre de joueurs.':''}},
undercover:{n:'Undercover',c:'#ff6a50',k:'#2b0a10',min:3,max:18,p:'Tout le monde a le même mot, sauf les infiltrés. Décrivez sans vous trahir.',time:'10 à 15 min',
 opt:[num('u','Undercovers',0,5,n=>n<7?1:n<10?2:3),num('w','Mister White',0,3,n=>n<5?0:1)],
 rules:['Chacun lit son mot. Les Undercovers ont un mot proche, sans savoir qu’ils sont infiltrés. Mister White n’a aucun mot.','À tour de rôle, dites un seul mot ou une courte expression qui décrit le vôtre.','Débattez, puis votez chacun sur votre téléphone.','Mister White éliminé peut encore gagner en devinant le mot des civils.','Les civils gagnent en éliminant tous les infiltrés. Les infiltrés gagnent s’il ne reste qu’un civil.'],
 bad:(o,n)=>o.u+o.w<1?'Il faut au moins un infiltré.':(o.u+o.w)*2>=n?'Trop d’infiltrés pour ce nombre de joueurs.':''},
espion:{n:'L’Espion',c:'#35aaa0',k:'#06211f',min:3,max:14,p:'Vous êtes tous au même endroit. L’espion, lui, ignore où il se trouve.',time:'5 à 10 min',
 opt:[num('s','Espions',1,3,n=>n>8?2:1),num('m','Durée, en minutes',2,12,6)],
 rules:['Chacun voit le lieu secret et son rôle sur place. L’espion voit seulement qu’il est espion.','Posez-vous des questions à tour de rôle : assez précises pour démasquer l’espion, assez vagues pour ne pas révéler le lieu.','Quand vous êtes prêts, l’hôte lance le vote. En cas d’égalité, le débat reprend.','L’espion peut tenter de deviner le lieu à tout moment depuis sa carte. Démasqué, il a une dernière chance.'],
 bad:(o,n)=>o.s*2>=n?'Trop d’espions pour ce nombre de joueurs.':''},
piege:{n:'La Question piégée',c:'#ffb3cb',k:'#4a0820',min:3,max:14,p:'Une personne a répondu à une autre question que vous. Qui ?',time:'3 min la manche',opt:[],
 rules:['Tout le monde répond en même temps à une question. Une seule personne a une question différente, sans le savoir.','Les réponses s’affichent avec la vraie question. Chacun défend la sienne.','Votez. Trouver l’imposteur rapporte 1 point. L’imposteur qui échappe au vote marque 2 points.']},
interdits:{n:'Mots interdits',c:'#ffb14d',k:'#3a1204',min:4,max:18,p:'Faites deviner le mot sans prononcer ceux de la liste.',time:'15 min',
 opt:[num('t','Équipes',2,4,2),num('r','Tours par équipe',1,8,3),num('s','Secondes par tour',30,120,60,{st:10})],
 rules:['Les équipes sont tirées au sort. L’orateur voit la carte et fait deviner un maximum de mots à son équipe.','Interdit de dire le mot, un mot de la liste, ou un mot de la même famille.','Les adversaires voient aussi la carte et peuvent signaler une faute.','Trouvé : +1 point. Faute : −1 point. Passer : 0.'],bad:teamsBad},
manches:{n:'Trois manches',c:'#8ed4f5',k:'#0b2a3d',min:4,max:18,p:'Les mêmes cartes, trois fois : on décrit, un seul mot, puis on mime.',time:'25 min',
 opt:[num('t','Équipes',2,4,2),num('c','Cartes',10,50,24,{st:2}),num('s','Secondes par tour',20,90,40,{st:5})],
 rules:['Manche 1 : décrivez librement, sans dire le nom.','Manche 2 : un seul mot par carte.','Manche 3 : uniquement des mimes et des bruitages.','Les cartes sont les mêmes à chaque manche, alors retenez-les. Seul l’orateur voit la carte.'],bad:teamsBad},
dessin:{n:'Dessin téléphoné',c:'#b9e26b',k:'#1d2f05',min:3,max:12,p:'Une phrase, un dessin, une devinette, un dessin… et rien ne ressort intact.',time:'10 à 20 min',
 opt:[num('e','Étapes par album',3,12,n=>Math.min(12,Math.max(3,Math.min(n,8))),{h:'Au plus une par joueur'}),num('s','Secondes pour dessiner',30,180,80,{st:10})],
 rules:['Chacun écrit une phrase, la plus bizarre possible.','La phrase passe au joueur suivant, qui la dessine avec son doigt.','Le suivant ne voit que le dessin et écrit ce qu’il croit reconnaître. Un autre dessine cette nouvelle phrase, et ainsi de suite.','À la fin du temps, ton dessin ou ton texte part tout seul.','L’hôte dévoile les albums étape par étape sur tous les téléphones.']},
cine:{n:'Silence, ça tourne !',c:'#b71f35',k:'#fff1dc',min:4,max:18,p:'Mimez, fredonnez, résumez : deux équipes s’affrontent sur le cinéma.',time:'20 à 40 min',
 opt:[num('v','Épreuves à collectionner',3,6,5,{h:'La première équipe qui en a autant de différentes gagne'}),num('s','Secondes pour deviner',20,60,30,{st:5})],
 rules:['Deux équipes sont tirées au sort. À chaque tour, un joueur lance le dé, qui choisit une des six épreuves.','Quiz : trois réponses possibles, une seule tentative.','Mime : des gestes et des bruits, sans un mot.','Cinq mots : exactement cinq mots, sans le titre, les mots interdits ni le nom des acteurs.','Pire résumé : lis un résumé raté du film, ton équipe trouve le titre.','Fredonne : la musique du film, sans les paroles.','Duel : les équipes citent chacune leur tour un film sur le thème. 15 secondes par réponse.','Épreuve réussie, badge gagné. Si le dé retombe sur un badge que vous avez, vous pouvez relancer une fois.']},
code:{n:'Message codé',c:'#cbb6f2',k:'#24103f',min:4,max:18,p:'Un seul mot pour en faire deviner plusieurs, sans réveiller le mot piégé.',time:'15 à 30 min',opt:[],
 rules:['Deux équipes, rouge et bleue. Dans chacune, un joueur donne les indices, les autres devinent.','25 mots s’affichent chez tout le monde. Seuls les deux donneurs d’indices voient les couleurs.','À son tour, le donneur envoie un seul mot et un nombre : combien de mots de la grille vont avec son indice. Il ne dit rien d’autre.','Son équipe touche les mots un par un, avec un essai de plus que le nombre annoncé. Elle peut s’arrêter après le premier.','Un mot neutre ou un mot adverse met fin au tour. Le mot piégé, en noir, fait perdre la partie tout de suite.','La première équipe dont tous les mots sont trouvés gagne. Celle qui commence en a 9, l’autre 8.']},
qui:{n:'Qui de nous…',c:'#ffe27a',k:'#3d1c00',min:3,max:18,p:'Qui se perdrait avec un GPS ? Votez, puis assumez.',time:'sans limite',opt:[],
 rules:['La même question s’affiche chez tout le monde.','Votez en secret pour la personne qui y ressemble le plus.','Le plus désigné prend le point, et peut se défendre.']}};
const ROLE={loup:['Loup-Garou','Chaque nuit, dévorez un villageois. Le jour, faites-vous oublier.'],villageois:['Villageois','Tu n’as que ton flair. Trouve les loups pendant le débat.'],voyante:['Voyante','Chaque nuit, découvre le vrai rôle d’un joueur.'],sorciere:['Sorcière','Deux potions pour toute la partie : une pour sauver, une pour tuer.'],chasseur:['Chasseur','Si tu meurs, tu emportes quelqu’un avec toi.'],salvateur:['Salvateur','Chaque nuit, protège un joueur des loups, jamais le même deux fois de suite.']};

// H : état complet de la partie. Il ne quitte jamais le téléphone de l'hôte.
let H=null;
const newRoom=(code,me)=>({code,v:'lobby',ph:1,rev:0,g:null,o:{},used:{},pl:[me],R:[],ans:{},need:[]});
const n_=()=>H.R.length, all=()=>range(n_()), O=()=>H.o[H.g];
const seat=pid=>H.pl.find(p=>p.pid==pid);
const alive=()=>H.P.map((p,i)=>p.a?i:-1).filter(i=>i>=0);
const go=(v,x={})=>{Object.assign(H,{v,need:[],ans:{},until:0},x);H.ph++};
const done=()=>H.need.every(i=>i in H.ans);
const answer=(i,val)=>{if(!H.need.includes(i))return;H.ans[i]=val;if(done())RES[H.v]()};
const draw=(key,list)=>{let u=H.used[key]??=[];if(u.length>=list.length)u=H.used[key]=[];const i=one(range(list.length).filter(i=>!u.includes(i)));u.push(i);return i};
const optsFor=g=>{const n=H.pl.length,o=H.o[g]??={};for(const x of GAMES[g].opt)if(!(x.k in o)||(!o['_'+x.k]&&typeof x.d=='function'))o[x.k]=typeof x.d=='function'?x.d(n):x.d;return o};
const badFor=g=>{const n=H.pl.length,G=GAMES[g];return n<G.min?`Il faut au moins ${G.min} joueurs. Vous êtes ${n}.`:n>G.max?`${G.max} joueurs au maximum.`:G.bad?.(optsFor(g),n)||''};
const timer=s=>({until:Date.now()+s*1000});
// Décompte : gagnant seul en tête, ou null en cas d'égalité.
const tally=ans=>{const c={};for(const v of Object.values(ans))if(v>=0)c[v]=(c[v]||0)+1;const m=Math.max(0,...Object.values(c)),t=Object.keys(c).filter(k=>c[k]==m).map(Number);return{c,m,t,win:t.length==1?t[0]:null}};
const votesOf=()=>Object.entries(H.ans).map(([a,b])=>[+a,b]);

const kill=(i,w)=>{const p=H.P[i];if(!p.a)return;p.a=false;H.dead.push({i,w});if(p.r=='chasseur')H.hunt=i;if(p.l!=null)kill(p.l,'Le chagrin a emporté %.')};
const lgWin=()=>{const a=alive(),w=a.filter(i=>H.P[i].r=='loup').length;if(!a.length)return'nul';
 const mixed=a.find(i=>{const q=H.P[i];return q.l!=null&&(q.r=='loup')!=(H.P[q.l].r=='loup')});
 if(mixed!=null)return a.length==2?'love':'';return!w?'village':w*2>=a.length?'loup':''};
const lgNight=()=>go('lg-night',{need:alive(),K:{see:null}});
const lgTargets=i=>{const r=H.P[i].r,a=alive();return r=='loup'?a.filter(j=>H.P[j].r!='loup'):r=='salvateur'?a.filter(j=>j!==H.last):a.filter(j=>j!=i)};
const lgNightEnd=()=>{const K=H.K,W=alive().filter(i=>H.P[i].r=='loup'),w={},s={};let prot=null;
 for(const[i,v]of votesOf()){const r=H.P[i].r;if(v<0)continue;if(r=='loup')w[i]=v;else if(r=='salvateur')prot=v;else if(r!='voyante')s[i]=v}
 const t=tally(w);H.last=prot;let vic=t.t.length?one(t.t):null;if(vic===prot)vic=null;K.vic=vic;
 const su=tally(s);K.sus=su.m>1?su.win:null;
 const wi=alive().find(i=>H.P[i].r=='sorciere');
 if(wi!=null&&(H.vie||H.mort))go('lg-witch',{need:[wi]});else lgDawn(-1)};
const lgDawn=x=>{const K=H.K;let saved=false;if(x=='vie'&&K.vic!=null){H.vie=0;saved=true}
 go('lg-news',{dead:[],hunt:null,next:'day',kind:'dawn',votes:null});
 if(K.vic!=null&&!saved)kill(K.vic,'Les loups ont dévoré %.');if(typeof x=='number'&&x>=0){H.mort=0;kill(x,'Le poison a emporté %.')}
 H.sus=K.sus!=null&&H.P[K.sus].a?K.sus:null};
const ucOrder=()=>{const a=mix(alive()),k=Math.max(0,a.findIndex(i=>H.P[i].r!='w'));H.order=[...a.slice(k),...a.slice(0,k)]};
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/œ/g,'oe').trim().replace(/^(l['’]|les? |la |une? |des? )/,'').replace(/[^a-z0-9]/g,'').replace(/[sx]$/,'');
const near=(a,b)=>{if(a==b)return true;if(b.length<5||Math.abs(a.length-b.length)>1)return false;let i=0;while(i<a.length&&a[i]==b[i])i++;return a.slice(i+1)==b.slice(i+1)||a.slice(i)==b.slice(i+1)||a.slice(i+1)==b.slice(i)};
const teams=()=>{const t=O().t||2;H.T=range(t).map(()=>({p:[],s:0,k:0}));mix(all()).forEach((p,i)=>H.T[i%t].p.push(p));H.t=0;H.r=1;go('tm-teams')};
const speaker=()=>{const t=H.T[H.t];return t.p[t.k%t.p.length]};
const newCard=()=>{H.cur=H.g=='interdits'?draw('taboo',TABOO):H.pile[0]};
const tmEnd=()=>{if(H.g=='manches'){const m=new Map;for(const l of H.log)m.set(l.c,l);H.log=[...m.values()]}go('tm-sum')};
const piNext=()=>{const k=draw('trap',TRAP);H.qs=mix([[k,0],[k,1]]);H.imp=rnd(n_());go('pi-ask',{need:all()})};
const quNext=()=>go('qu-vote',{qq:draw('who',WHO),need:all()});

// Dessin téléphoné : l'album c passe au joueur placé s rangs avant à l'étape s.
const deAlbum=i=>(H.ord.indexOf(i)+H.s)%n_();
const deSteps=()=>Math.min(n_(),O().e);
const deStep=()=>{const s=H.s,x={need:all()};s==0?go('de-write',{...x,...timer(60)}):s%2?go('de-draw',{...x,...timer(O().s)}):go('de-guess',{...x,...timer(50)})};
const deSave=()=>{const s=H.s;for(const i of all()){const v=H.ans[i],c=deAlbum(i);H.alb[c].push(s%2?{by:i,d:v||''}:{by:i,t:v||(s?'':one(IDEAS))})}
 if(++H.s<deSteps())deStep();else go('de-show',{c:0,e:1})};
const deText=c=>[...H.alb[c]].reverse().find(x=>x.t)?.t||'';
const PIC=/^(?:[0-9ab][0-2](?:[0-9a-v]{4})+;)*$/;
// Silence, ça tourne !
const CATS=['quiz','mime','mots','resume','bo','duel'];
const badges=t=>t.w.filter(Boolean).length;
const ciRoll=()=>go('ci-roll',{cat:null,re:0,ok:null});
const ciDraw=()=>{const c=H.cat=rnd(6),L=CINE[CATS[c]],a=draw('c-'+CATS[c],L);let b=a;if(c)while(b==a)b=draw('c-'+CATS[c],L);H.two=c?[a,b]:[a];H.mixq=mix([1,2,3])};
const ciEnd=(ok,why)=>go('ci-res',{ok:ok?1:0,why});
// Message codé. Couleurs : 0 rouge, 1 bleu, 2 neutre, 3 piégé.
const mcBoard=()=>{const f=rnd(2);H.words=range(25).map(()=>MOTS[draw('mots',MOTS)]);while(new Set(H.words).size<25)H.words=mix(MOTS).slice(0,25);
 H.key=mix([...Array(9).fill(f),...Array(8).fill(1-f),...Array(7).fill(2),3]);H.open=Array(25).fill(0);H.t=f;H.clues=[];H.last=null;go('mc-clue',{err:'',pt:{}})};
const mcLeft=t=>H.key.filter((c,i)=>c==t&&!H.open[i]).length;
const mcTurn=()=>{H.t=1-H.t;go('mc-clue',{err:'',pt:{}})};
const mcGuess=i=>H.v=='mc-guess'&&H.T[H.t].p.includes(i)&&i!=speaker();
const START={
code(){teams()},
cine(){teams();H.T.forEach(t=>t.w=[0,0,0,0,0,0])},
dessin(){H.gid=String(Date.now());H.ord=mix(all());H.alb=all().map(()=>[]);H.s=0;deStep()},
loup(){const o=O(),n=n_(),r=[...Array(o.w).fill('loup'),...['voyante','sorciere','chasseur','salvateur'].filter(k=>o[k])];while(r.length<n)r.push('villageois');
 H.P=mix(r).map(r=>({r,a:true,l:null,seen:[]}));if(o.love){const[a,b]=mix(range(n));H.P[a].l=b;H.P[b].l=a}
 Object.assign(H,{nb:1,vie:1,mort:1,last:null,hunt:null});go('card',{need:all()})},
undercover(){const o=O(),n=n_(),[a,b]=mix(PAIRS[draw('pairs',PAIRS)]);H.wc=a;H.wu=b;
 H.P=mix([...Array(o.u).fill('u'),...Array(o.w).fill('w'),...Array(n-o.u-o.w).fill('c')]).map(r=>({r,a:true,w:{c:a,u:b,w:''}[r]}));H.nb=1;ucOrder();go('card',{need:all()})},
espion(){const n=n_(),sp=mix(range(n)).slice(0,O().s);H.place=draw('places',PLACES);const r=mix(PLACES[H.place].r);H.P=range(n).map(i=>({a:true,s:sp.includes(i),r:r[i%r.length]}));H.first=rnd(n);H.caught=null;H.rest=0;go('card',{need:all()})},
piege(){H.score=all().map(()=>0);piNext()},
interdits:teams,manches(){H.pool=mix(range(TIMES.length)).slice(0,O().c);H.pile=mix(H.pool);teams()},
qui(){H.score=all().map(()=>0);quNext()}};

// Ce qui se passe quand tous les joueurs attendus ont répondu.
const RES={
'de-write':deSave,'de-draw':deSave,'de-guess':deSave,
card(){H.g=='loup'?go('lg-sleep'):H.g=='undercover'?go('uc-talk'):go('es-talk',{tie:0,...timer(O().m*60)})},
'lg-night'(){lgNightEnd()},'lg-witch'(){lgDawn(Object.values(H.ans)[0]??-1)},
'lg-hunt'(){const i=Object.values(H.ans)[0];H.dead=[];H.hunt=null;if(i>=0)kill(i,'Le Chasseur a emporté %.');const next=H.next;go('lg-news',{kind:'shot',next,votes:null,sus:null})},
'lg-vote'(){const t=tally(H.ans),votes=votesOf();H.dead=[];H.hunt=null;if(t.win!=null)kill(t.win,'Le village a éliminé %.');go('lg-news',{kind:t.win!=null?'vote':'tie',next:'night',votes,sus:null})},
'uc-vote'(){const t=tally(H.ans),votes=votesOf();if(t.win==null)return go('uc-out',{out:null,votes});H.P[t.win].a=false;const w=H.P[t.win].r=='w';go('uc-out',{out:t.win,votes,tried:0,need:w?[t.win]:[]})},
'uc-out'(){const g=norm(Object.values(H.ans)[0]??'');if(g&&near(g,norm(H.wc)))go('uc-end',{win:'w'});else{H.tried=1;H.need=[];H.ph++}},
'es-vote'(){const t=tally(H.ans),votes=votesOf();if(t.win==null){go('es-talk',{tie:1,...timer(Math.max(60,H.rest))});return}
 if(H.P[t.win].s)go('es-guess',{caught:t.win,need:[t.win],votes});else go('es-end',{win:1,why:'innocent',who:t.win,votes})},
'es-guess'(){esGuess(Object.values(H.ans)[0]??-1)},
'pi-ask'(){H.txt=all().map(i=>H.ans[i]||'(pas de réponse)');go('pi-vote',{need:all()})},
'pi-vote'(){const t=tally(H.ans),hit=t.win==H.imp;H.score=H.score.map((s,i)=>s+(i==H.imp?(hit?0:2):H.ans[i]==H.imp?1:0));go('pi-end',{hit,votes:votesOf()})},
'qu-vote'(){const t=tally(H.ans);t.t.forEach(i=>H.score[i]++);go('qu-end',{top:t.t,c:t.c})}};
const esGuess=i=>go('es-end',i==H.place?{win:1,why:'guess'}:{win:0,why:i<0?'none':'wrong',who:i});

// Actions. host:1 = réservée à l'hôte. Chaque valeur reçue est vérifiée.
const step=d=>(i,k)=>{const x=GAMES[H.g]?.opt.find(x=>x.k==k&&!x.t),o=O();if(!x)return;o[k]=Math.min(x.b,Math.max(x.a,o[k]+d*(x.st||1)));o['_'+k]=1};
const hostOnly={
game(i,g){if(H.v=='lobby'&&GAMES[g]){H.g=g;optsFor(g);go('setup')}},
lobby(){H.g=null;H.R=[];go('lobby')},
kick(i,pid){if(['lobby','setup'].includes(H.v)&&pid!=H.pl[0].pid)H.pl=H.pl.filter(p=>p.pid!=pid)},
inc:step(1),dec:step(-1),tog(i,k){const x=GAMES[H.g]?.opt.find(x=>x.k==k&&x.t);if(x){O()[k]=O()[k]?0:1;O()['_'+k]=1}},
start(){if(!H.g||!(H.v=='setup'||/-end$|tm-teams/.test(H.v)))return;if(badFor(H.g))return go('setup');H.R=H.pl.map(p=>p.pid);START[H.g]()},
rematch(){if(H.v=='mc-end'){H.T.forEach(t=>t.k++);mcBoard()}},
skip(){if(H.v=='mc-guess'){if(H.T[H.t].p.every(i=>i==speaker()||!online(seat(H.R[i])||{})))mcTurn();return}
 if(!['tm-ready','ci-roll','ci-card','mc-clue'].includes(H.v)||online(seat(H.R[speaker()])||{}))return;H.T[H.t].k++;if(H.g=='code')H.ph++;else H.g=='cine'?ciRoll():go('tm-ready')},
force(){if(H.need.length&&RES[H.v])RES[H.v]()},
next(){const w={
 'lg-sleep':lgNight,
 'lg-news'(){if(H.hunt!=null&&alive().length)return go('lg-hunt',{need:[H.hunt]});const w=lgWin();if(w)return go('lg-end',{win:w});if(H.next=='day')go('lg-day',timer(O().m*60));else{H.nb++;go('lg-sleep')}},
 'lg-day'(){go('lg-vote',{need:alive()})},
 'uc-talk'(){go('uc-vote',{need:alive()})},
 'uc-out'(){if(H.need.length)return;const a=alive().map(i=>H.P[i].r),c=a.filter(r=>r=='c').length,w=a.length==c?'c':c<2?'i':'';if(w)return go('uc-end',{win:w});H.nb++;ucOrder();go('uc-talk')},
 'es-talk'(){H.rest=Math.max(0,(H.until-Date.now())/1000);go('es-vote',{need:all()})},
 'de-show'(){if(H.e<H.alb[H.c].length)H.e++;else if(H.c<H.alb.length-1){H.c++;H.e=1}else return go('de-end');H.ph++},
 'pi-end':piNext,'qu-end':quNext,'qu-vote':quNext,
 'tm-teams'(){H.g=='cine'?ciRoll():H.g=='code'?mcBoard():go('tm-ready')}}[H.v];w?.()}};
const ACT={
clue(i,x){if(H.v!='mc-clue'||i!=speaker()||!Array.isArray(x))return;const s=String(x[0]).trim().slice(0,24),n=+x[1],k=norm(s);
 if(!(Number.isInteger(n)&&n>=0&&n<=10))return;
 if(!k||/\s/.test(s)){H.err='Un seul mot, sans espace.';return}
 const hit=H.words.find((w,j)=>!H.open[j]&&(norm(w)==k||(norm(w).length>3&&k.includes(norm(w)))||(k.length>3&&norm(w).includes(k))));
 if(hit){H.err='« '+hit+' » est encore sur la grille. Trouve un autre indice.';return}
 H.clues.push({t:H.t,w:s,n,got:[]});go('mc-guess',{max:n==0||n==10?25:n+1,said:0,pt:{}})},
point(i,x){x=+x;if(mcGuess(i)&&H.words[x]&&!H.open[x]){if(H.pt[i]===x)delete H.pt[i];else H.pt[i]=x}},
reveal(i,x){x=+x;if(!mcGuess(i)||H.pt[i]!==x||H.open[x])return;const c=H.key[x];H.open[x]=1;H.last={by:i,x,c};H.clues.at(-1).got.push([x,c]);H.said++;H.pt={};
 if(c==3)return go('mc-end',{win:1-H.t,why:'piege'});for(const t of[H.t,1-H.t])if(!mcLeft(t))return go('mc-end',{win:t,why:'tout'});
 if(c!=H.t||H.said>=H.max)return mcTurn();H.ph++},
mcStop(i){if(mcGuess(i)&&H.said>0)mcTurn()},
roll(i){if(H.v=='ci-roll'&&i==speaker()){ciDraw();go('ci-card')}},
ciRe(i){if(H.v=='ci-card'&&i==speaker()&&!H.re&&H.T[H.t].w[H.cat]){H.re=1;ciDraw();go('ci-card')}},
ciGo(i,x){const c=H.two?.[+x];if(H.v!='ci-card'||i!=speaker()||c==null)return;H.film=c;H.side=H.t;H.said=0;go('ci-play',timer(H.cat==5?15:O().s))},
ciOk(i){if(H.v=='ci-play'&&H.cat>0&&H.cat<5&&i==speaker())ciEnd(1)},
ciBad(i){if(H.v!='ci-play'||!H.cat)return;const mine=H.T[H.t].p.includes(i);if(H.cat==5){const s=H.T.findIndex(t=>t.p.includes(i));if(s!=H.side)ciEnd(s==H.t,'faute')}else if(!mine||i==speaker())ciEnd(0,mine?'abandon':'faute')},
ciSay(i){if(H.v!='ci-play'||H.cat!=5||!H.T[H.side].p.includes(i))return;H.side=1-H.side;H.said++;H.ph++;Object.assign(H,timer(15))},
ciQuiz(i,x){x=+x;if(H.v=='ci-play'&&!H.cat&&i==speaker()&&[1,2,3].includes(x)){H.rep=x;ciEnd(x==1,'quiz')}},
ciFix(i){if(H.v=='ci-res'&&(i==0||i==speaker()))H.ok=H.ok?0:1},
ciNext(i){if(H.v!='ci-res'||!(i==0||i==speaker()))return;const t=H.T[H.t];if(H.ok){t.w[H.cat]++;t.s++}t.k++;if(badges(t)>=O().v)return go('ci-end',{win:H.t});H.t=(H.t+1)%H.T.length;ciRoll()},
ready(i){if(H.v=='card')answer(i,1)},
pick(i,x){x=x=='vie'?x:+x;if(!H.need.includes(i))return;
 if(H.v=='lg-night'){const p=H.P[i];if(!lgTargets(i).includes(x))return;
  if(p.r=='voyante'){if(H.K.see==null){H.K.see=x;if(!p.seen.includes(x))p.seen.push(x)}return}
  if(p.r=='loup'){H.ans[i]=x;const W=alive().filter(j=>H.P[j].r=='loup'),agree=W.every(j=>H.ans[j]===x);if(agree&&done())RES['lg-night']();return}
  H.ans[i]=x;return}
 if(H.v=='lg-witch'){if(x=='vie')return H.vie&&H.K.vic!=null&&answer(i,x);if(x==-1||(H.mort&&x!=i&&alive().includes(x)))answer(i,x);return}
 if(H.v=='lg-hunt')return alive().includes(x)&&answer(i,x);
 if(H.v=='lg-vote'||H.v=='uc-vote')return(x==-1||(x!=i&&alive().includes(x)))&&answer(i,x);
 if(H.v=='es-vote'||H.v=='pi-vote')return x!=i&&all().includes(x)&&answer(i,x);
 if(H.v=='qu-vote')return all().includes(x)&&answer(i,x);
 if(H.v=='es-guess')return PLACES[x]&&answer(i,x)},
seen(i){if(H.v=='lg-night'&&H.P[i].r=='voyante'&&H.K.see!=null){H.ans[i]=H.K.see;nightCheck()}},
draw(i,s){if(H.v=='de-draw'&&typeof s=='string'&&s.length<=17000&&PIC.test(s))answer(i,s)},
text(i,s){if(H.v=='de-write'||H.v=='de-guess')return answer(i,String(s).trim().slice(0,80));s=String(s).trim().slice(0,60);if(s&&['pi-ask','uc-out'].includes(H.v))answer(i,s)},
spy(i,x){if(H.v=='es-talk'&&H.P[i].s&&PLACES[+x])esGuess(+x),H.who=+x},
tmGo(i){if(H.v=='tm-ready'&&i==speaker()){H.log=[];newCard();go('tm-play',timer(O().s))}},
card(i,v){v=+v;if(H.v!='tm-play'||![1,0,-1].includes(v))return;const mine=H.T[H.t].p.includes(i);
 if(!(i==speaker()||(v==-1&&!mine))||(v==-1&&H.g!='interdits'))return;
 H.log.push({c:H.cur,v});if(H.g=='manches'){H.pile.shift();if(!v)H.pile.push(H.cur);if(!H.pile.length)return tmEnd()}newCard();H.ph++},
fix(i,k){const l=H.log?.[+k];if(H.v!='tm-sum'||!l||!(i==speaker()||i==0))return;if(H.g=='interdits')l.v=l.v>0?0:l.v?1:-1;else{l.v=l.v?0:1;H.pile=H.pile.filter(c=>c!=l.c);if(!l.v)H.pile.push(l.c)}},
tmOk(i){if(H.v!='tm-sum'||!(i==speaker()||i==0))return;const t=H.T[H.t];t.s+=H.log.reduce((a,l)=>a+l.v,0);t.k++;H.t=(H.t+1)%H.T.length;
 if(H.g=='interdits'){if(!H.t)H.r++;if(H.r>O().r)return go('tm-end')}
 else if(!H.pile.length){if(++H.r>3)return go('tm-end');H.pile=mix(H.pool)}else H.pile=mix(H.pile);go('tm-ready')}};
const nightCheck=()=>{const W=alive().filter(j=>H.P[j].r=='loup');if(done()&&W.every(j=>H.ans[j]===H.ans[W[0]]))RES['lg-night']()};
const act=(pid,a,x,ph)=>{const host=pid==H.pl[0].pid,i=H.R.indexOf(pid);
 if(ph!=H.ph&&!['inc','dec','tog','kick'].includes(a))return;
 if(Object.hasOwn(hostOnly,a)){if(host)hostOnly[a](i,x);return}
 if(i<0||!Object.hasOwn(ACT,a))return;ACT[a](i,x);if(H.v=='lg-night'&&a=='pick'&&H.need.includes(i))nightCheck()};
const hostTick=()=>{if(H.v=='tm-play'&&H.until&&Date.now()>=H.until){tmEnd();return true}
 if(H.v=='ci-play'&&H.until&&Date.now()>=H.until){ciEnd(H.cat==5&&H.side!=H.t,'temps');return true}
 // Un joueur absent ne bloque pas le dessin : on attend quelques secondes, puis on continue.
 if(/^de-/.test(H.v)&&H.until&&Date.now()>=H.until+7000){deSave();return true}};

/* Ce que voit un joueur : uniquement ce à quoi il a droit. */
const online=p=>p.pid==H.pl[0].pid||Date.now()-(p.seen||0)<13000;
const viewFor=pid=>{const i=H.R.indexOf(pid),host=pid==H.pl[0].pid,v=H.v,w={v,ph:H.ph,rev:H.rev,g:H.g,host,code:H.code,ack:seat(pid)?.ack||0};
 if(v=='lobby'||v=='setup'||i<0){w.players=H.pl.map(p=>({n:p.name,on:online(p),pid:host?p.pid:'',me:p.pid==pid}));
  if(v=='setup'){w.o={...optsFor(H.g)};w.bad=badFor(H.g)}if(i<0&&!['lobby','setup'].includes(v))w.v='late';return w}
 const P=H.P?.[i];w.me=i;w.names=H.R.map(q=>seat(q)?.name||'?');w.off=H.R.map((q,j)=>{const s=seat(q);return!s||!online(s)?j:-1}).filter(j=>j>=0);
 w.left=H.until?Math.max(0,H.until-Date.now()):null;w.turn=H.need.includes(i);w.did=i in H.ans;w.cnt=[H.need.filter(j=>j in H.ans).length,H.need.length];
 if(host)w.miss=H.need.filter(j=>!(j in H.ans));
 if(H.g=='loup'){w.nb=H.nb;w.dead_=!P.a;w.alive=alive();
  w.card={k:'loup',r:P.r,l:P.l,pals:P.r=='loup'?all().filter(j=>j!=i&&H.P[j].r=='loup'):[],seen:P.seen.map(j=>[j,H.P[j].r]),pot:P.r=='sorciere'?[H.vie,H.mort]:null};
  if(!P.a||v=='lg-end')w.roles=H.P.map(p=>[p.r,p.a]);
  if(v=='lg-night'&&P.a){w.r=P.r;w.ids=lgTargets(i);w.sel=H.ans[i]??null;if(P.r=='loup')w.pack=alive().filter(j=>j!=i&&H.P[j].r=='loup'&&j in H.ans).map(j=>[j,H.ans[j]]);if(P.r=='voyante'&&H.K.see!=null)w.see=[H.K.see,H.P[H.K.see].r]}
  if(v=='lg-witch'&&w.turn)Object.assign(w,{vic:H.K.vic,vie:H.vie,mort:H.mort,ids:alive().filter(j=>j!=i)});
  if(v=='lg-news')Object.assign(w,{kind:H.kind,news:H.dead.map(d=>({...d,r:H.P[d.i].r})),votes:H.votes,sus:H.sus,hunt:H.hunt!=null});
  if(v=='lg-hunt'){w.who=H.hunt;w.ids=alive()}
  if(v=='lg-vote')w.ids=alive().filter(j=>j!=i);if(v=='lg-end')w.win=H.win}
 if(H.g=='undercover'){w.nb=H.nb;w.dead_=!P.a;w.card={k:'uc',w:P.w};
  if(v=='uc-talk')w.order=H.order;if(v=='uc-vote')w.ids=alive().filter(j=>j!=i);
  if(v=='uc-out')Object.assign(w,{out:H.out,role:H.out!=null?H.P[H.out].r:null,votes:H.votes,tried:H.tried});
  if(v=='uc-end')Object.assign(w,{win:H.win,wc:H.wc,wu:H.P.some(p=>p.r=='u')?H.wu:null,roles:H.P.map(p=>[p.r,p.a])})}
 if(H.g=='espion'){w.card=P.s?{k:'es',spy:1}:{k:'es',place:H.place,r:P.r};
  if(v=='es-talk')Object.assign(w,{first:H.first,tie:H.tie});if(v=='es-vote')w.ids=all().filter(j=>j!=i);
  if(v=='es-guess'){w.who=H.caught;w.votes=H.votes}
  if(v=='es-end')Object.assign(w,{win:H.win,why:H.why,who:H.who,place:H.place,spies:all().filter(j=>H.P[j].s)})}
 if(H.g=='piege'){if(v=='pi-ask')w.q=H.qs[i==H.imp?1:0];
  if(v=='pi-vote'){w.q=H.qs[0];w.txt=H.txt;w.ids=all().filter(j=>j!=i)}
  if(v=='pi-end')Object.assign(w,{imp:H.imp,q:H.qs[1],hit:H.hit,votes:H.votes,score:H.score})}
 if(H.g=='dessin'){const key=(c,s)=>H.gid+'.'+c+'.'+s;w.gid=H.gid;w.pics={};
  if(/^de-(w|d|g)/.test(v)){w.s=H.s+1;w.smax=deSteps()}
  if(v=='de-draw')w.q=deText(deAlbum(i));
  if(v=='de-guess'){const c=deAlbum(i);w.key=key(c,H.s-1);w.pics[w.key]=H.alb[c][H.s-1].d}
  if(v=='de-show'){w.c=H.c;w.total=H.alb.length;w.own=H.ord[H.c];w.more=H.e<H.alb[H.c].length;w.alb=H.alb[H.c].slice(0,H.e).map((x,s)=>{if(x.t!=null)return{by:x.by,t:x.t};w.pics[key(H.c,s)]=x.d;return{by:x.by,k:key(H.c,s)}})}}
 if(H.g=='qui'){w.q=H.qq;if(v=='qu-vote')w.ids=all();if(v=='qu-end')Object.assign(w,{top:H.top,c:H.c,score:H.score})}
 if(H.T&&H.g=='code'){const boss=H.T.some(t=>t.p[t.k%t.p.length]==i),end=v=='mc-end';w.T=H.T.map(t=>({p:t.p,b:t.p[t.k%t.p.length]}));w.t=H.t;w.sp=speaker();w.mine=H.T[H.t].p.includes(i);
  if(v!='tm-teams'){w.boss=boss;w.team=H.T.findIndex(t=>t.p.includes(i));w.words=H.words;w.open=H.open;w.col=H.key.map((c,j)=>boss||end||H.open[j]?c:-1);w.leftT=[mcLeft(0),mcLeft(1)];w.clues=H.clues;w.last=H.last}
  if(v=='mc-clue'&&i==w.sp)w.err=H.err;
  if(v=='mc-guess')Object.assign(w,{pt:H.pt,said:H.said,max:H.max});
  if(end)Object.assign(w,{win:H.win,why:H.why})}
 if(H.T&&H.g=='cine'){w.T=H.T.map(t=>({p:t.p,s:t.s,w:t.w}));w.t=H.t;w.sp=speaker();w.mine=H.T[H.t].p.includes(i);w.goal=O().v;
  const L=CINE[CATS[H.cat]],card=k=>L[k];
  if(v=='ci-card'){w.cat=H.cat;w.re=!H.re&&H.T[H.t].w[H.cat]>0;if(i==w.sp&&H.cat)w.two=H.two.map(card)}
  if(v=='ci-play'){w.cat=H.cat;w.side=H.side;w.said=H.said;w.secs=O().s;if(!H.cat){w.film=[card(H.film)[0]];w.ans=H.mixq.map(k=>[k,card(H.film)[k]])}else if(H.cat==5||i==w.sp||!w.mine)w.film=card(H.film)}
  if(v=='ci-res')Object.assign(w,{cat:H.cat,ok:H.ok,why:H.why,film:card(H.film),rep:H.why=='quiz'?card(H.film)[H.rep]:null,said:H.said,can:i==0||i==w.sp});
  if(v=='ci-end')w.win=H.win}
 if(H.T&&(H.g=='interdits'||H.g=='manches')){w.T=H.T.map(t=>({p:t.p,s:t.s}));w.t=H.t;w.r=H.r;w.rmax=O().r;w.sp=speaker();w.mine=H.T[H.t].p.includes(i);w.pile=H.pile?.length;
  if(v=='tm-play'&&(i==w.sp||(H.g=='interdits'&&!w.mine)))w.cur=H.cur;
  if(v=='tm-play')w.got=H.log.filter(l=>l.v>0).length;
  if(v=='tm-sum'){w.can=i==w.sp||i==0;w.log=H.g=='interdits'||w.can?H.log:H.log.map(l=>({v:l.v}))}}
 return w};
