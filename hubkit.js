/* HubKit v1.2 - 방문 집계 + 닉네임 랭킹 공용 모듈 (site-hub). 게임 페이지에서 <script src="https://hoony8355.github.io/site-hub/hubkit.js"></script> 로 불러온다. */
/* Clarity: 게임 사이트 공용 프로젝트(zzvy5ovfmq). ?_test=1 이면 제외 */
(function(){try{if(/[?&]_test=1/.test(location.search))return;if(window.clarity)return;(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y)})(window,document,"clarity","script","zzvy5ovfmq")}catch(e){}})();
(function(){
var DB='https://knight-tour-ranking-default-rtdb.asia-southeast1.firebasedatabase.app';
var HK=window.HubKit={};var CFG={site:'',order:'desc',unit:'점',fmt:null,name:''};
function ymd(d){return d.toISOString().slice(0,10).replace(/-/g,'')}
function kst(){return new Date(Date.now()+324e5)}
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
HK.today=function(){return ymd(kst())};
HK.weekId=function(){var d=kst();var dow=(d.getUTCDay()+6)%7;return ymd(new Date(d.getTime()-dow*864e5))};
HK.boards=function(){return {d:'d'+HK.today(),w:'w'+HK.weekId(),a:'all'}};
HK.hit=function(k){if(!CFG.site)return;try{fetch(DB+'/hubstats/'+CFG.site+'/'+HK.today()+'/'+k+'.json',{method:'PUT',body:'{".sv":{"increment":1}}',keepalive:true}).catch(function(){})}catch(e){}};
/* opts: site(필수), order:'desc'(점수 높은 순)|'asc'(시간 낮은 순), unit:'점'|'time'|'회', fmt:function(s){}, name */
HK.init=function(o){CFG.site=o.site;CFG.order=o.order||'desc';CFG.unit=o.unit||'점';CFG.fmt=o.fmt||null;CFG.name=o.name||o.site;
 HK.hit('v');var d=HK.today();if(ls('hu_'+CFG.site)!==d){ls('hu_'+CFG.site,d);HK.hit('u')}};
HK.fmtTime=function(s){s=+s||0;var m=Math.floor(s/60),r=(s-m*60);return m+':'+(r<10?'0':'')+r.toFixed(1)};
function fv(s){if(CFG.fmt)return CFG.fmt(s);if(CFG.unit==='time')return HK.fmtTime(s);return Number(s).toLocaleString('ko-KR')+(CFG.unit||'')}
HK.fmt=fv;
function css(){if(document.getElementById('hk-css'))return;var s=document.createElement('style');s.id='hk-css';
 s.textContent='.hk-box{background:var(--card,#fff);color:var(--fg,#222);border:1px solid var(--line,#ddd);border-radius:14px;padding:12px 14px;margin:14px 0}.hk-tabs{display:flex;gap:6px;margin:6px 0}.hk-tabs button{font:inherit;font-size:.9rem;padding:4px 12px;border-radius:99px;border:1px solid var(--line,#ddd);background:transparent;color:inherit;cursor:pointer}.hk-tabs button.on{background:var(--accent,#3d63dd);color:#fff;border-color:var(--accent,#3d63dd)}.hk-list{margin:6px 0 0;padding:0;list-style:none}.hk-list li{display:flex;gap:8px;padding:5px 4px;border-bottom:1px solid var(--line,#eee);font-variant-numeric:tabular-nums}.hk-list li b{width:26px;text-align:center}.hk-list li span.n{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.hk-list li.me{background:rgba(61,99,221,.12);border-radius:6px}.hk-muted{opacity:.65;font-size:.85rem}.hk-modal{position:fixed;inset:0;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;z-index:2147483000;padding:16px}.hk-modal .b{background:var(--card,#fff);color:var(--fg,#222);border-radius:16px;padding:18px;max-width:340px;width:100%;text-align:center}.hk-modal input{font:inherit;width:100%;padding:8px 10px;border-radius:8px;border:1px solid var(--line,#ccc);margin:10px 0;background:transparent;color:inherit;text-align:center}.hk-modal button{font:inherit;padding:7px 16px;border-radius:10px;border:1px solid var(--line,#ccc);background:transparent;color:inherit;cursor:pointer;margin:0 3px}.hk-modal button.p{background:var(--accent,#3d63dd);color:#fff;border-color:var(--accent,#3d63dd)}.hk-more a{display:inline-block;margin:3px 6px 3px 0;padding:4px 10px;border:1px solid var(--line,#ddd);border-radius:99px;text-decoration:none;color:inherit;font-size:.9rem}';
 document.head.appendChild(s)}
HK.nick=function(){return ls('hk_nick')||''};
function askNick(cb){css();var m=document.createElement('div');m.className='hk-modal';
 m.innerHTML='<div class="b"><h3 style="margin:0 0 4px">랭킹에 기록 등록</h3><div class="hk-muted">닉네임을 입력하면 오늘/주간/전체 랭킹에 올라가요. (최대 12자)</div><input maxlength="12" placeholder="닉네임" autocomplete="off"><div><button class="p" data-ok>등록</button><button data-no>건너뛰기</button></div></div>';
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
 el.innerHTML='<div style="font-weight:700">'+(o.title||'🏆 랭킹')+'</div><div class="hk-tabs"><button data-k="d" class="on">오늘</button><button data-k="w">이번 주</button><button data-k="a">전체</button></div><ol class="hk-list"></ol><div class="hk-muted hk-foot"></div>';
 var ol=el.querySelector('.hk-list'),foot=el.querySelector('.hk-foot');
 function load(){ol.innerHTML='<li class="hk-muted">불러오는 중…</li>';fetchBoard(cur).then(function(rows){ol.innerHTML='';var me=HK.nick();
  if(!rows.length){ol.innerHTML='<li class="hk-muted">아직 기록이 없어요. 첫 번째 기록의 주인공이 되어보세요!</li>';foot.textContent='';return}
  rows.slice(0,o.top||20).forEach(function(r,i){var li=document.createElement('li');if(r.n===me)li.className='me';var b=document.createElement('b');b.textContent=i<3?['🥇','🥈','🥉'][i]:(i+1);var n=document.createElement('span');n.className='n';n.textContent=r.n;var s=document.createElement('span');s.textContent=fv(r.s);li.appendChild(b);li.appendChild(n);li.appendChild(s);ol.appendChild(li)});
  var idx=rows.findIndex(function(r){return r.n===me});foot.textContent=(idx>=0?'내 순위: '+(idx+1)+'위 · ':'')+'참가자 '+rows.length+(rows.length>=100?'+':'')+'명'}).catch(function(){ol.innerHTML='<li class="hk-muted">랭킹을 불러오지 못했어요.</li>'})}
 el.querySelectorAll('.hk-tabs button').forEach(function(bt){bt.onclick=function(){el.querySelectorAll('.hk-tabs button').forEach(function(x){x.classList.remove('on')});bt.classList.add('on');cur=bt.dataset.k;load()}});
 load();return {refresh:load}};
/* 공유: 클립보드/Web Share (UTM 부착 + GA 이벤트 + 도전 문구) */
var LAND='https://hoony8355.github.io/devils-plan/';
function utm(t){t=String(t);return t.replace(/(https:\/\/hoony8355\.github\.io\/[^\s?#]*)(?=\s|$)/g,function(u){return (/도전/.test(t)?'':'나보다 잘할 수 있을까? 👇\n')+u+'?utm_source=share&utm_medium=card&utm_campaign='+(CFG.site||'hub')})}
HK.share=function(text,btn){text=utm(text);try{if(window.gtag)gtag('event','share',{method:navigator.share?'webshare':'copy',content_type:'game',item_id:CFG.site})}catch(e){}
if(navigator.share){navigator.share({text:text}).catch(function(){})}else if(navigator.clipboard){navigator.clipboard.writeText(text).then(function(){if(btn){var o=btn.textContent;btn.textContent='✅ 복사됨';setTimeout(function(){btn.textContent=o},1500)}})}else{prompt('복사해서 공유하세요',text)}};
function isDev(s){return s&&(/데블스 플랜/.test(s.type||'')||s.id==='knight-tour-ko')}
/* 다른 게임 링크 (허브의 sites.json 기반). 데블스 플랜 게임이면 모음 페이지 링크와 친구 공유 버튼을 함께 보여 준다 */
HK.moreGames=function(el){css();fetch('https://hoony8355.github.io/site-hub/sites.json').then(function(r){return r.json()}).then(function(a){var me=a.filter(function(s){return s.id===CFG.site})[0],dev=isDev(me);var h='<div style="font-weight:700;margin-bottom:4px">🎮 다른 게임도 해보세요</div>';
if(dev)h+='<a href="'+LAND+'?utm_source=game&utm_medium=more&utm_campaign='+CFG.site+'" style="font-weight:700">🎲 데블스 플랜 게임 모음 전체 보기</a>';
h+='<a href="#" class="hk-sharegame">📣 친구에게 이 게임 공유하기</a>';
var l=a.filter(function(s){return s.id!==CFG.site&&s.status==='live'&&s.promote!==false});if(dev)l.sort(function(x,y){return (isDev(y)?1:0)-(isDev(x)?1:0)});
l.forEach(function(s){h+='<a href="'+s.url+'">'+s.emoji+' '+s.name+'</a>'});el.className=(el.className||'')+' hk-box hk-more';el.innerHTML=h;
var b=el.querySelector('.hk-sharegame');if(b)b.onclick=function(e){e.preventDefault();HK.share('🎮 '+(CFG.name||document.title)+' 같이 해봐요!\n'+location.origin+location.pathname,b)}}).catch(function(){})};
/* 데블스 플랜 게임 목록 박스 (게임 페이지가 아닌 곳, 예: knight-tour-ko 에서 사용) */
HK.devils=function(el){css();fetch('https://hoony8355.github.io/site-hub/sites.json').then(function(r){return r.json()}).then(function(a){var h='<div style="font-weight:700;margin-bottom:4px">🎲 데블스 플랜 게임 더 해보기 <small style="font-weight:400">(비공식 팬 게임)</small></div><a href="'+LAND+'?utm_source=game&utm_medium=devils&utm_campaign='+CFG.site+'" style="font-weight:700">전체 모음 보기 →</a>';
a.filter(function(s){return s.id!==CFG.site&&s.status==='live'&&isDev(s)&&s.promote!==false}).forEach(function(s){h+='<a href="'+s.url+'">'+s.emoji+' '+s.name+'</a>'});el.className=(el.className||'')+' hk-box hk-more';el.innerHTML=h}).catch(function(){})};
})();
