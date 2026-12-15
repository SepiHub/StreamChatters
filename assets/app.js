{
const $=i=>document.getElementById(i),E=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const pc=x=>x==null?'–':(x*100).toFixed(x<.0995?1:0)+'%',f1=x=>x>=100?Math.round(x).toLocaleString():x.toFixed(1),n0=x=>Math.round(x).toLocaleString(),sg=x=>{const v=Math.round(x);return(v>0?'+':v<0?'−':'')+Math.abs(v)+'%'};
const cls=z=>z<-1.5?'bad':z>1.5?'good':'';
const sn=x=>x==null?'–':sg(x),mname=m=>new Date(+m.slice(0,4),m.slice(5,7)-1,1).toLocaleDateString('en',{month:'short',year:'numeric'});
const C=[['n','Channel',r=>E(r.n)],
['v','Avg viewers',r=>n0(r.v),'Time-weighted average across the streams in the selected dates.'],
['c','Chats/min',r=>f1(r.c),'Every message typed in the channel, including bots and the streamer.'],
['h','Human chats/min',r=>f1(r.h),'The same, with chat bots and the streamer’s own messages removed.'],
['chg','Change without bots',r=>sg(r.chg),'How far chat drops once bots and the streamer are removed.'],
['u','Unique chatters',r=>n0(r.u),'Different people who typed at least once in a stream, on average. Over a long stream this can pass the average viewer count, because viewers come and go.'],
['uh','Unique chatters per hour',r=>n0(r.uh),'Different people who typed in a given hour, averaged over the stream. Fairer than the per-stream count, which grows with stream length.'],
['uv','Hourly chatters as % of viewers',r=>pc(r.uv),'Unique chatters per hour divided by average viewers. Inflated viewers push this down.'],
['big','Chatters/min per 100 viewers, big channels',r=>r.big==null?'–':r.big.toFixed(2),'Only for channels that averaged 300+ viewers in the last 3 months of the selected dates, over those months. Compared with all other channels that big, without expecting fewer chatters from the biggest ones.'],
['xu','Chatters vs normal',r=>sg(r.xu),'Hourly unique chatters compared with the typical VRChat channel of the same size.'],
['h100','Human chats/min per 100 viewers',r=>r.h100.toFixed(1),'Chat speed scaled to audience size.'],
['xh','Chat speed vs normal',r=>sg(r.xh),'The same comparison for human chats per minute.'],
['pat','Pattern',r=>E(r.pat),'Few chatters: unique chatters well below normal, the shape inflated viewers would leave. Slow chat: chat speed well below normal but a normal number of people. Chat from few people: an unusually high number of messages per person with no matching crowd, the shape of inflated or raffle-driven chat. Very active: well above normal.'],
['mpc','Messages per chatter',r=>f1(r.mpc),'Average messages each person sends in a stream.'],
['top','Top 10 humans',r=>pc(r.top),'Share of human chat written by the ten busiest people in each stream, without bots or the streamer.'],
['one','One-message accounts',r=>pc(r.one),'Share of chatters who typed only once in a stream.'],
['sub','Subbed chatters',r=>pc(r.sub),'Share of chatters with a subscriber badge.'],
['dup','Repeated messages',r=>pc(r.dup),'Share of human messages whose text already appeared in the same stream. Emote spam raises it.'],
['cmd','Commands',r=>pc(r.cmd),'Share of human messages that start with “!”, such as raffles and chat games.'],
['bot','Bot %',r=>pc(r.bot),'Share of all chat written by bots.'],
['own','Streamer + bots %',r=>pc(r.own),'Share of all chat written by the streamer or by bots, so not by viewers.'],
['self','Streamer %',r=>pc(r.self),'Share of all chat written by the streamer.'],
['cv','Viewer swing',r=>pc(r.cv),'How much average viewers vary from stream to stream.'],
['p','Peak viewers',r=>n0(r.p),'Highest viewer count in the selected dates.'],
['fol','Followers',r=>n0(r.fol)],
['hrs','Hours streamed',r=>n0(r.hrs),'Hours in the streams counted here.'],
['ns','Streams',r=>r.ns,'VRChat streams counted here.'],
['um','Unique chatters/min',r=>f1(r.um),'Different people who typed in a given minute, averaged over every minute of the stream.'],
['um100','Unique chatters/min per 100 viewers',r=>r.um100.toFixed(1),'The same, scaled to audience size. Inflated viewers push this down.'],
['ul','Chatters per stream hour',r=>f1(r.ul),'All unique chatters in a stream divided by its length in hours.'],
['pr','Peak vs average',r=>r.pr.toFixed(1)+'×','Highest viewer count divided by the average. Big raids raise it.'],
['fl','Peak above average in a stream',r=>r.fl==null?'–':'+'+Math.round((r.fl-1)*100)+'%','How far viewers peak above the stream’s own average, in a typical stream of 90 minutes or more. Real audiences climb, dip and react, so a small number means viewers shot up to the peak and then hardly moved.'],
['stv','Viewer change between streams',r=>r.stv==null?'–':'±'+pc(r.stv),'How much average viewers usually differ from the typical stream of the same month. ±8% or less is always red. Needs 8 streams. Real audiences vary with the day, the time and the content, so a very small number is odd.'],
['stp','Peak change between streams',r=>r.stp==null?'–':'±'+pc(r.stp),'The same for peak viewers: hitting nearly the same peak every stream is odd.'],
['vh','Viewer hours',r=>n0(r.vh),'Average viewers times hours streamed.'],
['vf','Viewers as % of followers',r=>pc(r.vf),'Average viewers divided by followers. High is not suspicious: new or growing channels often look like this.'],
['pk','Busiest minute',r=>n0(r.pk),'Most human messages in any single minute.'],
['quiet','Silent minutes',r=>pc(r.quiet),'Share of minutes in which no human typed anything.'],
['msgs','Total messages',r=>n0(r.msgs),'Every message in the selected dates, including bots and the streamer.'],
['hm','Human messages',r=>n0(r.hm),'Messages in the selected dates without bots and the streamer.'],
['stay','Stayed over an hour',r=>pc(r.stay),'Share of chatters whose first and last message in a stream are at least an hour apart.'],
['first','First-time chatters',r=>pc(r.first),'Share of chatters who had never typed in this channel before, as marked by Twitch.'],
['fs','First-timers per stream',r=>f1(r.fs),'People typing in this channel for the first time ever, averaged per stream.'],
['vip','VIPs chatting',r=>f1(r.vip),'VIPs who typed, averaged per stream.'],
['mod','Mods chatting',r=>f1(r.mod),'Human moderators who typed, averaged per stream.'],
['rep','Replies',r=>pc(r.rep),'Share of human messages sent as a reply to someone.'],
['emo','Emote-only messages',r=>pc(r.emo),'Share of human messages with nothing but Twitch emotes.'],
['len','Message length',r=>n0(r.len),'Average characters in a human message.'],
['subs','New and renewed subs/hour',r=>f1(r.subs),'Subs and resubs announced in chat per hour. Renewals nobody shares in chat don’t show up.'],
['gifts','Gifted subs/hour',r=>f1(r.gifts),'Subs given to other people per hour.'],
['bits','Bits/hour',r=>n0(r.bits),'Bits cheered in chat per hour.'],
['raids','Raids received',r=>n0(r.raids),'Raids that arrived during these streams.'],
['ro','Raid size vs average',r=>r.ro==null?'–':r.ro.toFixed(2)+'×','When they raid another logged channel, Twitch shows how many viewers they bring: a real count near the end of the stream. This is the typical raid divided by their average viewers. Usually about 1.2×. Far below 1 means many of the viewers didn’t come along. Needs 2 raids.'],
['rs','Raids seen',r=>r.rs==null?'–':n0(r.rs),'Streams that ended in a raid on one of the channels this site logs. Raids on other channels can’t be seen, so this is compared with how often streamers of the same size raid one of them: about 1 stream in 10 between 150 and 600 viewers.'],
['raiders','Viewers from raids',r=>n0(r.raiders),'Viewers those raids brought in all together. Raids lift the viewer count without lifting chat for long.'],
['to','Timeouts and bans',r=>n0(r.to),'People timed out or banned during these streams.'],
['slen','Stream length',r=>r.slen.toFixed(1)+' h','Average length of a stream.'],
['lang','Language',r=>E(r.lang)],
['lastd','Last stream',r=>nice(r.lastd),'Most recent stream in the selected dates.'],
['sus','Sus score',r=>r.sus==null?'–':r.sus.toFixed(1),'Strength of all the red signs on the streamer’s page added together, each weighed by how directly it points at fake viewers. Few chatters for the viewers counts the most. Scores shrink for small channels and grow above 300 viewers. Many messages per chatter or repeated messages don’t count: that’s just a chattier crowd. Needs 3 streams. A place to start looking, not a verdict.'],
['vx','Viewer growth',r=>r.vx==null?'–':r.vx.toFixed(1)+'×','Average viewers in the last 3 months compared with the first 3 months of the selected dates. Red from about 2.5×. Needs 6 months and 150 viewers in the last 3.'],
['og','Viewer growth vs chatter growth',r=>r.og==null?'–':r.og.toFixed(1)+'×','How many times more the viewers grew than the chatters, from the first 3 months to the last 3. 1× means they grew together; 3× means viewers grew three times as much. Needs 6 months.'],
['gv','Viewers vs month before',r=>sn(r.gv),'Viewers in the typical (middle) stream of the latest month, compared with the month before. A month counts once it has 3 streams and 5 hours.'],
['gu','Chatters vs month before',r=>sn(r.gu),'The same for unique chatters per hour.'],
['gap','Chatters missing after a viewer jump',r=>sn(r.gap),'When viewers rise by 30% or more from one month to the next, how far the number of chatters falls short of what that growth normally brings. Shows the worst month.'],
['odd','Odd months',r=>r.odd==null?'–':r.odd,'Months where viewers jumped and chatters didn’t follow, or viewers dropped and chatters didn’t.'],
['jmp','Biggest monthly viewer jump',r=>sn(r.jmp),'Largest rise in a typical stream’s viewers from one month to the next.'],
['spk','One-off spikes',r=>r.spk==null?'–':r.spk,'Streams with at least 4 times the viewers of that month’s typical stream. Often a Twitch front page spot, an event or a huge raid, so they don’t count as odd months.'],
['jmon','Month of that jump',r=>r.jmon?mname(r.jmon):'–']];
// columns in table order; the headings double as jump buttons over the table
const G=[['Main','v sus big vx og um c h u h100 um100 chg own bot self xu pat'],['Viewers','p pr fl stv stp ro rs cv vh fol vf'],['Growth','vx og gv gu gap odd jmp jmon spk'],['Chat speed','xh pk quiet msgs hm'],['Chatters','uh uv ul one first fs stay sub vip mod top mpc'],['Messages','rep emo len dup cmd'],['Support','subs gifts bits raids raiders to'],['Streams','ns hrs slen lastd lang']].map(([t,k])=>[t,k.split(' ').map(k=>C.find(c=>c[0]==k))]);
const TEXT=['pat','lang','lastd','jmon'],PCT=['uv','top','one','sub','dup','cmd','bot','self','own','cv','vf','stv','stp','quiet','stay','first','rep','emo'],COLS=[C[0],...G.flatMap(g=>g[1])];
let R=[],S=[],CH={},F,from='',to='',month,key='v',dir=-1,near,who='',m='uh',vis=[];
const span=()=>from==first&&to==last?'':`${from}_${to}`,link=id=>'#'+id+(span()?'/'+span():'');
const pick=()=>{const q=$('q').value.trim().toLowerCase(),p=$('pat').value,l=$('lang').value,rules=[...$('rules').children].map(d=>{const[k,o,v]=d.children;return v.value===''?0:[k.value,o.value,v.value/(PCT.includes(k.value)?100:1)]}).filter(Boolean);
 vis=R.filter(r=>(r.n.toLowerCase().includes(q)||r.id.includes(q))&&(!p||r.pat==p)&&(!l||r.lang==l)&&rules.every(([k,o,v])=>r[k]!=null&&(o=='min'?r[k]>=v:r[k]<=v)));
 vis.sort((a,b)=>{const x=a[key],y=b[key];return x==null?1:y==null?-1:(typeof x=='string'?x.localeCompare(y):x-y)*dir})};
// ---- shading: how far a number is from normal for that many viewers. Red when it is off the way fake viewers or
// fake chat would push it, green when it is off the other way, blue when it is just unusual. Plain totals are not shaded. ----
const RED={big:-1,vx:1,fl:-1,stv:-1,stp:-1,um:-1,h:-1,c:-1,u:-1,uh:-1,ul:-1,h100:-1,um100:-1,xu:-1,xh:-1,uv:-1,stay:-1,quiet:1,one:1,og:1,own:1,bot:1,self:1,ro:-1},ODD=['chg','vf','sub','top','mpc','dup','first','fs','rep','emo','len','cmd','pk','cv','pr','vip','mod','subs','gifts','bits','raids','raiders','to'],SAME={xu:'uh',xh:'h'},RATIO=['big','vx','og','uv','cv','vf','stv','stp','ro'];
const flat=(k,x)=>k=='fl'?Math.log(Math.max(x-1,.02)):k=='chg'?Math.asin(Math.sqrt(Math.min(1,Math.max(0,-x/100)))):PCT.includes(k)&&!RATIO.includes(k)?Math.asin(Math.sqrt(Math.min(1,x))):ODD.includes(k)&&!RATIO.includes(k)?Math.log(x+1):Math.log(Math.max(x,.01));
let N={};
// the game's own event channel: shown with its numbers, but never judged or ranked
const OFF=new Set(['vrchat']),NOTE='Official VRChat channel, so it isn’t ranked';
const RB=[150,600],band=v=>RB.filter(b=>v>=b).length;
const norm=rows=>{const bg=rows.filter(r=>r.big>0).map(r=>r.big);N.bigm=bg.length>=8?med(bg):null;const vx=rows.filter(r=>r.vx>0).map(r=>r.vx);N.vxm=vx.length?med(vx):1;N.raid=[0,1,2].map(i=>{const q=rows.filter(r=>r.rs!=null&&band(r.v)==i),n=q.reduce((t,r)=>t+r.ns,0);return n>=100?q.reduce((t,r)=>t+r.rs,0)/n:null});for(const k of [...Object.keys(RED),...ODD]){if(SAME[k])continue;const q=rows.filter(r=>r[k]!=null),x=q.map(r=>Math.log(r.v)),y=q.map(r=>flat(k,r[k])),sl=[];for(let i=0;i<x.length;i++)for(let j=0;j<i;j++)if(Math.abs(x[i]-x[j])>.1)sl.push((y[i]-y[j])/(x[i]-x[j]));if(!sl.length)continue;
 const b=med(sl),a=med(y.map((t,i)=>t-b*x[i])),d=y.map((t,i)=>t-b*x[i]-a),least=PCT.includes(k)&&!RATIO.includes(k)||k=='chg'?.03:.12,
  // spread on each side separately: many stats have a long tail on one side
  side=s=>{const q=d.map(t=>t*s).filter(t=>t>0);return Math.max(least,q.length?med(q)*1.4826:0)};N[k]={a,b,up:side(1),dn:side(-1)}}};
// the same average every stream (300 give or take 15) is suspicious at any size, so it is always red however steady others are
const score=(r,k)=>{k=SAME[k]||k;if(k=='vx')return r.vx>0?Math.max(0,3*Math.log(r.vx/1.5)/Math.log(4/1.5)):0;if(k=='big')return r.big>0&&N.bigm?Math.log(r.big/N.bigm)/.2:0;const n=N[k];if(!n||r[k]==null)return 0;const d=flat(k,r[k])-n.a-n.b*Math.log(r.v),z=d/(d>0?n.up:n.dn);return(k=='stv'||k=='stp')&&r[k]<=.08?Math.min(z,r[k]<=.05?-3.5:-2):z};
const shade=(r,k)=>{if(OFF.has(r.id))return['',k=='sus'?NOTE:''];if(k=='pat')return[{'Few chatters':'r2','Slow chat':'r1','Chat from few people':'b1','Very active':'g1'}[r.pat]||'',''];if(k=='sus')return[r.sus?susc(r.sus):'',r.bad?.map(b=>b[2]).join(', ')||''];
 if(k=='gap'&&r.gapz>=2||k=='odd'&&r.odd)return[k=='odd'?'r'+Math.min(3,r.odd):lvl(r.gapz),k=='odd'?'See this streamer’s page for which months':`Viewers grew in ${mname(r.gapm)}, chatters didn’t keep up`];if(k=='rs'&&r.rsz>=1.5)return[rcls(Math.min(3,r.rsz))+(r.worst?.has('rs')?' worst':''),'Fewer raids than streamers this size usually make'];if(k=='spk'&&r.spk)return['b'+Math.min(3,r.spk),'Streams far above the month’s typical one'];if(k=='jmp'&&r.jmp>=75)return['b1','A big jump; see whether chatters followed'];
 if(!(k in RED||ODD.includes(k)))return['',''];const z=score(r,k),d=Math.abs(z);if(d<1.5)return['',''];
 const up=k=='chg'?z<0:z>0,c=k in RED?(z*RED[k]>0?'r':'g'):'b';const e=c=='r'&&r.v<200?d-1:d;if(e<1.5)return['',''];const L=c=='r'?lev(e):Math.min(3,e<2.5?1:e<3.5?2:3),w=c=='r'&&r.worst?.has(k);return[c+L+(w?' worst':''),`${w?'The worst of all channels on these dates. ':''}${e<2.5?'Unusually':e<3.5?'Very':e<6?'Extremely':'Off the charts'} ${up?'high':'low'} for this many viewers`]};
// stats that measure the same thing count once on a streamer's page
const SIGNS=[['Few people chat for a big channel','more people chat than on most big channels','big'],['Viewers multiplied','','vx'],['Viewers outgrew chat','viewers and chatters grew together','og'],['Viewers barely move during streams','viewers rise and fall naturally','fl'],['Nearly the same viewers every stream','viewers vary from stream to stream','stv stp'],['Few chatters','plenty of chatters','um um100 uh uv u ul'],['Slow chat for the viewers','fast chat','h100'],['Many silent minutes','chat is rarely silent','quiet'],['Many one-message accounts','few one-message accounts','one'],['Much of chat is the streamer or bots','chat is nearly all viewers','own'],['People leave quickly','people stick around','stay'],['Raids bring far fewer viewers than they average','raids bring their usual viewers','ro']];
const typical=(r,k)=>{if(k=='big')return N.bigm;if(k=='vx')return N.vxm;const n=N[k],y=n.a+n.b*Math.log(r.v);return PCT.includes(k)&&!RATIO.includes(k)?Math.sin(Math.max(0,y))**2:k=='fl'?1+Math.exp(y):Math.exp(y)};
// One score per channel: the strength of each red sign added up. W says how much each counts.
const CORE=['Viewers multiplied','Few people chat for a big channel','Viewers outgrew chat','Viewers barely move during streams','Nearly the same viewers every stream','Few chatters','Slow chat for the viewers','Many silent minutes','Viewers jumped, chatters didn’t follow','Viewers dropped, chatters didn’t'];
// Lots of viewers with little chat is the clearest sign, so it counts the most. Small channels rarely bot, so the whole score
// shrinks below 300 viewers (a fifth at 100) and grows a little above it (up to 1.3x at 1,000).
const W={'Few people chat for a big channel':2,'Viewers outgrew chat':1.5,'Viewers multiplied':1,'Few chatters':1.5,'Viewers barely move during streams':1.25,'Nearly the same viewers every stream':1.25,'Viewers jumped, chatters didn’t follow':1.25,
 'Slow chat for the viewers':1.5,'Many silent minutes':1.25,'Many one-message accounts':1,'Much of chat is the streamer or bots':1,'Viewers dropped, chatters didn’t':.75,
 'Raids bring far fewer viewers than they average':.3,'Rarely raids':.3,'Never seen raiding':.3,
 'People leave quickly':.5},LN=Math.log,worth=b=>Math.min(b[0],5)*(W[b[2]]??.5);
const sizew=v=>.2+.8*Math.min(1,Math.max(0,LN(v/100)/LN(3)))+.3*Math.min(1,Math.max(0,LN(v/300)/LN(10/3)));
const judge=r=>{if(OFF.has(r.id)){r.bad=[];r.good=[];r.sus=null;return}const{bad,good}=signs(r);const dup=bad.some(b=>b[5]=='big');r.bad=bad.filter(b=>!(dup&&b[2]=='Few chatters')).sort((a,b)=>worth(b)-worth(a)); // the same thing counts once
 r.good=good;r.sus=r.ns<3?null:sizew(r.v)*r.bad.reduce((t,b)=>t+worth(b),0)};
const RANKSTATS='v ns big vx og fl stv ro rs uh um100 h h100 quiet one own sub stay vf gv gu raiders'.split(' ');
const podium=()=>{const L=R.filter(r=>r.sus>=3&&r.bad.some(b=>CORE.includes(b[2]))).sort((a,b)=>b.sus-a.sus).slice(0,20);
 $('podium').innerHTML=L.slice(0,5).map((r,i)=>`<li><a href="${link(r.id)}"><b>${i+1}. ${E(r.n)}</b><span class="${susc(r.sus)}">${r.sus.toFixed(1)}</span><small>${r.bad[0][2]}</small></a></li>`).join('')||'<li class="none">Nobody stands out on these dates.</li>';
 $('ranks').innerHTML=L.map((r,i)=>`<li><div class="who"><i>${i+1}</i><div><a href="${link(r.id)}">${E(r.n)}</a><small>${n0(r.v)} viewers, ${r.ns} streams</small></div><span class="${susc(r.sus)}">${r.sus.toFixed(1)}</span></div>
 <ul>${r.bad.map(b=>`<li><b>${b[2]}</b> ${b[3]}${r.worst?.has(b[5])?' <em class="wst">worst of all</em>':''} <span class="dim">(${b[4][0].toLowerCase()+b[4].slice(1)})</span></li>`).join('')}${r.good.length?`<li class="ok"><b>In their favour</b> ${r.good.join(', ')}</li>`:''}</ul>
 <dl>${RANKSTATS.slice(2).map(k=>tile(r,k)).join('')}</dl></li>`).join('');
 $('ranked').hidden=$('pmore').hidden=!L.length;$('rankn').textContent=`Top ${L.length} suspicious, and why`;$('pmore').textContent=`See top ${L.length} and why`};
const lev=d=>Math.max(1,Math.min(9,1+Math.floor((d-1.5)/.75))),rcls=d=>'r'+lev(d);
const susc=x=>x<3?'':'r'+Math.min(9,1+Math.floor((x-3)/2));
const signs=r=>{const bad=[],good=[];for(const[t,g,ks]of SIGNS){const q=ks.split(' ').map(k=>[score(r,k)*RED[k],k]).sort((a,b)=>b[0]-a[0]),[z,k]=q[0],d=C.find(c=>c[0]==k);if(z>=1.5)bad.push([z,shade(r,k)[0],t,k=='big'?`Last 3 months: <b>${r.big.toFixed(2)}</b> chatters a minute per 100 viewers`:k=='vx'?`First 3 months to last 3: <b>${n0(r.ogs[0])} → ${n0(r.ogs[1])}</b> viewers, <b>${d[2](r)}</b>`:k=='og'?`First 3 months to last 3: viewers <b>${n0(r.ogs[0])} → ${n0(r.ogs[1])}</b>, chatters an hour <b>${n0(r.ogs[2])} → ${n0(r.ogs[3])}</b>, a gap of <b>${d[2](r)}</b>`:`${d[1]}: <b>${d[2](r)}</b>`,`Normal at this size: ${d[2]({[k]:typical(r,k)})}`,k]);else if(q[q.length-1][0]<=-1.5)good.push(g)}
 for(const way of['up','down']){const p=r.pairs.filter(q=>oddity(q)==way).sort((a,b)=>Math.abs(b.e)-Math.abs(a.e))[0];if(p){const z=Math.abs(p.e)/GS;bad.push([z,lvl(z),way=='up'?'Viewers jumped, chatters didn’t follow':'Viewers dropped, chatters didn’t',`${mname(p.b.m)}: viewers <b>${sg(pct(p.dv))}</b>, chatters <b>${sg(pct(p.du))}</b>`,`Normal for that change: chatters ${sg(pct(F.uh.b*p.dv))}`])}}
 // We only see raids on channels this site logs, so compare with how often streamers this size raid one of those.
 // Bots don't follow a raid, so people who rely on them tend not to raid at all. Strength: how unlikely this few would be by chance.
 const rate=N.raid?.[band(r.v)];r.rsz=0;if(r.rs!=null&&rate){const E=rate*r.ns;let p=0,t=Math.exp(-E);for(let i=0;i<=r.rs;i++){p+=t;t*=E/(i+1)}r.rsz=-Math.log(p);
  if(r.rsz>=1.5)bad.push([r.rsz,rcls(Math.min(3,r.rsz)),r.rs?'Rarely raids':'Never seen raiding',`Raids seen: <b>${r.rs}</b> in ${r.ns} streams`,`Normal at this size: about ${E.toFixed(1)}`,'rs'])}
 bad.sort((a,b)=>b[0]-a[0]);return{bad,good}};
const sus=r=>{const{bad,good}=r;
 // same look as a card in the ranked list: every sign in a line, then the key numbers and every other red one as tiles
 const ks=[...RANKSTATS.slice(2),...C.map(c=>c[0]).filter(k=>k in RED&&!SAME[k]&&!RANKSTATS.includes(k)&&shade(r,k)[0][0]=='r')];
 $('sgn').innerHTML=bad.map(b=>`<li><b>${b[2]}</b> ${b[3]}${r.worst?.has(b[5])?' <em class="wst">worst of all</em>':''} <span class="dim">(${b[4][0].toLowerCase()+b[4].slice(1)})</span></li>`).join('')+(good.length?`<li class="ok"><b>In their favour</b> ${good.join(', ')}</li>`:'')||`<li class="none">${OFF.has(r.id)?NOTE+'. Event streams draw many people who watch without chatting.':'No suspicious numbers on these dates.'}</li>`;
 $('more').innerHTML=ks.map(k=>tile(r,k)).join('');
 $('fine').textContent=(r.ns<3?`Based on only ${r.ns} ${r.ns==1?'stream':'streams'}, so don’t read much into it.`:'')};
const START=new Set(G.map(g=>g[1][0][0])),kc=c=>`k-${c[0]}${TEXT.includes(c[0])?' l':''}${START.has(c[0])?' gs':''}`;
const table=()=>{pick();
 const sb=k=>`<button data-k="${k}" title="Overall sus ranking among all channels on these dates">Sus rank${k==key?(dir>0?' ↑':' ↓'):''}</button>`;
 $('h').innerHTML=COLS.map((c,i)=>!i?`<th scope="col" class="${kc(c)}"${key=='rk'||key=='n'?` aria-sort="${dir>0?'ascending':'descending'}"`:''}><div class="nmh">${sb('rk')}<button data-k="n">Channel${key=='n'?(dir>0?' ↑':' ↓'):''}</button></div></th>`:`<th scope="col" class="${kc(c)}"${c[0]==key?` aria-sort="${dir>0?'ascending':'descending'}"`:''}><button data-k="${c[0]}" title="${E(c[3]||'')}">${c[1]}${c[0]==key?(dir>0?' ↑':' ↓'):''}</button></th>`).join('');
 $('b').innerHTML=vis.map(r=>`<tr>${COLS.map((c,i)=>i?(([s,t])=>`<td class="${kc(c)} ${s}"${t?` title="${t}"`:''}>${c[2](r)}</td>`)(shade(r,c[0])):`<td><span class="rk ${susc(r.sus)}" title="${r.rk?'Sus rank #'+r.rk:OFF.has(r.id)?NOTE:'Not ranked: fewer than 3 streams'}">${r.rk?'#'+r.rk:'–'}</span><a class="nm" href="${link(r.id)}">${c[2](r)}</a></td>`).join('')}</tr>`).join('')||`<tr><td colspan="${COLS.length}" ><span class="none">${R.length?'No channel matches.':'No streams on these dates.'}</span></td></tr>`;
 $('cnt').textContent=vis.length<R.length?`Showing ${vis.length} of ${R.length} channels.`:'';
 if(!$('chart').hidden)draw()};
$('pmore').onclick=()=>$('ranked').scrollIntoView();
$('jump').innerHTML=G.map((g,i)=>`<button data-g="${i}">${g[0]}</button>`).join('');
const colX=g=>$('tw').scrollLeft+$('h').querySelector('.k-'+g[1][0][0]).getBoundingClientRect().left-$('h').firstChild.getBoundingClientRect().right;
$('jump').onclick=e=>{const i=e.target.dataset.g;if(i){$('tw').scrollLeft=colX(G[i]);held=$('tw').scrollLeft;light(+i)}};
let held=-1;const light=n=>{const J=$('jump'),b=J.children[n];if(b.ariaPressed=='true')return;for(const q of J.children)q.ariaPressed=q==b;J.scrollLeft+=b.getBoundingClientRect().left-J.getBoundingClientRect().left-40};
const mark=()=>{const x=$('tw').scrollLeft;if(!$('h').firstChild||x==held)return;held=-1;const end=x+$('tw').clientWidth>=$('tw').scrollWidth-2&&x>0;let n=0;G.forEach((g,i)=>{if(colX(g)<=x+40)n=i});if(end)n=Math.max(n,G.length-1);light(n)};
$('tw').onscroll=mark;
const rule=()=>{const d=document.createElement('div');d.className='rule';d.innerHTML=`<select aria-label="Stat">${G.map(g=>`<optgroup label="${g[0]}">${g[1].filter(c=>!TEXT.includes(c[0])).map(c=>`<option value="${c[0]}">${c[1]}${PCT.includes(c[0])&&!c[1].includes('%')?' (%)':''}</option>`).join('')}</optgroup>`).join('')}</select><select aria-label="At least or at most"><option value="min">at least</option><option value="max">at most</option></select><input type="number" step="any" placeholder="Number" aria-label="Number"><button aria-label="Remove this rule">Remove</button>`;d.oninput=table;d.lastChild.onclick=()=>{d.remove();table()};$('rules').append(d)};
rule();$('add').onclick=()=>{rule();$('rules').lastChild.firstChild.focus()};
$('clear').onclick=()=>{$('q').value=$('pat').value=$('lang').value='';$('rules').innerHTML='';rule();table()};
$('defs').innerHTML=G.map(g=>`<h3>${g[0]}</h3><dl>${g[1].filter(c=>c[3]).map(c=>`<dt>${c[1]}</dt><dd>${c[3]}</dd>`).join('')}</dl>`).join('');
$('flt').onclick=()=>{const o=$('filters').hidden;$('filters').hidden=!o;$('flt').ariaExpanded=o};
$('why').onclick=()=>{const o=$('help').hidden;$('help').hidden=!o;$('why').ariaExpanded=o;$('why').textContent=o?'Hide help':'What is this?'};
for(const [i,c] of [['vt',false],['vc',true]])$(i).onclick=()=>{$('chart').hidden=!c;$('tw').hidden=c;$('vt').ariaPressed=!c;$('vc').ariaPressed=c;$('jump').hidden=$('legend').hidden=c;c?draw():table()};
let pts=[];
const f0=v=>F[m].a*v**F[m].b;
const draw=()=>{if($('chart').hidden)return;if(!R.length){$('svg').innerHTML='<text x="20" y="40">No streams on these dates.</text>';pts=[];return}const s=$('svg'),W=s.clientWidth,H=380,L=44,B=40,T=14,Rr=16,ys=R.map(r=>r[m]).concat(f0(150),f0(900)),lg=Math.log,x0=lg(Math.min(95,...R.map(r=>r.v))*.95),x1=lg(Math.max(250,...R.map(r=>r.v))*1.12),y0=lg(Math.min(...ys)*.8),y1=lg(Math.max(...ys)*1.2);
 const X=v=>L+(lg(v)-x0)/(x1-x0)*(W-L-Rr),Y=v=>H-B-(lg(v)-y0)/(y1-y0)*(H-B-T),f=F[m],z='z'+m,tk=[.05,.1,.2,.5,1,2,5,10,20,50,100,200,500,1000,2000,5000];
 let o='';for(const t of tk){if(lg(t)>y0&&lg(t)<y1)o+=`<line x1="${L}" x2="${W-Rr}" y1="${Y(t)}" y2="${Y(t)}" stroke="var(--line)"/><text x="${L-7}" y="${Y(t)+4}" text-anchor="end">${t}</text>`;if(lg(t)>x0&&lg(t)<x1)o+=`<text x="${X(t)}" y="${H-B+18}" text-anchor="middle">${t}</text>`}
 const a=Math.exp(x0),b=Math.exp(x1),g=v=>f.a*v**f.b,cl=v=>Math.max(T,Math.min(H-B,Y(v)));
 o+=`<line x1="${X(a)}" y1="${cl(g(a))}" x2="${X(b)}" y2="${cl(g(b))}" stroke="var(--ink)" stroke-width="2"/><text x="${W-Rr}" y="${H-4}" text-anchor="end">Average viewers (log scale)</text>`;
 const on=new Set(vis.map(r=>r.id));pts=[];
 for(const r of [...R].sort((p,q)=>Math.abs(p[z])-Math.abs(q[z]))){const x=X(r.v),y=Y(r[m]),c=cls(r[z])||'mid',k=on.has(r.id);if(k)pts.push([x,y,r]);o+=`<circle cx="${x}" cy="${y}" r="5.5" fill="var(--${c})" stroke="var(--bg)" stroke-width="1.5" opacity="${k?1:.15}"/>`}
 const used=[];for(const [x,y,r] of [...pts].sort((p,q)=>Math.abs(q[2][z])-Math.abs(p[2][z])).slice(0,W<600?5:12)){const w=r.n.length*7.6,e=x+w+12>W,l=e?x-9-w:x+9;if(l<L||used.some(u=>Math.abs(u[1]-y)<15&&l<u[0]+u[2]&&u[0]<l+w))continue;if(pts.some(p=>p[2]!=r&&p[0]>l-3&&p[0]<l+w&&Math.abs(p[1]-y)<10))continue;used.push([l,y,w]);o+=`<text class="n" x="${l}" y="${y+4}">${E(r.n)}</text>`}
 s.innerHTML=o};
$('svg').onpointermove=e=>{const b=$('svg').getBoundingClientRect(),x=e.clientX-b.left,y=e.clientY-b.top;let k,d=24;for(const p of pts){const q=Math.hypot(p[0]-x,p[1]-y);if(q<d)d=q,k=p}const t=$('tip');if(!k){t.style.display='none';return}const r=near=k[2];t.innerHTML=`<b>${E(r.n)}</b><br>${n0(r.v)} average viewers<br>${n0(r.uh)} unique chatters an hour (${sg(r.xu)} vs normal)<br>${f1(r.h)} human chats/min (${sg(r.xh)})`;t.style.display='block';t.style.left=Math.max(0,Math.min(k[0]+12,b.width-t.offsetWidth))+'px';t.style.top=Math.max(0,k[1]-t.offsetHeight-10)+'px'};
$('svg').onpointerleave=()=>$('tip').style.display='none';
$('svg').onclick=e=>{$('svg').onpointermove(e);if($('tip').style.display!='none'&&near)location.hash=link(near.id)};
$('h').onclick=e=>{const k=e.target.closest('button')?.dataset.k;if(!k)return;if(k==key)dir=-dir;else{key=k;dir=['rk','n','pat','lang','xu','xh','uv','chg','h100','um100','gap'].includes(k)?1:-1}table();$('h').querySelector(`[data-k=${k}]`).focus()};
for(const i of ['q','pat','lang'])$(i).oninput=table;
for(const [i,k] of [['mu','uh'],['mh','h']])$(i).onclick=()=>{m=k;$('mu').ariaPressed=k=='uh';$('mh').ariaPressed=k=='h';draw()};
$('copy').onclick=async()=>{const q=v=>typeof v=='number'?+v.toFixed(4):`"${String(v??'').replace(/"/g,'""')}"`,t=[COLS.map(c=>q(c[1])).join(),...vis.map(r=>COLS.map(c=>q(r[c[0]])).join())].join('\n');try{await navigator.clipboard.writeText(t);$('copy').textContent='Copied'}catch{$('copy').textContent='Copy was blocked'}setTimeout(()=>$('copy').textContent='Copy as CSV',1800)};

// ---- one row per channel from the streams between two dates ----
const sum=(a,k)=>a.reduce((t,s)=>t+s[k],0),med=a=>{a=[...a].sort((x,y)=>x-y);const i=a.length>>1;return a.length%2?a[i]:(a[i-1]+a[i])/2};
const group=list=>{const by={},end=list.reduce((t,x)=>x.day>t?x.day:t,''),late=end&&back(end,91);for(const s of list)(by[s.login]??=[]).push(s);
 return Object.entries(by).map(([id,s])=>{const M=sum(s,'minutes'),H=sum(s,'human'),A=sum(s,'messages'),P=sum(s,'chatters'),w=k=>s.reduce((t,x)=>t+x[k]*x.minutes,0)/M,av=sum(s,'avg_viewers')/s.length,c=CH[id]||{};
  const b={};for(const x of s)for(const n of x.bots.split(' '))if(n)b[n]=1;
  const r={id,mo:months(s),n:c.name||id,lang:c.language||'',fol:c.followers||0,v:w('avg_viewers'),p:Math.max(...s.map(x=>x.peak_viewers)),c:A/M,h:H/M,u:P/s.length,uh:w('chatters_hour'),mpc:H/P,top:sum(s,'top10')/H,one:sum(s,'once')/P,sub:sum(s,'subs')/P,dup:sum(s,'repeated')/H,cmd:sum(s,'commands')/H,bot:sum(s,'bot')/A,self:sum(s,'streamer')/A,sh:sum(s,'shared'),cv:s.length>2?Math.sqrt(s.reduce((t,x)=>t+(x.avg_viewers-av)**2,0)/s.length)/av:null,hrs:M/60,ns:s.length,bots:Object.keys(b)};
  const long=s.filter(x=>x.minutes>=90&&x.avg_viewers>=20).map(x=>x.peak_viewers/x.avg_viewers),wob=k=>{const by={},d=[];for(const x of s)(by[x.day.slice(0,7)]??=[]).push(Math.log(Math.max(1,x[k])));
   // compared with the same month's typical stream, so growing over the year doesn't count as varying
   for(const l of Object.values(by))if(l.length>=4){const m=med(l);for(const t of l)d.push(Math.abs(t-m))}return d.length<8?null:Math.exp(med(d)*1.4826)-1};
  const rr=s.filter(x=>x.raid_out>0&&x.avg_viewers>=20).map(x=>x.raid_out/x.avg_viewers);
  Object.assign(r,{ro:rr.length>1?med(rr):null,rs:'raid_out' in s[0]?s.filter(x=>x.raid_out>0).length:null,fl:long.length>2?med(long):null,stv:wob('avg_viewers'),stp:wob('peak_viewers'),um:w('chatters_min'),pk:Math.max(...s.map(x=>x.busiest_min)),quiet:sum(s,'quiet_min')/M,msgs:A,hm:H,stay:sum(s,'stayed')/P,first:sum(s,'first_time')/P,fs:sum(s,'first_time')/s.length,vip:sum(s,'vips')/s.length,mod:sum(s,'mods')/s.length,
   rep:sum(s,'replies')/H,emo:sum(s,'emote_only')/H,len:sum(s,'chars')/H,subs:sum(s,'new_subs')/M*60,gifts:sum(s,'gifts')/M*60,bits:sum(s,'bits')/M*60,raids:sum(s,'raids'),raiders:sum(s,'raiders'),to:sum(s,'timeouts'),slen:M/60/s.length,lastd:s.reduce((t,x)=>x.day>t?x.day:t,'')});
  {const n=r.mo.length;if(n>=6){const g=(k,a)=>med(a.map(o=>o[k])),a=r.mo.slice(0,3),b=r.mo.slice(-3),q=r.ogs=[g('v',a),g('v',b),g('u',a),g('u',b)];r.og=q[1]/q[0]/(q[3]/q[2]);r.vx=q[1]>=150?q[1]/q[0]:null}else r.og=r.vx=null}
  {const q=s.filter(x=>x.day>late),m=sum(q,'minutes'),v=q.reduce((t,x)=>t+x.avg_viewers*x.minutes,0)/m;r.big=q.length>=3&&v>=300?q.reduce((t,x)=>t+x.chatters_min*x.minutes,0)/m/v*100:null}
  r.um100=r.um/r.v*100;r.own=r.bot+r.self;r.ul=r.u/r.slen;r.pr=r.p/r.v;r.vh=r.v*r.hrs;r.vf=r.fol?r.v/r.fol:null;
  r.pm=r.h*60/r.uh;r.chg=(r.h/r.c-1)*100;r.uv=r.uh/r.v;r.h100=r.h/r.v*100;
  r.s=s.map(x=>({id:x.id,d:x.day,m:x.minutes,v:x.avg_viewers,p:x.peak_viewers,c:x.messages/x.minutes,h:x.human/x.minutes,u:x.chatters,k:x.chatters_hour,g:x.other_game})).sort((x,y)=>x.d<y.d?1:-1);return r}).filter(r=>r.h>0&&r.uh>0&&r.v>0)};
// Theil-Sen line on a log-log scale: a few extreme channels can't bend it
const fit=(rows,k)=>{const x=rows.map(r=>Math.log(r.v)),y=rows.map(r=>Math.log(r[k])),sl=[];for(let i=0;i<x.length;i++)for(let j=0;j<i;j++)if(Math.abs(x[i]-x[j])>.1)sl.push((y[i]-y[j])/(x[i]-x[j]));const b=med(sl),a=med(y.map((q,i)=>q-b*x[i]));return{a:Math.exp(a),b,mad:med(y.map((q,i)=>Math.abs(q-b*x[i]-a)))*1.4826}};
const rate=rows=>{for(const r of rows){growth(r);for(const k of ['h','uh','pm']){const f=F[k];r['z'+k]=Math.log(r[k]/(f.a*r.v**f.b))/f.mad;r['x'+k]=(r[k]/(f.a*r.v**f.b)-1)*100}r.xu=r.xuh;
 r.pat=r.zuh<-1.5?'Few chatters':r.zh<-1.5?'Slow chat':r.zpm>1.5&&r.zuh<.5?'Chat from few people':Math.max(r.zuh,r.zh)>1.5?'Very active':'Typical';if(N.um)judge(r)}return rows};
// ---- month to month. Chatters normally grow a little slower than viewers; b is how much slower, from the line over all
// channels. Each month is its middle stream, so one front page spot or event doesn't make a whole month look odd; streams
// far above that are counted as spikes. e is how far a month's chatters are off from what its change in viewers should bring. ----
const months=s=>{const m={};for(const x of s){const o=m[x.day.slice(0,7)]??={m:x.day.slice(0,7),M:0,s:[],n:0,raid:0};o.M+=x.minutes;o.s.push(x);o.n++;o.raid+=x.raiders}
 return Object.values(m).filter(o=>o.n>=3&&o.M>=300).map(o=>{const v=med(o.s.map(x=>x.avg_viewers)),u=med(o.s.map(x=>x.chatters_hour));return{...o,v,u,raid:o.raid/o.n,spike:o.s.filter(x=>x.avg_viewers>=4*v&&x.avg_viewers>=200).sort((a,b)=>b.avg_viewers-a.avg_viewers)}}).filter(o=>o.v&&o.u).sort((a,b)=>a.m<b.m?-1:1)};
const ix=m=>m.slice(0,4)*12+ +m.slice(5,7),pairs=mo=>mo.slice(1).map((b,i)=>{const a=mo[i],dv=Math.log(b.v/a.v),du=Math.log(b.u/a.u);return{a,b,dv,du,e:du-F.uh.b*dv}}).filter(p=>ix(p.b.m)-ix(p.a.m)<=2);
let GS=.3;const lvl=z=>'r'+lev(z),pct=x=>(Math.exp(x)-1)*100;
// 'up': viewers jumped, chatters didn't. 'down': viewers dropped, chatters didn't
const oddity=p=>{if(p.off)return'';const z=p.e/GS;return p.dv>=Math.log(1.3)&&z<=-2?'up':p.dv<=Math.log(.75)&&z>=2?'down':''};
const growth=r=>{const p=r.pairs=pairs(r.mo).map(q=>({...q,off:OFF.has(r.id)})),l=p[p.length-1],big=p.filter(q=>q.dv>=Math.log(1.3)).sort((a,b)=>a.e-b.e)[0],top=[...p].sort((a,b)=>b.dv-a.dv)[0];
 r.gv=l?pct(l.dv):null;r.gu=l?pct(l.du):null;r.odd=p.length?p.filter(oddity).length:null;r.gap=big&&big.e<0?pct(big.e):null;r.spk=r.mo.length?r.mo.reduce((t,o)=>t+o.spike.length,0):null;r.gapz=big?-big.e/GS:0;r.gapm=big?.b.m;r.jmp=top&&top.dv>0?pct(top.dv):null;r.jmon=r.jmp==null?null:top.b.m};
// ---- calendar; days are 'YYYY-MM-DD' strings in the visitor's time zone ----
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`,day=s=>new Date(+s.slice(0,4),s.slice(5,7)-1,+s.slice(8,10)),nice=s=>day(s).toLocaleDateString('en',{day:'numeric',month:'short',year:'numeric'}),back=(s,n)=>{const d=day(s);d.setDate(d.getDate()-n);return iso(d)};
let first,last,per={},all={},drag=null;
const paint=()=>{for(const b of $('days').querySelectorAll('button')){const d=b.dataset.d,i=d>=from&&d<=to;b.classList.toggle('in',i);b.classList.toggle('a',d==from);b.classList.toggle('z',d==to);b.ariaPressed=i}
 $('df').value=from;$('dt').value=to;$('rng').textContent=from==to?nice(from):`${nice(from)} to ${nice(to)}`;
 for(const b of document.querySelectorAll('[data-p]')){const n=+b.dataset.p;b.ariaPressed=to==last&&from==(n?[back(last,n-1),first].sort()[1]:first)}};
const cal=()=>{const y=month.getFullYear(),mo=month.getMonth(),n=new Date(y,mo+1,0).getDate(),o=(month.getDay()+6)%7,k=iso(month).slice(0,7);$('mon').value=k;
 $('days').innerHTML=Array.from({length:n},(_,i)=>{const d=`${k}-${String(i+1).padStart(2,'0')}`,c=per[d]||0;return`<button data-d="${d}"${i?'':` style="grid-column-start:${o+1}"`} class="${c?'':'no'}" aria-label="${nice(d)}, ${c} streams">${i+1}<small>${c||'·'}</small></button>`}).join('');
 $('prev').disabled=k<=first.slice(0,7);$('next').disabled=k>=last.slice(0,7);paint()};
// the channel furthest into the red on each stat gets marked, so the worst offenders stand out
let RK={};
const rankOf=(r,k)=>{if(!RK[k]){const v=x=>k=='rs'?x.rsz:k in RED?score(x,k)*RED[k]:x[k],q=R.filter(x=>x[k]!=null&&(k!='rs'||x.rsz!=null)&&!(OFF.has(x.id)&&(k in RED||k=='rs'))).sort((a,b)=>v(b)-v(a));RK[k]=new Map(q.map((x,i)=>[x,i+1]));RK[k].n=q.length}
 const i=RK[k].get(r);return i?`#${i} ${k in RED||k=='rs'?'most sus':'highest'} of ${RK[k].n}`:''};
const tile=(r,k,t0)=>{const d=C.find(c=>c[0]==k),[s,t]=shade(r,k);return`<div class="${s}" title="${t||t0||d[3]}"><dt>${d[1]}</dt><dd>${d[2](r)}</dd><small>${rankOf(r,k)}</small></div>`};
const markWorst=rows=>{RK={};rows.filter(r=>r.sus!=null).sort((a,b)=>b.sus-a.sus).forEach((r,i)=>r.rk=i+1);for(const r of rows)r.worst=new Set();for(const k of Object.keys(RED)){if(SAME[k])continue;let b=null,bz=2.5;for(const r of rows){if(r.ns<3||OFF.has(r.id))continue;const z=score(r,k)*RED[k];if(z>bz){bz=z;b=r}}b?.worst.add(k)}
 for(const r of rows)if(r.rsz>=2.5&&!OFF.has(r.id)&&!rows.some(o=>o.rsz>r.rsz&&!OFF.has(o.id)))r.worst.add('rs')};
const apply=()=>{R=rate(group(S.filter(s=>s.day>=from&&s.day<=to)));markWorst(R);
 $('lead').textContent=`${n0(R.length)} channels, ${n0(R.reduce((t,r)=>t+r.ns,0))} streams, ${n0(sum(S.filter(s=>s.day>=from&&s.day<=to),'messages'))} messages. Click a name for details.`;
 const h=who?link(who):span()?'#'+span():location.pathname;try{history.replaceState(null,'',h)}catch{}if(who)person();else{podium();table()}};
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
const root=document.documentElement,lab=()=>$('theme').textContent=root.dataset.theme=='light'?'Dark':'Light';
$('theme').onclick=()=>{const t=root.dataset.theme=='light'?'dark':'light';root.dataset.theme=t;try{localStorage.theme=t}catch{}lab()};lab();
// ---- addresses: #2026-12-01_2026-12-07, #roflgator or #roflgator/2026-12-01_2026-12-07 ----
const route=()=>{let d='',w='';for(const p of decodeURIComponent(location.hash.slice(1)).toLowerCase().split('/'))/^\d{4}-\d\d-\d\d_\d{4}-\d\d-\d\d$/.test(p)?d=p:w=p;
 const moved=w!=who;who=CH[w]?w:'';[from,to]=d?d.split('_').sort():[first,last];
 per=who?S.reduce((o,s)=>(s.login==who&&(o[s.day]=(o[s.day]||0)+1),o),{}):all;
 month=day((to>last?last:to<first?first:to).slice(0,8)+'01');$('all').hidden=!!who;$('person').hidden=!who;
 document.title=who?`${CH[who].name} - StreamChatters`:'StreamChatters';cal();apply();if(moved)scrollTo(0,0)};
// ---- one streamer ----
// minute-by-minute viewer graphs live on other sites that don't allow copying them, so each stream links there
const graph=(id,s)=>`https://twitchtracker.com/${id}/streams/${s}`;
const files={};let ps=[],bs=[];
const person=()=>{const id=who,c=CH[id],r=R.find(x=>x.id==id);$('pname').textContent=c.name;
 {const q=R.filter(x=>x.sus!=null).sort((a,b)=>b.sus-a.sus),i=r?q.indexOf(r):-1,b=document.createElement('span');b.id='prank';
  if(i>=0){b.className=susc(r.sus)||'none';b.textContent=`#${i+1} most sus of ${q.length}`;b.title=`Sus score ${r.sus.toFixed(1)}. Ranked among all channels with 3 or more streams on these dates.`}
  else{b.className='none';b.textContent=OFF.has(id)?'Not ranked: official VRChat channel':'Not ranked: fewer than 3 streams'}$('pname').append(b)}$('back').href=span()?'#'+span():'#';
 $('ptw').href='https://www.twitch.tv/'+id;$('ptw').textContent='twitch.tv/'+id;
 $('pinfo').textContent=` · ${c.language} · ${n0(c.followers||0)} followers`;
 ps=S.filter(s=>s.login==id&&s.day>=from&&s.day<=to);$('pbody').hidden=!r;
 $('psum').textContent=r?`${n0(sum(ps,'messages'))} chat messages in ${ps.length} VRChat ${ps.length==1?'stream':'streams'}, ${from==to?nice(from):nice(from)+' to '+nice(to)}`:'No VRChat streams from this channel on these dates. Pick others in the calendar.';
 $('tiles').innerHTML='';$('cplot').hidden=!r;if(!r)return;
 const big=['v','h','um','u','xu'];$('tiles').innerHTML=big.map(k=>{const d=C.find(c=>c[0]==k);const[s,t]=shade(r,k);return`<div title="${t}"><b class="${s}">${d[2](r)}</b>${d[1]}</div>`}).join('');
 $('stats').innerHTML=G.map(g=>`<section><h3>${g[0]}</h3><dl>${g[1].filter(d=>!big.includes(d[0])).map(d=>`<div title="${E(d[3]||'')}"><dt>${d[1]}</dt><dd class="${shade(r,d[0])[0]}">${d[2](r)}</dd></div>`).join('')}</dl></section>`).join('');
 $('pbots').textContent=(r.bots.length?`Bots seen: ${r.bots.join(', ')}.`:'No bots seen.')+(r.sh?` ${n0(r.sh)} shared-chat messages from other channels left out.`:'');
 $('st').innerHTML=r.s.map(s=>`<tr><td>${E(s.d)}${s.g?' *':''}</td><td class="l"><a href="${graph(id,s.id)}" target="_blank" rel="noopener">TwitchTracker</a> <a href="https://sullygnome.com/channel/stream/${s.id}" target="_blank" rel="noopener">SullyGnome</a></td><td>${(s.m/60).toFixed(1)}</td><td>${n0(s.v)}</td><td>${n0(s.p)}</td><td>${f1(s.c)}</td><td>${f1(s.h)}</td><td>${n0(s.u)}</td><td>${n0(s.k)}</td><td>${pc(s.k/s.v)}</td></tr>`).join('');
 $('star').hidden=!r.s.some(s=>s.g);bars();sus(r);time(r);top10(id,r)};
// ---- over time: viewers and chatters as a share of their own average, so both fit one scale ----
let cur,full=[],gp=[];
const time=r=>{cur=r;const by={};for(const s of ps)(by[s.day.slice(0,7)]??=[]).push(s);full=r.mo.map(o=>({m:o.m,r:rate(group(by[o.m]))[0]})).filter(o=>o.r);
 const few=r.mo.length<2;$('tnone').hidden=!few;$('tbox').hidden=few;if(few)return;
 const P=Object.fromEntries(r.pairs.map(p=>[p.b.m,p]));
 $('mt').innerHTML=[...r.mo].reverse().map(o=>{const p=P[o.m],w=p&&oddity(p),q=full.find(f=>f.m==o.m)?.r,up=p&&p.dv>=Math.log(1.3),dn=p&&p.dv<=Math.log(.75),kept=p&&p.du/(F.uh.b*p.dv)>=.6,x=o.spike[0],
  note=[w=='up'?'Viewers jumped, chatters didn’t follow':w=='down'?'Viewers dropped, chatters didn’t':up?kept?'Grew, and chatters came along':'Grew, chatters lagged a bit':dn?kept?'Shrank, and so did chat':'Shrank, chat held up':'',x?`${o.spike.length>1?o.spike.length+' huge streams, biggest':'One huge stream'}: ${n0(x.avg_viewers)} viewers on ${day(x.day).toLocaleDateString('en',{day:'numeric',month:'short'})}`:'',o.raid>=o.v*.75?`Big raids (${n0(o.raid)} viewers a stream)`:''].filter(Boolean).join('. ');return`<tr><td>${mname(o.m)}</td><td>${o.n}</td><td>${n0(o.v)}</td><td>${p?sg(pct(p.dv)):'–'}</td><td>${n0(o.u)}</td><td${w?` class="${lvl(Math.abs(p.e)/GS)}"`:''}>${p?sg(pct(p.du)):'–'}</td><td>${q?f1(q.h):'–'}</td><td class="l">${note}</td></tr>`}).join('');
 lines();mbars()};
const axis=(W,L,n)=>{const X=i=>n<2?L+(W-L)/2:L+14+i*(W-L-40)/(n-1);return X};
const xlab=(mo,X,W,y)=>{const st=Math.ceil(mo.length/Math.max(2,Math.floor(W/78)));return mo.map((o,i)=>(mo.length-1-i)%st?'':`<text x="${X(i)}" y="${y}" text-anchor="middle">${mname(o.m).replace(/ 20/,' ’')}</text>`).join('')};
const lines=()=>{const mo=cur?.mo,W=$('gplot').clientWidth;if(!W||!mo||mo.length<2)return;const L=46,H=230,T=12,B=28,av=k=>mo.reduce((t,o)=>t+o[k],0)/mo.length,A={v:av('v'),u:av('u')},V=k=>mo.map(o=>o[k]/A[k]*100),top=Math.max(120,...V('v'),...V('u'))*1.08,X=axis(W,L,mo.length),Y=y=>H-B-y/top*(H-B-T),step=top>420?200:top>210?100:50;gp=[X,A];
 let o='';for(let t=0;t<=top;t+=step)o+=`<line x1="${L}" x2="${W}" y1="${Y(t)}" y2="${Y(t)}" stroke="var(--${t==100?'mid':'line'})"/><text x="${L-7}" y="${Y(t)+4}" text-anchor="end">${t}%</text>`;
 for(const p of cur.pairs)if(oddity(p)){const a=X(mo.indexOf(p.a)),b=X(mo.indexOf(p.b));o+=`<rect x="${a}" y="${T}" width="${b-a}" height="${H-B-T}" fill="var(--bad)" opacity=".2"/>`}
 for(const[k,c]of[['v','var(--hi)'],['u','var(--acc)']]){const q=V(k);o+=`<polyline points="${q.map((y,i)=>X(i)+','+Y(y)).join(' ')}" fill="none" stroke="${c}" stroke-width="2.5" stroke-linejoin="round"/>`+q.map((y,i)=>`<circle cx="${X(i)}" cy="${Y(y)}" r="4.5" fill="${c}" stroke="var(--bg)" stroke-width="2"/>`).join('')}
 $('gsvg').setAttribute('height',H);$('gsvg').innerHTML=o+xlab(mo,X,W-L,H-8)};
const mbars=()=>{const W=$('mplot').clientWidth,k=$('mstat').value;if(!W||!full.length)return;const d=C.find(c=>c[0]==k),q=full.map(o=>o.r[k]),n=q.length,L=8,H=190,T=24,B=28,hi=Math.max(0,...q),lo=Math.min(0,...q),sp=hi-lo||1,w=Math.min(64,(W-L)/n),Y=v=>H-B-(v-lo)/sp*(H-B-T-(lo<0?16:0));
 const show=w>=40;$('msvg').setAttribute('height',H);
 $('msvg').innerHTML=full.map((o,i)=>{const v=q[i];if(v==null)return'';const s=shade(o.r,k),y=Math.min(Y(v),Y(0)),h=Math.max(1,Math.abs(Y(v)-Y(0))),x=L+i*w,c=s[0][0];return`<rect x="${x+1}" y="${y}" width="${Math.max(1,w-3)}" height="${h}" rx="3" fill="var(--${c=='r'?'bad':c=='g'?'good':c=='b'?'hi':'mid'})"><title>${mname(o.m)}: ${d[2](o.r)}${s[1]?'. '+s[1]:''}</title></rect>${show?`<text class="n" x="${x+w/2}" y="${v<0?y+h+14:y-6}" text-anchor="middle">${d[2](o.r)}</text>`:''}`}).join('')+xlab(full,i=>L+i*w+w/2,n*w,H-8)};
$('mstat').innerHTML=G.filter(g=>g[0]!='Growth').map(g=>`<optgroup label="${g[0]}">${g[1].filter(c=>!TEXT.includes(c[0])).map(c=>`<option value="${c[0]}">${c[1]}</option>`).join('')}</optgroup>`).join('');$('mstat').value='um100';$('mstat').onchange=mbars;
$('gsvg').onpointermove=e=>{const b=$('gsvg').getBoundingClientRect(),x=e.clientX-b.left,mo=cur.mo,t=$('gtip');let i=0;mo.forEach((_,q)=>{if(Math.abs(gp[0](q)-x)<Math.abs(gp[0](i)-x))i=q});const o=mo[i],p=cur.pairs.find(q=>q.b==o);
 t.innerHTML=`<b>${mname(o.m)}</b>, ${o.n} streams<br>${n0(o.v)} viewers${p?` (${sg(pct(p.dv))})`:''}<br>${f1(o.u)} unique chatters an hour${p?` (${sg(pct(p.du))})`:''}`;t.style.display='block';t.style.left=Math.max(0,Math.min(gp[0](i)+12,b.width-t.offsetWidth))+'px';t.style.top='8px'};
$('gsvg').onpointerleave=()=>$('gtip').style.display='none';
const top10=async(id,r)=>{const o=$('top');let f=files[id];
 if(!f){o.innerHTML='<li>Loading…</li>';try{const q=await fetch(`data/channels/${id}.json`,{cache:'no-cache'});if(!q.ok)throw 0;f=files[id]=await q.json()}catch{if(who==id)o.innerHTML='<li>The chatter list could not be loaded.</li>';return}}
 if(who!=id)return;const n={};for(const s of ps){const t=f.streams[s.id]||[];for(let i=0;i<t.length;i+=2)n[t[i]]=(n[t[i]]||0)+t[i+1]}
 const T=sum(ps,'messages'),L=Object.entries(n).sort((a,b)=>b[1]-a[1]).slice(0,10),mx=L[0]?.[1]||1;
 o.innerHTML=L.map(([i,c])=>{const w=f.names[i],k=w==id?'Streamer':r.bots.includes(w)?'Bot':'';return`<li><span>${E(w)}${k?` <i class="${k[0]}">${k}</i>`:''}</span><b>${n0(c)}</b><em>${(c/T*100).toFixed(1)}%</em><u style="width:${c/mx*100}%" class="${k[0]||''}"></u></li>`}).join('')||'<li>Nobody typed 5 or more messages.</li>';
 $('tshare').textContent=L.length?`Together they wrote ${pc(L.reduce((t,x)=>t+x[1],0)/T)} of all chat.`:''};
// three small charts sharing one time order, one bar per stream
const bars=()=>{const W=$('cplot').clientWidth;if(!W||!ps.length)return;const L=44,h=104,g=34,n=ps.length,w=Math.min(46,(W-L)/n),X=i=>L+i*w;bs=[w,L];
 const M=[['Average viewers','avg_viewers',s=>s.avg_viewers],['Human chats per minute','',s=>s.human/s.minutes],['Unique chatters per hour','',s=>s.chatters_hour],['Peak above average, % (red: hardly moves)','',s=>(s.peak_viewers/s.avg_viewers-1)*100]],Z=M.length;
 $('csvg').setAttribute('height',Z*(h+g)+20);
 $('csvg').innerHTML=M.map(([t,,f],k)=>{const y=k*(h+g)+24,mx=Math.max(...ps.map(f))||1;return`<text class="n" x="0" y="${y-8}">${t}</text><line x1="${L}" x2="${W}" y1="${y}" y2="${y}" stroke="var(--line)"/><text x="${L-7}" y="${y+10}" text-anchor="end">${f1(mx).replace('.0','')}</text><line x1="${L}" x2="${W}" y1="${y+h}" y2="${y+h}" stroke="var(--mid)"/>`+ps.map((s,i)=>{const H=f(s)/mx*h;return`<rect data-i="${i}" x="${X(i)+(w>4?1:0)}" y="${y+h-H}" width="${Math.max(1,w-(w>4?2:.4))}" height="${H}" rx="${w>9?3:0}" fill="var(--${k==3&&s.minutes>=90&&s.peak_viewers<1.2*s.avg_viewers?'bad':'acc'})"/>`}).join('')}).join('')+`<text x="${L}" y="${Z*(h+g)+12}">${nice(ps[0].day)}</text>${n*w>240?`<text x="${L+n*w}" y="${Z*(h+g)+12}" text-anchor="end">${nice(ps[n-1].day)}</text>`:''}`};
$('csvg').onpointermove=e=>{const b=$('csvg').getBoundingClientRect(),i=Math.floor((e.clientX-b.left-bs[1])/bs[0]),s=ps[i],t=$('ctip');for(const q of $('csvg').querySelectorAll('rect'))q.style.opacity=!s||q.dataset.i==i?1:.45;if(!s){t.style.display='none';return}
 t.innerHTML=`<b>${nice(s.day)}</b>, ${(s.minutes/60).toFixed(1)} hours<br>${n0(s.avg_viewers)} average viewers, peak ${n0(s.peak_viewers)}<br>${f1(s.human/s.minutes)} human chats/min<br>${f1(s.chatters_hour)} unique chatters an hour<br>Click for the full viewer graph`;t.style.display='block';t.style.left=Math.max(0,Math.min(e.clientX-b.left+14,b.width-t.offsetWidth))+'px';t.style.top=(e.clientY-b.top+14)+'px'};
$('csvg').onclick=e=>{const s=ps[Math.floor((e.clientX-$('csvg').getBoundingClientRect().left-bs[1])/bs[0])];if(s)open(graph(who,s.id),'_blank','noopener')};
$('csvg').onpointerleave=()=>{$('ctip').style.display='none';for(const q of $('csvg').querySelectorAll('rect'))q.style.opacity=1};
// On small screens the calendar starts folded so the data comes first
const small=matchMedia('(max-width:1239px)');$('cald').open=!small.matches;small.onchange=()=>$('cald').open=!small.matches;
// ---- load the database ----
(async()=>{try{
 const [SQL,buf]=await Promise.all([initSqlJs({locateFile:f=>'https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.13.0/'+f}),fetch('data/chat.sqlite',{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error(r.status);return r.arrayBuffer()})]);
 const db=new SQL.Database(new Uint8Array(buf)),q=t=>{const r=db.exec(t)[0];return r?r.values.map(v=>Object.fromEntries(r.columns.map((c,i)=>[c,v[i]]))):[]};
 for(const c of q('SELECT * FROM channels'))CH[c.login]=c;
 S=q('SELECT * FROM streams WHERE gap_hours=0 ORDER BY start');$('gaps').textContent=n0(q('SELECT count(*) n FROM streams WHERE gap_hours>0')[0].n);const up=q("SELECT value FROM meta WHERE key='updated'")[0]?.value,part=q("SELECT value FROM meta WHERE key='partial'")[0]?.value;db.close();if(part){$('part').textContent=part;$('part').hidden=false}
 for(const s of S){s.day=iso(new Date(s.start));all[s.day]=(all[s.day]||0)+1}
 first=S[0].day;last=S[S.length-1].day;
 $('upd').textContent=`Updated ${new Date(up).toLocaleDateString('en',{day:'numeric',month:'short',year:'numeric'})}`;$('upd').title='Updated by hand, so newer streams are missing until the next update.';
 const g=group(S);F={h:fit(g,'h'),uh:fit(g,'uh'),pm:fit(g,'pm')};
 {const e=g.flatMap(r=>pairs(r.mo)).map(p=>Math.abs(p.e));if(e.length>20)GS=Math.max(.1,med(e)*1.4826)}norm(g);route();mark();
 for(let d=day(last.slice(0,8)+'01');iso(d).slice(0,7)>=first.slice(0,7);d.setMonth(d.getMonth()-1))$('mon').append(new Option(d.toLocaleDateString('en',{month:'long',year:'numeric'}),iso(d).slice(0,7)));
 for(const i of ['df','dt']){$(i).min=first;$(i).max=last}
 $('lang').innerHTML+=[...new Set(Object.values(CH).map(c=>c.language))].sort().map(l=>`<option>${E(l)}</option>`).join('');
 addEventListener('hashchange',route);const ro=new ResizeObserver(draw);ro.observe($('svg'));const rc=new ResizeObserver(()=>{if(who){bars();lines();mbars()}});rc.observe($('cplot'));
}catch(e){console.error(e);$('lead').textContent='The database could not be loaded. Reload the page to try again.'}})();
}
