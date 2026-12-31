/* HubKit v1.3.2 - 방문 집계 + 닉네임 랭킹 공용 모듈 (site-hub). 게임 페이지에서 <script src="https://hoony8355.github.io/site-hub/hubkit.js"></script> 로 불러온다. */
/* Clarity: 게임 사이트 공용 프로젝트(zzvy5ovfmq). ?_test=1 이면 제외 */
/* v1.3: 첫 화면 렌더링을 방해하지 않도록 로드 후 3초 뒤(또는 첫 터치 시) 불러온다 */
(function(){try{if(/[?&]_test=1/.test(location.search))return;if(window.clarity)return;var done=false;function go(){if(done)return;done=true;try{(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y)})(window,document,"clarity","script","zzvy5ovfmq")}catch(e){}}
['pointerdown','keydown','scroll','touchstart'].forEach(function(ev){addEventListener(ev,go,{once:true,passive:true})});
function later(){setTimeout(go,3000)}if(document.readyState==='complete')later();else addEventListener('load',later)}catch(e){}})();
(function(){
var DB='https://knight-tour-ranking-default-rtdb.asia-southeast1.firebasedatabase.app';
var HK=window.HubKit={};var CFG={site:'',order:'desc',unit:'점',fmt:null,name:'',lang:'ko'};
function T(ko,en){if(CFG.lang==='en'&&en){var D=window.HK_I18N;return (D&&D[en])||en}return ko}
function ymd(d){return d.toISOString().slice(0,10).replace(/-/g,'')}
function kst(){return new Date(Date.now()+324e5)}
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
HK.today=function(){return ymd(kst())};
HK.weekId=function(){var d=kst();var dow=(d.getUTCDay()+6)%7;return ymd(new Date(d.getTime()-dow*864e5))};
HK.boards=function(){return {d:'d'+HK.today(),w:'w'+HK.weekId(),a:'all'}};
HK.hit=function(k){if(!CFG.site)return;try{fetch(DB+'/hubstats/'+CFG.site+'/'+HK.today()+'/'+k+'.json',{method:'PUT',body:'{".sv":{"increment":1}}',keepalive:true}).catch(function(){})}catch(e){}};
/* opts: site(필수), order:'desc'(점수 높은 순)|'asc'(시간 낮은 순), unit:'점'|'time'|'회', fmt:function(s){}, name */
HK.init=function(o){CFG.site=o.site;CFG.order=o.order||'desc';CFG.unit=o.unit||'점';CFG.fmt=o.fmt||null;CFG.name=o.name||o.site;CFG.lang=o.lang||(document.documentElement.lang==='en'?'en':'ko');
 HK.hit('v');var d=HK.today();if(ls('hu_'+CFG.site)!==d){ls('hu_'+CFG.site,d);HK.hit('u')}
 try{if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup);else setup()}catch(e){}};
HK.fmtTime=function(s){s=+s||0;var m=Math.floor(s/60),r=(s-m*60);return m+':'+(r<10?'0':'')+r.toFixed(1)};
function fv(s){if(CFG.fmt)return CFG.fmt(s);if(CFG.unit==='time')return HK.fmtTime(s);return Number(s).toLocaleString(CFG.lang==='en'?'en-US':'ko-KR')+(CFG.unit||'')}
HK.fmt=fv;
function css(){if(document.getElementById('hk-css'))return;var s=document.createElement('style');s.id='hk-css';
 s.textContent='.hk-box{background:var(--card,#fff);color:var(--fg,#222);border:1px solid var(--line,#ddd);border-radius:14px;padding:12px 14px;margin:14px 0}.hk-tabs{display:flex;gap:6px;margin:6px 0}.hk-tabs button{font:inherit;font-size:.9rem;padding:4px 12px;border-radius:99px;border:1px solid var(--line,#ddd);background:transparent;color:inherit;cursor:pointer}.hk-tabs button.on{background:var(--accent,#3d63dd);color:#fff;border-color:var(--accent,#3d63dd)}.hk-list{margin:6px 0 0;padding:0;list-style:none}.hk-list li{display:flex;gap:8px;padding:5px 4px;border-bottom:1px solid var(--line,#eee);font-variant-numeric:tabular-nums}.hk-list li b{width:26px;text-align:center}.hk-list li span.n{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.hk-list li.me{background:rgba(61,99,221,.12);border-radius:6px}.hk-muted{opacity:.65;font-size:.85rem}.hk-modal{position:fixed;inset:0;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;z-index:2147483000;padding:16px}.hk-modal .b{background:var(--card,#fff);color:var(--fg,#222);border-radius:16px;padding:18px;max-width:340px;width:100%;text-align:center}.hk-modal input{font:inherit;width:100%;padding:8px 10px;border-radius:8px;border:1px solid var(--line,#ccc);margin:10px 0;background:transparent;color:inherit;text-align:center}.hk-modal button{font:inherit;padding:7px 16px;border-radius:10px;border:1px solid var(--line,#ccc);background:transparent;color:inherit;cursor:pointer;margin:0 3px}.hk-modal button.p{background:var(--accent,#3d63dd);color:#fff;border-color:var(--accent,#3d63dd)}#hk-chip{position:fixed;left:8px;bottom:8px;z-index:2147482000;font:600 12px/1 sans-serif;padding:7px 11px;border-radius:99px;border:0;background:rgba(20,20,40,.8);color:#fff;cursor:pointer;opacity:.9}@media print{#hk-chip,#hk-next{display:none}}#hk-next{position:fixed;top:8px;left:50%;transform:translateX(-50%);width:min(440px,calc(100% - 16px));z-index:2147482600;background:#1c1930;color:#fff;border-radius:14px;padding:10px 12px;box-shadow:0 6px 24px rgba(0,0,0,.35);font:14px/1.4 sans-serif;box-sizing:border-box}#hk-next a{display:inline-block;margin:4px 6px 0 0;padding:6px 11px;border-radius:99px;background:rgba(255,255,255,.14);color:#fff;text-decoration:none;font-size:13px}#hk-next .x{float:right;background:none;border:0;color:#fff;font-size:18px;line-height:1;cursor:pointer}.hk-modal .dots{font-size:1.4rem;letter-spacing:6px;margin:4px 0}.hk-modal button.blk{display:block;width:100%;margin:6px 0}.hk-more a{display:inline-block;margin:3px 6px 3px 0;padding:4px 10px;border:1px solid var(--line,#ddd);border-radius:99px;text-decoration:none;color:inherit;font-size:.9rem}';
 document.head.appendChild(s)}
HK.nick=function(){return ls('hk_nick')||''};
function askNick(cb){css();var m=document.createElement('div');m.className='hk-modal';
 m.innerHTML='<div class="b"><h3 style="margin:0 0 4px">'+T('랭킹에 기록 등록','Submit to leaderboard')+'</h3><div class="hk-muted">'+T('닉네임을 입력하면 오늘/주간/전체 랭킹에 올라가요. (최대 12자)','Enter a nickname to join the daily / weekly / all-time boards. (max 12 chars)')+'</div><input maxlength="12" placeholder="'+T('닉네임','Nickname')+'" autocomplete="off"><div><button class="p" data-ok>'+T('등록','Submit')+'</button><button data-no>'+T('건너뛰기','Skip')+'</button></div></div>';
 document.body.appendChild(m);var inp=m.querySelector('input');inp.value=HK.nick();setTimeout(function(){inp.focus()},50);
 function done(v){m.remove();cb(v)}
 m.querySelector('[data-ok]').onclick=function(){var v=inp.value.replace(/[<>"'&]/g,'').trim().slice(0,12);if(!v){inp.focus();return}ls('hk_nick',v);done(v)};
 m.querySelector('[data-no]').onclick=function(){done(null)};
 inp.onkeydown=function(e){if(e.key==='Enter')m.querySelector('[data-ok]').click()}}
function better(a,b){return CFG.order==='asc'?a<b:a>b}
/* 점수 제출. 오늘 이미 더 좋은 기록을 올렸다면 건너뜀. 결과: Promise<{ok,skipped,nick}|null> */
HK.submit=function(score,extra){return new Promise(function(res){
 var b=HK.boards(),key='hk_best_'+CFG.site+'_'+b.d,prev=parseFloat(ls(key));
 if(!isNaN(prev)&&!better(score,prev)){res({ok:true,skipped:true,nick:HK.nick()});return}
 askNick(function(nick){if(!nick){res(null);return}
  var rec={n:nick,s:score,t:Date.now()};if(extra!=null)rec.d=String(extra).slice(0,40);
  Promise.all(['d','w','a'].map(function(k){return fetch(DB+'/hubrank/'+CFG.site+'/'+b[k]+'.json',{method:'POST',body:JSON.stringify(rec)}).then(function(r){return r.ok})}))
  .then(function(r){var ok=r.every(Boolean);if(ok){ls(key,String(score));HK.hit('r')}res({ok:ok,nick:nick})}).catch(function(){res({ok:false,nick:nick})})})})};
function fetchBoard(k){var b=HK.boards()[k];var q=CFG.order==='asc'?'limitToFirst=100':'limitToLast=100';
 return fetch(DB+'/hubrank/'+CFG.site+'/'+b+'.json?orderBy=%22s%22&'+q).then(function(r){return r.json()}).then(function(o){var a=[];for(var id in (o||{}))a.push(o[id]);
  a.sort(function(x,y){return CFG.order==='asc'?x.s-y.s:y.s-x.s});var seen={},out=[];a.forEach(function(r){if(!seen[r.n]){seen[r.n]=1;out.push(r)}});return out})}
/* 랭킹 표 렌더. el: 컨테이너. 반환: {refresh()} */
HK.renderBoard=function(el,o){css();o=o||{};var cur='d';el.className=(el.className||'')+' hk-box';
 el.innerHTML='<div style="font-weight:700">'+(o.title||T('🏆 랭킹','🏆 Leaderboard'))+'</div><div class="hk-tabs"><button data-k="d" class="on">'+T('오늘','Today')+'</button><button data-k="w">'+T('이번 주','This week')+'</button><button data-k="a">'+T('전체','All-time')+'</button></div><ol class="hk-list"></ol><div class="hk-muted hk-foot"></div>';
 var ol=el.querySelector('.hk-list'),foot=el.querySelector('.hk-foot');
 function load(){ol.innerHTML='<li class="hk-muted">'+T('불러오는 중…','Loading…')+'</li>';fetchBoard(cur).then(function(rows){ol.innerHTML='';var me=HK.nick();
  if(!rows.length){ol.innerHTML='<li class="hk-muted">'+T('아직 기록이 없어요. 첫 번째 기록의 주인공이 되어보세요!','No records yet. Be the first!')+'</li>';foot.textContent='';return}
  rows.slice(0,o.top||20).forEach(function(r,i){var li=document.createElement('li');if(r.n===me)li.className='me';var b=document.createElement('b');b.textContent=i<3?['🥇','🥈','🥉'][i]:(i+1);var n=document.createElement('span');n.className='n';n.textContent=r.n;var s=document.createElement('span');s.textContent=fv(r.s);li.appendChild(b);li.appendChild(n);li.appendChild(s);ol.appendChild(li)});
  var idx=rows.findIndex(function(r){return r.n===me});foot.textContent=CFG.lang==='en'?((idx>=0?'My rank: #'+(idx+1)+' · ':'')+rows.length+(rows.length>=100?'+':'')+' players'):((idx>=0?'내 순위: '+(idx+1)+'위 · ':'')+'참가자 '+rows.length+(rows.length>=100?'+':'')+'명')}).catch(function(){ol.innerHTML='<li class="hk-muted">'+T('랭킹을 불러오지 못했어요.','Could not load the leaderboard.')+'</li>'})}
 el.querySelectorAll('.hk-tabs button').forEach(function(bt){bt.onclick=function(){el.querySelectorAll('.hk-tabs button').forEach(function(x){x.classList.remove('on')});bt.classList.add('on');cur=bt.dataset.k;load()}});
 load();return {refresh:load}};
/* 공유: 클립보드/Web Share (UTM 부착 + GA 이벤트 + 도전 문구) */
var LAND='https://hoony8355.github.io/devils-plan/';
function utm(t){t=String(t);return t.replace(/(https:\/\/hoony8355\.github\.io\/[^\s?#]*)(?=\s|$)/g,function(u){return (/도전|Can you beat|streak/.test(t)?'':T('나보다 잘할 수 있을까? 👇\n','Can you beat me? 👇\n'))+u+'?utm_source=share&utm_medium=card&utm_campaign='+(CFG.site||'hub')})}
HK.share=function(text,btn){text=utm(text);try{if(window.gtag)gtag('event','share',{method:navigator.share?'webshare':'copy',content_type:'game',item_id:CFG.site})}catch(e){}
if(navigator.share){navigator.share({text:text}).catch(function(){})}else if(navigator.clipboard){navigator.clipboard.writeText(text).then(function(){if(btn){var o=btn.textContent;btn.textContent=T('✅ 복사됨','✅ Copied');setTimeout(function(){btn.textContent=o},1500)}})}else{prompt(T('복사해서 공유하세요','Copy and share'),text)}};
function isDev(s){return s&&(/데블스 플랜/.test(s.type||'')||s.id==='knight-tour-ko')}
/* 다른 게임 링크 (허브의 sites.json 기반). 데블스 플랜 게임이면 모음 페이지 링크와 친구 공유 버튼을 함께 보여 준다 */
HK.moreGames=function(el){css();el.style.minHeight='140px';getSites().then(function(a){var me=a.filter(function(s){return s.id===CFG.site})[0],dev=isDev(me);var h='<div style="font-weight:700;margin-bottom:4px">'+T('🎮 다른 게임도 해보세요','🎮 More games')+'</div>';
if(dev)h+='<a href="'+LAND+'?utm_source=game&utm_medium=more&utm_campaign='+CFG.site+'" style="font-weight:700">🎲 데블스 플랜 게임 모음 전체 보기</a>';
h+='<a href="#" class="hk-sharegame">'+T('📣 친구에게 이 게임 공유하기','📣 Share this game')+'</a>';
var l=a.filter(function(s){return s.id!==CFG.site&&s.status==='live'&&s.promote!==false&&langOk(s)});if(dev)l.sort(function(x,y){return (isDev(y)?1:0)-(isDev(x)?1:0)});
l.forEach(function(s){h+='<a href="'+s.url+'">'+s.emoji+' '+s.name+'</a>'});el.className=(el.className||'')+' hk-box hk-more';el.innerHTML=h;
var b=el.querySelector('.hk-sharegame');if(b)b.onclick=function(e){e.preventDefault();HK.share('🎮 '+(CFG.name||document.title)+T(' 같이 해봐요!',' - play with me!')+'\n'+location.origin+location.pathname,b)}}).catch(function(){})};
/* 데블스 플랜 게임 목록 박스 (게임 페이지가 아닌 곳, 예: knight-tour-ko 에서 사용) */
HK.devils=function(el){css();el.style.minHeight='140px';getSites().then(function(a){var h='<div style="font-weight:700;margin-bottom:4px">🎲 데블스 플랜 게임 더 해보기 <small style="font-weight:400">(비공식 팬 게임)</small></div><a href="'+LAND+'?utm_source=game&utm_medium=devils&utm_campaign='+CFG.site+'" style="font-weight:700">전체 모음 보기 →</a>';
a.filter(function(s){return s.id!==CFG.site&&s.status==='live'&&isDev(s)&&s.promote!==false&&langOk(s)}).forEach(function(s){h+='<a href="'+s.url+'">'+s.emoji+' '+s.name+'</a>'});el.className=(el.className||'')+' hk-box hk-more';el.innerHTML=h}).catch(function(){})};

/* ===== v1.3: 사이트 목록 캐시 / 연속 출석 / 오늘의 도전 / 홈 화면 추가(PWA) / 다음 게임 추천 ===== */
var TEST=/[?&]_test=1/.test(location.search),PF=TEST?'t_':'',_sites=null;
function getSites(){return _sites||(_sites=fetch('https://hoony8355.github.io/site-hub/sites.json').then(function(r){return r.json()}))}
function langOk(s){return CFG.lang==='en'?s.lang==='en':s.lang!=='en'}
function jget(k,d){try{var v=JSON.parse(ls(PF+k));return v||d}catch(e){return d}}
function jset(k,v){ls(PF+k,JSON.stringify(v))}
function SID(){return location.pathname.split('/')[1]||CFG.site}
function gev(n,p){try{if(window.gtag)gtag('event',n,p||{})}catch(e){}}
var origHit=HK.hit;
HK.hit=function(k){origHit(k);try{if(k==='p')markPlay();else if(k==='c')onComplete()}catch(e){}};
HK.streak=function(){var s=jget('hk_streak',{last:'',n:0,best:0}),t=HK.today(),y=ymd(new Date(kst().getTime()-864e5));if(s.last!==t&&s.last!==y)return {n:0,best:s.best||0,last:s.last,alive:false};return {n:s.n,best:s.best||0,last:s.last,alive:true}};
function todayGames(){var d=jget('hk_day',{d:'',g:[]});return d.d===HK.today()?d.g:[]}
function markPlay(){var t=HK.today(),s=jget('hk_streak',{last:'',n:0,best:0});
 if(s.last!==t){var y=ymd(new Date(kst().getTime()-864e5));s.n=(s.last===y)?s.n+1:1;s.last=t;s.best=Math.max(s.best||0,s.n);jset('hk_streak',s)}
 var d=jget('hk_day',{d:'',g:[]});if(d.d!==t)d={d:t,g:[]};var id=SID();
 if(d.g.indexOf(id)<0){d.g.push(id);jset('hk_day',d);gev('daily_game',{n:d.g.length});if(d.g.length===3){gev('daily_mission_done');toast(T('🎉 오늘의 도전 완료! 서로 다른 게임 3개 · 🔥 '+s.n+'일 연속','🎉 Daily challenge done! 3 different games · 🔥 '+s.n+'-day streak'))}}
 chip()}
function toast(msg){css();var e=document.createElement('div');e.id='hk-next';e.style.top='auto';e.style.bottom='52px';e.innerHTML='<b>'+msg+'</b>';document.body.appendChild(e);setTimeout(function(){e.remove()},6000)}
function chip(){if(!document.body)return;var s=HK.streak();if(!s.alive&&!todayGames().length)return;css();var b=document.getElementById('hk-chip');
 if(!b){b=document.createElement('button');b.id='hk-chip';b.type='button';b.onclick=panel;document.body.appendChild(b)}
 b.textContent='🔥 '+(CFG.lang==='en'?s.n+'d':s.n+'일')+' · '+Math.min(3,todayGames().length)+'/3';b.setAttribute('aria-label',T('연속 출석과 오늘의 도전','Streak and daily challenge'))}
var DEF=null,IOS=/iphone|ipad|ipod/i.test(navigator.userAgent),STANDALONE=(window.matchMedia&&matchMedia('(display-mode: standalone)').matches)||navigator.standalone;
window.addEventListener('beforeinstallprompt',function(e){e.preventDefault();DEF=e});
window.addEventListener('appinstalled',function(){DEF=null;gev('pwa_installed')});
function panel(){css();var s=HK.streak(),g=todayGames().length,m=document.createElement('div');m.className='hk-modal';
 var dots='';for(var i=0;i<3;i++)dots+=i<g?'🟢':'⚪';
 var inst=STANDALONE?'':(DEF?'<button class="p blk" data-inst>'+T('📲 홈 화면에 추가 (앱처럼 바로 실행)','📲 Add to Home Screen')+'</button>':(IOS?'<div class="hk-muted" style="margin:6px 0">'+T('아이폰: 공유 버튼 → "홈 화면에 추가"로 앱처럼 쓸 수 있어요.','iPhone: tap Share → "Add to Home Screen".')+'</div>':'<div class="hk-muted" style="margin:6px 0">'+T('브라우저 메뉴(⋮)에서 "홈 화면에 추가"를 고르면 앱처럼 쓸 수 있어요.','Use the browser menu (⋮) → "Add to Home screen".')+'</div>'));
 m.innerHTML='<div class="b"><h3 style="margin:0 0 4px">🔥 '+T('연속 출석 '+s.n+'일','Streak: '+s.n+' day'+(s.n===1?'':'s'))+'</h3><div class="hk-muted">'+T('최고 기록 '+s.best+'일 · 하루에 한 판만 해도 이어져요','Best '+s.best+' · play at least one game a day to keep it')+'</div><div style="margin:12px 0 4px;font-weight:700">'+T('📅 오늘의 도전','📅 Daily challenge')+'</div><div class="dots">'+dots+'</div><div class="hk-muted">'+T('서로 다른 게임 3개 해보기 ('+g+'/3)','Play 3 different games ('+g+'/3)')+'</div>'+inst+'<button class="blk" data-sh>'+T('📣 친구에게 도전장 보내기','📣 Challenge a friend')+'</button><button class="blk" data-no>'+T('닫기','Close')+'</button></div>';
 document.body.appendChild(m);
 m.onclick=function(e){if(e.target===m){m.remove();return}var t=e.target;if(t.hasAttribute('data-no'))m.remove();else if(t.hasAttribute('data-sh'))HK.share(T('🔥 나는 '+s.n+'일 연속 게임 출석 중! 나한테 도전해 볼래?\nhttps://hoony8355.github.io/','🔥 I am on a '+s.n+'-day game streak! Can you beat it?\nhttps://hoony8355.github.io/knights-tour/'),t);else if(t.hasAttribute('data-inst')&&DEF){DEF.prompt();gev('pwa_prompt');DEF=null;m.remove()}}}
/* 홈 화면 추가: 사이트별 매니페스트를 즉석 생성하고 루트 서비스워커(/sw.js)를 등록한다 */
function emojiOf(){var h=document.querySelector('h1'),t=h?h.textContent:document.title,m=t&&t.match(/\p{Extended_Pictographic}/u);return m?m[0]:'🎮'}
function icon(sz,emo,bg){var c=document.createElement('canvas');c.width=c.height=sz;var x=c.getContext('2d');x.fillStyle=bg;x.fillRect(0,0,sz,sz);x.font=Math.round(sz*.56)+'px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(emo,sz/2,sz*.54);return c.toDataURL('image/png')}
function regSW(){try{if('serviceWorker' in navigator)navigator.serviceWorker.register('/sw.js',{scope:'/'}).catch(function(){})}catch(e){}}
function pwa(){if(document.querySelector('link[rel=manifest]')){regSW();return}
 var mt=document.querySelector('meta[name=theme-color]'),th=(mt&&mt.content)||'#3d3d8f',emo=emojiOf(),dir=location.pathname.replace(/[^\/]*$/,''),nm=(CFG.name||document.title).slice(0,40);
 var i1=icon(192,emo,th),i5=icon(512,emo,th);
 var man={name:nm,short_name:nm.slice(0,12),start_url:location.origin+dir+'?utm_source=pwa&utm_medium=homescreen',scope:location.origin+dir,display:'standalone',background_color:th,theme_color:th,lang:CFG.lang,icons:[{src:i1,sizes:'192x192',type:'image/png',purpose:'any'},{src:i5,sizes:'512x512',type:'image/png',purpose:'any'}]};
 var l=document.createElement('link');l.rel='manifest';l.href=URL.createObjectURL(new Blob([JSON.stringify(man)],{type:'application/manifest+json'}));document.head.appendChild(l);
 var a=document.createElement('link');a.rel='apple-touch-icon';a.href=i1;document.head.appendChild(a);
 var mm=document.createElement('meta');mm.name='mobile-web-app-capable';mm.content='yes';document.head.appendChild(mm);
 regSW()}
function setup(){try{pwa()}catch(e){}try{chip()}catch(e){}}
/* 게임 종료 시 다음 게임 추천 (같은 계열 우선, 오늘 안 한 게임 우선) */
function onComplete(){setTimeout(showNext,2200)}
function baseType(t){return String(t||'').replace(/\s*\(.*$/,'')}
function showNext(){if(document.getElementById('hk-next'))return;var now=Date.now(),last=+ls(PF+'hk_nx')||0;if(now-last<90000)return;
 getSites().then(function(a){var id=SID(),me=a.filter(function(s){return s.id===id||String(s.url||'').split('/')[3]===id})[0]||{},played=todayGames(),dev=isDev(me)||/devils|gem-market/.test(id);
  function seg(s){return String(s.url||'').split('/')[3]||s.id}
  var c=a.filter(function(s){return seg(s)!==id&&s.status==='live'&&s.promote!==false&&langOk(s)&&!/랜딩/.test(s.type||'')});if(!c.length)return;
  c.forEach(function(s){s._r=Math.random()+(played.indexOf(seg(s))<0?2:0)+((dev?isDev(s):baseType(s.type)===baseType(me.type))?1:0)});
  c.sort(function(x,y){return y._r-x._r});var pick=c.slice(0,3);ls(PF+'hk_nx',String(now));
  var e=document.createElement('div');e.id='hk-next';css();
  var st=HK.streak(),links=pick.map(function(s){return '<a href="'+s.url+'?utm_source=game&utm_medium=next&utm_campaign='+encodeURIComponent(id)+'" data-id="'+s.id+'">'+s.emoji+' '+s.name+'</a>'}).join('');
  e.innerHTML='<button class="x" aria-label="'+T('닫기','Close')+'">×</button><b>'+T('🎮 다음은 이 게임 어때요?','🎮 Try another game')+'</b><div>'+links+'</div><div style="opacity:.7;font-size:12px;margin-top:6px">🔥 '+(CFG.lang==='en'?st.n+'-day streak':st.n+'일 연속')+' · '+T('오늘의 도전 ','Daily ')+Math.min(3,todayGames().length)+'/3'+(dev?' · <a href="https://hoony8355.github.io/devils-plan/?utm_source=game&utm_medium=next&utm_campaign='+encodeURIComponent(id)+'" style="padding:0;background:none;text-decoration:underline;font-size:12px">'+T('데블스 플랜 모음','Devils Plan hub')+'</a>':'')+'</div>';
  document.body.appendChild(e);gev('next_game_shown',{item_id:id});
  e.querySelector('.x').onclick=function(){e.remove()};
  e.addEventListener('click',function(ev){var t=ev.target.closest&&ev.target.closest('a[data-id]');if(t)gev('next_game_click',{item_id:t.getAttribute('data-id'),from:id})});
  setTimeout(function(){if(e.parentNode)e.remove()},20000)}).catch(function(){})}
})();
