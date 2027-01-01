/* ---------- Affichage ---------- */
const $=s=>document.querySelector(s), app=$('#app'), dlg=$('#dlg'), net=$('#net');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const pl=(n,w)=>n+' '+w+(Math.abs(n)>1?'s':'');
let W={v:'home'}, L={}, until=0, rang=0;
const N=i=>esc(W.names?.[i]), R=r=>ROLE[r]||['?',''];
const B=(l,a,x='',c='go',d='')=>`<button class="${c}" data-a="${a}" data-x="${esc(x)}" ${d}>${l}</button>`;
const H1=t=>`<h1 tabindex="-1">${t}</h1>`, foot=h=>`<div class="foot">${h}</div>`, mid=h=>`<div class="mid">${h}</div>`;
const small=(r,z=52)=>`<svg width="${z}" height="${z}" style="flex:none" viewBox="0 0 100 100" aria-hidden="true">${ICON[r]||''}</svg>`;
const pick=(ids,lab=N,av=1)=>`<div class="pick">${ids.map(i=>`<button data-a="@sel" data-x="${i}" aria-pressed="${L.sel===i}">${av?face(i):''}<span>${lab(i)}</span></button>`).join('')}</div>`;
const ok=(l,a='pick')=>B(l,a,L.sel??'','go',L.sel==null?'disabled':'');
const next=l=>W.host?B(l,'next'):`<p class="wait">En attente de ${esc(W.names[0])}…</p>`;
// Attente des autres, avec le recours de l'hôte si quelqu'un ne répond plus.
const wait=(t='C’est noté')=>{const m=W.miss||[];return mid(`${H1(t)}<p>${W.cnt[0]} sur ${W.cnt[1]} ${W.cnt[1]>1?'ont':'a'} répondu.</p>${W.host&&m.length&&W.v!='lg-night'&&W.v!='lg-witch'?`<p>On attend ${m.map(N).join(', ')}.</p>`:''}`)+forced()};
const forced=()=>W.host&&W.cnt[1]>W.cnt[0]?foot(B('Continuer sans attendre','@force','','')):'';
const clock=()=>{const l=Math.max(0,Math.ceil((until-Date.now())/1000));return W.v=='tm-play'?l:Math.floor(l/60)+':'+String(l%60).padStart(2,'0')};
const time=()=>`<div class="time" id="t" role="timer">${clock()}</div>`;
const score=s=>{const m=Math.max(1,...s);return`<ul class="list">${range(s.length).sort((a,b)=>s[b]-s[a]).map(i=>`<li><span style="flex:1">${N(i)}<div class="bar" style="width:${Math.max(2,s[i]/m*100)}%"></div></span><b>${pl(s[i],'pt')}</b></li>`).join('')}</ul>`};
const ballots=v=>v?.length?`<details style="width:100%"><summary>Qui a voté pour qui</summary><ul class="list">${v.map(([a,b])=>`<li><span>${N(a)}</span><b>${b<0?'vote blanc':N(b)}</b></li>`).join('')}</ul></details>`:'';
const again=()=>foot(W.host?B('Rejouer','start')+B('Changer de jeu','lobby','',''):`<p class="wait">En attente de ${esc(W.names[0])}…</p>`);
const card=()=>{const c=W.card;if(!c)return'';
 if(c.k=='loup')return`${icon(c.r)}<p>Tu es</p><p class="big">${R(c.r)[0]}</p><p>${R(c.r)[1]}</p>${c.pals.length?`<p><b>Avec toi : ${c.pals.map(N).join(', ')}</b></p>`:''}${c.l!=null?`<p><b>Ton âme sœur : ${N(c.l)}. Si l’un meurt, l’autre aussi.</b></p>`:''}${c.seen.length?`<p>Déjà découverts : ${c.seen.map(([j,r])=>`<b>${N(j)}</b>, ${R(r)[0]}`).join(' ; ')}</p>`:''}${c.pot?`<p>Potion de vie : ${c.pot[0]?'disponible':'utilisée'}<br>Potion de mort : ${c.pot[1]?'disponible':'utilisée'}</p>`:''}`;
 if(c.k=='uc')return c.w?`<p>Ton mot</p><p class="big">${esc(c.w)}</p><p>Tu ne sais pas si les autres ont le même.</p>`:`<p>Tu es</p><p class="big">Mister White</p><p>Tu n’as pas de mot. Écoute, improvise et devine celui des autres.</p>`;
 return c.spy?`<svg class="role" viewBox="0 0 100 100" aria-hidden="true">${head(2,hat)}</svg><p>Tu es</p><p class="big">L’espion</p><p>Écoute les autres et devine où ils se trouvent.</p>${W.v=='es-talk'?B('Deviner le lieu','@kill','1',''):''}`:`<p>Vous êtes ici</p><p class="big">${PLACES[c.place]?.n}</p><p>Ton rôle : <b>${esc(c.r)}</b></p>`};
const who=(i,t)=>`${face(i,'face')}${H1(t)}`;
const teamList=()=>`<ul class="list">${W.T.map((t,i)=>`<li><span><b>Équipe ${i+1}</b><br>${t.p.map(N).join(', ')}</span><b>${pl(t.s,'pt')}</b></li>`).join('')}</ul>`;
const invite=()=>`<div class="inv"><div class="qr" aria-label="QR code pour rejoindre">${qr(link())}</div><div style="text-align:center"><p>Code de la partie</p><div class="code">${esc(W.code)}</div>${B('Envoyer le lien','@share','','')}</div></div>`;
const link=()=>location.href.split('#')[0]+'#'+W.code;
const qr=t=>{const q=qrcode(0,'M');q.addData(t);q.make();const n=q.getModuleCount();let d='';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.isDark(y,x))d+=`M${x} ${y}h1v1h-1z`;return`<svg viewBox="0 0 ${n} ${n}" shape-rendering="crispEdges"><path d="${d}" fill="#241019"/></svg>`};
const crowd=()=>`<ul class="crowd">${W.players.map((p,i)=>`<li class="${p.on?'':'off'}">${face(i)}<span>${esc(p.n)}${p.me?' (toi)':p.on?'':'<br>hors ligne'}</span>${W.host&&i?B('Retirer','@kick',p.pid,'',`aria-label="Retirer ${esc(p.n)}"`):''}</li>`).join('')}</ul>`;
const poster=(k,on)=>{const g=GAMES[k],t=on?'button':'div';return`<${t} class="poster" style="--c:${g.c};--k:${g.k}" ${on?`data-a="game" data-x="${k}"`:''}>${ART[k]}<div><h2>${g.n}</h2>${g.p}<br><small>${g.min} à ${g.max} joueurs, ${g.time}</small></div></${t}>`};
const rules=g=>`<ol>${GAMES[g].rules.map(r=>`<li>${r}</li>`).join('')}</ol>`;
const ghost=()=>W.dead_?`<div class="card"><h2>Te voilà hors jeu</h2><p>Regarde la suite sans rien dire.</p></div>${W.roles?`<ul class="list">${W.roles.map(([r,a],i)=>`<li class="${a?'':'x'}"><span style="display:flex;gap:10px;align-items:center">${small(r,36)}${N(i)}</span><b>${R(r)[0]}</b></li>`).join('')}</ul>`:''}`:'';
const moon=`<svg class="face" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="42" fill="#f7ecc8"/><path d="M50 8a42 42 0 0 1 0 84c18-20 18-64 0-84z" fill="#e8d59e"/><circle cx="34" cy="38" r="7" fill="#e8d59e"/><circle cx="42" cy="66" r="5" fill="#e8d59e"/></svg>`;

const skip=()=>W.host&&W.off?.includes(W.sp)?foot(B('Passer à quelqu’un d’autre','skip','','')):'';
const V={
home:()=>`<header>${H1('Jeux de soirée')}<p>Chacun joue sur son téléphone. Une personne crée la partie, les autres rejoignent avec le code.</p></header>
 <form id="join"><label>Ton prénom<input id="name" maxlength="14" autocomplete="given-name" value="${esc(me.name)}" required></label>
 ${L.create?'':`<label>Code de la partie<input id="code" maxlength="5" autocomplete="off" autocapitalize="characters" spellcheck="false" value="${esc(L.code||'')}"></label>`}
 ${L.err?`<p class="err" role="alert">${L.err}</p>`:''}
 <button class="go" data-a="@join">Rejoindre</button>${B('Créer une partie','@create','','','type="button"')}</form>
 <h2>Dix jeux, aucun matériel</h2><div class="posters">${Object.keys(GAMES).map(k=>poster(k)).join('')}</div>`,
joining:()=>mid(`${H1('Connexion à la partie '+esc(L.code))}<p>${L.slow?'Personne ne répond. Vérifie le code, et que l’hôte a bien la page ouverte.':'Quelques secondes…'}</p>`)+foot(B('Annuler','@leave','','')),
lobby:()=>`${invite()}<h2>${pl(W.players.length,'joueur')}</h2>${crowd()}${W.host?`<h2>Choisis un jeu</h2><p>Garde cette page ouverte : ton téléphone mène la partie.</p><div class="posters">${Object.keys(GAMES).map(k=>poster(k,1)).join('')}</div>`:`<p class="wait">${esc(W.players[0].n)} va choisir un jeu.</p>`}`,
setup:()=>{const g=GAMES[W.g],o=W.o;return`<div class="hero">${ART[W.g]}</div>${H1(g.n)}<p>${g.p}</p><h2>Comment jouer</h2>${rules(W.g)}
 ${W.host&&g.opt.length?`<div><h2>Réglages</h2>${g.opt.map(x=>`<div class="opt"><span>${x.l}${x.h?`<small>${x.h}</small>`:''}</span><span>${x.t?B(o[x.k]?'Oui':'Non','tog',x.k,'tog',`aria-pressed="${!!o[x.k]}" aria-label="${x.l}"`):B('−','dec',x.k,'',`aria-label="Moins : ${x.l}" ${o[x.k]<=x.a?'disabled':''}`)+`<b>${o[x.k]}</b>`+B('+','inc',x.k,'',`aria-label="Plus : ${x.l}" ${o[x.k]>=x.b?'disabled':''}`)}</span></div>`).join('')}</div>`:''}
 <h2>${pl(W.players.length,'joueur')}, code ${esc(W.code)}</h2>${crowd()}
 ${foot(W.host?(W.bad?`<p class="err" role="status">${W.bad}</p>`:'')+B('Commencer','start','','go',W.bad?'disabled':'')+B('Autre jeu','lobby','',''):`<p class="wait">${esc(W.players[0].n)} va lancer la partie.</p>`)}`},
late:()=>mid(`${H1('Partie en cours')}<p>Tu joueras à la prochaine. Garde cette page ouverte.</p>`),
card:()=>W.did?wait('En attente des autres'):L.flip?mid(`<div class="card">${card()}</div>`)+foot(B('J’ai vu','ready')):mid(`${face(W.me,'face')}${H1(N(W.me)+', ta carte est prête')}<p>Cache ton écran avant de la retourner.</p>`)+foot(B('Voir ma carte','@flip')),

'lg-sleep':()=>mid(`${moon}${H1('Nuit '+W.nb)}<p>${pl(W.alive.length,'joueur')} encore en vie. Silence dans le village.</p>${ghost()}`)+foot(next('La nuit tombe')),
'lg-night':()=>{if(!W.turn)return mid(`${moon}${H1('Le village dort')}${ghost()}`)+forced();
 if(W.see&&!W.did)return mid(`<div class="card">${icon(W.see[1])}<p>${N(W.see[0])} est</p>${H1(R(W.see[1])[0])}</div>`)+foot(B('J’ai vu','seen'));
 const wolf=W.r=='loup',mates=(W.pack||[]).map(([a,b])=>`${N(a)} vise <b>${N(b)}</b>`).join(', ');
 if(W.did&&!wolf)return mid(`${moon}${H1('Tu te rendors')}<p>La nuit continue…</p>`)+forced();
 if(L.sel==null&&W.sel!=null)L.sel=W.sel;
 const q={loup:'Qui dévorer ?',voyante:'Quel rôle découvrir ?',salvateur:'Qui protéger ?'}[W.r]||'Qui soupçonnes-tu ?';
 return`<div style="display:flex;gap:12px;align-items:center">${small(W.r,60)}<p>${R(W.r)[0]}${W.r=='villageois'||W.r=='chasseur'||W.r=='sorciere'?'. Ton soupçon ne tue personne, il reste secret.':''}</p></div>${H1(q)}${wolf&&W.card.pals.some(j=>W.alive.includes(j))?`<p role="status">${mates||'Mettez-vous d’accord sur la même victime.'}</p>`:''}${pick(W.ids)}${foot(ok(wolf?(W.did&&L.sel===W.sel?'Choix envoyé':'Dévorer'):W.r=='voyante'?'Découvrir':W.r=='salvateur'?'Protéger':'Valider'))}${wolf&&!W.did?'':forced()}`},
'lg-witch':()=>{if(!W.turn)return mid(`${moon}${H1('Le village dort')}<p>La nuit continue…</p>${ghost()}`)+forced();
 if(L.kill)return`${H1('Qui empoisonner ?')}${pick(W.ids)}${foot(ok('Empoisonner')+B('Retour','@kill','0',''))}`;
 return mid(`${icon('sorciere')}${H1(W.vic!=null?(W.vic==W.me?'Les loups t’attaquent':'Les loups attaquent '+N(W.vic)):'Personne n’est attaqué')}<p>Une seule potion par nuit.</p>`)+foot((W.vie&&W.vic!=null?B(W.vic==W.me?'Me sauver':'Sauver '+N(W.vic),'pick','vie'):'')+(W.mort?B('Empoisonner quelqu’un','@kill','1',''):'')+B('Ne rien faire','pick','-1',''))},
'lg-news':()=>mid(`${H1({dawn:'Le jour se lève',shot:'Un coup de feu',vote:'Le village a tranché',tie:'Personne n’est éliminé'}[W.kind])}${W.news.length?`<ul class="list">${W.news.map(x=>`<li><span style="display:flex;gap:12px;align-items:center">${small(x.r)}<span>${esc(x.w).replace('%',`<b>${N(x.i)}</b>`)}<br>Rôle : ${R(x.r)[0]}</span></span></li>`).join('')}</ul>`:`<p>${W.kind=='tie'?'Le village n’a pas réussi à se décider.':W.kind=='dawn'?'Tout le monde a survécu à la nuit.':'Le Chasseur n’a pas tiré.'}</p>`}${W.sus!=null?`<p>Le plus soupçonné cette nuit : <b>${N(W.sus)}</b>.</p>`:''}${ballots(W.votes)}`)+foot(next('Continuer')),
'lg-hunt':()=>W.turn?`${H1('Ton dernier tir')}<p>Qui emportes-tu ?</p>${pick(W.ids)}${foot(ok('Tirer'))}`:mid(`${icon('chasseur')}${H1(N(W.who)+' était le Chasseur')}<p>Il choisit qui emporter avec lui…</p>`)+forced(),
'lg-day':()=>mid(`${H1('Débat du jour '+W.nb)}${time()}<p id="over" role="status"></p><p>En vie : ${W.alive.map(N).join(', ')}</p>${ghost()}`)+foot(next('Passer au vote')),
'lg-vote':()=>vote('Qui éliminer ?',1),
'lg-end':()=>mid(`${icon(W.win=='loup'?'loup':'villageois')}${H1({loup:'Les loups ont gagné',village:'Le village a gagné',love:'Les amoureux ont gagné',nul:'Il ne reste personne'}[W.win])}<ul class="list">${W.roles.map(([r,a],i)=>`<li class="${a?'':'x'}"><span style="display:flex;gap:10px;align-items:center">${small(r,36)}${N(i)}${a?'':', mort'}</span><b>${R(r)[0]}</b></li>`).join('')}</ul>`)+again(),

'uc-talk':()=>`${H1('Tour '+W.nb)}<p>Dans cet ordre, chacun décrit son mot en une expression. Votez quand tout le monde a parlé.</p><ul class="list">${W.order.map((i,k)=>`<li><span style="display:flex;gap:10px;align-items:center"><span style="width:36px">${face(i)}</span>${N(i)}</span>${i==W.me?'<b>toi</b>':''}</li>`).join('')}</ul>${ghost()}${foot(next('Passer au vote'))}`,
'uc-vote':()=>vote('Qui est infiltré ?',1),
'uc-out':()=>{const T={c:'un civil',u:'un Undercover',w:'Mister White'};if(W.out==null)return mid(`${H1('Égalité')}<p>Personne n’est éliminé. Un tour de plus.</p>${ballots(W.votes)}`)+foot(next('Continuer'));
 if(W.turn)return`${mid(`${H1('Le vote tombe sur toi')}<p>Dernière chance : quel est le mot des civils ?</p><input id="txt" maxlength="40" autocomplete="off" aria-label="Mot des civils" placeholder="Ton mot">`)}${foot(B('Vérifier','@text'))}`;
 const w=W.role=='w';return mid(`${who(W.out,N(W.out)+' était '+T[W.role])}${w?`<p>${W.tried?'Son mot n’était pas le bon.':'Il tente de deviner le mot des civils…'}</p>`:''}${ballots(W.votes)}`)+(w&&!W.tried?forced():foot(next('Continuer')))},
'uc-end':()=>mid(`${H1({c:'Les civils ont gagné',i:'Les infiltrés ont gagné',w:'Mister White a trouvé le mot'}[W.win])}<div class="card"><p>Mot des civils</p><p class="big">${esc(W.wc)}</p>${W.wu?`<p>Mot des Undercovers : <b>${esc(W.wu)}</b></p>`:''}</div><ul class="list">${W.roles.map(([r,a],i)=>`<li class="${a?'':'x'}"><span>${N(i)}</span><b>${{c:'Civil',u:'Undercover',w:'Mister White'}[r]}</b></li>`).join('')}</ul>`)+again(),

'es-talk':()=>{if(L.kill&&W.card.spy)return places('Où êtes-vous ?','Un seul essai. Si tu te trompes, tu perds.','spy')+'';
 return mid(`<p>${W.tie?'Égalité, le débat reprend.':N(W.first)+' pose la première question.'}</p>${time()}<p id="over" role="status"></p><details style="width:100%"><summary>Les ${PLACES.length} lieux possibles</summary><p>${PLACES.map(p=>p.n).join(', ')}</p></details>`)+foot(next('Passer au vote'))},
'es-vote':()=>vote('Qui est l’espion ?'),
'es-guess':()=>W.turn?places('Démasqué ! Où êtes-vous ?','Dernière chance : si tu trouves, tu gagnes.','pick'):mid(`${who(W.who,N(W.who)+' est l’espion')}<p>Il a une dernière chance de deviner le lieu…</p>${ballots(W.votes)}`)+forced(),
'es-end':()=>mid(`${H1(W.win?(W.spies.length>1?'Les espions ont gagné':'L’espion a gagné'):'L’espion a perdu')}<p>${{innocent:N(W.who)+' n’était pas l’espion.',guess:'Le lieu a été deviné.',wrong:'Mauvaise réponse : '+PLACES[W.who]?.n+'.',none:'Il n’a pas répondu.'}[W.why]}</p><div class="card"><p>Le lieu était</p><p class="big">${PLACES[W.place]?.n}</p></div><p>${W.spies.length>1?'Les espions':'L’espion'} : <b>${W.spies.map(N).join(', ')}</b></p>`)+again(),

'pi-ask':()=>W.did?wait('Réponse envoyée'):mid(`<div class="card"><p>Réponds sincèrement</p><p class="big" style="font-size:30px">${quest(W.q)}</p><input id="txt" maxlength="60" autocomplete="off" aria-label="Ta réponse" placeholder="Ta réponse" style="background:#f0e2d6"></div>`)+foot(B('Envoyer','@text')),
'pi-vote':()=>`<p>La vraie question</p>${H1(quest(W.q))}<ul class="list">${W.txt.map((a,i)=>`<li><span>${N(i)}</span><span style="font-weight:800;text-align:right;overflow-wrap:anywhere">${esc(a)}</span></li>`).join('')}</ul>${W.did?`<p class="wait">Vote envoyé, ${W.cnt[0]} sur ${W.cnt[1]}.</p>`+forced():`<h2>Qui avait une autre question ?</h2>${pick(W.ids)}${foot(ok('Voter'))}`}`,
'pi-end':()=>mid(`${who(W.imp,N(W.imp)+(W.hit?', on t’a eu !':' s’en sort !'))}<p>Sa question était :</p><div class="card"><p class="big" style="font-size:26px">${quest(W.q)}</p></div>${score(W.score)}${ballots(W.votes)}`)+foot(W.host?B('Manche suivante','next')+B('Changer de jeu','lobby','',''):next()),

'tm-teams':()=>W.g=='code'?`${H1('Les équipes')}${W.T.map((t,i)=>`<div class="card side c${i}"><h2>${SIDE[i]}${t.p.includes(W.me)?', la tienne':''}</h2><p>${N(t.b)} donne les indices.</p><p>Devinent : ${t.p.filter(j=>j!=t.b).map(N).join(', ')}</p></div>`).join('')}${foot(W.host?B('C’est parti','next')+B('Mélanger encore','start','',''):next())}`:`${H1('Les équipes')}${W.T.map((t,i)=>`<div class="card"><h2>Équipe ${i+1}${t.p.includes(W.me)?', la tienne':''}</h2><p>${t.p.map(N).join(', ')}</p></div>`).join('')}${foot(W.host?B('C’est parti','next')+B('Mélanger encore','start','',''):next())}`,
'tm-ready':()=>{const m=W.sp==W.me;return mid(`${W.g=='manches'?`<div class="card"><h2>Manche ${W.r} : ${['on décrit','un seul mot','on mime'][W.r-1]}</h2><p>${pl(W.pile,'carte')} à trouver</p></div>`:`<p>Tour ${W.r} sur ${W.rmax}</p>`}${who(W.sp,m?'À toi de faire deviner':N(W.sp)+' fait deviner')}<p>${m?'Ton équipe : '+W.T[W.t].p.filter(i=>i!=W.me).map(N).join(', '):W.mine?'C’est ton équipe, prépare-toi à deviner.':W.g=='interdits'?'Équipe adverse : tu verras la carte pour surveiller.':'Écoute bien, les cartes reviendront.'}</p>${teamList()}`)+(m?foot(B('Lancer le chrono','tmGo')):skip())},
'tm-play':()=>{const tb=W.g=='interdits',c=W.cur==null?null:tb?TABOO[W.cur]:{w:TIMES[W.cur]},m=W.sp==W.me;return`<div style="text-align:center">${time()}<p>${pl(W.got,'carte')} trouvée${W.got>1?'s':''}</p></div>${mid(c?`${m?'':`<p>${N(W.sp)} ne doit pas dire :</p>`}<div class="card"><p class="big">${c.w}</p>${tb?`<p>${m?'Sans dire':'Ni'}</p><div class="tab">${c.f.map(x=>`<span>${x}</span>`).join('')}</div>`:`<p>${['Décris librement','Un seul mot','Mime, sans parler'][W.r-1]}</p>`}</div>`:who(W.sp,W.mine?'Devine !':'Au tour de l’équipe '+(W.t+1))+`<p>${W.mine?'Regarde '+N(W.sp)+' et dis tes réponses à voix haute.':'Mémorise les cartes sans rien souffler.'}</p>`)}${m?foot(B('Trouvé','card','1')+(tb?`<div class="two">${B('Passer','card','0','')}${B('Faute','card','-1','')}</div>`:B('Passer','card','0','',W.pile<2?'disabled':''))):c&&tb?foot(B('Signaler une faute','card','-1')):''}`},
'tm-sum':()=>{const s=W.log.reduce((a,l)=>a+l.v,0);return`${H1(W.g=='manches'&&!W.pile?'Tout est trouvé !':'Temps écoulé')}<p>Équipe ${W.t+1} : <b>${pl(s,'pt')}</b> ce tour.${W.can?' Touche une carte pour corriger.':''}</p><div class="names">${W.log.map((l,i)=>l.c==null?'':`<button data-a="fix" data-x="${i}" ${W.can?'':'disabled style="opacity:1"'}><span style="display:flex;justify-content:space-between;gap:10px"><span>${W.g=='interdits'?TABOO[l.c].w:TIMES[l.c]}</span><b>${l.v>0?'Trouvé':l.v<0?'Faute':'Passé'}</b></span></button>`).join('')||(W.log.length?'':'<p>Aucune carte.</p>')}</div>${foot(W.can?B('Valider','tmOk'):`<p class="wait">${N(W.sp)} vérifie les cartes…</p>`)}`},
'tm-end':()=>{const m=Math.max(...W.T.map(t=>t.s)),w=W.T.map((t,i)=>t.s==m?i+1:0).filter(Boolean);return mid(`${H1(w.length>1?'Égalité !':'L’équipe '+w[0]+' a gagné')}${teamList()}`)+again()},

'de-write':()=>W.did?wait('Phrase envoyée'):mid(`${time()}${H1('Écris une phrase à dessiner')}<p>Plus c’est absurde, mieux c’est.</p><input id="txt" maxlength="80" autocomplete="off" aria-label="Ta phrase" placeholder="Un chat qui…">${B('Donne-moi une idée','@idea','','')}`)+foot(B('Envoyer','@text')),
'de-draw':()=>W.did?wait('Dessin envoyé'):`<div class="dq"><div><small>Étape ${W.s} sur ${W.smax}, dessine</small><h2 tabindex="-1">${esc(W.q||'Ce que tu veux')}</h2></div><div class="time sm" id="t" role="timer">${clock()}</div></div>
 <canvas id="pad" width="800" height="800" aria-label="Ardoise de dessin"></canvas>
 <div class="pal" role="group" aria-label="Couleurs">${INK.map((c,i)=>`<button data-a="@ink" data-x="${i}" style="--i:${c}" aria-pressed="${(L.c??0)==i}" aria-label="${INKN[i]}">${i==1?'Gomme':''}</button>`).join('')}</div>
 <div class="tools">${[0,1,2].map(i=>`<button data-a="@size" data-x="${i}" aria-pressed="${(L.w??1)==i}" aria-label="${['Trait fin','Trait moyen','Trait épais'][i]}"><i style="--z:${[6,12,24][i]}px"></i></button>`).join('')}${B('Annuler','@undo','','')}${B('Effacer','@wipe','','')}</div>
 ${foot(B('J’ai fini','@drawn'))}`,
'de-guess':()=>W.did?wait('Réponse envoyée'):`<div class="dq"><div><small>Étape ${W.s} sur ${W.smax}</small><h2 tabindex="-1">Que vois-tu ?</h2></div><div class="time sm" id="t" role="timer">${clock()}</div></div>${pic(W.key)}
 <input id="txt" maxlength="80" autocomplete="off" aria-label="Ce que tu vois" placeholder="Décris le dessin en une phrase">${foot(B('Envoyer','@text'))}`,
'de-show':()=>`<p>Album ${W.c+1} sur ${W.total}</p>${H1('L’album de '+N(W.own))}<div class="album">${W.alb.map((x,s)=>`<div class="step">${face(x.by)}<div><small>${N(x.by)} ${x.k?'a dessiné':s?'a vu':'a écrit'}</small>${x.k?pic(x.k):`<p class="say">${esc(x.t)||'(pas de réponse)'}</p>`}</div></div>`).join('')}</div>${foot(next(W.more?'Dévoiler la suite':W.c<W.total-1?'Album suivant':'Terminer'))}`,
'de-end':()=>mid(`<div class="hero" style="width:100%">${ART.dessin}</div>${H1('Tous les albums sont dévoilés')}<p>Quel est le meilleur dessin de la soirée ? À vous de voter à voix haute.</p>`)+again(),

'ci-roll':()=>{const m=W.sp==W.me;return mid(`${who(W.sp,m?'À toi de lancer le dé':N(W.sp)+' lance le dé')}<p>Pour l’équipe ${W.t+1}${W.mine?', la tienne':''}</p>${trophies()}`)+(m?foot(B('Lancer le dé','roll')):skip())},
'ci-card':()=>{const m=W.sp==W.me,C=CAT[W.cat];return mid(`<div class="die">${badge(W.cat)}</div>${H1(C[0])}<p>${C[1]}</p>${m&&W.two?`<p><b>${W.cat==5?'Choisis le thème':W.cat==3?'Choisis le film à résumer':'Choisis ton film'}, le chrono part tout de suite.</b></p>`:m?'':`<p>${N(W.sp)} se prépare…</p>`}`)+(m?foot((W.two?W.two.map((f,i)=>B(esc(f[0]),'ciGo',i,'')).join(''):B('Voir la question','ciGo','0'))+(W.re?B('Badge déjà gagné, relancer le dé','ciRe','',''):'')):skip())},
'ci-play':()=>{const m=W.sp==W.me,C=CAT[W.cat],f=W.film,top=`<div class="dq"><div style="display:flex;gap:10px;align-items:center">${badge(W.cat,44)}<h2 tabindex="-1">${C[0]}</h2></div><div class="time sm" id="t" role="timer">${clock()}</div></div>`;
 if(!W.cat)return top+mid(`<div class="card"><p class="big" style="font-size:30px">${esc(f[0])}</p></div>${m?`<div class="pick" style="grid-template-columns:1fr">${W.ans.map(([k,a])=>B(esc(a),'ciQuiz',k,'')).join('')}</div><p>Une seule tentative, consulte ton équipe.</p>`:`<ul class="list">${W.ans.map(([,a])=>`<li>${esc(a)}</li>`).join('')}</ul><p>${W.mine?'Aide '+N(W.sp)+' à choisir.':'Ne soufflez rien.'}</p>`}`);
 if(W.cat==5){const my=W.T[W.side].p.includes(W.me);return top+mid(`<div class="card"><p>Thème</p><p class="big" style="font-size:30px">${esc(f[0])}</p></div>${H1(my?'À vous !':'À l’équipe '+(W.side+1))}<p>${my?'Citez un film, puis touchez le bouton.':'Vérifiez sa réponse.'} ${pl(W.said,'film')} cité${W.said>1?'s':''}.</p>`)+foot(my?B('C’est dit','ciSay'):B('Réponse fausse ou déjà citée','ciBad','',''))}
 return top+mid(f?`${m?'':`<p>${N(W.sp)} doit faire deviner</p>`}<div class="card">${W.cat==3?`<p>${m?'Lis à voix haute, sans dire le titre':'Le résumé'}</p><p class="big" style="font-size:27px">${esc(f[1])}</p><p>Réponse : <b>${esc(f[0])}</b></p>`:`<p class="big">${esc(f[0])}</p>${W.cat==1?`<p>Idée de scène : ${esc(f[1])}</p>`:W.cat==2?`<p>En cinq mots, sans dire</p><div class="tab">${f.slice(1).map(x=>`<span>${esc(x)}</span>`).join('')}</div>`:'<p>Fredonne, sans les paroles</p>'}`}</div>`:who(W.sp,'Quel est ce film ?')+`<p>${W.cat==1?'Regarde':'Écoute'} ${N(W.sp)} et dis tes réponses à voix haute.</p>`)+(m?foot(B('Trouvé','ciOk')+B('On abandonne','ciBad','','')):f?foot(B('Signaler une faute','ciBad','','')):'')},
'ci-res':()=>{const f=W.film,d=W.cat==5;return mid(`${badge(W.cat,96,!W.ok)}${H1(W.ok?'Épreuve réussie !':{temps:'Temps écoulé',faute:'Faute !',abandon:'Abandon',quiz:'Mauvaise réponse'}[W.why]||'Raté')}<div class="card">${W.cat==0?`<p>${esc(f[0])}</p><p class="big">${esc(f[1])}</p>${W.ok||!W.rep?'':`<p>Réponse donnée : ${esc(W.rep)}</p>`}`:d?`<p>${esc(f[0])}</p><p class="big">${pl(W.said,'film')} cité${W.said>1?'s':''}</p>`:`<p>Le film était</p><p class="big">${esc(f[0])}</p>`}</div><p>${W.ok?`L’équipe ${W.t+1} gagne le badge ${CAT[W.cat][0]}.`:`Pas de badge pour l’équipe ${W.t+1}.`}</p>${trophies()}`)+(W.can?foot(B('Équipe suivante','ciNext')+B(W.ok?'Compter comme raté':'Compter comme réussi','ciFix','','')):`<p class="wait">${N(W.sp)} valide le résultat…</p>`)},
'ci-end':()=>mid(`<div class="hero" style="width:100%">${ART.cine}</div>${H1('L’équipe '+(W.win+1)+' a gagné')}<p>${W.T[W.win].p.map(N).join(', ')}</p>${trophies()}`)+again(),

'mc-clue':()=>{const m=W.sp==W.me;return`${mcHead(m?'À toi de donner l’indice':N(W.sp)+' cherche un indice')}${mcLast()}${grid()}${m?`<div class="clue"><label>Ton indice, un seul mot<input id="clue" maxlength="24" autocomplete="off" autocapitalize="none"></label>${W.err?`<p class="err" role="alert">${esc(W.err)}</p>`:''}<div><b>Pour combien de mots ?</b><div class="nums" role="group" aria-label="Nombre de mots">${[1,2,3,4,5,6,7,8,9,0,10].map(n=>`<button data-a="@num" data-x="${n}" aria-pressed="${(L.n??1)==n}" ${n==10?'aria-label="Illimité"':''}>${n==10?'∞':n}</button>`).join('')}</div></div></div>`:`<p class="wait">${W.boss?'Tu vois les couleurs, garde un visage neutre.':W.mine?'Tu devineras juste après.':'C’est au tour de l’équipe adverse.'}</p>`}${mcLog()}${m?foot(B('Envoyer l’indice','@clue')):skip()}`},
'mc-guess':()=>{const c=W.clues.at(-1),g=W.mine&&W.sp!=W.me,x=W.pt[W.me],left=W.max-W.said,all=W.host&&W.T[W.t].p.every(i=>i==W.sp||W.off.includes(i));
 return`${mcHead(g?'Trouve les mots':'Au tour des '+(W.t?'bleus':'rouges'))}<div class="card side c${W.t} say1"><p class="big">${esc(c.w)}</p><p class="big">${c.n==10?'∞':c.n}</p></div>${mcLast()}${grid(g)}<p class="wait">${g?(x==null?'Touche un mot pour le proposer à ton équipe.':'Toi seul peux valider ta proposition.'):W.sp==W.me?'Ne dis rien et ne montre rien !':'Les propositions s’affichent en direct.'} ${W.max>20?'Essais illimités.':pl(left,'essai')+' restant'+(left>1?'s':'')+'.'}</p>${mcLog()}${g?foot(B(x==null?'Révéler le mot':'Révéler « '+esc(W.words[x])+' »','reveal',x??'','go',x==null?'disabled':'')+(W.said?B('Arrêter là','mcStop','',''):'')):all?foot(B('Passer le tour','skip','','')):''}`},
'mc-end':()=>`<div style="text-align:center">${H1(SIDE[W.win]+' gagne')}<p>${W.why=='piege'?`${N(W.last.by)} a révélé le mot piégé.`:'Tous ses mots ont été trouvés.'}</p></div>${grid()}${mcLog(1)}${foot(W.host?B('Revanche, mêmes équipes','rematch')+`<div class="two">${B('Nouvelles équipes','start','','')}${B('Changer de jeu','lobby','','')}</div>`:next())}`,

'qu-vote':()=>W.did?wait('Vote envoyé'):`<p>Qui de nous…</p>${H1(WHO[W.q]+' ?')}${pick(W.ids,i=>N(i)+(i==W.me?' (toi)':''))}${foot(ok('Voter')+(W.host?B('Autre question','next','',''):''))}`,
'qu-end':()=>mid(`<p>${WHO[W.q]} ?</p>${W.top.length?who(W.top[0],W.top.map(N).join(' et ')):H1('Aucun vote')}<ul class="list">${Object.entries(W.c).sort((a,b)=>b[1]-a[1]).map(([i,n])=>`<li><span style="flex:1">${N(i)}<div class="bar" style="width:${n/W.names.length*100}%"></div></span><b>${n} voix</b></li>`).join('')}</ul><details style="width:100%"><summary>Points de la soirée</summary>${score(W.score)}</details>`)+foot(W.host?B('Question suivante','next')+B('Changer de jeu','lobby','',''):next())
};
const SIDE=['L’équipe rouge','L’équipe bleue'],MARK=['▲','●','','✕'];
const mcHead=t=>`<div class="mch"><b class="c0" aria-label="Mots rouges restants">${MARK[0]} ${W.leftT[0]}</b>${H1(t)}<b class="c1" aria-label="Mots bleus restants">${MARK[1]} ${W.leftT[1]}</b></div>`;
const mcLast=()=>W.last?`<p class="wait" role="status">${N(W.last.by)} a révélé « ${esc(W.words[W.last.x])} » : ${['mot rouge','mot bleu','mot neutre','mot piégé'][W.last.c]}.</p>`:'';
const grid=g=>`<div class="grid ${W.boss&&W.v!='mc-end'?'seer':''}">${W.words.map((w,i)=>{const c=W.col[i],o=W.open[i],who=W.pt?Object.keys(W.pt).filter(j=>W.pt[j]==i):[];
 return`<button class="${c<0?'':'c'+c} ${o?'o':''} ${w.length>7?'l':''}" ${g&&!o?`data-a="point" data-x="${i}" aria-pressed="${W.pt[W.me]===i}"`:'disabled'}>${c<0||!MARK[c]?'':`<i>${MARK[c]}</i>`}<span>${esc(w)}</span>${who.length?`<em>${who.map(N).join(', ')}</em>`:''}</button>`}).join('')}</div>`;
const mcLog=open=>W.clues.length?`<details ${open?'open':''}><summary>Indices donnés</summary><ul class="list">${W.clues.map(c=>`<li><span><b>${MARK[c.t]} ${esc(c.w)}</b>, ${c.n==10?'∞':c.n}</span><span style="text-align:right">${c.got.map(([x,k])=>esc(W.words[x])+(k==c.t?'':' (raté)')).join(', ')||'…'}</span></li>`).join('')}</ul></details>`:'';
const CAT=[['Quiz','Trois réponses, une seule est bonne.','#2f86c9','<text x="50" y="72" text-anchor="middle" font-family="Lilita One" font-size="62" fill="#fff">?</text>'],
['Mime','Des gestes et des bruits, mais pas un mot.','#f78a1e','<path d="M26 34q24-12 48 0v18q-4 26-24 30-20-4-24-30z" fill="#fff"/><path d="M34 46q6-6 12 0M54 46q6-6 12 0" fill="none" stroke="#241019" stroke-width="4" stroke-linecap="round"/><path d="M38 60h24" stroke="#241019" stroke-width="5" stroke-linecap="round"/>'],
['Cinq mots','Exactement cinq mots pour faire deviner le film.','#17897f','<text x="50" y="72" text-anchor="middle" font-family="Lilita One" font-size="62" fill="#fff">5</text>'],
['Pire résumé','Un film raconté n’importe comment. Lequel ?','#7b4bc4','<path d="M22 28h56v36H52L38 78V64H22z" fill="#fff"/><path d="M32 40h36M32 51h24" stroke="#241019" stroke-width="5" stroke-linecap="round"/>'],
['Fredonne','La musique du film, sans les paroles.','#e2649a','<path d="M40 26l34-7v42a10 9 0 1 1-7-9V33l-20 4v31a10 9 0 1 1-7-9z" fill="#fff"/>'],
['Duel','Chaque équipe cite un film à son tour, jusqu’à la panne.','#e0a100','<path d="M20 40h38V28l22 19-22 19V54H20z" fill="#fff"/><path d="M80 66H54v9L38 63" fill="none" stroke="#fff" stroke-width="7"/>']];
const badge=(c,z=120,off)=>`<svg class="bdg" width="${z}" height="${z}" viewBox="0 0 100 100" role="img" aria-label="${CAT[c][0]}${off?', pas gagné':''}" ${off?'style="opacity:.35"':''}><circle cx="50" cy="50" r="47" fill="#fff1dc"/><circle cx="50" cy="50" r="41" fill="${CAT[c][2]}"/>${CAT[c][3]}</svg>`;
const trophies=()=>`<ul class="list">${W.T.map((t,i)=>`<li style="display:block"><b>Équipe ${i+1}</b> : ${t.w.filter(Boolean).length} sur ${W.goal}<div class="trow">${t.w.map((n,c)=>badge(c,40,!n)).join('')}</div></li>`).join('')}</ul>`;
const quest=q=>TRAP[q[0]]?.[q[1]];
const places=(t,p,a)=>`${H1(t)}<p>${p}</p>${pick(range(PLACES.length),i=>PLACES[i].n,0)}${foot(ok('C’est ici',a)+(a=='spy'?B('Retour','@kill','0',''):''))}`;
const vote=(t,blank)=>!W.turn?mid(`${H1('Vote en cours')}<p>${W.cnt[0]} sur ${W.cnt[1]} ont voté.</p>${ghost()}`)+forced():W.did?wait('Vote envoyé'):`${H1(t)}<p>Personne ne voit ton choix avant la fin du vote.</p>${pick(W.ids)}${foot(ok('Voter')+(blank?B('Vote blanc','pick','-1',''):''))}`;

/* ---------- Dessins : traits en texte, « couleur, épaisseur, points » ---------- */
const INK=['#241019','#ffffff','#e5402a','#f78a1e','#ffd23f','#3c9d3a','#2f86c9','#7b4bc4','#f27ca2','#8a5230','#f2b78d','#8f8a94'];
const INKN=['Noir','Gomme','Rouge','Orange','Jaune','Vert','Bleu','Violet','Rose','Marron','Beige','Gris'], INKMAX=16000;
const pics={};let picGame='';
const pic=k=>`<canvas class="pic" data-k="${esc(k)}" width="800" height="800" role="img" aria-label="Dessin"></canvas>`;
const n32=v=>Math.min(1023,Math.max(0,Math.round(v))).toString(32).padStart(2,'0');
const stroke=(c,s)=>{const k=c.canvas.width/1024,p=[];for(let i=2;i<s.length;i+=4)p.push(parseInt(s.slice(i,i+2),32)*k,parseInt(s.slice(i+2,i+4),32)*k);
 const col=parseInt(s[0],36);c.strokeStyle=c.fillStyle=INK[col]||INK[0];c.lineWidth=[8,18,44][s[1]]*(col==1?2:1);c.lineCap=c.lineJoin='round';
 if(p.length<4){c.beginPath();c.arc(p[0],p[1],c.lineWidth/2,0,7);return c.fill()}
 c.beginPath();c.moveTo(p[0],p[1]);for(let i=2;i<p.length-2;i+=2)c.quadraticCurveTo(p[i],p[i+1],(p[i]+p[i+2])/2,(p[i+1]+p[i+3])/2);c.lineTo(p[p.length-2],p[p.length-1]);c.stroke()};
const paint=(cv,list)=>{const c=cv.getContext('2d');c.fillStyle='#fff';c.fillRect(0,0,cv.width,cv.height);list.forEach(s=>s&&stroke(c,s))};
const paintAll=()=>{app.querySelectorAll('canvas.pic').forEach(c=>paint(c,(pics[c.dataset.k]||'').split(';')));
 const p=$('#pad');if(p){if(!L.ink){const d=store.get('draft');L.ink=d&&d.k==W.gid+'/'+W.ph?d.s:[]}paint(p,L.ink)}};
let pen=null;
const padAt=(p,e)=>{const r=p.getBoundingClientRect();return[(e.clientX-r.left)/r.width*1024,(e.clientY-r.top)/r.height*1024]};
const inkLen=()=>L.ink.reduce((n,s)=>n+s.length+1,0);
addEventListener('pointerdown',e=>{if(e.target.id!='pad'||pen||e.button)return;e.preventDefault();if(inkLen()>INKMAX)return;const[x,y]=padAt(e.target,e);pen={id:e.pointerId,x,y};L.ink.push((L.c??0).toString(36)+(L.w??1)+n32(x)+n32(y));paintAll()});
addEventListener('pointermove',e=>{const p=$('#pad');if(!pen||e.pointerId!=pen.id||!p||!L.ink?.length)return;
 const ev=e.getCoalescedEvents?.();for(const q of ev?.length?ev:[e]){const[x,y]=padAt(p,q);if(Math.hypot(x-pen.x,y-pen.y)<9||inkLen()>INKMAX)continue;pen.x=x;pen.y=y;L.ink[L.ink.length-1]+=n32(x)+n32(y)}
 cancelAnimationFrame(pen.raf);pen.raf=requestAnimationFrame(()=>{const p=$('#pad');if(p&&L.ink)paint(p,L.ink)})});
const penUp=e=>{if(pen&&e.pointerId==pen.id){pen=null;saveInk()}};addEventListener('pointerup',penUp);addEventListener('pointercancel',penUp);
const saveInk=()=>{if(L.ink)store.set('draft',{k:W.gid+'/'+W.ph,s:L.ink})};
const sendInk=()=>{pen=null;const s=L.ink||[];send('draw',s.map(x=>x+';').join(''))};

let shown='',at0=0,html='';
const cardBtn=()=>W.card&&!['card','lg-end','uc-end','es-end'].includes(W.v);
const render=()=>{const g=GAMES[W.g],k=[W.v,W.ph,L.flip,L.kill,W.did,!!W.see].join(),fresh=k!=shown,st=document.documentElement.style;
 st.setProperty('--bg',g?.c||'#4a1023');st.setProperty('--fg',g?.k||'#fff0e6');$('meta[name=theme-color]').content=g?.c||'#4a1023';
 app.className=/^mc-/.test(W.v)?'board':W.v=='home'||(W.v=='lobby'&&W.host)?'home':'';
 const h=(W.v=='home'||W.v=='joining'?'':`<div class="top">${W.host&&!['lobby','setup'].includes(W.v)?B('Arrêter','@stop','',''):B('Quitter','@quit','','')}${cardBtn()?B(W.g=='undercover'?'Mon mot':'Ma carte','@card','',''):''}</div>${W.off?.length?`<p class="wait">Hors ligne : ${W.off.map(N).join(', ')}</p>`:''}`)+V[W.v]();
 if(h===html&&!fresh)return;html=h;
 const f=document.activeElement,fa=f?.dataset?.a,fx=f?.dataset?.x,fid=f?.tagName=='INPUT'&&f.id,pos=fid&&[f.selectionStart,f.selectionEnd],vals=[...app.querySelectorAll('input')].map(e=>[e.id,e.value]),open=[...app.querySelectorAll('details')].map(d=>d.open);
 app.innerHTML=h;paintAll();
 if(fresh){shown=k;at0=Date.now();scrollTo(0,0);if(W.v!='home')(app.querySelector('h1,h2[tabindex]')||app).focus({preventScroll:true});if(W.v=='de-show'&&W.alb.length>1)scrollTo(0,document.body.scrollHeight)}
 else{for(const[i,v]of vals)if($('#'+i))$('#'+i).value=v;[...app.querySelectorAll('details')].forEach((d,i)=>d.open=open[i]);
  if(fid&&$('#'+fid)){$('#'+fid).focus({preventScroll:true});$('#'+fid).setSelectionRange(...pos)}else if(fa)[...app.querySelectorAll('button')].find(b=>b.dataset.a==fa&&b.dataset.x==fx)?.focus({preventScroll:true})}};
const show=w=>{if(!V[w.v])return;if(W.rev&&w.rev<W.rev)return;
 if(w.gid){if(w.gid!=picGame){picGame=w.gid;for(const k in pics)delete pics[k]}Object.assign(pics,w.pics);delete w.pics}const np=w.ph!==W.ph||w.v!==W.v;W=w;if(w.left!=null){until=Date.now()+w.left;if(np)rang=0}
 if(np){const c=L.code;L={code:c};if(dlg.open)dlg.close();if(w.turn)navigator.vibrate?.(60)}render()};

/* ---------- Session ---------- */
const store={get(k){try{return JSON.parse(localStorage.getItem('jds-'+k))}catch{return null}},set(k,v){try{v==null?localStorage.removeItem('jds-'+k):localStorage.setItem('jds-'+k,JSON.stringify(v))}catch{}}};
let me=store.get('me'), room=null;           // room : {code,host,key,topic,relays,...}
const pend=[];let sending=null,lastHeard=0,lastId=0;
const pubAll=(t,d)=>room?.relays.forEach(r=>r.pub(t,d));
const status=()=>{if(!room){net.hidden=true;return}const up=room.relays.some(r=>r.up);let m='';
 if(!up&&Date.now()-room.t0>4000)m='Connexion perdue. Nouvelle tentative…';else if(!room.host&&W.rev&&Date.now()-lastHeard>13000)m='L’hôte ne répond plus. Il doit garder la page ouverte.';
 net.hidden=!m;if(net.textContent!=m)net.textContent=m};
const connect=async(code,host)=>{const token=room={code,host,t0:Date.now(),relays:[],keys:{}};const k=await roomKeys(code);if(room!==token)return;Object.assign(room,k);
 const sub=host?k.topic+'/h':k.topic+'/c/'+me.pid;
 room.relays=RELAIS.map(u=>new Relay(u,[sub],(t,b)=>recv(token,b),()=>{status();if(!host)hello();else pushAll()}));awake()};
const recv=async(r,b)=>{if(room!==r)return;try{const m=await unseal(r.key,b);if(room!==r)return;r.host?await fromGuest(m):await fromHost(m)}catch{}};

// Côté hôte
const keyFor=async p=>room.keys[p.pub]??=await shared(me.priv,p.pub);
// Un dessin déjà reçu par un joueur ne lui est pas renvoyé.
const pushTo=async p=>{if(!room?.host||p.pid==me.pid)return;const r=room,w=viewFor(p.pid);if(w.pics)for(const k of r.has?.[p.pid]||[])delete w.pics[k];const m=await seal(await keyFor(p),w);const d=await seal(r.key,{hp:me.pub,m:b64(m)});if(room===r)pubAll(r.topic+'/c/'+p.pid,d)};
const pushAll=()=>{if(room?.host&&H)H.pl.forEach(p=>pushTo(p).catch(()=>{}))};
let onKey='';
const commit=()=>{H.rev=Math.max(H.rev+1,Date.now());onKey=H.pl.map(online).join();store.set('host',H);show(viewFor(me.pid));pushAll()};
const clean=s=>String(s).replace(/[\u0000-\u001f\u200b-\u200f\u202a-\u202e]/g,'').trim().slice(0,14)||'Joueur';
const unique=(n,pid)=>{let m=n,k=2;while(H.pl.some(p=>p.pid!=pid&&p.name.toLowerCase()==m.toLowerCase()))m=n.slice(0,12)+' '+k++;return m};
const fromGuest=async m=>{
 if(m.t=='hi'){if(typeof m.pid!='string'||!/^[0-9a-f]{16}$/.test(m.pid)||typeof m.pub!='string'||m.pub.length>120)return;let p=seat(m.pid);
  if(!p){const n=clean(m.name),old=H.pl.find((q,i)=>i&&!online(q)&&q.name.toLowerCase()==n.toLowerCase());
   if(m.old)return; // retiré par l'hôte : il doit rejoindre à nouveau
   if(old){H.R=H.R.map(x=>x==old.pid?m.pid:x);Object.assign(old,{pid:m.pid,pub:m.pub,ack:0,seen:Date.now()})}
   else{if(H.pl.length>=18)return;H.pl.push({pid:m.pid,pub:m.pub,name:unique(n,m.pid),seen:Date.now(),ack:0})}
   return commit()}
  if(p.pub!=m.pub)return;(room.has??={})[p.pid]=Array.isArray(m.has)?m.has.slice(0,80):[];const was=online(p);p.seen=Date.now();if(!was)return commit();
  if(m.rev!=H.rev)pushTo(p);else pushOk(p);return}
 const p=seat(m.pid);if(!p||p.pid==me.pid)return;const a=await unseal(await keyFor(p),unb64(m.m));if(!H.pl.includes(p))return;p.seen=Date.now();
 if(a.id<=p.ack)return;p.ack=a.id;if(a.a=='bye'){if(['lobby','setup'].includes(H.v)&&!H.R.includes(p.pid))H.pl=H.pl.filter(q=>q!=p);else p.seen=0;return commit()}
 act(p.pid,a.a,a.x,a.ph);commit()};
const pushOk=async p=>pubAll(room.topic+'/c/'+p.pid,await seal(room.key,{hp:me.pub,ok:1}));

// Côté invité
const need=()=>W.key?[W.key]:W.alb?W.alb.filter(x=>x.k).map(x=>x.k):[];
const hello=async()=>{const r=room;if(!r||r.host||!r.key)return;pubAll(r.topic+'/h',await seal(r.key,{t:'hi',pid:me.pid,name:me.name,pub:me.pub,rev:need().every(k=>k in pics)?W.rev||0:0,has:Object.keys(pics),old:W.rev?1:0}))};
const fromHost=async m=>{if(room.hp&&room.hp!=m.hp)return;if(m.ok){lastHeard=Date.now();return status()}
 const w=await unseal(await(room.keys[m.hp]??=shared(me.priv,m.hp)),unb64(m.m));room.hp=m.hp;lastHeard=Date.now();if(!store.get('guest'))store.set('guest',{code:room.code,hp:m.hp});
 while(pend.length&&pend[0].id<=w.ack)pend.shift();const got=w.pics&&Object.keys(w.pics).length;show(w);if(got||need().some(k=>!(k in pics)))hello();status();flush()};
const flush=async()=>{clearTimeout(sending);const r=room;if(!pend.length||!r||!r.hp)return;const k=await r.keys[r.hp];const d=await seal(r.key,{t:'a',pid:me.pid,m:b64(await seal(k,pend[0]))});if(room!==r)return;pubAll(r.topic+'/h',d);clearTimeout(sending);sending=setTimeout(flush,d.length>4000?4500:1600)};
const send=(a,x)=>{if(room?.host){act(me.pid,a,x,W.ph);return commit()}lastId=Math.max(lastId+1,Date.now());pend.push({id:lastId,a,x,ph:W.ph});if(pend.length==1)flush()};

setInterval(()=>{if(!room)return;status();if(room.host&&H){if(hostTick())commit();else if(H.pl.map(online).join()!=onKey)commit()}},250);
setInterval(()=>{if(room&&!room.host){hello();if(W.v=='joining'&&Date.now()-room.t0>9000&&!L.slow){L.slow=1;render()}}},4000);
let lock;const awake=async()=>{try{if(room&&document.visibilityState=='visible'&&(!lock||lock.released))lock=await navigator.wakeLock.request('screen')}catch{}};
addEventListener('visibilitychange',()=>{if(document.visibilityState!='visible'||!room)return;awake();room.relays.forEach(r=>r.wake());if(room.host)pushAll();else hello()});
addEventListener('online',()=>room?.relays.forEach(r=>r.wake()));
const leave=()=>{room?.relays.forEach(r=>r.close());room=null;H=null;pend.length=0;clearTimeout(sending);store.set('host',null);store.set('guest',null);if(lock)lock.release?.().catch(()=>{});lock=null;history.replaceState(null,'',location.href.split('#')[0]);W={v:'home'};L={};if(dlg.open)dlg.close();status();render()};
const AL='ABCDEFGHJKLMNPQRSTUVWXYZ';
const tidy=s=>String(s).toUpperCase().replace(/[^A-Z]/g,'').slice(0,5);
const join=(code,hp)=>{L={code};W={v:'joining'};store.set('guest',null);history.replaceState(null,'','#'+code);render();connect(code,false).then(()=>{if(room&&hp)room.hp=hp;hello()})};

/* ---------- Commandes locales ---------- */
const ask=(t,p,b,a)=>{dlg.innerHTML=`<h2>${t}</h2><p>${p}</p>${B(b,a,'','')}${B('Annuler','@close','','')}`;dlg.showModal()};
const setName=()=>{const n=clean($('#name').value);if(!$('#name').value.trim()){L.code=tidy($('#code')?.value||'');L.err='Écris ton prénom.';return}me.name=n;store.set('me',me);return 1};
const LOC={
sel(x){L.sel=x===''?null:+x;if(L.sel===W.sel&&W.r!='loup')L.sel=null},flip(){L.flip=1},kill(x){L.kill=+x;L.sel=null;if(dlg.open)dlg.close()},
card(){dlg.innerHTML=`<div style="display:grid;gap:10px;justify-items:center;text-align:center">${card()}</div>${B('Cacher','@close','','')}`;dlg.showModal()},close(){dlg.close()},
force(){ask('Continuer sans attendre ?','Les joueurs qui n’ont pas répondu passent leur tour.','Continuer','@doforce')},doforce(){dlg.close();send('force')},
stop(){ask('Arrêter la partie ?','Tout le monde revient au choix du jeu.','Arrêter','@dostop')},dostop(){dlg.close();send('lobby')},
kick(p){send('kick',p)},
quit(){W.host?ask('Fermer la partie ?','Tu es l’hôte : tout le monde sera déconnecté.','Fermer','@leave'):ask('Quitter la partie ?','Tu pourras revenir avec le même code.','Quitter','@bye')},
async bye(){send('bye');await new Promise(r=>setTimeout(r,300));leave()},leave,
num(x){L.n=+x},clue(){const v=$('#clue').value.trim();if(v)send('clue',[v,L.n??1]);else $('#clue').focus()},
idea(){$('#txt').value=one(IDEAS)},ink(x){L.c=+x},size(x){L.w=+x},undo(){L.ink?.pop();saveInk();paintAll()},wipe(){L.ink=[];saveInk();paintAll()},
drawn(){if(L.ink?.length)sendInk();else ask('Envoyer une page blanche ?','Tu n’as encore rien dessiné.','Envoyer','@blank')},blank(){dlg.close();sendInk()},
text(){const v=$('#txt').value.trim();if(v)send('text',v);else $('#txt').focus()},
join(){const c=tidy($('#code').value);if(!setName())return;if(c.length!=5){L.code=c;L.err='Le code contient 5 lettres.';return}L.err='';join(c)},
create(){if(!setName())return;const c=[...crypto.getRandomValues(new Uint8Array(5))].map(b=>AL[b%AL.length]).join('');H=newRoom(c,{pid:me.pid,pub:me.pub,name:me.name});history.replaceState(null,'','#'+c);connect(c,true);commit()},
async share(){const url=link(),b=document.activeElement;try{if(navigator.share)return await navigator.share({title:'Jeux de soirée',text:'Rejoins la partie, code '+W.code,url});await navigator.clipboard.writeText(url);b.textContent='Lien copié'}catch(e){if(e.name!='AbortError')b.textContent=url}}};
let ac;const beep=n=>{try{ac??=new AudioContext;ac.resume();for(let i=0;i<n;i++){const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.28;o.type='square';o.frequency.value=i==n-1?440:660;g.gain.setValueAtTime(.1,t);g.gain.exponentialRampToValueAtTime(.001,t+.24);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.25)}if(n)navigator.vibrate?.([200,80,300])}catch{}};
addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;if(b.type=='submit'&&b.form)e.preventDefault();
 if(b.closest('#app')&&!['tm-play','home'].includes(W.v)&&Date.now()-at0<250)return;if(!ac)beep(0);const a=b.dataset.a,x=b.dataset.x;
 if(a[0]=='@'){LOC[a.slice(1)](x);if(!['@card','@share'].includes(a))render()}else{send(a,x);if(a=='card')b.closest('.foot').querySelectorAll('button').forEach(b=>b.disabled=!room?.host)}});
addEventListener('submit',e=>{e.preventDefault();LOC.join();render()});
addEventListener('keydown',e=>{if(e.key=='Enter'&&e.target.id=='txt')LOC.text();if(e.key=='Enter'&&e.target.id=='clue')e.target.blur()});
setInterval(()=>{const t=$('#t');if(!t||!until)return;t.textContent=clock();if(Date.now()<until)return;if(!rang){rang=1;beep(3)}if(W.turn&&!W.did&&!L.sent&&/^de-[wdg]/.test(W.v)){L.sent=1;if(dlg.open)dlg.close();W.v=='de-draw'?sendInk():send('text',$('#txt')?.value.trim()||'')}const o=$('#over');if(o&&!o.textContent)o.textContent='Temps écoulé, passez au vote !'},200);

(async()=>{if(!window.crypto?.subtle){app.innerHTML=mid(H1('Navigateur non pris en charge')+'<p>Ouvre ce site en https avec un navigateur récent.</p>');return}
 if(!me?.pid||!me.priv){me={pid:hex(8),name:'',...await newKeys()};store.set('me',me)}
 const h=store.get('host'),g=store.get('guest'),c=tidy(location.hash.slice(1));
 if(h?.pl?.[0]?.pid==me.pid&&V[h.v]&&(!c||c==h.code)){H=h;connect(H.code,true);commit()}
 else if(g?.code&&(!c||c==g.code)&&me.name)join(g.code,g.hp);
 else{L.code=c;render()}})();
