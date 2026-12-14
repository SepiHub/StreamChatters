{
const $=i=>document.getElementById(i),E=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const pc=x=>x==null?'–':(x*100).toFixed(x<.0995?1:0)+'%',f1=x=>x>=100?Math.round(x).toLocaleString():x.toFixed(1),n0=x=>Math.round(x).toLocaleString(),sg=x=>{const v=Math.round(x);return(v>0?'+':v<0?'−':'')+Math.abs(v)+'%'};
const cls=z=>z<-1.5?'lo':z>1.5?'hi':'';
const C=[['n','Channel',r=>E(r.n)],
['v','Average viewers',r=>n0(r.v),'Time-weighted average across the streams in the selected dates.'],
['c','Chats per minute',r=>f1(r.c),'Every message typed in the channel, including bots and the streamer.'],
['h','Human chats per minute',r=>f1(r.h),'The same, with chat bots and the streamer’s own messages removed.'],
['chg','Change',r=>sg(r.chg),'How far chat drops once bots and the streamer are removed.'],
['u','Unique chatters per stream',r=>n0(r.u),'Different people who typed at least once, averaged per stream. Over a long stream this can pass the average viewer count, because viewers come and go.'],
['uh','Unique chatters per hour',r=>n0(r.uh),'Different people who typed in a given hour, averaged over the stream. Fairer than the per-stream count, which grows with stream length.'],
['uv','Hourly chatters as % of viewers',r=>pc(r.uv),'Unique chatters per hour divided by average viewers. Inflated viewers push this down.'],
['xu','Chatters vs normal',r=>`<span class="${cls(r.zuh)}">${sg(r.xu)}</span>`,'Hourly unique chatters compared with the typical VRChat channel of the same size. Coloured when it is an outlier.'],
['h100','Human chats per min per 100 viewers',r=>r.h100.toFixed(1),'Chat speed scaled to audience size.'],
['xh','Chat speed vs normal',r=>`<span class="${cls(r.zh)}">${sg(r.xh)}</span>`,'The same comparison for human chats per minute.'],
['pat','Pattern',r=>E(r.pat),'Few chatters: unique chatters well below normal, the shape inflated viewers would leave. Slow chat: chat speed well below normal but a normal number of people. Chat from few people: an unusually high number of messages per person with no matching crowd, the shape of inflated or raffle-driven chat. Very active: well above normal.'],
['mpc','Messages per chatter',r=>f1(r.mpc),'Average messages each person sends in a stream.'],
['top','Top 10 chatters’ share',r=>pc(r.top),'Share of human chat written by the ten busiest people.'],
['one','One-message accounts',r=>pc(r.one),'Share of chatters who typed only once in a stream.'],
['sub','Subscribed chatters',r=>pc(r.sub),'Share of chatters with a subscriber badge. Fake chatters rarely subscribe.'],
['dup','Repeated messages',r=>pc(r.dup),'Share of human messages whose text already appeared in the same stream. Emote spam raises it.'],
['cmd','Commands',r=>pc(r.cmd),'Share of human messages that start with “!”, such as raffles and chat games.'],
['bot','Bot share',r=>pc(r.bot),'Share of all chat written by bots.'],
['self','Streamer share',r=>pc(r.self),'Share of all chat written by the streamer.'],
['cv','Viewer swing',r=>pc(r.cv),'How much average viewers vary from stream to stream.'],
['p','Peak viewers',r=>n0(r.p),'Highest viewer count in the selected dates.'],
['fol','Followers',r=>n0(r.fol)],
['hrs','Hours streamed',r=>n0(r.hrs),'Hours in the streams counted here.'],
['ns','Streams',r=>r.ns]];
let R=[],S=[],CH={},F,from='',to='',month,key='xu',dir=1,open=new Set,m='uh',vis=[];
const pick=()=>{const q=$('q').value.trim().toLowerCase(),p=$('pat').value,l=$('lang').value,mn=+$('min').value||0;
 vis=R.filter(r=>(r.n.toLowerCase().includes(q)||r.id.includes(q))&&(!p||r.pat==p)&&(!l||r.lang==l)&&r.v>=mn);
 vis.sort((a,b)=>{const x=a[key],y=b[key];return x==null?1:y==null?-1:(typeof x=='string'?x.localeCompare(y):x-y)*dir})};
const det=r=>`<tr class="d"><td colspan="${C.length}"><div class="w"><a href="https://www.twitch.tv/${E(r.id)}">twitch.tv/${E(r.id)}</a> · ${E(r.lang)}. Bots removed: ${r.bots.length?E(r.bots.join(', ')):'none seen'}.${r.sh?` ${n0(r.sh)} shared-chat messages from other channels left out.`:''}
<table><thead><tr>${['Stream','Hours','Avg viewers','Peak','Chats/min','Human/min','Unique chatters','Unique per hour','Hourly % of viewers'].map(x=>`<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${r.s.map(s=>`<tr><td>${E(s.d)}${s.g?' *':''}</td><td>${(s.m/60).toFixed(1)}</td><td>${n0(s.v)}</td><td>${n0(s.p)}</td><td>${f1(s.c)}</td><td>${f1(s.h)}</td><td>${n0(s.u)}</td><td>${n0(s.k)}</td><td>${pc(s.k/s.v)}</td></tr>`).join('')}</tbody></table>${r.s.some(s=>s.g)?'<small>* also played another game</small>':''}</div></td></tr>`;
const table=()=>{pick();$('h').innerHTML=C.map(c=>`<th scope="col"${c[0]=='pat'?' class="l"':''}${c[0]==key?` aria-sort="${dir>0?'ascending':'descending'}"`:''}><button data-k="${c[0]}" title="${E(c[3]||'')}">${c[1]}${c[0]==key?(dir>0?' ↑':' ↓'):''}</button></th>`).join('');
 $('b').innerHTML=vis.map(r=>`<tr>${C.map((c,i)=>i?`<td${c[0]=='pat'?' class="l"':''}>${c[2](r)}</td>`:`<td><button class="nm" data-o="${E(r.id)}" aria-expanded="${open.has(r.id)}">${c[2](r)}</button></td>`).join('')}</tr>${open.has(r.id)?det(r):''}`).join('')||`<tr><td colspan="${C.length}" style="text-align:left">No channel matches these filters.</td></tr>`;
 $('cnt').textContent=`${vis.length} of ${R.length} channels shown.`;draw()};
let pts=[];
const f0=v=>F[m].a*v**F[m].b;
const draw=()=>{if(!R.length){$('svg').innerHTML='<text x="20" y="40">No streams on these dates.</text>';pts=[];return}const s=$('svg'),W=s.clientWidth,H=380,L=44,B=40,T=14,Rr=16,ys=R.map(r=>r[m]).concat(f0(150),f0(900)),lg=Math.log,x0=lg(Math.min(95,...R.map(r=>r.v))*.95),x1=lg(Math.max(250,...R.map(r=>r.v))*1.12),y0=lg(Math.min(...ys)*.8),y1=lg(Math.max(...ys)*1.2);
 const X=v=>L+(lg(v)-x0)/(x1-x0)*(W-L-Rr),Y=v=>H-B-(lg(v)-y0)/(y1-y0)*(H-B-T),f=F[m],z='z'+m,tk=[.05,.1,.2,.5,1,2,5,10,20,50,100,200,500,1000,2000,5000];
 let o='';for(const t of tk){if(lg(t)>y0&&lg(t)<y1)o+=`<line x1="${L}" x2="${W-Rr}" y1="${Y(t)}" y2="${Y(t)}" stroke="var(--line)"/><text x="${L-7}" y="${Y(t)+4}" text-anchor="end">${t}</text>`;if(lg(t)>x0&&lg(t)<x1)o+=`<text x="${X(t)}" y="${H-B+18}" text-anchor="middle">${t}</text>`}
 const a=Math.exp(x0),b=Math.exp(x1),g=v=>f.a*v**f.b,cl=v=>Math.max(T,Math.min(H-B,Y(v)));
 o+=`<line x1="${X(a)}" y1="${cl(g(a))}" x2="${X(b)}" y2="${cl(g(b))}" stroke="var(--ink)" stroke-width="2"/><text x="${W-Rr}" y="${H-4}" text-anchor="end">Average viewers (log scale)</text>`;
 const on=new Set(vis.map(r=>r.id));pts=[];
 for(const r of [...R].sort((p,q)=>Math.abs(p[z])-Math.abs(q[z]))){const x=X(r.v),y=Y(r[m]),c=cls(r[z])||'mid',k=on.has(r.id);if(k)pts.push([x,y,r]);o+=`<circle cx="${x}" cy="${y}" r="5.5" fill="var(--${c})" stroke="var(--bg)" stroke-width="1.5" opacity="${k?1:.15}"/>`}
 const used=[];for(const [x,y,r] of [...pts].sort((p,q)=>Math.abs(q[2][z])-Math.abs(p[2][z])).slice(0,W<600?5:12)){const w=r.n.length*7.6,e=x+w+12>W,l=e?x-9-w:x+9;if(l<L||used.some(u=>Math.abs(u[1]-y)<15&&l<u[0]+u[2]&&u[0]<l+w))continue;if(pts.some(p=>p[2]!=r&&p[0]>l-3&&p[0]<l+w&&Math.abs(p[1]-y)<10))continue;used.push([l,y,w]);o+=`<text class="n" x="${l}" y="${y+4}">${E(r.n)}</text>`}
 s.innerHTML=o};
$('svg').onpointermove=e=>{const b=$('svg').getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;let k,d=24;for(const p of pts){const q=Math.hypot(p[0]-x,p[1]-y);if(q<d)d=q,k=p}const t=$('tip');if(!k){t.style.display='none';return}const r=k[2];t.innerHTML=`<b>${E(r.n)}</b><br>${n0(r.v)} average viewers<br>${n0(r.uh)} unique chatters an hour (${sg(r.xu)} vs normal)<br>${f1(r.h)} human chats/min (${sg(r.xh)})`;t.style.display='block';t.style.left=Math.max(0,Math.min(k[0]+12,b.width-t.offsetWidth))+'px';t.style.top=Math.max(0,k[1]-t.offsetHeight-10)+'px'};
$('svg').onpointerleave=()=>$('tip').style.display='none';
$('svg').onclick=e=>{$('svg').onpointermove(e);const n=$('tip').style.display!='none'&&$('tip').querySelector('b').textContent;if(n){$('q').value=n;table()}};
$('h').onclick=e=>{const k=e.target.closest('button')?.dataset.k;if(!k)return;if(k==key)dir=-dir;else{key=k;dir=['n','pat','xu','xh','uv','chg','h100'].includes(k)?1:-1}table();$('h').querySelector(`[data-k=${k}]`).focus()};
$('b').onclick=e=>{const k=e.target.closest('[data-o]')?.dataset.o;if(!k)return;open.has(k)?open.delete(k):open.add(k);table();[...$('b').querySelectorAll('[data-o]')].find(x=>x.dataset.o==k)?.focus({preventScroll:true})};
for(const i of ['q','pat','lang','min'])$(i).oninput=table;
for(const [i,k] of [['mu','uh'],['mh','h']])$(i).onclick=()=>{m=k;$('mu').ariaPressed=k=='uh';$('mh').ariaPressed=k=='h';draw()};
$('copy').onclick=async()=>{const q=v=>typeof v=='number'?+v.toFixed(4):`"${String(v??'').replace(/"/g,'""')}"`,t=[C.map(c=>q(c[1])).join(),...vis.map(r=>C.map(c=>q(r[c[0]])).join())].join('\n');try{await navigator.clipboard.writeText(t);$('copy').textContent='Copied'}catch{$('copy').textContent='Copy was blocked'}setTimeout(()=>$('copy').textContent='Copy as CSV',1800)};
$('defs').innerHTML=C.filter(c=>c[3]).map(c=>`<dt>${c[1]}</dt><dd>${c[3]}</dd>`).join('');

// ---- one row per channel from the streams between two dates ----
const sum=(a,k)=>a.reduce((t,s)=>t+s[k],0),med=a=>{a=[...a].sort((x,y)=>x-y);const i=a.length>>1;return a.length%2?a[i]:(a[i-1]+a[i])/2};
const group=list=>{const by={};for(const s of list)(by[s.login]??=[]).push(s);
 return Object.entries(by).map(([id,s])=>{const M=sum(s,'minutes'),H=sum(s,'human'),A=sum(s,'messages'),P=sum(s,'chatters'),w=k=>s.reduce((t,x)=>t+x[k]*x.minutes,0)/M,av=sum(s,'avg_viewers')/s.length,c=CH[id]||{};
  const b={};for(const x of s)for(const n of x.bots.split(' '))if(n)b[n]=1;
  const r={id,n:c.name||id,lang:c.language||'',fol:c.followers||0,v:w('avg_viewers'),p:Math.max(...s.map(x=>x.peak_viewers)),c:A/M,h:H/M,u:P/s.length,uh:w('chatters_hour'),mpc:H/P,top:sum(s,'top10')/H,one:sum(s,'once')/P,sub:sum(s,'subs')/P,dup:sum(s,'repeated')/H,cmd:sum(s,'commands')/H,bot:sum(s,'bot')/A,self:sum(s,'streamer')/A,sh:sum(s,'shared'),cv:s.length>2?Math.sqrt(s.reduce((t,x)=>t+(x.avg_viewers-av)**2,0)/s.length)/av:null,hrs:M/60,ns:s.length,bots:Object.keys(b)};
  r.pm=r.h*60/r.uh;r.chg=(r.h/r.c-1)*100;r.uv=r.uh/r.v;r.h100=r.h/r.v*100;
  r.s=s.map(x=>({d:x.day,m:x.minutes,v:x.avg_viewers,p:x.peak_viewers,c:x.messages/x.minutes,h:x.human/x.minutes,u:x.chatters,k:x.chatters_hour,g:x.other_game})).sort((x,y)=>x.d<y.d?1:-1);return r}).filter(r=>r.h>0&&r.uh>0&&r.v>0)};
// Theil-Sen line on a log-log scale: a few extreme channels can't bend it
const fit=(rows,k)=>{const x=rows.map(r=>Math.log(r.v)),y=rows.map(r=>Math.log(r[k])),sl=[];for(let i=0;i<x.length;i++)for(let j=0;j<i;j++)if(Math.abs(x[i]-x[j])>.1)sl.push((y[i]-y[j])/(x[i]-x[j]));const b=med(sl),a=med(y.map((q,i)=>q-b*x[i]));return{a:Math.exp(a),b,mad:med(y.map((q,i)=>Math.abs(q-b*x[i]-a)))*1.4826}};
const rate=rows=>{for(const r of rows){for(const k of ['h','uh','pm']){const f=F[k];r['z'+k]=Math.log(r[k]/(f.a*r.v**f.b))/f.mad;r['x'+k]=(r[k]/(f.a*r.v**f.b)-1)*100}r.xu=r.xuh;
 r.pat=r.zuh<-1.5?'Few chatters':r.zh<-1.5?'Slow chat':r.zpm>1.5&&r.zuh<.5?'Chat from few people':Math.max(r.zuh,r.zh)>1.5?'Very active':'Typical'}return rows};
// ---- calendar; days are 'YYYY-MM-DD' strings in the visitor's time zone ----
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`,day=s=>new Date(+s.slice(0,4),s.slice(5,7)-1,+s.slice(8,10)),nice=s=>day(s).toLocaleDateString('en',{day:'numeric',month:'short',year:'numeric'}),back=(s,n)=>{const d=day(s);d.setDate(d.getDate()-n);return iso(d)};
let first,last,per={},drag=null;
const paint=()=>{for(const b of $('days').querySelectorAll('button')){const d=b.dataset.d,i=d>=from&&d<=to;b.classList.toggle('in',i);b.classList.toggle('a',d==from);b.classList.toggle('z',d==to);b.ariaPressed=i}
 $('df').value=from;$('dt').value=to;$('rng').textContent=from==to?nice(from):`${nice(from)} to ${nice(to)}`;
 for(const b of document.querySelectorAll('[data-p]')){const n=+b.dataset.p;b.ariaPressed=to==last&&from==(n?[back(last,n-1),first].sort()[1]:first)}};
const cal=()=>{const y=month.getFullYear(),mo=month.getMonth(),n=new Date(y,mo+1,0).getDate(),o=(month.getDay()+6)%7,k=iso(month).slice(0,7);$('mon').value=k;
 $('days').innerHTML=Array.from({length:n},(_,i)=>{const d=`${k}-${String(i+1).padStart(2,'0')}`,c=per[d]||0;return`<button data-d="${d}"${i?'':` style="grid-column-start:${o+1}"`} class="${c?'':'no'}" aria-label="${nice(d)}, ${c} streams">${i+1}<small>${c||'·'}</small></button>`}).join('');
 $('prev').disabled=k<=first.slice(0,7);$('next').disabled=k>=last.slice(0,7);paint()};
const apply=()=>{R=rate(group(S.filter(s=>s.day>=from&&s.day<=to)));
 const bad=p=>R.filter(r=>r.pat==p).length;$('lead').textContent=R.length?`${n0(sum(S.filter(s=>s.day>=from&&s.day<=to),'messages'))} chat messages from ${n0(R.reduce((t,r)=>t+r.ns,0))} VRChat streams by ${R.length} channels, ${from==to?'on '+nice(from):nice(from)+' to '+nice(to)}. ${bad('Few chatters')} had far fewer people chatting than channels their size normally do, and ${bad('Chat from few people')} got an unusual amount of chat from a small group.`:'No VRChat streams in the database for these dates.';
 try{history.replaceState(null,'',from==first&&to==last?location.pathname:`#${from}_${to}`)}catch{}table()};
const set=(a,b)=>{[from,to]=[a,b].sort();paint()};
$('days').onpointerdown=e=>{const d=e.target.closest('[data-d]')?.dataset.d;if(!d||e.button)return;e.target.releasePointerCapture?.(e.pointerId);drag=e.shiftKey?(d<from?to:from):d;set(drag,d)};
addEventListener('pointermove',e=>{if(!drag)return;const d=document.elementFromPoint(e.clientX,e.clientY)?.closest?.('[data-d]')?.dataset.d;if(d)set(drag,d)});
const drop=()=>{if(drag){drag=null;apply()}};addEventListener('pointerup',drop);addEventListener('pointercancel',drop);
// Keyboard: Enter picks a day, Shift+Enter extends to it
$('days').onclick=e=>{if(e.detail)return;const d=e.target.closest('[data-d]')?.dataset.d;if(d){e.shiftKey?set(d<from?to:from,d):set(d,d);apply()}};
$('prev').onclick=()=>{month=new Date(month.getFullYear(),month.getMonth()-1,1);cal()};$('next').onclick=()=>{month=new Date(month.getFullYear(),month.getMonth()+1,1);cal()};
$('mon').onchange=()=>{month=day($('mon').value+'-01');cal()};
$('whole').onclick=()=>{from=iso(month);to=iso(new Date(month.getFullYear(),month.getMonth()+1,0));paint();apply()};
for(const i of ['df','dt'])$(i).onchange=()=>{const a=$('df').value,b=$('dt').value;if(!a||!b)return;set(a,b);month=day(to.slice(0,8)+'01');if(iso(month)>last)month=day(last.slice(0,8)+'01');if(to<first)month=day(first.slice(0,8)+'01');cal();apply()};
for(const b of document.querySelectorAll('[data-p]'))b.onclick=()=>{const n=+b.dataset.p;to=last;from=n?[back(last,n-1),first].sort()[1]:first;month=day(last.slice(0,8)+'01');cal();apply()};
const root=document.documentElement,lab=()=>$('theme').textContent=root.dataset.theme=='light'?'Dark theme':'Light theme';
$('theme').onclick=()=>{const t=root.dataset.theme=='light'?'dark':'light';root.dataset.theme=t;try{localStorage.theme=t}catch{}lab()};lab();
// ---- load the database ----
(async()=>{try{
 const [SQL,buf]=await Promise.all([initSqlJs({locateFile:f=>'https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.13.0/'+f}),fetch('data/chat.sqlite',{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error(r.status);return r.arrayBuffer()})]);
 const db=new SQL.Database(new Uint8Array(buf)),q=t=>{const r=db.exec(t)[0];return r?r.values.map(v=>Object.fromEntries(r.columns.map((c,i)=>[c,v[i]]))):[]};
 for(const c of q('SELECT * FROM channels'))CH[c.login]=c;
 S=q('SELECT * FROM streams WHERE gap_hours=0 ORDER BY start');$('gaps').textContent=n0(q('SELECT count(*) n FROM streams WHERE gap_hours>0')[0].n);const up=q("SELECT value FROM meta WHERE key='updated'")[0]?.value;db.close();
 for(const s of S){s.day=iso(new Date(s.start));per[s.day]=(per[s.day]||0)+1}
 first=S[0].day;last=S[S.length-1].day;
 $('upd').innerHTML=`<b>Data last updated ${E(new Date(up).toLocaleDateString('en',{day:'numeric',month:'long',year:'numeric'}))}.</b> <span class="dim">It is updated by hand, so newer streams are missing until the next update.</span>`;
 const all=group(S);F={h:fit(all,'h'),uh:fit(all,'uh'),pm:fit(all,'pm')};
 const h=location.hash.match(/^#(\d{4}-\d\d-\d\d)_(\d{4}-\d\d-\d\d)$/);[from,to]=h?[h[1],h[2]].sort():[first,last];month=day(([to,last].sort()[0]).slice(0,8)+'01');
 for(let d=day(last.slice(0,8)+'01');iso(d).slice(0,7)>=first.slice(0,7);d.setMonth(d.getMonth()-1))$('mon').append(new Option(d.toLocaleDateString('en',{month:'long',year:'numeric'}),iso(d).slice(0,7)));
 for(const i of ['df','dt']){$(i).min=first;$(i).max=last}
 $('lang').innerHTML+=[...new Set(Object.values(CH).map(c=>c.language))].sort().map(l=>`<option>${E(l)}</option>`).join('');
 cal();apply();const ro=new ResizeObserver(draw);ro.observe($('svg'));
}catch(e){console.error(e);$('lead').textContent='The database could not be loaded. Reload the page to try again.'}})();
}
