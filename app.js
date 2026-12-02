{
/* ========== 기본 데이터 ========== */
const CREW=[{id:'kangmin',name:'강민',bg:'#4A8FE2'},{id:'jaedo',name:'재도',bg:'#4A8FE2'},{id:'gyeongsun',name:'경순',bg:'#4A8FE2'}];
const DOSES=[2.5,5,7.5,10,12.5,15];
const DOW=['일','월','화','수','목','금','토'];
const SITES=[{k:'abL',n:'복부 왼쪽'},{k:'abR',n:'복부 오른쪽'},{k:'thL',n:'허벅지 왼쪽'},{k:'thR',n:'허벅지 오른쪽'},{k:'arL',n:'팔 왼쪽'},{k:'arR',n:'팔 오른쪽'}];
const SLOTS=['아침','점심','저녁','간식'];
const MOVES=[{k:'walk',n:'걷기',met:3.5},{k:'fast',n:'빠르게 걷기',met:4.3},{k:'run',n:'러닝',met:8},{k:'bike',n:'자전거',met:6},{k:'gym',n:'근력 운동',met:5,str:1},{k:'home',n:'홈트',met:4.5,str:1},{k:'yoga',n:'요가·필라테스',met:3},{k:'swim',n:'수영',met:7},{k:'hike',n:'등산',met:6.5},{k:'stair',n:'계단 오르기',met:8}];
const SYMS=[{k:'nau',n:'메스꺼움',tip:'한 번에 조금씩, 천천히 먹고 기름진 음식은 잠시 쉬어요.'},{k:'vom',n:'구토',tip:'물을 조금씩 자주 마셔요. 하루 넘게 이어지면 의료진에게 알려요.'},{k:'dia',n:'설사',tip:'수분과 전해질을 챙기고 자극적인 음식은 줄여요.'},{k:'con',n:'변비',tip:'물 8잔과 채소·식이섬유를 늘리고 가볍게 걸어요.'},{k:'heart',n:'속쓰림',tip:'식후 바로 눕지 말고 저녁은 조금 일찍 먹어요.'},{k:'tired',n:'피로감',tip:'단백질과 수분을 챙기고 잠을 조금 더 자요.'},{k:'head',n:'두통',tip:'끼니를 거르지 않았는지, 물은 충분했는지 확인해요.'},{k:'bloat',n:'더부룩함',tip:'탄산음료를 줄이고 식사 속도를 늦춰요.'},{k:'appetite',n:'입맛 없음',tip:'양이 적어도 단백질부터 먼저 먹어요.'},{k:'site',n:'주사 부위 붉어짐',tip:'다음엔 다른 부위에 맞고, 부어오르면 의료진에게 알려요.'}];
const FOODS=[['현미밥 1공기',310,6,66,2],['흰쌀밥 1공기',300,5,66,1],['닭가슴살 100g',110,23,0,1],['삶은 달걀 1개',75,6,1,5],['그릭요거트 100g',100,9,6,4],['프로틴 쉐이크 1잔',120,24,3,1],['두부 반 모',160,16,4,9],['연어 100g',200,20,0,13],['소고기 등심 150g',380,36,0,26],['닭가슴살 샐러드',280,30,12,11],['샐러드(드레싱 포함)',180,4,12,13],['고구마 1개',190,2,45,0],['바나나 1개',95,1,24,0],['사과 1개',110,0,28,0],['방울토마토 10개',30,1,6,0],['오트밀 40g',150,5,27,3],['아몬드 한 줌',150,5,5,13],['우유 1잔',130,6,9,7],['아메리카노',10,0,2,0],['카페라떼',190,10,15,9],['김치찌개 1인분',300,18,12,19],['된장찌개 1인분',180,12,14,8],['순두부찌개',250,15,10,16],['비빔밥',580,18,90,16],['김밥 1줄',400,12,60,12],['제육볶음 1인분',450,28,15,30],['삼겹살 200g',660,34,0,58],['라면 1봉',500,10,79,16],['떡볶이 1인분',480,9,98,6],['치킨 2조각',450,28,14,30],['피자 1조각',290,12,33,12],['짜장면',790,22,130,20],['편의점 도시락',700,25,100,22],['샌드위치',350,15,40,13],['토스트 1장',120,4,22,2],['콜라 1캔',140,0,35,0],['맥주 500ml',220,2,18,0],['소주 1병',400,0,0,0]];
const PROTEIN_QUICK=[['삶은 달걀',75,6,1,5],['닭가슴살',110,23,0,1],['프로틴 쉐이크',120,24,3,1],['그릭요거트',100,9,6,4],['두부 반 모',160,16,4,9]];
const KEY='gappun.v1';

/* ========== 유틸 ========== */
const $=(s,r=document)=>r.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const ymd=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const P=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c)};
const today=()=>ymd(new Date());
const add=(s,n)=>{const d=P(s);d.setDate(d.getDate()+n);return ymd(d)};
const diff=(a,b)=>Math.round((P(a)-P(b))/864e5);
const fmtD=s=>{const d=P(s);return `${d.getMonth()+1}월 ${d.getDate()}일 (${DOW[d.getDay()]})`};
const fmtS=s=>{const d=P(s);return `${d.getMonth()+1}.${d.getDate()}`};
const r1=n=>Math.round(n*10)/10;
const sum=(a,f)=>a.reduce((s,x)=>s+(+f(x)||0),0);
const uid=()=>Math.random().toString(36).slice(2,9)+Date.now().toString(36).slice(-4);
const weekStart=(s=today())=>{const d=P(s);const w=(d.getDay()+6)%7;return add(s,-w)};
const crewOf=id=>CREW.find(c=>c.id===id)||CREW[0];
const av=(id,cls='',st)=>{const c=crewOf(id);return `<div class="av ${cls}" style="background:${c.bg}"><img src="img/${c.id}.jpg" alt="${esc(c.name)}">${st!==undefined?`<i class="st ${st?'on':''}"></i>`:''}</div>`};
const josa=(w,a,b)=>{const c=w.charCodeAt(w.length-1);return (c>=0xAC00&&c<=0xD7A3&&(c-0xAC00)%28)?a:b};

/* ========== 상태 ========== */
let G={me:null,m:{},intro:false};
try{const raw=localStorage.getItem(KEY);if(raw)G=Object.assign(G,JSON.parse(raw))}catch(e){}
const defM=id=>({id,onboarded:false,tour:false,shotDay:null,shotTime:'09:00',stages:[],height:null,startWeight:null,goalWeight:null,weights:[],shots:[],meals:[],moves:[],water:{},signals:{},waist:[],clinic:{next:'',place:'',memo:''},timeOv:{},settings:{kcal:1500,proteinPerKg:1.2,water:8,move:150,shareKg:false,n:{shot:true,pre:true,meal:true,water:true,weigh:true,stock:true,clinic:true}},notifs:[],fired:{},status:'',cheerSeen:0,cheersSent:0,lensCount:0,updatedAt:0});
const M=()=>G.m[G.me];
function save(sync=true){const m=M();if(m){const c7=add(today(),-7);m.meals.forEach(x=>{if(x.photo&&x.d<c7)delete x.photo})}if(m&&sync)m.updatedAt=Date.now();try{localStorage.setItem(KEY,JSON.stringify(G))}catch(e){trimThumbs();try{localStorage.setItem(KEY,JSON.stringify(G))}catch(e2){}}if(sync)scheduleSync()}
function trimThumbs(){const m=M();if(!m)return;const cut=add(today(),-21);m.meals.forEach(x=>{if(x.d<cut)delete x.img;if(x.d<add(today(),-7))delete x.photo})}

/* ========== 샷 계산 ========== */
const seq=m=>m.stages.flatMap(s=>Array(Math.max(0,s.pens|0)).fill(s.mg));
const realShots=m=>m.shots.filter(s=>!s.pre);
function lastShot(m){return [...m.shots].sort((a,b)=>a.d<b.d?1:-1)[0]}
function nextOnDow(from,dow){let d=from;for(let i=0;i<7;i++){if(P(d).getDay()===dow)return d;d=add(d,1)}return from}
function shotInfo(m){
  const t=today(),L=lastShot(m),q=seq(m),used=realShots(m).length;
  const nextMg=q[used]??q[q.length-1]??null;
  let due=nextOnDow(L?add(L.d,4):t,m.shotDay??P(t).getDay());
  let st,dd=diff(due,t);
  if(L&&diff(t,L.d)<=3){st='done'}
  else if(dd>0)st='wait';else if(dd===0)st='today';
  else if(-dd<=4)st='late';
  else{due=nextOnDow(t,m.shotDay);dd=diff(due,t);st=dd===0?'today':'wait';}
  const remain=Math.max(0,q.length-used);
  // 현재 단계 위치
  let acc=0,stageIdx=-1,inStage=0,stagePens=0;
  for(let i=0;i<m.stages.length;i++){const p=m.stages[i].pens|0;if(used<acc+p){stageIdx=i;inStage=used-acc;stagePens=p;break}acc+=p}
  const runout=remain?add(due,(remain-1)*7):null;
  return {st,due,dd,L,nextMg,remain,used,total:q.length,stageIdx,inStage,stagePens,runout,lateLeft:st==='late'?4+dd:0};
}
const shotTimeOn=(m,d)=>(m.timeOv||{})[d]||m.shotTime;
function stockByStage(m){let used=realShots(m).length;return m.stages.map(s=>{const u=Math.min(s.pens,Math.max(0,used));used-=s.pens;return{...s,used:u,left:s.pens-u}})}
function recSite(m){const lastUse={};m.shots.forEach(s=>{if(s.site&&(!lastUse[s.site]||lastUse[s.site]<s.d))lastUse[s.site]=s.d});const L=lastShot(m);const c=SITES.filter(s=>s.k!==L?.site&&!s.k.startsWith('ar'));c.sort((a,b)=>(lastUse[a.k]||'0')<(lastUse[b.k]||'0')?-1:1);return{rec:c[0]?.k||'abL',lastUse}}

/* ========== 하루 요약 ========== */
function day(m,d=today()){const meals=m.meals.filter(x=>x.d===d),moves=m.moves.filter(x=>x.d===d);return{meals,moves,kcal:Math.round(sum(meals,x=>x.kcal)),p:Math.round(sum(meals,x=>x.p)),c:Math.round(sum(meals,x=>x.c)),f:Math.round(sum(meals,x=>x.f)),min:sum(moves,x=>x.min),burn:Math.round(sum(moves,x=>x.kcal)),steps:sum(moves,x=>x.steps),water:m.water[d]||0,w:m.weights.find(x=>x.d===d),sig:m.signals[d]}}
const curW=m=>{const w=[...m.weights].sort((a,b)=>a.d<b.d?-1:1);return w.length?w[w.length-1].kg:m.startWeight};
const protGoal=m=>Math.round((curW(m)||60)*m.settings.proteinPerKg);
function bmi(m){const h=(m.height||0)/100,w=curW(m);return h&&w?r1(w/(h*h)):null}
function lostPct(m){const s=m.startWeight,c=curW(m);return s&&c?r1((s-c)/s*100):0}
function streak(m){let n=0,d=today();const has=x=>m.meals.some(a=>a.d===x)||m.moves.some(a=>a.d===x)||m.weights.some(a=>a.d===x)||(m.water[x]||0)>0;if(!has(d))d=add(d,-1);while(has(d)&&n<999){n++;d=add(d,-1)}return n}
function weekPts(m,ws=weekStart()){let p=0;for(let i=0;i<7;i++){const d=add(ws,i);if(d>today())break;const x=day(m,d);if(x.meals.length>=2)p+=10;if(x.min>=30)p+=10;if(x.water>=m.settings.water)p+=5;if(x.w)p+=5;if(x.sig)p+=3}if(m.shots.some(s=>s.d>=ws&&s.d<=add(ws,6)&&!s.pre))p+=30;return p}
function weekMove(m,ws=weekStart()){return sum(m.moves.filter(x=>x.d>=ws&&x.d<=add(ws,6)),x=>x.min)}

/* ========== 공통 UI ========== */
function ring(pct,size=64,sw=7,color='var(--blue)',inner=''){const r=(size-sw)/2,c=2*Math.PI*r,o=c*(1-Math.min(1,Math.max(0,pct)));return `<div style="position:relative;width:${size}px;height:${size}px;flex:none"><svg class="ringsvg" width="${size}" height="${size}" style="transform:rotate(-90deg)"><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="var(--fill)" stroke-width="${sw}"/><circle cx="${size/2}" cy="${size/2}" r="${r}" fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c}" data-off="${o}"/></svg><div style="position:absolute;inset:0;display:grid;place-items:center;text-align:center">${inner}</div></div>`}
const CHEV='<svg class="chev" width="18" height="18" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6" stroke="currentColor" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const BACK='<svg width="24" height="24" viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" stroke="currentColor" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const X='<svg width="22" height="22" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';
function animate(root=document){
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
    root.querySelectorAll('circle[data-off]').forEach(c=>c.style.strokeDashoffset=c.dataset.off);
    root.querySelectorAll('[data-w]').forEach(b=>b.style.width=b.dataset.w);
    root.querySelectorAll('[data-h]').forEach(b=>b.style.height=b.dataset.h);
    root.querySelectorAll('[data-count]').forEach(el=>{const to=+el.dataset.count,dec=+(el.dataset.dec||0),t0=performance.now(),from=0;const step=t=>{const k=Math.min(1,(t-t0)/700),e=1-Math.pow(1-k,3);el.textContent=(from+(to-from)*e).toFixed(dec).replace(/\B(?=(\d{3})+(?!\d))/g,',');if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)});
  }));
}
let toastT;function toast(msg,icon='check'){const t=$('#toast');t.innerHTML=ICON(icon,22)+`<span>${esc(msg)}</span>`;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),2200)}
let banT;function banner(title,body,icon='bell'){const b=$('#banner');b.innerHTML=LOGO(38,.24)+`<div class="grow"><div class="bh"><b>가뿐</b><span class="grow"></span>지금</div><span class="bt">${esc(title)}</span><span class="bb">${esc(body)}</span></div>`;b.classList.add('on');b.onclick=()=>{b.classList.remove('on');ACT.notifs()};clearTimeout(banT);banT=setTimeout(()=>b.classList.remove('on'),4500)}
function haptic(){try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}}

/* sheet & page */
let sheetClose=null;
function openSheet(html,mount){const s=$('#sheet');s.innerHTML=SNAV()+html;s.classList.add('on');s.scrollTop=0;mount&&mount(s);animate(s)}
const SNAV=()=>`<div class="snav"><button class="iconbtn" data-act="closeSheet" aria-label="뒤로">${BACK}</button></div>`;
function closeSheet(){$('#sheet').classList.remove('on');sheetClose&&sheetClose();sheetClose=null}
const pages=[];
function openPage(fn){const el=document.createElement('div');el.className='page';document.body.appendChild(el);pages.push({el,fn});renderPage(pages.length-1);requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.add('on')))}
function renderPage(i){const p=pages[i];p.el.innerHTML=p.fn();p.el.firstElementChild?.classList.add('enter');animate(p.el);mountCharts(p.el)}
function closePage(){const p=pages.pop();if(!p)return;p.el.classList.remove('on');setTimeout(()=>p.el.remove(),400);render()}
function pageTop(title,right=''){return `<div class="top"><button class="iconbtn" data-act="back" aria-label="뒤로">${BACK}</button><h1>${esc(title)}</h1>${right}</div>`}

/* ========== 차트 (토스 스타일) ========== */
function smooth(pts){if(pts.length<2)return '';let d=`M${pts[0][0]},${pts[0][1]}`;for(let i=0;i<pts.length-1;i++){const p0=pts[i-1]||pts[i],p1=pts[i],p2=pts[i+1],p3=pts[i+2]||p2;const c1=[p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6],c2=[p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6];d+=` C${c1[0]},${c1[1]} ${c2[0]},${c2[1]} ${p2[0]},${p2[1]}`}return d}
const charts=new Map();
function mountCharts(root){root.querySelectorAll('[data-chart]').forEach(el=>{if(charts.has(el))return;const draw=()=>drawChart(el);const ro=new ResizeObserver(draw);ro.observe(el);charts.set(el,ro)})}
function drawChart(el){
  const m=M(),kind=el.dataset.chart,range=+(el.dataset.range||30);
  const W=el.clientWidth,H=el.clientHeight;if(!W)return;
  let data;
  if(kind==='weight'){const all=[...m.weights].sort((a,b)=>a.d<b.d?-1:1);data=range?all.filter(x=>x.d>=add(today(),-range)):all;data=data.map(x=>({d:x.d,v:x.kg}))}
  else if(kind==='waist'){data=[...m.waist].sort((a,b)=>a.d<b.d?-1:1).map(x=>({d:x.d,v:x.cm}))}
  else if(kind==='spark'){data=[...m.weights].sort((a,b)=>a.d<b.d?-1:1).slice(-14).map(x=>({d:x.d,v:x.kg}))}
  const svg=el.querySelector('svg')||el.appendChild(document.createElementNS('http://www.w3.org/2000/svg','svg'));
  if(!data.length){svg.innerHTML=`<text x="${W/2}" y="${H/2}" text-anchor="middle" fill="var(--mute)" font-size="14">기록을 남기면 그래프가 그려져요</text>`;return}
  const spark=kind==='spark',goal=kind==='weight'?m.goalWeight:null;
  const padT=spark?6:34,padB=spark?6:28,padX=spark?4:14;
  const vs=data.map(x=>x.v);let lo=Math.min(...vs),hi=Math.max(...vs);if(goal&&!spark&&goal>lo-3)lo=Math.min(lo,goal);if(hi-lo<1){hi+=.5;lo-=.5}const span=hi-lo;lo-=span*.12;hi+=span*.12;
  const t0=P(data[0].d).getTime(),t1=P(data[data.length-1].d).getTime(),ts=Math.max(1,t1-t0);
  const X=d=>data.length===1?W/2:padX+(P(d).getTime()-t0)/ts*(W-padX*2),Y=v=>padT+(hi-v)/(hi-lo)*(H-padT-padB);
  const pts=data.map(x=>[X(x.d),Y(x.v)]);
  const line=pts.length>1?smooth(pts):'';const gid='g'+Math.random().toString(36).slice(2,7);
  const area=line?`${line} L${pts[pts.length-1][0]},${H-padB} L${pts[0][0]},${H-padB} Z`:'';
  const last=pts[pts.length-1],down=data.length>1&&data[data.length-1].v<=data[0].v;
  const col='#3182F6';
  let g=`<defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${col}" stop-opacity=".28"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></linearGradient></defs>`;
  if(goal&&!spark&&Y(goal)>padT-4&&Y(goal)<H-padB+4){const gy=Y(goal);g+=`<line x1="0" x2="${W}" y1="${gy}" y2="${gy}" stroke="var(--green)" stroke-width="1.5" stroke-dasharray="4 5"/><rect x="${W-70}" y="${gy-22}" width="66" height="20" rx="10" fill="var(--greenS)"/><text x="${W-37}" y="${gy-8}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--green)">목표 ${goal}</text>`}
  if(area)g+=`<path d="${area}" fill="url(#${gid})"/>`;
  if(line)g+=`<path d="${line}" fill="none" stroke="${col}" stroke-width="${spark?2.5:3}" stroke-linecap="round" class="draw"/>`;
  if(!spark&&W>=300){g+=`<text x="${padX}" y="${H-6}" font-size="12" fill="var(--mute)">${fmtS(data[0].d)}</text><text x="${W-padX}" y="${H-6}" font-size="12" fill="var(--mute)" text-anchor="end">${fmtS(data[data.length-1].d)}</text>`}
  g+=`<circle cx="${last[0]}" cy="${last[1]}" r="${spark?4:6}" fill="${col}" stroke="var(--card)" stroke-width="3"/>`;
  if(!spark)g+=`<circle cx="${last[0]}" cy="${last[1]}" r="12" fill="${col}" opacity=".18"><animate attributeName="r" values="7;14;7" dur="2s" repeatCount="indefinite"/></circle><g class="tipg" style="display:none"><line class="tl" y1="${padT-8}" y2="${H-padB}" stroke="var(--line)" stroke-width="1.5"/><circle class="tc" r="6" fill="${col}" stroke="var(--card)" stroke-width="3"/><rect class="tr" height="26" rx="13" fill="var(--ink)"/><text class="tt" font-size="12" font-weight="700" fill="var(--card)" text-anchor="middle"></text></g>`;
  svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.innerHTML=g;
  const p=svg.querySelector('path.draw');if(p&&!el.dataset.drawn){const L=p.getTotalLength();p.style.strokeDasharray=L;p.style.strokeDashoffset=L;p.getBoundingClientRect();p.style.transition='stroke-dashoffset 1.1s cubic-bezier(.2,.8,.2,1)';p.style.strokeDashoffset=0;el.dataset.drawn=1}
  if(spark)return;
  const unit=kind==='waist'?'cm':'kg';
  const show=i=>{const tg=svg.querySelector('.tipg'),[x,y]=pts[i];tg.style.display='';tg.querySelector('.tl').setAttribute('x1',x);tg.querySelector('.tl').setAttribute('x2',x);const c=tg.querySelector('.tc');c.setAttribute('cx',x);c.setAttribute('cy',y);const txt=`${fmtS(data[i].d)} · ${data[i].v}${unit}`,tw=txt.length*7+18,tx=Math.min(W-tw/2-2,Math.max(tw/2+2,x));const r=tg.querySelector('.tr');r.setAttribute('x',tx-tw/2);r.setAttribute('y',2);r.setAttribute('width',tw);const t=tg.querySelector('.tt');t.setAttribute('x',tx);t.setAttribute('y',19);t.textContent=txt;const out=el.closest('.card')?.querySelector('[data-scrub]');if(out){out.textContent=data[i].v+unit;out.nextElementSibling&&(out.nextElementSibling.textContent=fmtD(data[i].d))}};
  const near=e=>{const b=svg.getBoundingClientRect(),x=(e.touches?e.touches[0].clientX:e.clientX)-b.left;let bi=0,bd=1e9;pts.forEach((p,i)=>{const d=Math.abs(p[0]-x);if(d<bd){bd=d;bi=i}});return bi};
  svg.onpointerdown=svg.onpointermove=e=>{if(e.pointerType==='mouse'&&e.type==='pointermove'&&!e.buttons&&!svg.dataset.hover){}show(near(e))};
  svg.onpointerleave=()=>{svg.querySelector('.tipg').style.display='none';const out=el.closest('.card')?.querySelector('[data-scrub]');if(out){out.textContent=data[data.length-1].v+unit;out.nextElementSibling&&(out.nextElementSibling.textContent='최근 기록')}};
  svg.style.touchAction='pan-y';
}

/* ========== 온보딩 ========== */
let ob={step:'intro',crew:null,day:null,time:'09:00',stages:[{mg:2.5,pens:4}],last:'',h:'',w:'',goal:''};
const IS_STANDALONE=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const IS_IOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const IS_ANDROID=/Android/i.test(navigator.userAgent);
let installEvt=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvt=e;if(ob.step==='install')renderOb()});
addEventListener('appinstalled',()=>{installEvt=null;if(ob.step==='install'){ob.installed=true;renderOb()}});
const OBSTEPS=(typeof window!=='undefined'&&!window.claude?.use)?['install','crew','day','plan','body','notify','done']:['crew','day','plan','body','notify','done'];
let osTab=IS_ANDROID?'android':'ios';
function installGuide(inline){
  const st=IS_STANDALONE();
  if(st)return `<div class="ai" style="display:flex;gap:12px;align-items:center">${ICON('check',32)}<span>홈 화면에서 가뿐을 열었어요.<br>이대로 시작하면 돼요.</span></div>`;
  const ios=[['사파리 아래쪽의 공유 버튼을 눌러요','네모에서 화살표가 올라가는 모양이에요'],['‘홈 화면에 추가’를 눌러요','목록을 조금 내리면 보여요'],['오른쪽 위 ‘추가’를 눌러요','홈 화면에 가뿐 아이콘이 생겨요'],['홈 화면의 가뿐으로 다시 열어요','여기서부터 이어서 시작하면 알림도 받을 수 있어요']];
  const and=[['크롬 오른쪽 위 ⋮ 버튼을 눌러요','점 세 개 모양이에요'],['‘홈 화면에 추가’ 또는 ‘앱 설치’를 눌러요',''],['‘설치’를 눌러요','홈 화면에 가뿐 아이콘이 생겨요'],['홈 화면의 가뿐으로 다시 열어요','']];
  const list=(osTab==='ios'?ios:and).map((x,i)=>`<div class="stp"><span class="no">${i+1}</span><div><div class="tt">${x[0]}</div>${x[1]?`<div class="ts">${x[1]}</div>`:''}</div></div>`).join('');
  return `<div class="seg" style="margin-bottom:16px"><button class="${osTab==='ios'?'on':''}" data-act="osTab" data-v="ios">아이폰</button><button class="${osTab==='android'?'on':''}" data-act="osTab" data-v="android">안드로이드</button></div>
  ${osTab==='android'&&installEvt?`<button class="btn p press" data-act="doInstall" style="margin-bottom:16px">홈 화면에 추가하기</button><p class="cap" style="margin:-6px 0 14px">버튼이 안 되면 아래 순서대로 해요</p>`:''}
  <div class="card" style="background:var(--card2);padding:8px 20px">${list}</div>
  ${osTab==='ios'?'<p class="cap" style="margin-top:12px">사파리에서만 추가할 수 있어요. 카카오톡이나 크롬으로 열었다면 사파리로 다시 열어요.</p>':''}${ob.installed?'<div class="ai" style="margin-top:12px">설치했어요. 홈 화면의 가뿐으로 열어요.</div>':''}`;
}
function notifState(){if(!('Notification' in window))return IS_IOS&&!IS_STANDALONE()?'needinstall':'unsupported';return Notification.permission}
const SLIDES=[['pen','매주 한 번,\n잊지 않게 챙겨요','샷 데이 알림과 펜 재고, 주사 부위까지\n가뿐이 대신 기억해요'],['camera','사진 찍고 적으면\n식단 기록 끝','음식을 적으면 칼로리를 채워주고\n크루에게 사진으로 공유해요'],['trend','몸의 변화를\n한눈에 봐요','체중 흐름과 목표 도달 예상일을\n그래프로 보여줘요'],['crew','크루와 함께라\n더 가뿐해요','재도, 경순, 강민의 오늘을 보고\n서로 응원을 보낼 수 있어요']];
function renderOb(){
  const a=$('#app');const s=ob.step;
  if(s==='intro'){
    a.innerHTML=`<div class="ob" style="padding-bottom:150px"><div class="row" style="padding-top:10px">${LOGO(32)}<b style="font-size:19px;font-weight:800">가뿐</b><span class="grow"></span><button class="link" data-act="obSkipIntro" style="text-decoration:none">건너뛰기</button></div>
    <div class="slides" id="slides">${SLIDES.map(([ic,t,d],i)=>`<div class="slide"><div class="stage">${ICON(ic,150,'float')}</div><h2>${esc(t).replace(/\n/g,'<br>')}</h2><p class="lead" style="margin:0">${esc(d).replace(/\n/g,'<br>')}</p></div>`).join('')}</div>
    <div class="dots" id="dots">${SLIDES.map((_,i)=>`<i class="${i?'':'on'}"></i>`).join('')}</div></div>
    <div class="cta"><button class="btn p press" data-act="obNextSlide" id="slideBtn">다음</button></div>`;
    const sl=$('#slides');sl.addEventListener('scroll',()=>{const i=Math.round(sl.scrollLeft/sl.clientWidth);document.querySelectorAll('#dots i').forEach((d,j)=>d.classList.toggle('on',i===j));$('#slideBtn').textContent=i===SLIDES.length-1?'시작하기':'다음'},{passive:true});
    return;
  }
  const idx=OBSTEPS.indexOf(s),pct=((idx+1)/OBSTEPS.length*100)+'%';
  const head=`<div class="row" style="padding-top:6px"><button class="iconbtn" data-act="obBack" aria-label="이전">${BACK}</button></div><div class="prog"><i style="width:${pct}"></i></div>`;
  let body='',cta='';
  if(s==='crew'){
    body=`<h2>어떤 크루원인가요?</h2><p class="lead">내 기록은 나에게, 응원은 크루에게 전해져요</p>${CREW.map(c=>`<button class="pick press ${ob.crew===c.id?'on':''}" data-act="obCrew" data-id="${c.id}">${av(c.id,'lg')}<div class="grow"><div class="t">${c.name}</div><div class="s">${ob.crew===c.id?'선택했어요':'눌러서 선택해요'}</div></div>${ob.crew===c.id?ICON('check',28,'check-pop'):''}</button>`).join('')}`;
    cta=`<button class="btn p press" data-act="obNext" ${ob.crew?'':'disabled'}>다음</button>`;
  }else if(s==='day'){
    body=`<h2>마운자로는<br>무슨 요일에 맞나요?</h2><p class="lead">이날을 샷 데이로 정하고 알려드릴게요</p><div class="days">${DOW.map((d,i)=>`<button class="press ${ob.day===i?'on':''}" data-act="obDay" data-i="${i}">${d}</button>`).join('')}</div>
    <div class="fld" style="margin-top:28px"><label for="obTime">샷 맞을 시간 (이 시간에 알려드려요)</label><input id="obTime" class="box" type="time" value="${ob.time}" style="font-size:18px;font-weight:600"></div>
    ${ob.day!=null?`<div class="card" style="margin-top:20px;display:flex;gap:12px;align-items:center">${ICON('calendar',40)}<div><b>매주 ${DOW[ob.day]}요일 ${ob.time}</b><div class="cap">첫 샷 데이는 ${fmtD(nextOnDow(today(),ob.day))} ${ob.time}이에요</div></div></div>`:''}`;
    cta=`<button class="btn p press" data-act="obNext" ${ob.day!=null?'':'disabled'}>다음</button>`;
  }else if(s==='plan'){
    const order=ob.stages.map(x=>`<span>${x.mg}mg × ${x.pens}</span>`).join('<em>→</em>');
    body=`<h2>보유한 펜을<br>맞을 순서대로 알려주세요</h2><p class="lead">1펜이 1주 분량이에요. 이미 맞은 펜은 빼고 적어요</p>
    ${ob.stages.map((st,i)=>`<div class="stage-row"><div class="hd"><span class="tag">${i+1}단계</span><b>${st.mg}mg</b>
      <button class="mini" data-act="stUp" data-i="${i}" aria-label="위로" ${i?'':'disabled style="opacity:.3"'}>▲</button><button class="mini" data-act="stDown" data-i="${i}" aria-label="아래로" ${i<ob.stages.length-1?'':'disabled style="opacity:.3"'}>▼</button>${ob.stages.length>1?`<button class="mini" data-act="stDel" data-i="${i}" aria-label="삭제">${X}</button>`:''}</div>
      <div class="mg">${DOSES.map(d=>`<button class="press ${st.mg===d?'on':''}" data-act="stMg" data-i="${i}" data-v="${d}">${d}mg</button>`).join('')}</div>
      <div class="pens"><span>보유한 펜</span><div class="stepper"><button data-act="stPen" data-i="${i}" data-v="-1" aria-label="펜 빼기">−</button><b class="num">${st.pens}펜</b><button data-act="stPen" data-i="${i}" data-v="1" aria-label="펜 더하기">+</button></div></div>
      <div class="mo">${[1,2,3].map(mo=>`<button class="press ${st.pens===mo*4?'on':''}" data-act="stMonth" data-i="${i}" data-v="${mo}">${mo}개월분</button>`).join('')}</div></div>`).join('')}
    <button class="btn s press" data-act="stAdd" style="margin-top:4px">+ 다음 단계 추가</button>
    <div class="card" style="margin-top:16px"><div class="cap" style="margin-bottom:8px">맞는 순서</div><div class="order">${order}</div></div>
    <div class="fld"><label for="obLast">마지막으로 맞은 날과 시간 (처음이면 비워둬요)</label><div class="row" style="gap:8px"><input id="obLast" class="box" type="date" value="${ob.last}" max="${today()}"><input id="obLastT" class="box" type="time" value="${ob.lastT||''}" style="flex:0 0 40%"></div></div>`;
    cta=`<button class="btn p press" data-act="obNext">다음</button>`;
  }else if(s==='body'){
    body=`<h2>지금 몸 상태를<br>알려주세요</h2><p class="lead">변화를 계산하는 기준이 돼요. 크루에게는 감량률만 보여요</p>
    <div class="fld"><label for="obW">현재 몸무게</label><div class="unitwrap"><input id="obW" class="inp num" inputmode="decimal" placeholder="0.0" value="${esc(ob.w)}"><span class="u">kg</span></div></div>
    <div class="fld"><label for="obH">키</label><div class="unitwrap"><input id="obH" class="inp num" inputmode="decimal" placeholder="0" value="${esc(ob.h)}"><span class="u">cm</span></div></div>
    <div class="fld"><label for="obA">나이</label><div class="unitwrap"><input id="obA" class="inp num" inputmode="numeric" placeholder="0" value="${esc(ob.age||'')}"><span class="u">세</span></div></div>
    <div class="fld"><label for="obG">목표 몸무게</label><div class="unitwrap"><input id="obG" class="inp num" inputmode="decimal" placeholder="0.0" value="${esc(ob.goal)}"><span class="u">kg</span></div></div>
    <div id="obBmi" class="ai" style="margin-top:22px;display:none"></div>`;
    cta=`<button class="btn p press" data-act="obNext" id="obBodyBtn">다음</button>`;
  }else if(s==='install'){
    body=`<h2>홈 화면에<br>가뿐을 추가해요</h2><p class="lead">앱처럼 바로 열고, 샷 데이 알림도 받을 수 있어요</p>${installGuide()}`;
    cta=IS_STANDALONE()?`<button class="btn p press" data-act="obNext">다음</button>`:`<button class="btn g press" data-act="obNext">나중에 할게요</button><button class="btn p press" data-act="obNext">추가했어요</button>`;
  }else if(s==='notify'){
    const ns=notifState();
    body=`<div style="display:grid;place-items:center;margin:10px 0 20px">${ICON('bell',96,'float')}</div><h2>샷 데이를<br>놓치지 않게 알려드릴게요</h2><p class="lead">샷 데이 전날 밤과 당일,<br>식사와 물 시간에 알려드려요</p>
    ${ns==='granted'?`<div class="ai" style="display:flex;gap:12px;align-items:center;margin-bottom:12px">${ICON('check',28)}<span>알림을 허용했어요</span></div>`:ns==='denied'?`<div class="ai" style="margin-bottom:12px;background:var(--redS)">알림이 꺼져 있어요. ${IS_IOS?'설정 → 알림 → 가뿐':'설정 → 애플리케이션 → 가뿐 → 알림'}에서 켤 수 있어요.</div>`:ns==='needinstall'?`<div class="ai" style="margin-bottom:12px">아이폰은 홈 화면에 추가한 가뿐에서만 알림을 받을 수 있어요. 앞 단계에서 먼저 추가해요.</div>`:ns==='unsupported'?`<div class="ai" style="margin-bottom:12px">이 브라우저는 알림을 지원하지 않아요. 앱 안 배너와 캘린더 알람으로 알려드려요.</div>`:''}
    <div class="card">${[['shot','샷 데이 당일'],['pre','샷 데이 전날 밤 9시'],['meal','점심·저녁 기록 알림'],['water','오후 물 마시기 알림'],['weigh','아침 체중 기록 알림']].map(([k,n])=>`<div class="li"><span class="t grow">${n}</span><button class="switch on" data-act="obSw" data-k="${k}" aria-label="${n}"></button></div>`).join('')}</div>`;
    cta=ns==='granted'?`<button class="btn p press" data-act="obNext">다음</button>`:`<button class="btn g press" data-act="obNext">나중에</button><button class="btn p press" data-act="obNotify" ${ns==='needinstall'||ns==='unsupported'?'disabled':''}>알림 허용하기</button>`;
  }else if(s==='done'){
    const c=crewOf(ob.crew);
    body=`<div style="display:grid;place-items:center;margin:30px 0 24px">${ICON('check',130,'check-pop')}</div><h2 style="text-align:center">${c.name}님,<br>준비를 마쳤어요</h2><p class="lead" style="text-align:center">이제 가뿐하게 시작해봐요</p>
    <div class="card"><div class="li"><span class="cap grow">샷 데이</span><b>매주 ${DOW[ob.day]}요일 ${ob.time}</b></div><div class="li"><span class="cap grow">펜 계획</span><b>${ob.stages.map(x=>x.mg+'mg').join(' → ')}</b></div><div class="li"><span class="cap grow">보유 펜</span><b>${sum(ob.stages,x=>x.pens)}펜 · 약 ${r1(sum(ob.stages,x=>x.pens)/4)}개월</b></div>${ob.w?`<div class="li"><span class="cap grow">몸 상태</span><b>${ob.w}kg · ${ob.h}cm · ${ob.age}세</b></div><div class="li"><span class="cap grow">목표</span><b>${ob.goal||'-'}kg</b></div>`:''}</div>`;
    cta=`<button class="btn p press" data-act="obFinish">가뿐 시작하기</button>`;
  }
  a.innerHTML=`<div class="ob">${head}<div class="enter">${body}</div></div><div class="cta">${cta}</div>`;
  animate(a);
  if(s==='body'){const chk=()=>{const w=+ob.w,h=+ob.h,a=+ob.age;$('#obBodyBtn').disabled=!(w>20&&w<400&&h>90&&h<250&&a>=10&&a<120);const bx=$('#obBmi');if(w>20&&h>90){const b=r1(w/((h/100)**2));bx.style.display='';bx.textContent=`BMI ${b} · ${b<18.5?'저체중':b<23?'정상':b<25?'비만 전단계':'비만'} 범위예요${+ob.goal>20?` · 목표까지 ${r1(w-ob.goal)}kg`:''}`}else bx.style.display='none'};['obW','obG','obH','obA'].forEach(id=>$('#'+id).addEventListener('input',e=>{ob[{obW:'w',obG:'goal',obH:'h',obA:'age'}[id]]=e.target.value.replace(/[^\d.]/g,'');chk()}));chk()}
  if(s==='day')$('#obTime').addEventListener('change',e=>{ob.time=e.target.value;renderOb()});
  if(s==='plan'){$('#obLast').addEventListener('change',e=>ob.last=e.target.value);$('#obLastT').addEventListener('change',e=>ob.lastT=e.target.value)}
}
let obSw={shot:true,pre:true,meal:true,water:true,weigh:true};
function finishOb(){
  const m=G.m[ob.crew]&&G.m[ob.crew].onboarded?G.m[ob.crew]:defM(ob.crew);
  Object.assign(m,{onboarded:true,shotDay:ob.day,shotTime:ob.time,stages:ob.stages.map(s=>({id:uid(),mg:s.mg,pens:s.pens})),startWeight:+ob.w||null,goalWeight:+ob.goal||null,height:+ob.h||null,age:+ob.age||null});
  Object.assign(m.settings.n,obSw);
  if(ob.w)m.weights=[{d:today(),kg:+ob.w}];
  if(ob.last)m.shots=[{id:uid(),d:ob.last,tm:ob.lastT||'',mg:ob.stages[0].mg,site:'',pre:true}];
  G.m[ob.crew]=m;G.me=ob.crew;G.intro=true;save();tab='today';render();setTimeout(startTour,700);
}

/* ========== 메인 렌더 ========== */
let tab='today',logSeg='meal',logDate=today(),wRange=30;
const TABS=[['today','홈','M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-4v-6h-6v6H5a1 1 0 0 1-1-1z'],['shot','샷','M14.5 3.5l6 6M17.5 6.5l-9.5 9.5-3 1 1-3L15.5 4.5M8 16l-4.5 4.5M11 9l4 4'],['log','기록','M6 3h9l4 4v14H6zM9 12h7M9 16h5'],['crew','크루','M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm8 0a3 3 0 1 0 0-6M2 21c0-4 3-7 7-7s7 3 7 7M17 14c3 0 5 3 5 6'],['my','마이','M12 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM3 22c0-5 4-8 9-8s9 3 9 8']];
function render(){
  const m=M();document.body.classList.toggle('obm',!(G.me&&m&&m.onboarded));
  if(!G.me||!m||!m.onboarded){if(!G.intro&&ob.step===OBSTEPS[0])ob.step='intro';renderOb();return}
  const a=$('#app');
  const v={today:vToday,shot:vShot,log:vLog,crew:vCrew,my:vMy}[tab]();
  a.innerHTML=`<div class="scr">${v}</div><nav class="tabbar" id="tabbar">${TABS.map(([k,n,d])=>k==='fab'?`<button class="fab" data-act="fab" id="t-fab" aria-label="기록하기"><span><svg width="26" height="26" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14" stroke="#fff" stroke-width="2.8" stroke-linecap="round"/></svg></span></button>`:`<button class="${(tab===k||(k==='today'&&tab==='log'&&false))?'on':''}" data-act="tab" data-t="${k}" id="tab-${k}"><svg width="24" height="24" viewBox="0 0 24 24"><path d="${d}" fill="${tab===k?'currentColor':'none'}" fill-opacity="${tab===k?.15:0}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>${n}</button>`).join('')}</nav>`;
  a.querySelector('.scr').classList.add('enter');
  animate(a);mountCharts(a);
  pages.forEach((p,i)=>renderPage(i));
  const ri=$('#repImg');if(ri)dayCard().then(c=>{ri.src=c.toDataURL('image/jpeg',.85)}).catch(()=>{});
}

/* ----- 투데이 ----- */
function shotHero(m,big){
  const s=shotInfo(m),site=SITES.find(x=>x.k===recSite(m).rec);
  let cls='',v,d,btn;const mg=s.nextMg?`${s.nextMg}mg`:'용량 미설정';
  if(s.st==='done'){cls='done';v='이번 주 샷을<br>맞았어요';d=`다음은 ${fmtD(s.due)} ${shotTimeOn(m,s.due)}이에요`;btn=big?`<button class="btn g press" data-act="logShot" style="margin-top:20px">추가로 기록하기</button>`:''}
  else if(s.st==='today'){v='오늘은 샷 데이예요';d=`${shotTimeOn(m,s.due)} · ${mg} · ${site.n} 추천`;btn=`<button class="btn p press" data-act="logShot" style="margin-top:20px">샷 기록하기</button>`}
  else if(s.st==='late'){cls='late';v=`샷을 ${-s.dd}일<br>놓쳤어요`;d=`${s.lateLeft}일 안에 맞으면\n일정대로 이어갈 수 있어요`;btn=`<button class="btn p press" data-act="logShot" style="margin-top:20px">지금 맞고 기록하기</button>`}
  else{v=`샷 데이까지<br>${s.dd}일 남았어요`;d=`${fmtD(s.due)} ${shotTimeOn(m,s.due)} · ${mg}`;btn=big?`<button class="btn g press" data-act="logShot" style="margin-top:20px">미리 맞았다면 기록하기</button>`:''}
  const pips=s.stagePens?`<div class="pips" style="margin-top:18px">${Array.from({length:Math.min(s.stagePens,16)},(_,i)=>`<i class="${i<s.inStage?'on':''}"></i>`).join('')}</div><div class="cap" style="margin-top:8px;font-size:13px">${s.stageIdx+1}단계 ${m.stages[s.stageIdx].mg}mg · ${s.inStage}/${s.stagePens}펜 맞았어요</div>`:(s.total&&s.remain===0?`<div class="cap" style="margin-top:12px">등록한 펜을 모두 맞았어요. 펜 계획에서 추가해요</div>`:'');
  return `<div class="card shotc" id="t-shot"><div class="row" style="align-items:flex-start"><div class="grow"><div class="k">샷 데이</div><div class="v ${cls}">${v}</div><div class="d">${esc(d).replace(/\n/g,"<br>")}</div></div>${ICON('pen',64)}</div>${pips}${btn}</div>`;
}

function vToday(){
  const m=M(),c=crewOf(m.id),d=day(m),pg=protGoal(m),unread=m.notifs.filter(n=>!n.read).length;
  const hr=new Date().getHours(),greet=hr<11?'좋은 아침이에요':hr<17?'오늘도 가볍게 가봐요':'오늘 하루 수고했어요';
  const w=curW(m),lp=lostPct(m),lost=m.startWeight&&w?r1(m.startWeight-w):0,st=streak(m);
  const others=CREW.filter(x=>x.id!==m.id);
  const row=(act,ic,t,sub,right,extra='')=>`<button class="lr" data-act="${act}" ${extra}><span class="ic">${ICON(ic,36)}</span><span class="tx"><div class="tt">${t}</div><div class="ts">${sub}</div></span><span class="rv">${right}</span>${CHEV}</button>`;
  return `<div class="top"><div class="brand">${LOGO(26)}가뿐</div><button class="iconbtn" data-act="notifs" aria-label="알림"><svg width="24" height="24" viewBox="0 0 24 24"><path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 20a2 2 0 0 0 4 0" stroke="currentColor" stroke-width="2" fill="none" stroke-linejoin="round"/></svg>${unread?`<span class="dot">${unread}</span>`:''}</button></div>
  <div class="hello"><p>${fmtD(today())}${st>1?` · ${st}일 연속 기록`:''}</p><h2>${c.name}님,<br>${greet}</h2></div>
  <div class="sec">${shotHero(m)}</div>
  <div class="sec"><div class="card rows" id="t-quick"><div class="lh"><h3>오늘 기록</h3></div>
    ${row('goLog" data-seg="meal','bowl','식단',d.meals.length?`${d.meals.length}끼 · 단백질 ${d.p}/${pg}g`:'사진 한 장이면 돼요',`${d.kcal.toLocaleString()}<small>/ ${m.settings.kcal.toLocaleString()}kcal</small>`)}
    ${row('goLog" data-seg="move','dumbbell','운동',d.moves.length?`${d.moves.length}개 · ${d.burn}kcal 소모`:'오늘 30분 움직여봐요',`${d.min}분<small>목표 30분</small>`)}
    <div class="lr"><span class="ic">${ICON('drop',36)}</span><span class="tx"><div class="tt">물</div><div class="ts">${d.water}/${m.settings.water}잔 · ${d.water*250}ml</div></span><span class="wpair"><button class="wbtn gr sq" data-act="cupMinus" aria-label="한 잔 빼기">−</button><button class="wbtn" data-act="cupPlus">한 잔 더</button></span></div>
    ${row('goLog" data-seg="weight','scale','체중',lost>0?`시작보다 −${lost}kg (${lp}%)`:'아침 공복에 재봐요',w?`${w}kg`:'기록하기')}
    ${row('goLog" data-seg="signal','face','컨디션',d.sig?(Object.values(d.sig.sym||{}).filter(Boolean).length?`불편한 곳 ${Object.values(d.sig.sym).filter(Boolean).length}개`:'기록했어요'):'몸의 신호를 남겨요',d.sig?['','힘들어요','보통','좋아요'][d.sig.mood||0]||'':'')}
  </div></div>
  <div class="sec"><div class="card"><div class="row"><div class="grow"><div class="k" style="font-size:15px;color:var(--g600)">바디 트렌드</div><div style="font-size:24px;font-weight:700;margin-top:2px">${w?w+'kg':'-'}</div>${lost>0?`<div style="font-size:15px;color:var(--blue);font-weight:600;margin-top:2px">시작보다 ${lost}kg 줄었어요</div>`:''}</div><button class="wbtn" data-act="goLog" data-seg="weight">자세히</button></div><div class="fig" data-chart="spark" style="height:72px;margin-top:12px"></div></div></div>
  ${WEB?'':`<div class="sec"><div class="card rows"><div class="lh"><h3>크루</h3><button class="more" data-act="tab" data-t="crew">전체${CHEV}</button></div>
    ${others.map(o=>{const x=CD[o.id];return `<div class="lr"><span class="ic">${av(o.id,'sm',x&&x.today===today())}</span><span class="tx"><div class="tt">${o.name}</div><div class="ts">${esc(crewLine(o.id))}</div></span><button class="wbtn" data-act="cheer" data-to="${o.id}" data-k="heart">응원</button></div>`}).join('')}</div></div>`}
  ${m.clinic.next&&diff(m.clinic.next,today())>=0&&diff(m.clinic.next,today())<=7?`<div class="sec"><div class="card rows">${row('clinic','clinic','병원 방문',`${fmtD(m.clinic.next)} ${esc(m.clinic.place)}`,diff(m.clinic.next,today())===0?'오늘':`D-${diff(m.clinic.next,today())}`)}</div></div>`:''}
  <div class="sec"><div class="card rows">${row('recap','chart','위클리 리캡','이번 주 기록을 한 장으로 정리했어요','')}${row('shareDay','crew','크루에게 공유','오늘 기록을 이미지로 보내요','')}</div></div>`;
}

/* ----- 샷 탭 ----- */
function vShot(){
  const m=M(),s=shotInfo(m),st=stockByStage(m),{rec,lastUse}=recSite(m);
  const q=seq(m),up=[];let d=s.st==='done'?s.due:s.due;for(let i=0;i<6&&s.used+i<q.length;i++){up.push({d:add(d,i*7),mg:q[s.used+i],n:s.used+i+1})}
  const lowStock=s.remain<=2;
  return `<div class="top"><h1>샷</h1><button class="iconbtn" data-act="editPlan" aria-label="펜 계획 수정">${ICON('gear',26)}</button></div>
  <div class="sec">${shotHero(m,true)}</div>
  <div class="sec"><div class="card"><div class="ch">${ICON('box',30)}<h3>펜 스톡</h3><button class="more" data-act="editPlan">수정${CHEV}</button></div>
    <div class="row" style="align-items:flex-end"><div class="grow"><div class="big num"><span data-count="${s.remain}">${s.remain}</span><span style="font-size:20px">펜 남았어요</span></div><div class="cap" style="margin-top:4px">${s.runout?`${fmtD(s.runout)}까지 맞을 수 있어요`:'펜을 추가해요'}</div></div>${lowStock?'<span class="tag r">재구매 필요</span>':'<span class="tag g">여유 있어요</span>'}</div>
    <div style="margin-top:16px">${st.map((x,i)=>`<div style="margin-top:12px"><div class="row" style="font-size:14px;margin-bottom:6px"><b class="grow">${i+1}단계 ${x.mg}mg</b><span class="cap num">${x.used}/${x.pens}펜 사용</span></div><div class="bar"><i data-w="${x.pens?x.used/x.pens*100:0}%" style="background:${x.left?'var(--blue)':'var(--mute)'}"></i></div></div>`).join('')}</div>
    ${lowStock&&s.remain>0?`<div class="ai" style="margin-top:16px">펜이 ${s.remain}개 남았어요. 다음 처방을 미리 받아두면 끊기지 않고 이어갈 수 있어요.</div>`:''}</div></div>
  <div class="sec"><div class="card"><div class="ch">${ICON('calendar',30)}<h3>다가오는 샷</h3></div>
    ${up.length?up.map((u,i)=>`<div class="li"><div class="ico-bg" style="width:44px;height:44px;font-weight:800;color:${i?'var(--sub)':'var(--blue)'}">${u.n}</div><div class="grow"><div class="t">${fmtD(u.d)}</div><div class="s"><b style="color:var(--blue);font-weight:600">${shotTimeOn(m,u.d)}</b> · ${i===0?(s.dd===0?'오늘':s.dd>0?s.dd+'일 뒤':'지금')+' · ':''}${u.n}번째 펜${(m.timeOv||{})[u.d]?' · 시간 변경':''}</div></div><span class="tag ${i?'n':''}">${u.mg}mg</span><button class="mini" data-act="weekTime" data-d="${u.d}" aria-label="이 주 시간 바꾸기"><svg width="18" height="18" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5" stroke="currentColor" stroke-width="2" fill="none"/><path d="M12 7.5V12l3 2" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/></svg></button></div>`).join(''):`<div class="empty">${ICON('box',56)}남은 펜이 없어요. 펜 계획에서 추가해요</div>`}
    <button class="btn s press" data-act="ics" style="margin-top:12px">휴대폰 캘린더에 샷 데이 넣기</button></div></div>
  <div class="sec"><div class="card rows"><div class="lh"><h3>사이트 로테이션</h3></div>
    <div class="rot"><div class="rot-fig">${bodySVG(rec,lastUse)}</div><div class="rot-tx"><div class="k">다음 추천 부위</div><div class="rv2">${SITES.find(x=>x.k===rec).n}</div><div class="ts">${(()=>{const L=lastShot(m);return L&&L.site?`지난번 ${SITES.find(x=>x.k===L.site)?.n||''}`:'처음이라면 배부터 시작해요'})()}</div><button class="wbtn" data-act="logShot" data-site="${rec}" style="margin-top:12px">이 부위로 기록</button></div></div>
    <div class="rot-grid"><span></span><span class="h">오른쪽</span><span class="h">왼쪽</span>
    ${[['ab','복부'],['th','허벅지'],['ar','팔']].map(([p,n])=>`<span class="rl">${n}</span>${['R','L'].map(sd=>{const k=p+sd,u=lastUse[k];return `<button class="rc ${k===rec?'rec':''}" data-act="logShot" data-site="${k}">${k===rec?'<b>추천</b>':u?`<b>${fmtS(u)}</b>`:'<b class="no">안 씀</b>'}<small>${k===rec?(u?fmtS(u)+' 사용':'아직 안 씀'):u?diff(today(),u)+'일 전':''}</small></button>`}).join('')}`).join('')}</div>
    <p class="cap" style="padding:10px 24px 14px;margin:0">팔은 다른 사람이 놓아줄 때만 써요. 같은 부위는 최소 1주 쉬어요.</p></div></div>
  <div class="sec"><div class="card"><div class="ch">${ICON('check',30)}<h3>샷 히스토리</h3><span class="cap">${realShots(m).length}회</span></div>
    ${[...m.shots].sort((a,b)=>a.d<b.d?1:-1).slice(0,8).map(x=>`<div class="li"><div class="grow"><div class="t">${fmtD(x.d)}${x.tm?' '+esc(x.tm):''}</div><div class="s">${x.pre?'시작 전 기록':(SITES.find(z=>z.k===x.site)?.n||'부위 미기록')}${x.note?' · '+esc(x.note):''}</div></div><span class="r">${x.mg}mg</span><button class="mini" data-act="delShot" data-id="${x.id}" aria-label="삭제">${X}</button></div>`).join('')||`<div class="empty">아직 기록이 없어요</div>`}</div></div>
  <div class="sec"><div class="card" style="padding-top:8px;padding-bottom:4px">
    <details class="acc" style="border:0"><summary>샷을 놓쳤을 때</summary><p>예정일로부터 4일(96시간) 안이라면 생각난 날 바로 맞아요. 4일이 지났다면 그 회차는 건너뛰고 원래 요일에 맞아요. 두 번 맞는 간격은 최소 3일(72시간) 이상이어야 해요.</p></details>
    <details class="acc"><summary>펜 보관법</summary><p>냉장(2~8°C) 보관이 기본이에요. 얼리지 말고, 필요하면 30°C 이하 실온에서 최대 21일까지 둘 수 있어요. 빛을 피해 상자에 넣어둬요.</p></details>
    <details class="acc"><summary>주사 전 체크리스트</summary><ul><li>✓ 손을 씻었어요</li><li>✓ 펜의 용량과 유효기간을 확인했어요</li><li>✓ 지난번과 다른 부위를 골랐어요</li><li>✓ 약이 투명하고 무색인지 봤어요</li></ul></details>
    <details class="acc"><summary>바로 의료진에게 알려야 할 때</summary><p>등으로 뻗치는 심한 복통이 계속되거나, 구토로 물을 못 마시거나, 얼굴·목이 붓고 숨쉬기 힘들면 바로 병원에 연락해요.</p></details></div>
    <p class="note">가뿐은 기록을 돕는 앱이에요. 용량 변경과 증상 판단은 꼭 처방한 의료진과 상의해요.</p></div>`;
}
function bodySVG(rec,lastUse){
  const pos={abR:[44,92],abL:[76,92],thR:[46,150],thL:[74,150],arR:[22,78],arL:[98,78]};
  const dot=k=>{const[x,y]=pos[k],r=k===rec;return `<g data-act="logShot" data-site="${k}" style="cursor:pointer">${r?`<circle cx="${x}" cy="${y}" r="11" fill="#3182f6" opacity=".18"><animate attributeName="r" values="8;13;8" dur="1.8s" repeatCount="indefinite"/></circle>`:''}<circle cx="${x}" cy="${y}" r="${r?7:5.5}" fill="${r?'#3182f6':lastUse[k]?'#8b95a1':'#d1d6db'}" stroke="#fff" stroke-width="2"/></g>`};
  return `<svg viewBox="0 0 120 210" width="100" height="175" aria-label="주사 부위 그림"><circle cx="60" cy="20" r="14" fill="#e5e8eb"/><path d="M40 40h40c8 0 13 5 14 13l9 52c1 5-2 8-6 8-3 0-5-2-6-5l-8-38v34l3 8v66c0 6-4 9-9 9s-8-3-9-8l-8-56-8 56c-1 5-4 8-9 8s-9-3-9-9v-66l3-8V70l-8 38c-1 3-3 5-6 5-4 0-7-3-6-8l9-52c1-8 6-13 14-13z" fill="#e5e8eb"/><text x="4" y="206" font-size="10" fill="#8b95a1">오른쪽</text><text x="116" y="206" font-size="10" fill="#8b95a1" text-anchor="end">왼쪽</text>${Object.keys(pos).map(dot).join('')}</svg>`;
}
/* ----- 기록 탭 (page) ----- */
function vLog(){
  const m=M(),d=day(m,logDate),isT=logDate===today();
  const seg=`<div class="sec"><div class="seg">${[['meal','식단'],['move','운동'],['weight','체중'],['signal','컨디션']].map(([k,n])=>`<button class="${logSeg===k?'on':''}" data-act="seg" data-k="${k}">${n}</button>`).join('')}</div></div>`;
  const nav=(logSeg!=='weight')?`<div class="row" style="justify-content:center;gap:4px;margin:10px 0 0"><button class="iconbtn" data-act="dayNav" data-v="-1" aria-label="이전 날">${BACK}</button><b style="min-width:150px;text-align:center;font-size:17px">${isT?'오늘 · ':''}${fmtD(logDate)}</b><button class="iconbtn" data-act="dayNav" data-v="1" aria-label="다음 날" ${isT?'disabled style="opacity:.25"':''}><span style="transform:scaleX(-1);display:block">${BACK}</span></button></div>`:'';
  const title={meal:'식단 리포트',move:'운동 리포트',weight:'바디 트렌드',signal:'바디 시그널'}[logSeg];
  return `<div class="top"><h1>${title}</h1></div>${seg}${nav}${{meal:segMeal,move:segMove,weight:segWeight,signal:segSignal}[logSeg](m,d)}`;
}

function logPage(){
  const m=M(),d=day(m,logDate),isT=logDate===today();
  const seg=`<div class="sec"><div class="seg">${[['meal','식단'],['move','운동'],['weight','체중'],['signal','컨디션']].map(([k,n])=>`<button class="${logSeg===k?'on':''}" data-act="seg" data-k="${k}">${n}</button>`).join('')}</div></div>`;
  const nav=(logSeg==='meal'||logSeg==='move'||logSeg==='signal')?`<div class="row" style="justify-content:center;gap:4px;margin:14px 0 2px"><button class="iconbtn" data-act="dayNav" data-v="-1" aria-label="이전 날">${BACK}</button><b style="min-width:150px;text-align:center">${isT?'오늘 · ':''}${fmtD(logDate)}</b><button class="iconbtn" data-act="dayNav" data-v="1" aria-label="다음 날" ${isT?'disabled style="opacity:.25"':''}><span style="transform:scaleX(-1);display:block">${BACK}</span></button></div>`:'';
  const title={meal:'퓨얼 리포트',move:'무브 리포트',weight:'바디 트렌드',signal:'바디 시그널'}[logSeg];
  return `<div>${pageTop(title)}${seg}${nav}${{meal:segMeal,move:segMove,weight:segWeight,signal:segSignal}[logSeg](m,d)}</div>`;
}
function segMeal(m,d){
  const pg=protGoal(m),left=m.settings.kcal-d.kcal;
  const insight=d.meals.length===0?'아직 기록이 없어요. 첫 끼를 찍어볼까요?':d.p<pg*.5&&new Date().getHours()>=15?`단백질이 ${pg-d.p}g 부족해요. 저녁엔 달걀이나 두부를 더해봐요.`:left<0?`목표보다 ${-left}kcal 더 먹었어요. 내일 조금 가볍게 가봐요.`:d.p>=pg?'단백질 목표를 채웠어요. 근육을 지키는 데 큰 도움이 돼요.':`목표까지 ${left}kcal 남았어요. 단백질 위주로 채워봐요.`;
  return `<div class="sec"><div class="card"><div class="row">${ring(d.kcal/m.settings.kcal,108,11,left<0?'var(--orange)':'var(--blue)',`<div><div class="cap" style="font-size:12px">${left<0?'초과':'남은'}</div><b class="num" style="font-size:19px">${Math.abs(left).toLocaleString()}</b><div class="cap" style="font-size:11px">kcal</div></div>`)}<div class="grow" style="padding-left:8px">
    ${[['단백질',d.p,pg,'var(--purple)'],['탄수화물',d.c,Math.round(m.settings.kcal*.45/4),'var(--blue)'],['지방',d.f,Math.round(m.settings.kcal*.3/9),'var(--orange)']].map(([n,v,g,c])=>`<div style="margin-bottom:10px"><div class="row" style="font-size:13px;margin-bottom:4px"><span class="grow" style="color:var(--sub);font-weight:600">${n}</span><span class="num cap">${v}/${g}g</span></div><div class="bar" style="height:8px"><i data-w="${Math.min(100,v/g*100)}%" style="background:${c}"></i></div></div>`).join('')}</div></div>
    <div class="ai" style="margin-top:16px" id="mealInsight">${esc(insight)}</div>
    ${WEB?'':`<button class="btn s sm press" data-act="aiDay" style="margin-top:10px;width:100%">AI 코치에게 피드백 받기</button>`}</div></div>
  <div class="sec"><div class="btn2"><button class="btn p press" data-act="mealLens">사진과 함께 기록</button><button class="btn s press" data-act="mealSearch">글로만 기록</button></div></div>
  <div class="sec"><div class="card"><div class="ch">${ICON('egg',28)}<h3>프로틴 퀵 추가</h3></div><div class="pgrid">${PROTEIN_QUICK.map((f,i)=>`<button class="press" data-act="quickProt" data-i="${i}"><b>${f[0]}</b><span>+${f[2]}g</span></button>`).join('')}</div></div></div>
  <div class="sec"><div class="card">${SLOTS.map(sl=>{const ms=d.meals.filter(x=>x.slot===sl);return `<div style="padding:4px 0"><div class="row"><b class="grow">${sl}</b><span class="cap num">${Math.round(sum(ms,x=>x.kcal))}kcal</span></div>${ms.map(x=>`<div class="meal">${x.img?`<img class="thumb" src="${esc(x.img)}" alt="">`:`<div class="thumb">${ICON('bowl',30)}</div>`}<div class="grow"><div style="font-weight:600">${esc(x.name)}</div><div class="cap num">${Math.round(x.kcal)}kcal · 단백질 ${Math.round(x.p)}g</div></div><button class="wbtn" data-act="shareMeal" data-id="${x.id}">공유</button><button class="mini" data-act="delMeal" data-id="${x.id}" aria-label="삭제">${X}</button></div>`).join('')||`<div class="cap" style="padding:8px 0 10px">기록이 없어요</div>`}</div>`}).join('<div class="hr" style="margin:8px 0"></div>')}</div></div>`;
}
function segMove(m,d){
  const ws=weekStart(logDate),wk=Array.from({length:7},(_,i)=>{const dd=add(ws,i);return{d:dd,min:sum(m.moves.filter(x=>x.d===dd),x=>x.min)}});
  const tot=sum(wk,x=>x.min),mx=Math.max(60,...wk.map(x=>x.min)),strN=new Set(m.moves.filter(x=>x.d>=ws&&x.d<=add(ws,6)&&MOVES.find(t=>t.k===x.type)?.str).map(x=>x.d)).size;
  return `<div class="sec"><div class="card"><div class="tri"><div>${ring(d.min/30,76,8,'var(--green)',ICON('fire',32))}<b class="num">${d.min}분</b><span>운동 시간</span></div><div>${ring(d.burn/300,76,8,'var(--orange)',`<b class="num" style="font-size:15px">${d.burn}</b>`)}<b class="num">${d.burn}kcal</b><span>소모 추정</span></div><div>${ring(d.steps/8000,76,8,'var(--blue)',`<b class="num" style="font-size:13px">${d.steps>=1000?r1(d.steps/1000)+'k':d.steps}</b>`)}<b class="num">${d.steps.toLocaleString()}</b><span>걸음</span></div></div></div></div>
  <div class="sec"><div class="card"><div class="ch"><h3>이번 주 <span class="num" style="color:var(--blue)">${tot}분</span></h3><span class="cap">목표 ${m.settings.move}분</span></div><div class="bar"><i data-w="${Math.min(100,tot/m.settings.move*100)}%" style="background:var(--green)"></i></div>
    <div class="wk">${wk.map(x=>`<div><span class="num" style="font-weight:700;color:var(--sub)">${x.min||''}</span><div class="b ${x.d===logDate?'on':''} ${x.min>=30&&x.d!==logDate?'goal':''}" data-h="${Math.max(6,x.min/mx*80)}px" style="height:0"></div><span>${DOW[P(x.d).getDay()]}</span></div>`).join('')}</div>
    <div class="ai" style="margin-top:16px">${strN>=2?`이번 주 근력 운동 ${strN}회, 잘하고 있어요. 감량 중 근육을 지키는 데 가장 좋은 습관이에요.`:`근력 운동을 주 2회 이상 해보세요. 체중이 빠질 때 근육이 같이 빠지는 걸 막아줘요. (이번 주 ${strN}회)`}</div></div></div>
  <div class="sec"><button class="btn p press" data-act="addMove">운동 기록하기</button></div>
  <div class="sec"><div class="card">${d.moves.map(x=>{const t=MOVES.find(z=>z.k===x.type);return `<div class="li"><div class="ico-bg">${ICON(t?.str?'dumbbell':'fire',30)}</div><div class="grow"><div class="t">${esc(t?.n||x.type)}</div><div class="s num">${x.min}분 · ${x.kcal}kcal${x.steps?` · ${x.steps.toLocaleString()}걸음`:''}</div></div><button class="mini" data-act="delMove" data-id="${x.id}" aria-label="삭제">${X}</button></div>`}).join('')||`<div class="empty">${ICON('dumbbell',56)}이날 운동 기록이 없어요</div>`}</div></div>`;
}
function segWeight(m){
  const ws=[...m.weights].sort((a,b)=>a.d<b.d?-1:1),w=curW(m),lost=m.startWeight&&w?r1(m.startWeight-w):0,lp=lostPct(m),b=bmi(m);
  // 추세: 최근 28일 선형회귀
  const rec=ws.filter(x=>x.d>=add(today(),-28));let rate=null,eta=null;
  if(rec.length>=3){const xs=rec.map(x=>diff(x.d,rec[0].d)),ys=rec.map(x=>x.kg),n=xs.length,mx=sum(xs,x=>x)/n,my=sum(ys,x=>x)/n;const s=sum(xs.map((x,i)=>(x-mx)*(ys[i]-my)),x=>x)/Math.max(1e-9,sum(xs,x=>(x-mx)**2));rate=r1(s*7);if(m.goalWeight&&s<0&&w>m.goalWeight)eta=add(today(),Math.round((w-m.goalWeight)/-s))}
  const toGoal=m.goalWeight&&w?r1(w-m.goalWeight):null,goalPct=m.startWeight&&m.goalWeight&&m.startWeight>m.goalWeight?Math.max(0,Math.min(1,(m.startWeight-w)/(m.startWeight-m.goalWeight))):0;
  const wkAvg=[];for(let i=5;i>=0;i--){const s=add(weekStart(),-i*7),e=add(s,6),xs=ws.filter(x=>x.d>=s&&x.d<=e);wkAvg.push({s,v:xs.length?r1(sum(xs,x=>x.kg)/xs.length):null})}
  const vv=wkAvg.filter(x=>x.v).map(x=>x.v),mn=Math.min(...vv,999)-1,mxv=Math.max(...vv,0);
  const waist=[...m.waist].sort((a,b)=>a.d<b.d?-1:1);
  return `<div class="sec"><div class="card"><div class="cap">현재 체중</div><div class="row" style="align-items:baseline;gap:8px"><span class="big num" data-scrub>${w?w+'kg':'-'}</span><span class="cap">최근 기록</span></div>
    <div style="margin-top:6px">${lost>0?`<span class="tag">시작보다 −${lost}kg (${lp}%)</span>`:`<span class="tag n">시작 ${m.startWeight||'-'}kg</span>`} ${rate!=null?`<span class="tag ${rate<=0?'g':'o'}">주 ${rate>0?'+':''}${rate}kg</span>`:''}</div>
    <div class="fig" data-chart="weight" data-range="${wRange}" style="height:220px"></div>
    <div class="seg" style="margin-top:10px">${[[14,'2주'],[30,'1개월'],[90,'3개월'],[0,'전체']].map(([v,n])=>`<button class="${wRange===v?'on':''}" data-act="wRange" data-v="${v}">${n}</button>`).join('')}</div></div></div>
  <div class="sec"><button class="btn p press" data-act="addWeight">오늘 체중 기록하기</button></div>
  <div class="sec"><div class="card"><div class="ch">${ICON('target',30)}<h3>목표까지</h3><button class="more" data-act="editGoal">수정${CHEV}</button></div>
    ${m.goalWeight?`<div class="row" style="align-items:flex-end"><div class="grow"><div class="big num">${toGoal>0?toGoal+'kg':'달성!'}</div><div class="cap">${toGoal>0?`목표 ${m.goalWeight}kg까지 남았어요`:'목표 체중에 도착했어요'}</div></div><b class="num" style="color:var(--blue);font-size:20px">${Math.round(goalPct*100)}%</b></div><div class="bar" style="margin-top:12px;height:12px"><i data-w="${goalPct*100}%"></i></div>
    <div class="ai" style="margin-top:14px">${eta?`지금 속도라면 ${fmtD(eta)}쯤 목표에 닿아요.`:rate!=null&&rate>=0?'최근 4주는 체중이 유지되고 있어요. 단백질과 운동량을 점검해봐요.':'체중을 3번 이상 기록하면 도달 예상일을 알려드려요.'}</div>`:`<div class="empty">목표 체중을 정하면 진행률을 보여드려요</div>`}</div></div>
  <div class="sec"><div class="card"><div class="ch"><h3>주간 평균</h3><span class="cap">최근 6주</span></div><div class="wk" style="height:140px">${wkAvg.map((x,i)=>`<div><span class="num" style="font-size:11px;font-weight:700;color:var(--sub)">${x.v??''}</span><div class="b ${i===5?'on':''}" data-h="${x.v?Math.max(8,(x.v-mn)/Math.max(1,mxv-mn)*80+8):4}px" style="height:0"></div><span>${fmtS(x.s)}</span></div>`).join('')}</div></div></div>
  <div class="sec"><div class="card"><div class="tri"><div><span>BMI</span><b class="num" style="font-size:22px">${b??'-'}</b><span class="tag ${b<23?'g':b<25?'o':'r'}">${b?b<18.5?'저체중':b<23?'정상':b<25?'비만 전단계':'비만':'키 입력 필요'}</span></div><div><span>시작</span><b class="num" style="font-size:22px">${m.startWeight??'-'}</b><span>kg</span></div><div><span>목표</span><b class="num" style="font-size:22px">${m.goalWeight??'-'}</b><span>kg</span></div></div></div></div>
  <div class="sec"><div class="card"><div class="ch">${ICON('trend',28)}<h3>허리둘레</h3><button class="more" data-act="addWaist">기록${CHEV}</button></div>
    ${waist.length?`<div class="row" style="align-items:baseline;gap:8px"><span class="mid num" data-scrub>${waist[waist.length-1].cm}cm</span><span class="cap">최근 기록</span></div>${waist.length>1?`<span class="tag" style="margin-top:4px">처음보다 ${r1(waist[waist.length-1].cm-waist[0].cm)}cm</span>`:''}<div class="fig" data-chart="waist" style="height:150px"></div>`:`<p class="cap" style="margin:0">체중이 그대로여도 허리가 줄면 지방이 빠지고 있는 거예요. 2주에 한 번 재봐요.</p>`}</div></div>
  <div class="sec"><div class="card"><div class="ch"><h3>기록</h3><span class="cap">${ws.length}개</span></div>${[...ws].reverse().slice(0,12).map((x,i,a)=>{const prev=a[i+1];const dv=prev?r1(x.kg-prev.kg):0;return `<div class="li"><div class="grow"><div class="t">${fmtD(x.d)}</div></div><span class="r num">${x.kg}kg ${prev?`<span class="cap" style="color:${dv<=0?'var(--blue)':'var(--red)'}">${dv>0?'+':''}${dv}</span>`:''}</span><button class="mini" data-act="delWeight" data-d="${x.d}" aria-label="삭제">${X}</button></div>`}).join('')||'<div class="empty">아직 기록이 없어요</div>'}</div></div>`;
}
function segSignal(m,d){
  const sig=m.signals[logDate]||{mood:0,sym:{}};
  // 샷 후 경과일별 증상 빈도
  const byDay=Array(7).fill(0);const shotsD=m.shots.map(s=>s.d).sort();
  Object.entries(m.signals).forEach(([dd,v])=>{const n=Object.values(v.sym||{}).filter(Boolean).length;if(!n)return;const prev=shotsD.filter(s=>s<=dd).pop();if(prev){const k=diff(dd,prev);if(k<7)byDay[k]+=n}});
  const mx=Math.max(1,...byDay),peak=byDay.indexOf(Math.max(...byDay));
  const active=SYMS.filter(s=>sig.sym?.[s.k]);
  return `<div class="sec"><div class="card"><div class="ch"><h3>오늘 기분</h3></div><div class="chips">${[[3,'좋아요'],[2,'보통이에요'],[1,'힘들어요']].map(([v,n])=>`<button class="chip press ${sig.mood===v?'on':''}" data-act="mood" data-v="${v}">${n}</button>`).join('')}</div></div></div>
  <div class="sec"><div class="card"><div class="ch"><h3>몸의 신호</h3><span class="cap">누를수록 강해져요</span></div><div class="sym">${SYMS.map(s=>{const l=sig.sym?.[s.k]||0;return `<button class="press l${l}" data-act="sym" data-k="${s.k}">${s.n}<i>${['없음','약','중','강'][l]}</i></button>`}).join('')}</div>
    ${active.length?`<div class="ai" style="margin-top:14px">${active.map(s=>`· ${s.n}: ${s.tip}`).join('\n')}</div>`:''}
    ${active.some(s=>sig.sym[s.k]===3)?`<div class="ai" style="margin-top:8px;background:var(--redS)">증상이 심하거나 오래가면 처방한 의료진에게 꼭 알려요.</div>`:''}</div></div>
  <div class="sec"><div class="card"><div class="ch"><h3>샷 이후 패턴</h3></div><p class="cap" style="margin:-6px 0 6px">샷 맞은 날을 0일로 증상이 몰리는 날을 보여줘요</p>
    <div class="wk" style="height:110px">${byDay.map((v,i)=>`<div><span class="num" style="font-weight:700;color:var(--sub)">${v||''}</span><div class="b ${v===mx&&v>0?'on':''}" data-h="${Math.max(4,v/mx*70)}px" style="height:0"></div><span>D+${i}</span></div>`).join('')}</div>
    ${Math.max(...byDay)>0?`<div class="ai" style="margin-top:14px">샷 후 ${peak}일째에 불편함이 가장 많아요. 그날은 식사를 조금 가볍게 준비해봐요.</div>`:''}</div></div>
  <div class="sec"><div class="card"><label class="cap" for="sigNote">메모</label><textarea id="sigNote" class="box" rows="3" placeholder="오늘 몸 상태를 자유롭게 적어요" style="margin-top:8px;resize:none">${esc(sig.note||'')}</textarea></div></div>`;
}

/* ----- 크루 ----- */
let CD={};// crew data from db
function crewLine(id){const x=CD[id];if(!x)return '아직 접속 기록이 없어요';if(x.today!==today())return `마지막 활동 ${x.lastActive?relTime(x.lastActive):'-'}`;const p=[];if(x.shotToday)p.push('샷 완료');if(x.meals)p.push(`식단 ${x.meals}회`);if(x.min)p.push(`운동 ${x.min}분`);if(x.water)p.push(`물 ${x.water}잔`);return p.join(' · ')||'오늘 접속했어요'}
function relTime(ts){const s=(Date.now()-ts)/1000;if(s<60)return '방금';if(s<3600)return Math.floor(s/60)+'분 전';if(s<86400)return Math.floor(s/3600)+'시간 전';return Math.floor(s/86400)+'일 전'}
function summary(m){const d=day(m),s=shotInfo(m);return{name:crewOf(m.id).name,today:today(),lastActive:Date.now(),meals:d.meals.length,kcal:d.kcal,p:d.p,min:d.min,water:d.water,waterGoal:m.settings.water,weighed:!!d.w,shotToday:m.shots.some(x=>x.d===today()&&!x.pre),shotSt:s.st,nextDue:s.due,mg:s.nextMg,lostPct:lostPct(m),lostKg:m.settings.shareKg&&m.startWeight&&curW(m)?r1(m.startWeight-curW(m)):null,streak:streak(m),weekPts:weekPts(m),weekStart:weekStart(),weekMove:weekMove(m),status:m.status||''}}
function vCrewWeb(){const m=M(),x=day(m);
  return `<div class="top"><h1>크루</h1></div>
  <div class="sec"><div class="card"><div class="k" style="font-size:15px;color:var(--g600)">오늘의 리포트</div><div style="font-size:22px;font-weight:700;margin-top:2px">크루에게 오늘을<br>공유해요</div>
    <img id="repImg" alt="오늘 리포트 미리보기" class="repimg"><div class="btn2" style="margin-top:16px"><button class="btn p press" data-act="shareDay">오늘 리포트 공유</button></div></div></div>
  <div class="sec"><div class="card rows"><div class="lh"><h3>오늘 먹은 음식</h3></div>${x.meals.length?x.meals.map(z=>`<div class="lr">${z.img?`<img class="thumb" src="${esc(z.img)}" alt="" style="width:48px;height:48px;border-radius:12px">`:`<span class="ic">${ICON('bowl',36)}</span>`}<span class="tx"><div class="tt">${esc(z.name)}</div><div class="ts">${z.slot} · ${Math.round(z.kcal)}kcal</div></span><button class="wbtn" data-act="shareMeal" data-id="${z.id}">공유</button></div>`).join(''):`<button class="lr" data-act="mealLens"><span class="ic">${ICON('camera',36)}</span><span class="tx"><div class="tt">아직 기록이 없어요</div><div class="ts">사진을 찍고 먹은 음식을 적어요</div></span>${CHEV}</button>`}</div></div>
  <div class="sec"><div class="card rows"><div class="lh"><h3>우리 크루</h3></div>${CREW.map(c=>`<div class="lr"><span class="ic">${av(c.id,'sm')}</span><span class="tx"><div class="tt">${c.name}${c.id===m.id?' <span class="tag">나</span>':''}</div><div class="ts">${c.id===m.id?'오늘 기록을 공유해요':'단톡방에서 공유를 받아요'}</div></span></div>`).join('')}</div></div>
  <p class="note">공유하기를 누르면 카카오톡 같은 앱을 골라 크루 단톡방으로 바로 보낼 수 있어요.</p>`}
function vCrew(){if(WEB)return vCrewWeb();
  const m=M();CD[m.id]=summary(m);
  const ws=weekStart(),list=CREW.map(c=>({...c,x:CD[c.id]})),teamMove=sum(list,c=>c.x&&c.x.weekStart===ws?c.x.weekMove:0),goal=450;
  const rank=[...list].sort((a,b)=>((b.x?.weekStart===ws?b.x.weekPts:0)-(a.x?.weekStart===ws?a.x.weekPts:0)));
  return `<div class="top"><h1>크루 펄스</h1><button class="wbtn" data-act="shareDay" style="margin-right:8px">오늘 공유</button></div>
  <div class="sec"><div class="card"><div class="row">${ICON('trophy',56,'float')}<div class="grow"><div class="cap">이번 주 크루 미션</div><b style="font-size:18px">함께 운동 ${goal}분 채우기</b></div></div>
    <div class="row" style="margin-top:14px;font-size:14px"><b class="num grow" style="color:var(--blue);font-size:20px">${teamMove}분</b><span class="cap">${Math.min(100,Math.round(teamMove/goal*100))}%</span></div><div class="bar" style="height:12px;margin-top:6px"><i data-w="${Math.min(100,teamMove/goal*100)}%" style="background:var(--blue)"></i></div>
    <div class="row" style="margin-top:12px;gap:6px">${list.map(c=>`<span class="tag n">${c.name} ${c.x?.weekStart===ws?c.x.weekMove:0}분</span>`).join('')}</div></div></div>
  ${list.map(c=>{const x=c.x,me=c.id===m.id,on=x&&x.today===today();return `<div class="sec"><div class="card"><div class="row">${av(c.id,'',on)}<div class="grow"><b style="font-size:17px">${c.name}${me?' <span class="tag">나</span>':''}</b><div class="cap">${esc(x?.status||crewLine(c.id))}</div></div>${x&&x.streak>1?`<span class="tag o">${ICON('fire',14)}${x.streak}일</span>`:''}</div>
    ${x?`<div class="tri" style="margin-top:14px;background:var(--card2);border-radius:16px;padding:12px 4px"><div><span>감량률</span><b class="num" style="color:var(--blue)">${x.lostPct>0?'−'+x.lostPct+'%':'-'}</b>${x.lostKg?`<span>−${x.lostKg}kg</span>`:''}</div><div><span>샷</span><b>${x.shotToday?'오늘 완료':x.shotSt==='done'?'완료':x.shotSt==='today'?'오늘 예정':x.shotSt==='late'?'놓침':x.nextDue?(()=>{const d=P(x.nextDue);return `${d.getMonth()+1}월 ${d.getDate()}일`})():'-'}</b>${x.mg?`<span>${x.mg}mg</span>`:''}</div><div><span>오늘</span><b class="num">${on?x.meals:0}끼 · ${on?x.min:0}분</b><span>물 ${on?x.water:0}잔</span></div></div>`:`<div class="empty" style="padding:14px 0 0">아직 가뿐에 들어오지 않았어요</div>`}
    ${me?`<button class="btn g sm press" data-act="editStatus" style="margin-top:12px;width:100%">상태 메시지 ${m.status?'바꾸기':'남기기'}</button>`:`<div class="row" style="margin-top:12px"><span class="cap grow">응원 보내기</span><div class="cheer">${['heart','fire','trophy','sparkle'].map(k=>`<button class="press" data-act="cheer" data-to="${c.id}" data-k="${k}" aria-label="응원">${ICON(k,28)}</button>`).join('')}</div></div>`}</div></div>`}).join('')}
  <div class="sec"><div class="card"><div class="ch">${ICON('medal',30)}<h3>주간 랭킹</h3><span class="cap">기록할수록 점수가 올라요</span></div>
    ${rank.map((c,i)=>`<div class="lb"><span class="rk">${i+1}</span>${av(c.id,'sm')}<b class="grow">${c.name}</b><b class="num">${c.x?.weekStart===ws?c.x.weekPts:0}점</b></div>`).join('')}
    <p class="cap" style="margin:10px 0 0">식단 2끼 10점 · 운동 30분 10점 · 물 목표 5점 · 체중 5점 · 컨디션 3점 · 주간 샷 30점</p></div></div>
  ${dbState!=='on'?`<p class="note">${dbState==='off'?'크루 동기화는 claude.ai에 로그인한 상태에서 공유받은 링크로 열면 켜져요. 지금은 내 기록만 보여요.':'크루 정보를 불러오고 있어요'}</p>`:''}`;
}

/* ----- 마이 ----- */
function vMy(){
  const m=M(),c=crewOf(m.id),s=m.settings,unread=m.notifs.filter(n=>!n.read).length;
  const bd=badges(m);
  return `<div class="top"><h1>마이</h1></div>
  <div class="sec"><div class="card row">${av(m.id,'lg')}<div class="grow"><b style="font-size:20px">${c.name}</b><div class="cap">매주 ${DOW[m.shotDay]}요일 ${m.shotTime} · ${shotInfo(m).nextMg||'-'}mg${m.age?` · ${m.age}세`:''}${m.height?` · ${m.height}cm`:''}</div></div></div></div>
  <div class="sec"><button class="card press row" data-act="recap" style="width:100%;text-align:left">${ICON('chart',44)}<div class="grow"><b>위클리 리캡</b><div class="cap">이번 주와 지난주를 비교해요</div></div>${CHEV}</button></div>
  <div class="sec"><div class="card"><div class="ch">${ICON('medal',30)}<h3>마일스톤</h3><span class="cap">${bd.filter(b=>b.on).length}/${bd.length}</span></div><div class="badges">${bd.map(b=>`<div class="${b.on?'':'off'}">${ICON(b.ic,48)}${b.n}</div>`).join('')}</div></div></div>
  <div class="sec"><div class="card" style="padding-top:8px;padding-bottom:8px">
    ${[...(WEB?[['installSheet','sparkle','홈 화면에 추가',IS_STANDALONE()?'추가함':'']]:[]),['notifs','bell','알림함',unread?unread+'개 안 읽음':''],['editPlan','pen','샷 데이와 펜 계획',`${DOW[m.shotDay]}요일`],['editGoal','target','목표 설정',`${s.kcal}kcal · 물 ${s.water}잔`],['clinic','clinic','병원 일정',m.clinic.next?fmtS(m.clinic.next):''],['notifSet','bell','알림 설정',''],['privacy','lock','크루 공개 범위',s.shareKg?'kg까지':'감량률만']].map(([a,ic,n,r])=>`<button class="li press" data-act="${a}"><div class="ico-bg">${ICON(ic,30)}</div><span class="t grow">${n}</span><span class="cap">${esc(r)}</span>${CHEV}</button>`).join('')}</div></div>
  <div class="sec"><div class="card" style="padding-top:8px;padding-bottom:8px">
    ${[['replayTour','sparkle','가이드 다시 보기'],['backup','shield','기록 백업·불러오기'],['switchCrew','crew','다른 크루원으로 바꾸기']].map(([a,ic,n])=>`<button class="li press" data-act="${a}"><div class="ico-bg">${ICON(ic,30)}</div><span class="t grow">${n}</span>${CHEV}</button>`).join('')}</div></div>
  <p class="note">가뿐은 마운자로(터제파타이드) 사용을 기록하고 습관을 돕는 앱이에요. 진단이나 처방을 대신하지 않아요. 용량과 증상은 처방한 의료진과 상의해요.<br><br>가뿐 v1.0 · ${dbState==='on'?'크루 동기화 켜짐':'이 기기에 저장 중'}</p>`;
}
function badges(m){const rs=realShots(m).length,st=streak(m),lp=lostPct(m),mv=sum(m.moves,x=>x.min),hydro=Object.values(m.water).filter(v=>v>=m.settings.water).length;return[{ic:'pen',n:'첫 샷',on:rs>=1},{ic:'calendar',n:'한 달 완주',on:rs>=4},{ic:'camera',n:'첫 사진 기록',on:m.meals.some(x=>x.img)},{ic:'fire',n:'7일 연속',on:st>=7},{ic:'trend',n:'−3%',on:lp>=3},{ic:'target',n:'−5%',on:lp>=5},{ic:'trophy',n:'−10%',on:lp>=10},{ic:'dumbbell',n:'운동 1000분',on:mv>=1000},{ic:'drop',n:'물 7일',on:hydro>=7},{ic:'heart',n:'공유 10번',on:m.cheersSent>=10},{ic:'egg',n:'단백질 달성',on:Object.keys(groupBy(m.meals)).some(d=>day(m,d).p>=protGoal(m))},{ic:'face',n:'컨디션 7회',on:Object.keys(m.signals).length>=7}]}
const groupBy=a=>a.reduce((o,x)=>(o[x.d]=1,o),{});

/* ========== 시트들 ========== */
function sheetShot(site){
  const m=M(),s=shotInfo(m),{rec}=recSite(m);let sel=site||rec,mg=s.nextMg||2.5,d=today(),tm=pad(new Date().getHours())+':'+pad(new Date().getMinutes());
  const draw=()=>`<h3>샷 기록하기</h3><p class="sub">맞은 날과 부위를 남겨요</p>
    <div class="fld"><label for="shD">맞은 날과 시간</label><div class="row" style="gap:8px"><input id="shD" class="box" type="date" value="${d}" max="${today()}"><input id="shT" class="box" type="time" value="${tm}" style="flex:0 0 38%"></div></div>
    <div class="fld"><label>용량</label><div class="mg">${DOSES.map(x=>`<button class="${x===mg?'on':''}" data-v="${x}" data-k="mg">${x}mg</button>`).join('')}</div></div>
    <div class="fld"><label>부위 ${sel===rec?'<span class="tag g">추천</span>':''}</label><div class="sites">${SITES.map(x=>`<button class="${x.k===sel?'on':''} ${x.k===rec?'rec':''}" data-v="${x.k}" data-k="site">${x.n}</button>`).join('')}</div></div>
    <div class="fld"><label for="shN">메모</label><input id="shN" class="box" placeholder="예: 저녁 식후에 맞았어요"></div>
    <div class="acts"><button class="btn g press" data-act="closeSheet">닫기</button><button class="btn p press" id="shSave">기록하기</button></div>`;
  openSheet(draw(),function bind(el){
    el.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const keep={d:$('#shD').value,n:$('#shN').value};tm=$('#shT').value;if(b.dataset.k==='mg')mg=+b.dataset.v;else sel=b.dataset.v;d=keep.d;el.innerHTML=SNAV()+draw();$('#shN').value=keep.n;bind(el)});
    $('#shD').onchange=e=>d=e.target.value;$('#shT').onchange=e=>tm=e.target.value;
    $('#shSave').onclick=()=>{m.shots.push({id:uid(),d:$('#shD').value||today(),tm:$('#shT').value,mg,site:sel,note:$('#shN').value.trim()});save();haptic();
      el.innerHTML=`<div style="display:grid;place-items:center;padding:30px 0 10px">${ICON('check',120,'check-pop')}<h3 style="margin-top:18px">샷 기록을 마쳤어요</h3><p class="sub" style="text-align:center">${mg}mg · ${SITES.find(x=>x.k===sel).n} · ${esc($('#shT').value)}<br>다음 샷 데이는 ${fmtD(shotInfo(m).due)}이에요</p></div><div class="acts"><button class="btn p press" data-act="closeSheet">확인</button></div>`;render();
      if(shotInfo(m).remain<=2&&shotInfo(m).remain>0)setTimeout(()=>notify('펜 재고',`펜이 ${shotInfo(m).remain}개 남았어요.`,'box'),900)};
  });
}
function sheetWeight(){
  const m=M();let v=curW(m)||60;
  openSheet(`<h3>오늘 체중</h3><p class="sub">같은 시간, 아침 공복에 재면 정확해요</p>
    <div style="display:flex;align-items:center;justify-content:center;gap:16px;margin:26px 0 10px"><button class="mini press" style="width:52px;height:52px;font-size:24px" data-s="-0.1">−</button><div style="text-align:center"><input id="wv" class="inp num" inputmode="decimal" value="${v}" style="width:150px;text-align:center;font-size:44px;border:0;height:64px"><div class="cap">kg</div></div><button class="mini press" style="width:52px;height:52px;font-size:24px" data-s="0.1">+</button></div>
    <div class="mo" style="grid-template-columns:repeat(4,minmax(0,1fr))">${[-1,-.5,.5,1].map(x=>`<button data-s="${x}">${x>0?'+':''}${x}kg</button>`).join('')}</div>
    <div class="fld"><label for="wd">날짜</label><input id="wd" class="box" type="date" value="${today()}" max="${today()}"></div>
    <div class="acts"><button class="btn g press" data-act="closeSheet">닫기</button><button class="btn p press" id="wSave">기록하기</button></div>`,el=>{
    el.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{const i=$('#wv');i.value=r1((+i.value||0)+ +b.dataset.s);haptic()});
    $('#wSave').onclick=()=>{const kg=r1(+$('#wv').value),d=$('#wd').value||today();if(!(kg>20&&kg<400)){toast('체중을 다시 확인해요','face');return}const prev=curW(m);m.weights=m.weights.filter(x=>x.d!==d);m.weights.push({d,kg});if(!m.startWeight)m.startWeight=kg;save();closeSheet();render();const dv=prev?r1(kg-prev):0;toast(dv<0?`어제보다 ${-dv}kg 가벼워졌어요`:dv>0?`괜찮아요, 흐름이 중요해요`:'체중을 기록했어요','scale');checkMilestone(m)};
  });
}
function sheetMove(){
  const m=M();let type='walk',min=30;
  const draw=()=>{const t=MOVES.find(x=>x.k===type),kcal=Math.round(t.met*(curW(m)||60)*min/60);return `<h3>운동 기록</h3><p class="sub">무엇을 얼마나 했나요?</p>
    <div class="chips" style="margin-top:14px">${MOVES.map(x=>`<button class="chip ${x.k===type?'on':''}" data-t="${x.k}">${x.n}</button>`).join('')}</div>
    <div class="fld"><label>시간</label><div class="pens" style="margin-top:0"><b class="num" style="font-size:24px">${min}분</b><div class="stepper"><button data-m="-10" aria-label="10분 빼기">−</button><b class="num">10분</b><button data-m="10" aria-label="10분 더하기">+</button></div></div><div class="mo">${[20,30,60].map(x=>`<button class="${min===x?'on':''}" data-set="${x}">${x}분</button>`).join('')}</div></div>
    <div class="fld"><label for="mvSteps">걸음 수 (선택)</label><input id="mvSteps" class="box" inputmode="numeric" placeholder="예: 8000"></div>
    <div class="card" style="margin-top:16px;background:var(--card2);box-shadow:none;display:flex;align-items:center;gap:12px">${ICON('fire',36)}<div><b class="num">약 ${kcal}kcal</b><div class="cap">현재 체중 기준 소모 추정이에요</div></div></div>
    <div class="acts"><button class="btn g press" data-act="closeSheet">닫기</button><button class="btn p press" id="mvSave">기록하기</button></div>`};
  openSheet(draw(),function bind(el){
    const steps=()=>$('#mvSteps')?.value||'';
    const re=()=>{const s=steps();el.innerHTML=SNAV()+draw();$('#mvSteps').value=s;bind(el)};
    el.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{type=b.dataset.t;re()});
    el.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{min=Math.max(5,min+ +b.dataset.m);re()});
    el.querySelectorAll('[data-set]').forEach(b=>b.onclick=()=>{min=+b.dataset.set;re()});
    $('#mvSave').onclick=()=>{const t=MOVES.find(x=>x.k===type);m.moves.push({id:uid(),d:tab==='log'?logDate:today(),type,min,kcal:Math.round(t.met*(curW(m)||60)*min/60),steps:+(steps().replace(/\D/g,''))||0});save();closeSheet();render();toast(`${t.n} ${min}분을 기록했어요`,'dumbbell')};
  });
}
function sheetSignal(){logSeg='signal';logDate=today();openLog()}
function sheetFab(){
  openSheet(`<h3>무엇을 기록할까요?</h3><div class="quick" style="margin-top:18px;grid-template-columns:repeat(3,minmax(0,1fr))">
    ${[['mealLens','camera','식단 사진'],['mealSearch','bowl','식단 검색'],['addWeight','scale','체중'],['addMove','dumbbell','운동'],['logShot','pen','샷'],['addSignal','face','컨디션'],['cupPlus','drop','물 한 잔'],['addWaist','trend','허리둘레'],['quickProtSheet','egg','단백질']].map(([a,ic,n])=>`<button class="press" data-act="${a}" style="box-shadow:none;background:var(--card2)">${ICON(ic,44)}${n}</button>`).join('')}</div>`);
}

/* ----- 밀 렌즈 ----- */
let sampleNS=null,dlNS=null;
function pickPhoto(capture){const i=document.createElement('input');i.type='file';i.accept='image/*';if(capture)i.capture='environment';i.onchange=()=>{const f=i.files[0];if(f)analyze(f)};i.click()}
function sheetLens(){
  openSheet(`<h3>식단 기록</h3><p class="sub">사진을 남기고 먹은 음식을 적어요.<br>크루에게 사진과 함께 공유할 수 있어요</p>
    <div style="display:grid;place-items:center;margin:28px 0">${ICON('camera',96,'float')}</div>
    <div class="acts" style="grid-auto-flow:row"><button class="btn p press" id="lensCam">사진 찍기</button><button class="btn s press" id="lensLib">앨범에서 고르기</button><button class="btn g press" data-act="mealSearch">사진 없이 기록하기</button></div>`,el=>{$('#lensCam').onclick=()=>pickPhoto(true);$('#lensLib').onclick=()=>pickPhoto(false)});
}
async function toJpeg(file,max,q){const url=URL.createObjectURL(file);const img=await new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=url});const k=Math.min(1,max/Math.max(img.width,img.height));const c=document.createElement('canvas');c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);const g=c.getContext('2d');if(max<=200){const s=Math.min(img.width,img.height);c.width=c.height=max;g.drawImage(img,(img.width-s)/2,(img.height-s)/2,s,s,0,0,max,max)}else g.drawImage(img,0,0,c.width,c.height);URL.revokeObjectURL(url);const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',q));return{blob,url:c.toDataURL('image/jpeg',q)}}
function autoSlot(){const h=new Date().getHours();return h<10?'아침':h<15?'점심':h<21?'저녁':'간식'}
async function analyze(file){
  let photo,thumb;try{photo=await toJpeg(file,720,.78);thumb=await toJpeg(file,140,.62)}catch(e){toast('사진을 열 수 없어요. 다른 사진으로 해봐요','camera');return}
  closeSheet();setTimeout(()=>mealReview({img:thumb.url,photo:photo.url}),300);
}
function mealReview(o){
  const m=M();const f={name:'',kcal:'',p:'',c:0,fat:0,slot:autoSlot(),memo:''};
  openSheet(`<h3>무엇을 먹었나요?</h3><p class="sub">음식을 적으면 칼로리를 채워드려요.<br>직접 고쳐도 돼요</p>
    ${o.photo?`<img src="${esc(o.photo)}" alt="식단 사진" class="mphoto">`:''}
    <div class="fld"><label for="mN">음식</label><input id="mN" class="inp" style="font-size:22px" placeholder="예: 닭가슴살 샐러드" autocomplete="off"></div>
    <div id="mS" class="chips" style="margin-top:10px"></div>
    <div class="btn2" style="margin-top:4px"><div class="fld"><label for="mK">칼로리</label><div class="unitwrap"><input id="mK" class="inp num" inputmode="numeric" placeholder="0"><span class="u">kcal</span></div></div><div class="fld"><label for="mP">단백질</label><div class="unitwrap"><input id="mP" class="inp num" inputmode="decimal" placeholder="0"><span class="u">g</span></div></div></div>
    <div class="fld"><label>언제 먹었나요?</label><div class="mo" style="grid-template-columns:repeat(4,minmax(0,1fr));margin-top:0">${SLOTS.map(x=>`<button class="${x===f.slot?'on':''}" data-slot="${x}">${x}</button>`).join('')}</div></div>
    <div class="fld"><label for="mM">한 줄 메모 (크루 공유에 함께 보여요)</label><input id="mM" class="box" maxlength="40" placeholder="예: 오늘은 천천히 먹었어요"></div>
    <div class="acts"><button class="btn g press" data-act="closeSheet">닫기</button><button class="btn p press" id="mlSave" disabled>기록하기</button></div>`,el=>{
    const N=$('#mN'),K=$('#mK'),Pp=$('#mP'),btn=$('#mlSave');
    const chk=()=>{btn.disabled=!N.value.trim()};
    N.oninput=()=>{const q=N.value.trim();chk();$('#mS').innerHTML=q?FOODS.filter(x=>x[0].includes(q)||q.includes(x[0].split(' ')[0])).slice(0,6).map(x=>`<button class="chip" data-food="${FOODS.indexOf(x)}">${esc(x[0])} · ${x[1]}kcal</button>`).join(''):'';$('#mS').querySelectorAll('[data-food]').forEach(b=>b.onclick=()=>{const x=FOODS[+b.dataset.food];N.value=x[0];K.value=x[1];Pp.value=x[2];f.c=x[3];f.fat=x[4];$('#mS').innerHTML='';chk();haptic()})};
    el.querySelectorAll('[data-slot]').forEach(b=>b.onclick=()=>{f.slot=b.dataset.slot;el.querySelectorAll('[data-slot]').forEach(z=>z.classList.toggle('on',z===b))});
    btn.onclick=()=>{const meal={id:uid(),d:tab==='log'?logDate:today(),slot:f.slot,name:N.value.trim(),kcal:+K.value||0,p:+Pp.value||0,c:f.c,f:f.fat,img:o.img||'',photo:o.photo||'',memo:$('#mM').value.trim(),src:'manual',ts:Date.now()};
      m.meals.push(meal);save();render();haptic();
      openSheet(`<div style="display:grid;place-items:center;margin-top:20px">${ICON('check',88,'check-pop')}</div><h3 style="text-align:center">${esc(meal.slot)} 식단을 기록했어요</h3><p class="sub" style="text-align:center">${esc(meal.name)} · ${meal.kcal}kcal · 단백질 ${meal.p}g</p>
        ${meal.photo?`<img src="${esc(meal.photo)}" alt="" class="mphoto">`:''}
        <div class="ai" style="margin-top:16px">크루 단톡방에 사진과 함께 보내면 서로 식단을 볼 수 있어요.</div>
        <div class="acts"><button class="btn g press" data-act="closeSheet">닫기</button><button class="btn p press" data-act="shareMeal" data-id="${meal.id}">크루에게 공유</button></div>`)};
    setTimeout(()=>N.focus(),400);
  });
}
function sheetMealSearch(){mealReview({img:'',photo:''})}

/* ----- 크루 공유 (사진 카드 + 공유하기) ----- */
const loadImg=src=>new Promise(ok=>{if(!src)return ok(null);const i=new Image();i.onload=()=>ok(i);i.onerror=()=>ok(null);i.src=src});
function rr(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function cover(g,img,x,y,w,h,r){g.save();rr(g,x,y,w,h,r);g.clip();const s=Math.max(w/img.width,h/img.height),iw=img.width*s,ih=img.height*s;g.drawImage(img,x+(w-iw)/2,y+(h-ih)/2,iw,ih);g.restore()}
const FF='"Spoqa Han Sans Neo",sans-serif';
async function cardBase(h){try{await document.fonts.load(`700 40px ${FF}`);await document.fonts.load(`400 40px ${FF}`)}catch(e){}const c=document.createElement('canvas');c.width=1080;c.height=h;const g=c.getContext('2d');g.fillStyle='#f2f4f6';g.fillRect(0,0,1080,h);g.fillStyle='#ffffff';rr(g,48,48,984,h-96,48);g.fill();return{c,g}}
async function cardHead(g,m,sub){const a=await loadImg(`img/${m.id}.jpg`);if(a){g.save();g.beginPath();g.arc(150,160,52,0,7);g.clip();g.drawImage(a,98,108,104,104);g.restore()}g.fillStyle='#191f28';g.font=`700 44px ${FF}`;g.fillText(crewOf(m.id).name,226,150);g.fillStyle='#6b7684';g.font=`400 32px ${FF}`;g.fillText(sub,226,198)}
async function cardFoot(g,h){const l=await loadImg('icon-192.png');if(l){g.save();rr(g,98,h-170,64,64,16);g.clip();g.drawImage(l,98,h-170,64,64);g.restore()}g.fillStyle='#4e5968';g.font=`700 34px ${FF}`;g.fillText('가뿐',178,h-126);g.fillStyle='#8b95a1';g.font=`400 28px ${FF}`;g.textAlign='right';g.fillText('크루 공유',982,h-126);g.textAlign='left'}
async function mealCard(meal){const m=M(),H=meal.photo||meal.img?1350:900;const{c,g}=await cardBase(H);const d=P(meal.d);await cardHead(g,m,`${d.getMonth()+1}월 ${d.getDate()}일 ${meal.slot}`);let y=260;
  const ph=await loadImg(meal.photo||meal.img);if(ph){cover(g,ph,98,y,884,600,32);y+=650}else y+=20;
  g.fillStyle='#191f28';g.font=`700 60px ${FF}`;g.fillText(meal.name.slice(0,18),98,y+40);y+=110;
  g.fillStyle='#3182f6';g.font=`700 48px ${FF}`;g.fillText(`${Math.round(meal.kcal)}kcal`,98,y);const w=g.measureText(`${Math.round(meal.kcal)}kcal`).width;g.fillStyle='#4e5968';g.font=`500 40px ${FF}`;g.fillText(`  ·  단백질 ${Math.round(meal.p)}g`,98+w,y);y+=70;
  if(meal.memo){g.fillStyle='#4e5968';g.font=`400 36px ${FF}`;g.fillText(meal.memo.slice(0,26),98,y)}
  await cardFoot(g,H);return c}
async function dayCard(d=today()){const m=M(),x=day(m,d),s=shotInfo(m),pg=protGoal(m),pics=x.meals.filter(z=>z.photo||z.img).slice(0,3),H=pics.length?1350:1060;const{c,g}=await cardBase(H);const dd=P(d);await cardHead(g,m,`${dd.getMonth()+1}월 ${dd.getDate()}일 오늘의 기록`);
  const rows=[['식단',`${x.kcal.toLocaleString()}kcal`,`${x.meals.length}끼 · 단백질 ${x.p}/${pg}g`],['운동',`${x.min}분`,x.moves.map(z=>MOVES.find(t=>t.k===z.type)?.n).filter(Boolean).slice(0,2).join(', ')||'오늘은 쉬었어요'],['물',`${x.water}잔`,`목표 ${m.settings.water}잔`],['샷',s.st==='done'?'이번 주 완료':s.st==='today'?'오늘 샷 데이':s.st==='late'?'아직 안 맞음':`D-${s.dd}`,s.nextMg?`${s.nextMg}mg`:''],['감량',lostPct(m)>0?`−${lostPct(m)}%`:'-','시작 대비']];
  let y=300;rows.forEach(([k,v,sub],i)=>{g.fillStyle='#8b95a1';g.font=`500 34px ${FF}`;g.fillText(k,98,y);g.fillStyle='#191f28';g.font=`700 44px ${FF}`;g.fillText(v,260,y);g.fillStyle='#6b7684';g.font=`400 30px ${FF}`;g.textAlign='right';g.fillText(sub.slice(0,20),982,y);g.textAlign='left';if(i<rows.length-1){g.fillStyle='#e5e8eb';g.fillRect(98,y+36,884,2)}y+=100});
  if(pics.length){const w=(884-20*(pics.length-1))/pics.length;for(let i=0;i<pics.length;i++){const im=await loadImg(pics[i].photo||pics[i].img);if(im)cover(g,im,98+i*(w+20),y-10,w,260,24)}}
  await cardFoot(g,H);return c}
async function shareCanvas(c,text,name){const blob=await new Promise(r=>c.toBlob(r,'image/png'));const file=new File([blob],name,{type:'image/png'});
  try{if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],text});return}if(navigator.share){await navigator.share({text});return}}catch(e){if(e&&e.name==='AbortError')return}
  if(dlNS){try{await dlNS.save({filename:name,data:blob});toast('이미지를 저장했어요. 단톡방에 올려요','camera');return}catch(e){}}
  try{await navigator.clipboard.writeText(text);toast('공유 문구를 복사했어요','check')}catch(e){toast('이 화면에서는 공유할 수 없어요','face')}}
async function shareMeal(id){const m=M(),meal=m.meals.find(x=>x.id===id);if(!meal)return;m.cheersSent=(m.cheersSent||0)+1;save(false);toast('공유 이미지를 만들고 있어요','camera');const c=await mealCard(meal);await shareCanvas(c,`[가뿐] ${crewOf(m.id).name} · ${meal.slot} ${meal.name} ${Math.round(meal.kcal)}kcal, 단백질 ${Math.round(meal.p)}g${meal.memo?`\n${meal.memo}`:''}`,`gappun-${meal.d}-${meal.slot}.png`)}
async function shareDay(){const m=M(),x=day(m);m.cheersSent=(m.cheersSent||0)+1;save(false);toast('오늘 리포트를 만들고 있어요','chart');const c=await dayCard();await shareCanvas(c,`[가뿐] ${crewOf(m.id).name}의 오늘 · ${x.kcal}kcal, 운동 ${x.min}분, 물 ${x.water}잔`,`gappun-${today()}.png`)}

/* ----- 기타 시트 ----- */
function sheetPlan(){
  const m=M();ob={...ob,day:m.shotDay,time:m.shotTime,stages:m.stages.map(s=>({...s})),crew:m.id};
  const used=realShots(m).length;
  const draw=()=>`<h3>샷 데이와 펜 계획</h3><p class="sub">지금까지 맞은 ${used}펜은 순서대로 자동 차감돼요</p>
    <div class="fld"><label>샷 데이</label><div class="days">${DOW.map((d,i)=>`<button class="${ob.day===i?'on':''}" data-day="${i}" style="box-shadow:none;background:${ob.day===i?'':'var(--fill)'}">${d}</button>`).join('')}</div></div>
    <div class="fld"><label for="plT">알림 시간</label><input id="plT" type="time" class="box" value="${ob.time}"></div>
    <div class="fld"><label>단계 (위에서부터 맞는 순서)</label>${ob.stages.map((st,i)=>`<div class="stage-row" style="box-shadow:none;background:var(--card2)"><div class="hd"><span class="tag">${i+1}단계</span><b>${st.mg}mg · ${st.pens}펜</b><button class="mini" data-up="${i}" aria-label="위로">▲</button><button class="mini" data-dn="${i}" aria-label="아래로">▼</button>${ob.stages.length>1?`<button class="mini" data-rm="${i}" aria-label="삭제">${X}</button>`:''}</div><div class="mg">${DOSES.map(d=>`<button class="${st.mg===d?'on':''}" data-mg="${i}" data-v="${d}">${d}mg</button>`).join('')}</div><div class="pens"><span>보유한 펜 (1펜 = 1주)</span><div class="stepper"><button data-pn="${i}" data-v="-1" aria-label="펜 빼기">−</button><b class="num">${st.pens}펜</b><button data-pn="${i}" data-v="1" aria-label="펜 더하기">+</button></div></div></div>`).join('')}<button class="btn s sm press" data-add="1" style="width:100%">+ 단계 추가</button></div>
    <div class="acts"><button class="btn g press" data-act="closeSheet">닫기</button><button class="btn p press" id="plSave">저장하기</button></div>`;
  openSheet(draw(),function bind(el){
    const re=()=>{ob.time=$('#plT').value;el.innerHTML=SNAV()+draw();bind(el)};
    el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const S=ob.stages;
      if(b.dataset.day){ob.day=+b.dataset.day;re()}else if(b.dataset.up){const i=+b.dataset.up;if(i>0){[S[i-1],S[i]]=[S[i],S[i-1]];re()}}else if(b.dataset.dn){const i=+b.dataset.dn;if(i<S.length-1){[S[i+1],S[i]]=[S[i],S[i+1]];re()}}else if(b.dataset.rm){S.splice(+b.dataset.rm,1);re()}else if(b.dataset.mg){S[+b.dataset.mg].mg=+b.dataset.v;re()}else if(b.dataset.pn){const s=S[+b.dataset.pn];s.pens=Math.max(0,s.pens+ +b.dataset.v);re()}else if(b.dataset.add){const l=S[S.length-1];S.push({id:uid(),mg:Math.min(15,(l?.mg||0)+2.5),pens:4});re()}
      else if(b.id==='plSave'){m.shotDay=ob.day;m.shotTime=$('#plT').value||'09:00';m.stages=S.map(s=>({id:s.id||uid(),mg:s.mg,pens:s.pens}));save();closeSheet();render();toast('펜 계획을 저장했어요','pen')}};
  });
}
function sheetGoal(){const m=M(),s=m.settings;openSheet(`<h3>목표 설정</h3>
  <div class="fld"><label for="gW">목표 체중 (kg)</label><input id="gW" class="box" inputmode="decimal" value="${m.goalWeight||''}"></div>
  <div class="fld"><label for="gS">시작 체중 (kg)</label><input id="gS" class="box" inputmode="decimal" value="${m.startWeight||''}"></div>
  <div class="fld"><label for="gH">키 (cm)</label><input id="gH" class="box" inputmode="decimal" value="${m.height||''}"></div><div class="fld"><label for="gA">나이</label><input id="gA" class="box" inputmode="numeric" value="${m.age||''}"></div>
  <div class="fld"><label for="gK">하루 칼로리 목표</label><input id="gK" class="box" inputmode="numeric" value="${s.kcal}"></div>
  <div class="fld"><label for="gP">단백질 (체중 1kg당 g)</label><input id="gP" class="box" inputmode="decimal" value="${s.proteinPerKg}"><div class="cap" style="margin-top:4px">지금 기준 하루 ${protGoal(m)}g이에요</div></div>
  <div class="fld"><label for="gWa">물 (잔, 1잔 250ml)</label><input id="gWa" class="box" inputmode="numeric" value="${s.water}"></div>
  <div class="fld"><label for="gM">주간 운동 (분)</label><input id="gM" class="box" inputmode="numeric" value="${s.move}"></div>
  <div class="acts"><button class="btn g press" data-act="closeSheet">닫기</button><button class="btn p press" id="gSave">저장하기</button></div>`,()=>{$('#gSave').onclick=()=>{const n=(id,d)=>{const v=parseFloat($('#'+id).value);return isFinite(v)&&v>0?v:d};m.goalWeight=n('gW',null);m.startWeight=n('gS',m.startWeight);m.height=n('gH',null);m.age=Math.round(n('gA',m.age||0))||null;s.kcal=Math.round(n('gK',1500));s.proteinPerKg=n('gP',1.2);s.water=Math.min(16,Math.round(n('gWa',8)));s.move=Math.round(n('gM',150));save();closeSheet();render();toast('목표를 저장했어요','target')}})}
function sheetWaist(){const m=M();openSheet(`<h3>허리둘레</h3><p class="sub">배꼽 높이에서 숨을 편히 내쉰 뒤 재요</p><div class="fld"><div class="unitwrap"><input id="wc" class="inp num" inputmode="decimal" placeholder="0.0" value="${m.waist.length?m.waist[m.waist.length-1].cm:''}"><span class="u">cm</span></div></div><div class="acts"><button class="btn g press" data-act="closeSheet">닫기</button><button class="btn p press" id="wcS">기록하기</button></div>`,()=>{$('#wcS').onclick=()=>{const v=r1(+$('#wc').value);if(!(v>30&&v<250))return toast('숫자를 다시 확인해요','face');m.waist=m.waist.filter(x=>x.d!==today());m.waist.push({d:today(),cm:v});save();closeSheet();render();toast('허리둘레를 기록했어요','trend')}})}
function sheetClinic(){const m=M(),c=m.clinic;openSheet(`<h3>병원 일정</h3><p class="sub">처방 받는 날 하루 전에 알려드려요</p><div class="fld"><label for="ckD">다음 방문일</label><input id="ckD" type="date" class="box" value="${c.next}"></div><div class="fld"><label for="ckP">병원 이름</label><input id="ckP" class="box" value="${esc(c.place)}" placeholder="예: 가뿐내과"></div><div class="fld"><label for="ckM">물어볼 것</label><textarea id="ckM" class="box" rows="4" style="resize:none" placeholder="예: 다음 단계로 올려도 될지, 변비가 심한 날 대처법">${esc(c.memo)}</textarea></div><button class="btn s sm press" id="ckAuto" style="width:100%;margin-top:10px">최근 컨디션 기록으로 질문 채우기</button><div class="acts"><button class="btn g press" data-act="closeSheet">닫기</button><button class="btn p press" id="ckS">저장하기</button></div>`,()=>{$('#ckAuto').onclick=()=>{const cnt={};Object.entries(m.signals).filter(([d])=>d>=add(today(),-28)).forEach(([,v])=>Object.entries(v.sym||{}).forEach(([k,l])=>{if(l)cnt[k]=(cnt[k]||0)+1}));const top=Object.entries(cnt).sort((a,b)=>b[1]-a[1]).slice(0,3).map(([k,n])=>`${SYMS.find(s=>s.k===k).n} ${n}일`);const s=shotInfo(m);$('#ckM').value=`· 현재 ${s.nextMg}mg, 최근 4주 체중 변화: ${m.startWeight&&curW(m)?r1(curW(m)-m.startWeight)+'kg (시작 대비)':'기록 없음'}\n· 최근 4주 불편했던 증상: ${top.join(', ')||'특별히 없음'}\n· 다음 단계 용량으로 올려도 될까요?`};$('#ckS').onclick=()=>{c.next=$('#ckD').value;c.place=$('#ckP').value.trim();c.memo=$('#ckM').value;save();closeSheet();render();toast('병원 일정을 저장했어요','calendar')}})}
function sheetNotifSet(){const m=M(),n=m.settings.n;const items=[['shot','샷 데이 당일',m.shotTime],['pre','샷 데이 전날','밤 9시'],['meal','점심·저녁 기록','12:30 · 19:00'],['water','물 마시기','오후 3시'],['weigh','아침 체중','오전 8시'],['stock','펜 재고 부족','2개 남았을 때'],['clinic','병원 방문 전날','저녁 8시']];
  const perm=('Notification' in window)?Notification.permission:'unsupported';
  openSheet(`<h3>알림 설정</h3><p class="sub">${perm==='granted'?'휴대폰 알림이 켜져 있어요':'앱을 열어두면 화면 위 배너와 알림함으로 알려드려요'}</p>${items.map(([k,t,s])=>`<div class="li"><div class="grow"><div class="t">${t}</div><div class="s">${s}</div></div><button class="switch ${n[k]?'on':''}" data-k="${k}" aria-label="${t}"></button></div>`).join('')}
  ${perm!=='granted'&&perm!=='unsupported'?'<button class="btn s press" id="nsPerm" style="margin-top:10px">휴대폰 알림 켜기</button>':''}
  <button class="btn s press" data-act="ics" style="margin-top:10px">캘린더에 샷 데이 알람 넣기</button><button class="btn g press" id="nsTest" style="margin-top:8px">알림 미리 보기</button>
  <p class="cap" style="margin-top:12px;line-height:1.6">앱이 완전히 꺼져 있을 때도 확실히 받으려면 캘린더 알람을 함께 써요. 홈 화면에 설치한 버전(PWA)에서는 휴대폰 푸시로도 받아요.</p>`,el=>{el.querySelectorAll('.switch').forEach(b=>b.onclick=()=>{n[b.dataset.k]=!n[b.dataset.k];b.classList.toggle('on');save(false)});const p=$('#nsPerm');if(p)p.onclick=askPerm;$('#nsTest').onclick=()=>{closeSheet();setTimeout(()=>notify('샷 데이',`오늘은 ${shotInfo(m).nextMg}mg 맞는 날이에요.`,'pen',true),400)}})}
function sheetPrivacy(){const m=M();openSheet(`<h3>크루 공개 범위</h3><p class="sub">체중 숫자는 내 기기에만 있어요</p><button class="pick ${!m.settings.shareKg?'on':''}" data-v="0"><div class="grow"><div class="t">감량률만</div><div class="s">예: −4.2%</div></div></button><button class="pick ${m.settings.shareKg?'on':''}" data-v="1"><div class="grow"><div class="t">감량 kg까지</div><div class="s">예: −4.2% · −3.1kg</div></div></button><div class="acts"><button class="btn p press" data-act="closeSheet">확인</button></div>`,el=>el.querySelectorAll('.pick').forEach(b=>b.onclick=()=>{m.settings.shareKg=b.dataset.v==='1';el.querySelectorAll('.pick').forEach(z=>z.classList.toggle('on',z===b));save();render()}))}
function sheetStatus(){const m=M();openSheet(`<h3>상태 메시지</h3><p class="sub">크루에게 보여요</p><div class="chips" style="margin:12px 0">${['오늘 샷 맞았어요','메스꺼워서 쉬는 중','오늘 운동 완료!','단백질 챙기는 중','같이 걸을 사람?'].map(t=>`<button class="chip" data-t="${t}">${t}</button>`).join('')}</div><input id="stI" class="box" maxlength="30" value="${esc(m.status)}" placeholder="30자까지 적을 수 있어요"><div class="acts"><button class="btn g press" data-act="closeSheet">닫기</button><button class="btn p press" id="stS">남기기</button></div>`,el=>{el.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>$('#stI').value=b.dataset.t);$('#stS').onclick=()=>{m.status=$('#stI').value.trim();save();closeSheet();render();toast('상태를 남겼어요','sparkle')}})}
function sheetBackup(){const m=M();const code=JSON.stringify(m);openSheet(`<h3>기록 백업·불러오기</h3><p class="sub">${dbState==='on'?'크루 동기화가 켜져 있어서 다른 기기에서도 자동으로 이어져요. 따로 보관하고 싶을 때 써요':'다른 기기로 옮길 때 백업 코드를 복사해 붙여넣어요'}</p><div class="row" style="gap:8px;margin-top:14px"><button class="btn p press" id="bkC">백업 코드 복사</button>${dlNS?'<button class="btn s press" id="bkD">파일로 저장</button>':''}</div><div class="fld"><label for="bkI">백업 코드 붙여넣기</label><textarea id="bkI" class="box" rows="4" style="resize:none;font-size:13px"></textarea></div><div class="acts"><button class="btn g press" data-act="closeSheet">닫기</button><button class="btn s press" id="bkL">불러오기</button></div>`,()=>{$('#bkC').onclick=async()=>{try{await navigator.clipboard.writeText(code);toast('백업 코드를 복사했어요','shield')}catch(e){$('#bkI').value=code;$('#bkI').select();toast('아래 칸의 코드를 직접 복사해요','shield')}};const d=$('#bkD');if(d)d.onclick=async()=>{try{await dlNS.save({filename:`gappun-${m.id}-${today()}.json`,data:code});toast('파일을 저장했어요','shield')}catch(e){toast('저장을 닫았어요','shield')}};$('#bkL').onclick=()=>{try{const v=JSON.parse($('#bkI').value);if(!v.id||!Array.isArray(v.shots))throw 0;G.m[v.id]=Object.assign(defM(v.id),v);G.me=v.id;save();closeSheet();render();toast('기록을 불러왔어요','shield')}catch(e){toast('코드를 다시 확인해요','face')}}})}
function sheetSwitch(){openSheet(`<h3>다른 크루원으로 바꿀까요?</h3><p class="sub">지금 기록은 그대로 남아요. 같은 기기를 함께 쓸 때 써요</p>${CREW.map(c=>`<button class="pick" data-id="${c.id}" style="margin-top:10px">${av(c.id)}<div class="grow"><div class="t">${c.name}</div><div class="s">${G.m[c.id]?.onboarded?'설정 완료':'처음 시작해요'}</div></div>${G.me===c.id?'<span class="tag">지금</span>':''}</button>`).join('')}<div class="acts"><button class="btn g press" data-act="closeSheet" style="flex:1">닫기</button></div>`,el=>el.querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>{const id=b.dataset.id;closeSheet();while(pages.length)closePage();if(G.m[id]?.onboarded){G.me=id;save(false);tab='today';render();startSync()}else{G.me=null;ob={step:'crew',crew:id,day:null,time:'09:00',stages:[{mg:2.5,pens:4}],last:'',h:'',w:'',goal:''};render()}}))}
function quickProtSheet(){openSheet(`<h3>단백질 퀵 추가</h3><p class="sub">자주 먹는 단백질을 한 번에 더해요</p><div style="margin-top:10px">${PROTEIN_QUICK.map((f,i)=>`<button class="li press" data-act="quickProt" data-i="${i}"><div class="ico-bg">${ICON('egg',30)}</div><div class="grow"><div class="t">${f[0]}</div><div class="s">${f[1]}kcal</div></div><b style="color:var(--purple)">+${f[2]}g</b></button>`).join('')}</div>`)}

/* ----- 페이지: 알림함, 리캡 ----- */
function notifPage(){const m=M();const list=m.notifs.slice(0,50);const unreadIds=new Set(list.filter(n=>!n.read).map(n=>n.id));m.notifs.forEach(n=>n.read=true);save(false);
  const t0=new Date();t0.setHours(0,0,0,0);const tod=list.filter(n=>n.t>=+t0),old=list.filter(n=>n.t<+t0);
  const item=n=>`<div class="nl ${unreadIds.has(n.id)?'new':''}">${ICON(n.ic||'bell',40)}<div class="grow"><div class="nt">${relTime(n.t)}</div><div class="nh">${esc(n.title)}</div><div class="nb">${esc(n.body)}</div></div></div>`;
  return `<div style="background:#fff;min-height:100dvh">${pageTop('알림')}${list.length?`${tod.length?`<div class="grp">오늘</div>${tod.map(item).join('')}`:''}${old.length?`<div class="grp">이전 알림</div>${old.map(item).join('')}`:''}`:`<div class="empty" style="padding-top:120px">${ICON('bell',64)}새 알림이 오면 여기에 모아둘게요</div>`}</div>`}

function recapPage(){
  const m=M(),ws=weekStart(),pw=add(ws,-7);
  const stat=s=>{const days=Array.from({length:7},(_,i)=>add(s,i)).filter(d=>d<=today()),ds=days.map(d=>day(m,d)),logged=ds.filter(x=>x.meals.length);const wsx=m.weights.filter(x=>x.d>=s&&x.d<=add(s,6)).sort((a,b)=>a.d<b.d?-1:1);return{kcal:logged.length?Math.round(sum(logged,x=>x.kcal)/logged.length):0,p:logged.length?Math.round(sum(logged,x=>x.p)/logged.length):0,move:sum(ds,x=>x.min),water:days.length?r1(sum(ds,x=>x.water)/days.length):0,w:wsx.length?wsx[wsx.length-1].kg:null,shot:m.shots.some(x=>!x.pre&&x.d>=s&&x.d<=add(s,6)),pts:weekPts(m,s),sig:ds.filter(x=>x.sig&&Object.values(x.sig.sym||{}).some(Boolean)).length}};
  const a=stat(ws),b=stat(pw);
  const rowc=(n,ic,v,pv,unit,better)=>{const dv=pv!=null&&v!=null?r1(v-pv):null;const good=dv==null||dv===0?null:better==='up'?dv>0:dv<0;return `<div class="li"><div class="ico-bg">${ICON(ic,30)}</div><div class="grow"><div class="t">${n}</div><div class="s">지난주 ${pv??'-'}${unit}</div></div><div class="r num"><b style="font-size:18px">${v??'-'}${unit}</b><div style="font-size:13px;color:${good==null?'var(--mute)':good?'var(--blue)':'var(--red)'}">${dv==null?'':dv>0?'▲ '+dv:dv<0?'▼ '+(-dv):'그대로'}</div></div></div>`};
  return `<div>${pageTop('위클리 리캡')}<div class="hello"><h2>${fmtS(ws)} ~ ${fmtS(add(ws,6))}<br>이번 주 ${a.pts}점이에요</h2><p>${a.shot?'이번 주 샷 완료':'이번 주 샷이 아직이에요'} · ${streak(m)}일 연속 기록</p></div>
  <div class="sec"><div class="card">${rowc('체중','scale',a.w,b.w,'kg','down')}${rowc('평균 칼로리','bowl',a.kcal,b.kcal,'kcal','down')}${rowc('평균 단백질','egg',a.p,b.p,'g','up')}${rowc('운동','dumbbell',a.move,b.move,'분','up')}${rowc('하루 물','drop',a.water,b.water,'잔','up')}${rowc('불편한 날','face',a.sig,b.sig,'일','down')}</div></div>
  ${WEB?'':`<div class="sec"><div class="card"><div class="ch">${ICON('sparkle',28)}<h3>AI 코치 한마디</h3></div><div class="ai" id="recapAI">이번 주 기록을 바탕으로 다음 주에 집중할 한 가지를 알려드려요.</div><button class="btn s sm press" data-act="aiWeek" style="width:100%;margin-top:10px">코칭 받기</button></div></div>`}
  <div class="sec"><button class="btn p press" data-act="shareRecap">크루에게 상태로 공유하기</button></div></div>`;
}

/* ----- AI 코치 ----- */
async function aiAsk(target,prompt){const el=$(target);if(!el)return;if(!sampleNS){el.textContent='AI 코치는 claude.ai에서 열었을 때 쓸 수 있어요.';return}el.textContent='생각하고 있어요…';try{await sampleNS(prompt,{modelTier:'quick',onText:({text})=>{const e=$(target);if(e)e.textContent=text}})}catch(e){el.textContent=e?.code==='rate_limited'?'잠시 뒤에 다시 눌러봐요.':'지금은 코칭을 불러오지 못했어요.'}}
function aiDayPrompt(){const m=M(),d=day(m,logDate);return `너는 마운자로(터제파타이드)로 체중 감량 중인 사람을 돕는 따뜻한 영양 코치야. 토스 앱처럼 짧고 친절한 해요체로, 3문장 이내로 답해. 의학적 처방은 하지 마.
오늘 먹은 것: ${d.meals.map(x=>`${x.slot} ${x.name} ${Math.round(x.kcal)}kcal 단백질${Math.round(x.p)}g`).join(' / ')||'기록 없음'}
합계 ${d.kcal}kcal(목표 ${m.settings.kcal}), 단백질 ${d.p}g(목표 ${protGoal(m)}g), 운동 ${d.min}분, 물 ${d.water}잔.
잘한 점 하나, 남은 식사에서 할 수 있는 구체적인 제안 하나를 말해줘.`}
function aiWeekPrompt(){const m=M(),ws=weekStart();const lines=Array.from({length:7},(_,i)=>add(ws,i)).filter(d=>d<=today()).map(d=>{const x=day(m,d);return `${d}: ${x.kcal}kcal, 단백질${x.p}g, 운동${x.min}분, 물${x.water}잔${x.w?', 체중'+x.w.kg:''}${x.sig?', 증상 '+Object.entries(x.sig.sym||{}).filter(([,l])=>l).map(([k])=>SYMS.find(s=>s.k===k).n).join('/'):''}`});return `너는 마운자로로 감량 중인 사람의 주간 코치야. 해요체로 4문장 이내. 의학적 처방은 하지 마.
이번 주 기록:\n${lines.join('\n')}\n현재 용량 ${shotInfo(m).nextMg}mg, 시작 ${m.startWeight}kg, 현재 ${curW(m)}kg, 목표 ${m.goalWeight}kg.
이번 주를 한 문장으로 칭찬하고, 다음 주에 집중할 한 가지 행동을 구체적으로 제안해줘.`}

/* ========== 알림 엔진 ========== */
let swReg=null;
async function askPerm(){try{if('serviceWorker' in navigator&&!swReg)swReg=await navigator.serviceWorker.register('sw.js').catch(()=>null)}catch(e){}
  try{if(!('Notification' in window))throw 0;const p=await Notification.requestPermission();if(p==='granted'){toast('휴대폰 알림을 켰어요','bell');return true}}catch(e){}
  if(IS_IOS&&!IS_STANDALONE())toast('홈 화면에 추가한 가뿐에서 켤 수 있어요','bell');else if(('Notification' in window)&&Notification.permission==='denied')toast('설정에서 알림을 켜주세요','bell');else toast('이 화면에서는 앱 안 배너로 알려드려요','bell');return false}
function notify(title,body,ic='bell',preview){const m=M();if(!preview){m.notifs.unshift({id:uid(),t:Date.now(),title,body,ic,read:false});m.notifs=m.notifs.slice(0,60);save(false)}banner(title,body,ic);
  try{if('Notification' in window&&Notification.permission==='granted'){if(swReg)swReg.showNotification(title,{body,icon:'icon-192.png',badge:'icon-192.png',tag:title});else new Notification(title,{body,icon:'icon-192.png'})}}catch(e){}
  if(tab==='today')render()}
function tick(){
  const m=M();if(!m||!m.onboarded)return;const n=m.settings.n,now=new Date(),t=today(),hm=pad(now.getHours())+':'+pad(now.getMinutes()),s=shotInfo(m),d=day(m);
  const once=(k,cond,f)=>{if(cond&&!m.fired[k]){m.fired[k]=1;f()}};
  once('shot-'+t,n.shot&&s.st==='today'&&hm>=shotTimeOn(m,s.due),()=>notify('샷 데이',`오늘은 ${s.nextMg}mg 맞는 날이에요.`,'pen'));
  once('pre-'+t,n.pre&&s.st==='wait'&&s.dd===1&&hm>='21:00',()=>notify('샷 데이 전날','내일은 샷 데이예요. 펜을 확인해요.','calendar'));
  once('late-'+t,n.shot&&s.st==='late'&&hm>='10:00',()=>notify('샷 기록',`${s.lateLeft}일 안에 맞으면 일정대로 가요.`,'pen'));
  once('lunch-'+t,n.meal&&hm>='12:30'&&hm<'15:00'&&!d.meals.some(x=>x.slot==='점심'),()=>notify('점심 기록','점심 식단을 사진으로 남겨요.','camera'));
  once('dinner-'+t,n.meal&&hm>='19:00'&&hm<'22:00'&&!d.meals.some(x=>x.slot==='저녁'),()=>notify('저녁 기록','저녁 식단을 사진으로 남겨요.','bowl'));
  once('water-'+t,n.water&&hm>='15:00'&&hm<'20:00'&&d.water<m.settings.water/2,()=>notify('물 마시기',`오늘 물을 ${d.water}잔 마셨어요.`,'drop'));
  once('weigh-'+t,n.weigh&&hm>='08:00'&&hm<'11:00'&&!d.w,()=>notify('체중 기록','아침 체중을 기록할 시간이에요.','scale'));
  once('stock-'+weekStart(),n.stock&&s.remain>0&&s.remain<=2,()=>notify('펜 재고',`펜이 ${s.remain}개 남았어요.`,'box'));
  once('clinic-'+m.clinic.next,n.clinic&&m.clinic.next&&diff(m.clinic.next,t)===1&&hm>='20:00',()=>notify('병원 방문','내일 병원에 가는 날이에요.','calendar'));
  const keys=Object.keys(m.fired);if(keys.length>200)keys.slice(0,100).forEach(k=>delete m.fired[k]);
}

function checkMilestone(m){const lp=lostPct(m);[3,5,10,15].forEach(v=>{if(lp>=v&&!m.fired['ms'+v]){m.fired['ms'+v]=1;save(false);setTimeout(()=>notify('감량 기록',`시작보다 ${v}% 가벼워졌어요.`,'trophy'),700)}})}

/* ICS */
function icsText(){const m=M(),s=shotInfo(m),[hh,mm]=m.shotTime.split(':');const st=s.due.replace(/-/g,'');const cnt=Math.max(1,s.remain||8);
  return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Gappun//KO','CALSCALE:GREGORIAN','BEGIN:VEVENT',`UID:gappun-${m.id}-${Date.now()}@gappun`,`DTSTAMP:${new Date().toISOString().replace(/[-:]/g,'').slice(0,15)}Z`,`DTSTART;TZID=Asia/Seoul:${st}T${hh}${mm}00`,`DURATION:PT15M`,`RRULE:FREQ=WEEKLY;COUNT=${cnt}`,'SUMMARY:가뿐 · 마운자로 샷 데이','DESCRIPTION:가뿐에서 샷 기록을 남겨요. 부위는 지난번과 다르게!','BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:오늘은 샷 데이예요','TRIGGER:PT0M','END:VALARM','BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:내일은 샷 데이예요','TRIGGER:-PT12H','END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n')}
async function exportIcs(){const txt=icsText();if(dlNS){try{await dlNS.save({filename:'gappun-shotday.ics',data:new Blob([txt],{type:'text/calendar'})});toast('파일을 열면 캘린더에 들어가요','calendar');return}catch(e){if(e?.code&&!/cancel|declin|abort/i.test(e.code+''))console.warn(e)}}
  try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:'text/calendar'}));a.download='gappun-shotday.ics';a.click()}catch(e){}toast('캘린더 파일을 만들었어요','calendar')}

/* ========== 튜토리얼 투어 ========== */
const TOUR=[['#t-shot','샷 데이 카드','매주 맞을 날과 용량, 추천 부위를 알려줘요. 맞고 나면 여기서 바로 기록해요'],['#t-quick','오늘 기록','식단, 운동, 물, 체중, 컨디션을 한곳에서 보고 바로 기록해요'],['#tab-log','기록 탭','사진과 함께 식단을 적고 리포트와 그래프를 확인해요'],['#tab-crew','크루 펄스','재도, 경순, 강민의 오늘을 보고 응원을 보내요']];
function startTour(i=0){if(tab!=='today'){tab='today';render()}const old=$('.tour');if(old)old.remove();if(i>=TOUR.length){M().tour=true;save(false);return}
  const[sel,t,p]=TOUR[i],el=$(sel);if(!el)return startTour(i+1);el.scrollIntoView({block:'center',behavior:'instant'});
  setTimeout(()=>{const r=el.getBoundingClientRect(),pad=8;const w=document.createElement('div');w.className='tour';const below=r.bottom<innerHeight*.55;
    w.innerHTML=`<div class="hole" style="left:${r.left-pad}px;top:${r.top-pad}px;width:${r.width+pad*2}px;height:${r.height+pad*2}px"></div><div class="tip" style="top:${below?r.bottom+18:Math.max(16,r.top-190)}px"><div class="cap" style="color:var(--blue);font-weight:700">${i+1} / ${TOUR.length}</div><h4>${t}</h4><p>${p}</p><div class="row" style="margin-top:16px;gap:8px"><button class="btn g sm press" data-tour="end">건너뛰기</button><span class="grow"></span><button class="btn p sm press" data-tour="next">${i===TOUR.length-1?'시작하기':'다음'}</button></div></div>`;
    document.body.appendChild(w);w.querySelector('[data-tour=next]').onclick=()=>{w.remove();startTour(i+1)};w.querySelector('[data-tour=end]').onclick=()=>{w.remove();M().tour=true;save(false)}},250)}

/* ========== 액션 ========== */
function openLog(){while(pages.length){const p=pages.pop();p.el.remove()}tab='log';scrollTo(0,0);render()}
function redrawLog(){document.querySelectorAll('[data-chart]').forEach(c=>{charts.get(c)?.disconnect();charts.delete(c)});render()}
const ACT={
  obSkipIntro(){G.intro=true;ob.step=OBSTEPS[0];renderOb()},
  osTab(b){osTab=b.dataset.v;b.closest('.sheet')?ACT.installSheet():renderOb()},
  async doInstall(){if(!installEvt)return;installEvt.prompt();const r=await installEvt.userChoice.catch(()=>({}));installEvt=null;if(r.outcome==='accepted'){ob.installed=true;toast('홈 화면에 추가했어요','check')}$('#sheet.on')?ACT.installSheet():renderOb()},
  installSheet(){openSheet(`<h3>홈 화면에 추가</h3><p class="sub">앱처럼 바로 열고 알림을 받아요</p>${installGuide()}<div class="acts"><button class="btn p press" data-act="closeSheet">확인</button></div>`)},
  obNextSlide(){const sl=$('#slides'),i=Math.round(sl.scrollLeft/sl.clientWidth);if(i>=SLIDES.length-1){G.intro=true;ob.step=OBSTEPS[0];renderOb()}else sl.scrollTo({left:(i+1)*sl.clientWidth,behavior:'smooth'})},
  obBack(){const i=OBSTEPS.indexOf(ob.step);ob.step=i>0?OBSTEPS[i-1]:'intro';renderOb()},
  async obCrew(b){ob.crew=b.dataset.id;haptic();renderOb();
    // 다른 기기에서 이미 설정했다면 이어서 쓰기
    const remote=await fetchRemote(ob.crew);if(remote&&remote.onboarded&&ob.step==='crew'&&ob.crew===remote.id){G.m[remote.id]=Object.assign(defM(remote.id),remote);G.me=remote.id;G.intro=true;save(false);tab='today';render();toast(`${crewOf(remote.id).name}님의 기록을 이어서 불러왔어요`,'crew');startSync()}},
  obNext(){if(ob.step==='plan'&&!sum(ob.stages,x=>x.pens)){toast('펜을 1개 이상 적어요','pen');return}ob.step=OBSTEPS[OBSTEPS.indexOf(ob.step)+1];renderOb()},
  obDay(b){ob.day=+b.dataset.i;haptic();renderOb()},
  stUp(b){const i=+b.dataset.i,S=ob.stages;if(i>0)[S[i-1],S[i]]=[S[i],S[i-1]];renderOb()},
  stDown(b){const i=+b.dataset.i,S=ob.stages;if(i<S.length-1)[S[i+1],S[i]]=[S[i],S[i+1]];renderOb()},
  stDel(b){ob.stages.splice(+b.dataset.i,1);renderOb()},
  stMg(b){ob.stages[+b.dataset.i].mg=+b.dataset.v;renderOb()},
  stMonth(b){ob.stages[+b.dataset.i].pens=+b.dataset.v*4;renderOb()},
  stPen(b){const s=ob.stages[+b.dataset.i];s.pens=Math.max(1,s.pens+ +b.dataset.v);renderOb()},
  stAdd(){const l=ob.stages[ob.stages.length-1];ob.stages.push({mg:Math.min(15,(l?.mg||0)+2.5),pens:4});renderOb();setTimeout(()=>scrollTo({top:document.body.scrollHeight,behavior:'smooth'}),50)},
  obSw(b){const k=b.dataset.k;obSw[k]=!obSw[k];b.classList.toggle('on')},
  async obNotify(){await askPerm();renderOb();if(notifState()==='granted')setTimeout(()=>{if(ob.step==='notify'){ob.step='done';renderOb()}},900)},
  obFinish(){finishOb();startSync()},
  tab(b){tab=b.dataset.t;scrollTo(0,0);render()},
  fab(){sheetFab()},
  back(){closePage()},
  closeSheet(){closeSheet()},
  logShot(b){closeSheet();setTimeout(()=>sheetShot(b?.dataset?.site),b?.closest?.('.sheet')?350:0)},
  openShotTab(){tab='shot';render()},
  addWeight(){const s=$('#sheet.on');closeSheet();setTimeout(sheetWeight,s?350:0)},
  addMove(){const s=$('#sheet.on');closeSheet();setTimeout(sheetMove,s?350:0)},
  addSignal(){closeSheet();sheetSignal()},
  addWaist(){const s=$('#sheet.on');closeSheet();setTimeout(sheetWaist,s?350:0)},
  mealLens(){const s=$('#sheet.on');closeSheet();setTimeout(sheetLens,s?350:0)},
  mealSearch(){const s=$('#sheet.on');closeSheet();setTimeout(sheetMealSearch,s?350:0)},
  quickProtSheet(){closeSheet();setTimeout(quickProtSheet,350)},
  quickProt(b){const f=PROTEIN_QUICK[+b.dataset.i],m=M();m.meals.push({id:uid(),d:tab==='log'?logDate:today(),slot:autoSlot(),name:f[0],kcal:f[1],p:f[2],c:f[3],f:f[4],src:'manual',ts:Date.now()});save();haptic();closeSheet();render();toast(`단백질 ${f[2]}g을 더했어요`,'egg')},
  cup(b){const m=M(),i=+b.dataset.i,t=today(),cur=m.water[t]||0;m.water[t]=i<cur&&i===cur-1?i:i+1;save();haptic();render();if(m.water[t]===m.settings.water)toast('오늘 물 목표를 채웠어요','drop')},
  cupMinus(){const m=M(),t=today();m.water[t]=Math.max(0,(m.water[t]||0)-1);save();render()},
  cupPlus(){const m=M(),t=today();m.water[t]=Math.min(m.settings.water+8,(m.water[t]||0)+1);save();haptic();if($('#sheet.on'))closeSheet();render();toast(`물 ${m.water[t]}잔째예요`,'drop')},
  goLog(b){logSeg=b.dataset.seg;logDate=today();openLog()},
  seg(b){logSeg=b.dataset.k;redrawLog()},
  dayNav(b){const nd=add(logDate,+b.dataset.v);if(nd>today())return;logDate=nd;redrawLog()},
  wRange(b){wRange=+b.dataset.v;redrawLog()},
  delMeal(b){const m=M();m.meals=m.meals.filter(x=>x.id!==b.dataset.id);save();render();toast('식단을 지웠어요','bowl')},
  delMove(b){const m=M();m.moves=m.moves.filter(x=>x.id!==b.dataset.id);save();render();toast('운동 기록을 지웠어요','dumbbell')},
  delWeight(b){const m=M();m.weights=m.weights.filter(x=>x.d!==b.dataset.d);save();redrawLog();render()},
  delShot(b){const m=M();m.shots=m.shots.filter(x=>x.id!==b.dataset.id);save();render();toast('샷 기록을 지웠어요','pen')},
  quickMood(b){const m=M(),t=today();m.signals[t]=Object.assign({sym:{}},m.signals[t],{mood:+b.dataset.v});save();render();toast('컨디션을 남겼어요','face')},
  mood(b){const m=M();m.signals[logDate]=Object.assign({sym:{}},m.signals[logDate],{mood:+b.dataset.v});save();redrawLog()},
  sym(b){const m=M(),s=m.signals[logDate]=Object.assign({mood:0,sym:{}},m.signals[logDate]);s.sym={...s.sym};s.sym[b.dataset.k]=((s.sym[b.dataset.k]||0)+1)%4;save();haptic();redrawLog()},
  aiDay(){aiAsk('#mealInsight',aiDayPrompt())},
  aiWeek(){aiAsk('#recapAI',aiWeekPrompt())},
  editPlan(){sheetPlan()},editGoal(){sheetGoal()},clinic(){sheetClinic()},notifSet(){sheetNotifSet()},privacy(){sheetPrivacy()},editStatus(){sheetStatus()},backup(){sheetBackup()},switchCrew(){sheetSwitch()},
  notifs(){openPage(notifPage)},recap(){openPage(recapPage)},
  shareRecap(){const m=M();m.status=`이번 주 ${weekPts(m)}점 · 운동 ${weekMove(m)}분`;save();toast('크루에게 공유했어요','crew');closePage()},
  replayTour(){startTour(0)},
  ics(){exportIcs()},
  shareMeal(b){shareMeal(b.dataset.id)},
  shareDay(){shareDay()},
  weekTime(b){const m=M(),d=b.dataset.d;openSheet(`<h3>${fmtD(d)} 샷 시간</h3><p class="sub">이번 주만 시간을 바꿔요. 다른 주는 매주 ${m.shotTime} 그대로예요</p><div class="fld"><input id="wtT" type="time" class="box" value="${shotTimeOn(m,d)}" style="font-size:22px;font-weight:700"></div><div class="acts"><button class="btn g press" id="wtR">기본 시간으로</button><button class="btn p press" id="wtS">저장하기</button></div>`,()=>{$('#wtS').onclick=()=>{m.timeOv=m.timeOv||{};m.timeOv[d]=$('#wtT').value||m.shotTime;save();closeSheet();render();toast(`${fmtS(d)} 샷 시간을 바꿨어요`,'calendar')};$('#wtR').onclick=()=>{if(m.timeOv)delete m.timeOv[d];save();closeSheet();render()}})},
  cheer(b){b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop');haptic();sendCheer(b.dataset.to,b.dataset.k)},
};
document.addEventListener('click',e=>{const a=e.target.closest('[data-act]');if(!a||a.disabled)return;const f=ACT[a.dataset.act];if(f){e.preventDefault();f(a,e)}});
document.addEventListener('change',e=>{if(e.target.id==='sigNote'){const m=M();m.signals[logDate]=Object.assign({mood:0,sym:{}},m.signals[logDate],{note:e.target.value});save()}});
$('#dim').addEventListener('click',closeSheet);
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if($('#sheet.on'))closeSheet();else if(pages.length)closePage()}});


/* ========== 크루 동기화 (db) ========== */
let db=null,dbState='wait',unsubs=[],syncT=null,writing=false,dirty=false;
/* 홈 화면 설치 버전(GitHub Pages): Supabase로 크루 상태·응원만 공유해요. 상세 기록은 기기에만 남아요 */
const WEB=!window.claude?.use;const SBC=window.GAPPUN_SB||{};
function makeSbDb(){if(!SBC.url||!SBC.key)return null;const base=SBC.url.replace(/\/$/,'')+'/rest/v1/gappun_kv';const H={apikey:SBC.key,Authorization:'Bearer '+SBC.key,'Content-Type':'application/json'};
  const get=async q=>{const r=await fetch(base+'?'+q,{headers:H});if(!r.ok)throw{code:'unavailable'};return r.json()};
  const put=async(path,data)=>{const r=await fetch(base+'?on_conflict=path',{method:'POST',headers:{...H,Prefer:'resolution=merge-duplicates,return=minimal'},body:JSON.stringify({path,data,updated_at:new Date().toISOString()})});if(!r.ok)throw{code:'invalid_argument'}};
  return{doc:p=>({get:async()=>{const r=await get('select=data&path=eq.'+encodeURIComponent(p));return{exists:!!r[0],data:()=>r[0]?.data}},set:d=>put(p,d)}),
    collection:c=>{const q={f:[],lim:50};const api={where(f,op,v){q.f.push([f,v]);return api},orderBy(){return api},limit(n){q.lim=n;return api},
      add:d=>put(c+'/'+uid().replace(/[^a-z0-9]/g,''),d),
      onSnapshot(next,err){const run=async()=>{try{const r=await get(`select=path,data&path=like.${encodeURIComponent(c)}/*&order=updated_at.desc&limit=${q.lim}`);const docs=r.filter(x=>q.f.every(([f,v])=>x.data?.[f]===v)).map(x=>({id:x.path.split('/')[1],exists:true,data:()=>x.data}));next({docs,size:docs.length,empty:!docs.length,metadata:{fromCache:false}})}catch(e){err&&err({code:'unavailable'})}};run();const iv=setInterval(()=>{if(!document.hidden)run()},20000);return()=>clearInterval(iv)}};return api}}}
async function fetchRemote(id){if(!db||WEB)return null;try{const s=await db.doc('logs/'+id).get();return s.exists?s.data().m:null}catch(e){return null}}
function scheduleSync(){if(!db||!G.me)return;dirty=true;clearTimeout(syncT);syncT=setTimeout(pushSync,2500)}
async function pushSync(){if(writing||!dirty||!db)return;writing=true;dirty=false;const m=M();
  try{await db.doc('crew/'+m.id).set(summary(m));if(WEB){writing=false;return}const copy=JSON.parse(JSON.stringify(m));copy.notifs=[];copy.fired={};const cut=add(today(),-14);copy.meals.forEach(x=>{delete x.photo;if(x.d<cut)delete x.img});let body={m:copy,at:Date.now()};if(JSON.stringify(body).length>240000){copy.meals.forEach(x=>delete x.img);body={m:copy,at:Date.now()}}await db.doc('logs/'+m.id).set(body)}
  catch(e){if(e?.code==='invalid_argument'){dbState='ro'}}
  writing=false;if(dirty)scheduleSync()}
async function sendCheer(to,kind){const m=M();m.cheersSent=(m.cheersSent||0)+1;save(false);const names={heart:'하트',fire:'불꽃',trophy:'트로피',sparkle:'반짝이'};
  if(!db){toast(`${crewOf(to).name}님에게 ${names[kind]}을 보냈어요`,kind);return}
  try{await db.collection('cheers').add({from:m.id,to,kind,ts:Date.now()});toast(`${crewOf(to).name}님에게 ${names[kind]}을 보냈어요`,kind)}catch(e){toast('응원을 보내지 못했어요. 잠시 뒤에 다시 해봐요','heart')}}
function startSync(){
  unsubs.forEach(u=>{try{u()}catch(e){}});unsubs=[];if(!db||!G.me||!M()?.onboarded)return;
  const m=M();const to=setTimeout(()=>{if(dbState==='wait'){dbState='slow';if(tab==='crew')render()}},10000);
  // 내 기록 원격본이 더 최신이면 가져오기 (다른 기기)
  if(WEB)scheduleSync();else db.doc('logs/'+m.id).get().then(s=>{if(s.exists){const r=s.data();if(r.m&&r.at>(m.updatedAt||0)+5000){const keep={notifs:m.notifs,fired:m.fired};G.m[m.id]=Object.assign(defM(m.id),r.m,keep);save(false);render();toast('다른 기기의 기록을 불러왔어요','shield')}}scheduleSync()}).catch(()=>{});
  unsubs.push(db.collection('crew').onSnapshot(snap=>{clearTimeout(to);dbState='on';snap.docs.forEach(d=>{if(d.id!==G.me)CD[d.id]=d.data()});if(!pages.length&&(tab==='crew'||tab==='today'))render()},e=>{clearTimeout(to);dbState='off'}));
  unsubs.push(db.collection('cheers').where('to','==',m.id).orderBy('ts','desc').limit(20).onSnapshot(snap=>{const me=M();const fresh=snap.docs.map(d=>d.data()).filter(c=>c.ts>(me.cheerSeen||0)).sort((a,b)=>a.ts-b.ts);if(!fresh.length)return;const first=!me.cheerSeen;me.cheerSeen=fresh[fresh.length-1].ts;save(false);if(first&&fresh.length>3)return;const names={heart:'하트를',fire:'불꽃을',trophy:'트로피를',sparkle:'반짝이를'};fresh.slice(-3).forEach((c,i)=>setTimeout(()=>notify('크루 응원',`${crewOf(c.from).name}님이 ${names[c.kind]||'응원을'} 보냈어요.`,c.kind||'heart'),i*1500))},()=>{}));
}

/* ========== 시작 ========== */
render();
setInterval(tick,30000);setTimeout(tick,2500);
document.addEventListener('visibilitychange',()=>{if(!document.hidden){tick();if(M()?.onboarded&&!pages.length&&!$('#sheet.on'))render()}});
if(window.claude?.use){
  claude.use('db').then(x=>{db=x;dbState=x?'wait':'off';if(x)startSync();else if(tab==='crew')render()});
  claude.use('sample').then(x=>{sampleNS=x});
  claude.use('downloads').then(x=>{dlNS=x});
}else{db=makeSbDb();dbState=db?'wait':'off';if(db)setTimeout(startSync,300)}
if('serviceWorker' in navigator&&location.protocol==='https:'&&!location.hostname.endsWith('claude.ai')){navigator.serviceWorker.register('sw.js').then(r=>swReg=r).catch(()=>{})}
}
