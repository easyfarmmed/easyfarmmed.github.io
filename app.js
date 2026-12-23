
var TOPICS=window.TOPICS,HANDLE='@easyfarmmed',L='ABCDE',KEY='efm-v2';
var BY={};TOPICS.forEach(function(t){t.tests.concat(t.warm||[],t.cards||[]).forEach(function(q){q.slug=t.slug;q.topic=t.title;BY[q.id]=q})});
function load(){try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return {}}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}if(typeof pushProg=='function')pushProg()}
var S=load();S.st=S.st||{};S.best=S.best||{};S.runs=S.runs||{};
// перенос старого прогресу (окрема сторінка тренажера, ключ efm-W01-23)
Object.keys(window.LEGACY||{}).forEach(function(k){try{var o=JSON.parse(localStorage.getItem(k));if(!o||S['mig_'+k])return;var ids=LEGACY[k],sl=ids[0].split('-')[0];
  Object.keys(o.st||{}).forEach(function(i){var id=ids[+i];if(id&&!S.st[id])S.st[id]=o.st[i]});
  if(o.best)S.best[sl]=Math.max(S.best[sl]||0,o.best);if(o.runs)S.runs[sl]=(S.runs[sl]||0)+o.runs;S['mig_'+k]=1;save()}catch(e){}});
try{var m=location.search.match(/[?&]src=([\w-]{1,30})/);if(m){var sv=/^duel/.test(m[1])?'duel':m[1];S.src=S.src||sv;S.lastSrc=sv;if(m[1]=='remind')S.rem=1;save()}}catch(e){}
// ---- етапи 2–3: код прогресу, Telegram Mini App, анонімні відповіді (вмикається, коли в config.js є ключі Supabase) ----
var CFG=window.EFM_CFG||{},ON=!!(CFG.url&&CFG.key),B32='ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
var TGW=(window.Telegram&&Telegram.WebApp&&Telegram.WebApp.initData)?Telegram.WebApp:null;
function rnd(n,abc){var a=new Uint8Array(n),s='';crypto.getRandomValues(a);for(var i=0;i<n;i++)s+=abc[a[i]%abc.length];return s}
function fmt(c){return c.slice(0,4)+'-'+c.slice(4,8)+'-'+c.slice(8)}
if(!S.uid){var gu=null;try{gu=localStorage.getItem('efm-uid')}catch(e){}S.uid=/^g[0-9a-f]{15}$/.test(gu||'')?gu:rnd(16,'0123456789abcdef');save()}   // 14.12: спершу грав(ла) у гру — той самий код людини
if(TGW){var sp=(TGW.initDataUnsafe||{}).start_param;S.lastSrc=sp&&/^duel/.test(sp)?'duel':sp&&/^[\w-]{1,30}$/.test(sp)?sp:(m&&m[1])||'tgapp';S.src=S.src||S.lastSrc}  // t.me/EasyFarmMedBot?startapp=channel → src=channel
function hdr(){var h={'apikey':CFG.key,'Content-Type':'application/json'};if(/^eyJ/.test(CFG.key))h.Authorization='Bearer '+CFG.key;return h}
function api(path,body,keep){return fetch(CFG.url.replace(/\/$/,'')+path,{method:'POST',headers:hdr(),body:JSON.stringify(body),keepalive:!!keep})}
var PQ=[];try{PQ=JSON.parse(localStorage.getItem('efm-q'))||[]}catch(e){}
function keepQ(){try{localStorage.setItem('efm-q',JSON.stringify(PQ.slice(-500)))}catch(e){}}
function flush(){if(!ON||!PQ.length||flush.busy)return;flush.busy=1;var b=PQ.splice(0,50);
  api('/rest/v1/answers',b,true).then(function(r){flush.busy=0;if(!r.ok)throw 0;keepQ();if(PQ.length)flush()}).catch(function(){flush.busy=0;PQ=b.concat(PQ);keepQ()})}
function logAns(q,ok,first,mode){if(!ON)return;PQ.push({uid:S.uid,qid:q.id,topic:q.slug,ok:ok,first_try:first,mode:mode,src:S.lastSrc||S.src||null,tg:!!TGW});keepQ();flush()}
// 19.11: прогрес — компактно (лише питання з відповідями), затримка 0,5 с, а при закритті/згортанні — одразу (keepalive)
function progData(){var st={};Object.keys(S.st).forEach(function(k){var x=S.st[k];if(x&&(x.c+x.w)>0)st[k]=x});return {st:st,best:S.best,runs:S.runs,run:S.run||null,rt:S.rt||0,days:S.days||{},d0:S.d0||null,prof:S.prof||null,fav:S.fav||{},exams:S.exams||[],dl:S.dl||{}}}
var pt=null,pdirty=0;function pushNow(keep){if(!ON||!S.code||!pdirty)return;clearTimeout(pt);pdirty=0;
  api('/rest/v1/rpc/save_progress',{p_code:S.code,p_data:progData()},keep).then(function(r){if(!r.ok)pdirty=1}).catch(function(){pdirty=1})}
function pushProg(){if(!ON||!S.code)return;pdirty=1;clearTimeout(pt);pt=setTimeout(function(){pushNow(false)},500)}
function merge(d){if(!d)return;if((d.rt||0)>(S.rt||0)){S.rt=d.rt;if(d.run)S.run=d.run;else delete S.run}Object.keys(d.st||{}).forEach(function(id){var a=S.st[id],b=d.st[id];if(!a||(b.c+b.w)>(a.c+a.w))S.st[id]=b});
  Object.keys(d.best||{}).forEach(function(k){S.best[k]=Math.max(S.best[k]||0,d.best[k])});Object.keys(d.runs||{}).forEach(function(k){S.runs[k]=Math.max(S.runs[k]||0,d.runs[k])});
  S.days=S.days||{};Object.keys(d.days||{}).forEach(function(k){S.days[k]=Math.max(S.days[k]||0,d.days[k])});if(d.d0&&(!S.d0||d.d0<S.d0))S.d0=d.d0;if(d.prof&&!S.prof)S.prof=d.prof;
  S.fav=S.fav||{};Object.keys(d.fav||{}).forEach(function(k){if(d.fav[k])S.fav[k]=1});if(d.exams&&d.exams.length>(S.exams||[]).length)S.exams=d.exams;
  if(d.dl){S.dl=S.dl||{};Object.keys(d.dl).forEach(function(n){var a=S.dl[n]=S.dl[n]||{},b=d.dl[n]||{};Object.keys(b).forEach(function(id){if(!(id in a))a[id]=b[id]})})}}
function pull(cb){if(!ON||!S.code)return cb&&cb(false);api('/rest/v1/rpc/load_progress',{p_code:S.code}).then(function(r){return r.ok?r.json():null})
  .then(function(d){merge(d);save();pushProg();cb&&cb(!!d)}).catch(function(){cb&&cb(false)})}
function syncCard(){if(!ON)return '';
  if(TGW)return '<div class="card sync"><b>✓ Прогрес зберігається у твоєму Telegram</b><i>Відкривай тренажер з будь-якого пристрою.'+(S.code?' Твій код: <span class="c2">'+fmt(S.code)+'</span> — ним можна відкрити прогрес і в браузері.':'')+'</i>'+(S.code?'<div class="row"><button class="btn sm alt" id="cpy">Скопіювати код</button><button class="btn sm alt" id="ent">Ввести код з браузера</button></div>':'')+'</div>';
  if(S.code)return '<div class="card sync"><b>💾 Прогрес збережено</b><i>Твій код: <span class="c2">'+fmt(S.code)+'</span> — введи його на іншому пристрої</i><div class="row"><button class="btn sm alt" id="cpy">Скопіювати код</button><button class="btn sm alt" id="ent">Ввести інший</button></div></div>';
  return '<div class="card sync"><b>💾 Зберегти прогрес між пристроями</b><i>Без реєстрації: отримай код і введи його на телефоні чи ноутбуці</i><div class="row"><button class="btn sm" id="gen">Отримати код</button><button class="btn sm alt" id="ent">У мене є код</button></div></div>'}
function bindSync(){var g=$('gen'),e=$('ent'),c=$('cpy');
  if(g)g.onclick=function(){S.code=rnd(12,B32);save();pushProg();home()};
  if(c)c.onclick=function(){try{navigator.clipboard.writeText(fmt(S.code)).then(function(){c.textContent='Скопійовано ✓'})}catch(x){prompt('Твій код:',fmt(S.code))}};
  if(e)e.onclick=function(){var v=(prompt('Введи код (12 символів):')||'').toUpperCase().replace(/[^A-Z0-9]/g,'');if(!v)return;if(!/^[A-Z2-9]{12}$/.test(v))return alert('Код має 12 символів (літери й цифри 2–9).');
    S.code=v;save();if(TGW)try{TGW.CloudStorage.setItem('efm_code',v,function(){})}catch(x){}pull(function(ok){alert(ok?'Прогрес завантажено ✓':'За цим кодом ще нічого немає — тепер прогрес зберігатиметься під ним.');home()})}}
// ---- Пані КРОК (сова) реагує на відповідь (18.11, запит користувача) ----
var PRAISE=['Так! Пацієнт дякує','Правильно! Так тримати','Бездоганно!','Пані КРОК у подиві'],SCOLD=['Ой, ні!','Не цього разу…','Пастка спрацювала!','Ні-ні-ні!'];
function face(ok){return '<div class="kowl">'+(ok?hero('capy','h')+'<i class="sp s1">✦</i><i class="sp s2">✦</i><i class="sp s3">✦</i>':hero('owl','s'))+'</div>'}
// 20.11: розбір хибних варіантів (поле why у JSON зошита): у бульбашці — чому вибраний варіант хибний; нижче — розбір усіх варіантів
function rozbir(t,ord,pk){if(!t.w)return '';
  return '<details class="rz"><summary>🔍 Розбір усіх варіантів</summary>'+ord.map(function(k,j){var ok=k==t.k;
    return '<div class="rzi '+(ok?'ok':'no')+(k==pk?' me':'')+'"><i>'+L[j]+'</i><span><b>'+(ok?'✓ ':'✗ ')+esc(t.o[k])+'</b>'+esc(ok?(t.x||'Правильна відповідь.'):(t.w[k]||''))+'</span></div>'}).join('')+'</details>'}
function krok(ok,t,pk){var m=(ok?PRAISE:SCOLD)[Math.floor(Math.random()*4)],why=!ok&&t.w&&t.w[pk]?'<span class="kw">Чому не «'+esc(t.o[pk])+'»: '+esc(t.w[pk])+'</span>':'';
  return '<div class="krok '+(ok?'good':'bad')+'">'+face(ok)+
    '<div class="kbub"><small>'+(ok?'Капі-лікар':'Пані КРОК')+'</small><b>'+m+'</b>'+why+(ok?'':'<span class="kr">Правильна відповідь: '+esc(t.o[t.k])+'</span>')+(t.x?'<p>'+esc(t.x)+'</p>':'')+postLink(t)+'</div></div>'}
// 04.12: «🎬 … — у каналі» — пост каналу до теми питання (window.POSTS з tools/data/posts.json; спершу пост, чиї слова k є в питанні чи відповіді)
function postLink(t){var P=(window.POSTS||{})[t.slug];if(!P||!P.length)return '';var s=nrm(t.q+' '+t.o[t.k]),p=null;
  P.forEach(function(x){if(!p&&x.k&&x.k.some(function(w){return s.indexOf(nrm(w))>=0}))p=x});p=p||P.filter(function(x){return !x.k})[0];if(!p)return '';
  return '<a class="kpost" href="'+esc(p.u)+'" data-k="'+esc(t.slug)+'" target="_blank" rel="noopener">🎬 '+esc(p.t)+' — у каналі ›</a>'}
function st(id){return S.st[id]||(S.st[id]={c:0,w:0,s:0})}
// 22.11: повторення з інтервалами — правильно: 1 → 3 → 7 → 21 день; помилка: завтра. Серія днів і мета 10 відповідей на день.
var IV=[1,1,3,7,21],GOAL=10;
function today(){var d=new Date();return Math.floor((d.getTime()-d.getTimezoneOffset()*6e4)/864e5)}
function sched(s,ok){var t=today();s.t=t;s.due=t+(ok?IV[Math.min(s.s,4)]:1)}
function markDay(){var t=today(),D=S.days=S.days||{};D[t]=(D[t]||0)+1;Object.keys(D).forEach(function(k){if(+k<t-90)delete D[k]})}
function streak(){var D=S.days||{},t=today(),n=0;if(!D[t])t--;while(D[t]){n++;t--}return n}
function dueIds(){var t=today();return Object.keys(S.st).filter(function(id){var x=S.st[id];return BY[id]&&id.slice(0,3)!='wu-'&&x&&(x.c+x.w)>0&&(x.due==null||x.due<=t)})
  .sort(function(a,b){var x=S.st[a],y=S.st[b];return ((x.s>0)-(y.s>0))||((x.due||0)-(y.due||0))})}
function repCard(){var any=Object.keys(S.st).some(function(k){var x=S.st[k];return x&&(x.c+x.w)>0});if(!any)return '';
  var D=dueIds(),sk=streak(),td=(S.days||{})[today()]||0;
  return '<div class="card rep"><div class="rp"><span class="fire">🔥</span><span><b>'+(sk?plural(sk,'день','дні','днів')+' поспіль':'Почни серію сьогодні')+'</b><i>сьогодні '+Math.min(td,GOAL)+' / '+GOAL+' відповідей'+(td>=GOAL?' ✓':'')+'</i></span></div>'+
   (D.length?'<b>🔁 Повторення на сьогодні: '+plural(D.length,'питання','питання','питань')+'</b><i>помилки й те, що пора освіжити, — щоб не забулось до КРОКу</i><button class="btn" id="brep">Повторити ('+Math.min(D.length,20)+')</button>'
    :'<b>✓ На сьогодні все повторено</b><i>нові питання на повторення з\'являться завтра</i>')+'</div>'}
function bindRep(){if($('brep'))$('brep').onclick=function(){var D=dueIds().slice(0,SER);logEv('rep_start',{n:D.length});start(D,'Повторення на сьогодні','rep',true,false)};
  if($('bprep'))$('bprep').onclick=function(){startPrep(weekT())};if($('bfin0'))$('bfin0').onclick=startFinal}
var EQ=[];function logEv(ev,p){if(!ON)return;EQ.push({uid:S.uid,ev:ev,p:p||null,src:S.lastSrc||S.src||null,tg:!!TGW});if(EQ.length>200)EQ=EQ.slice(-200);flushEv()}
function flushEv(){if(!ON||!EQ.length||flushEv.busy)return;flushEv.busy=1;var b=EQ.splice(0,30);
  api('/rest/v1/events',b,true).then(function(r){flushEv.busy=0;if(!r.ok&&r.status>=500)EQ=b.concat(EQ);else if(EQ.length)flushEv()}).catch(function(){flushEv.busy=0;EQ=b.concat(EQ)})}
function learned(id){return (S.st[id]||{}).s>=2}function wrong(id){var s=S.st[id];return !!s&&s.w>0&&!learned(id)}
function ids(t){return t.tests.map(function(q){return q.id})}
function WB(){return TOPICS.filter(function(t){return !t.krok})}function KB(){return TOPICS.filter(function(t){return t.krok})}
function allIds(L){var a=[];(L||WB()).forEach(function(t){a=a.concat(ids(t))});return a}
// 29.11: серії по 10 (до кінця 50-питанних тестів доходили рідко: 13 з 46) і «Готовий до пари» (тема тижня: 7 тестів + 3 картки)
var SER=10;
function fresh(i){var x=S.st[i];return !x||(x.c+x.w)==0}
function series(a,n){n=n==null?SER:n;if(!n)return [];var un=a.filter(fresh),wr=a.filter(function(i){return !fresh(i)&&wrong(i)}),nl=a.filter(function(i){return !fresh(i)&&!wrong(i)&&!learned(i)}),ln=a.filter(learned);
  return shuffle(un).concat(shuffle(wr),shuffle(nl),shuffle(ln)).slice(0,n)}
function left(a){return a.filter(function(i){return !learned(i)}).length}
function weekT(){var W=WB();return W[W.length-1]}
// 04.12: «Підсумковий» — 5 тестів зошита (усі теми) + 2 картки + 3 тести КРОК з фармакології, що мають пояснення; спершу нові й помилки (series)
function finIds(){var a=[],c=[],k=[];WB().forEach(function(t){a=a.concat(ids(t));c=c.concat(cardIds(t))});
  KB().forEach(function(t){if((t.subj||'farm')=='farm')t.tests.forEach(function(q){if(q.x)k.push(q.id)})});return {a:a,c:c,k:k}}
function startFinal(){var F=finIds();start.opt={fin:true};start(series(F.a,5).concat(series(F.c,2),series(F.k,3)),'Підсумковий · фармакологія','mix',true,false)}
function cardIds(t){return (t.cards||[]).map(function(q){return q.id})}
function startSeries(t){start.opt={ser:t.slug};start(series(ids(t)),'Серія · '+t.title,t.slug,false,false)}
// 29.11: + 2 справжні тести КРОК до теми (t.kb — з бази, про препарати зошита)
function prepMix(t){var a=ids(t),C=cardIds(t),K=t.kb||[],nk=Math.min(2,K.length),nc=Math.min(C.length,Math.max(2,SER-a.length-nk));return {nt:SER-nc-nk,nc:nc,nk:nk}}
function startPrep(t){var m=prepMix(t);start.opt={ser:t.slug,prep:true};start(series(ids(t),m.nt).concat(series(cardIds(t),m.nc),series(t.kb||[],m.nk)),'Підготовка до пари · '+t.title,t.slug,false,false)}
// ---- 06.12: «Щоденна п'ятірка» — ті самі 5 тестів КРОК для всіх (window.DAILY: №дня → 5 id, №1 = 06.12.2026; лише тести з поясненням).
// Звичка (серія днів), розбір одразу, результат 🟩🟥 для пересилання. Прогрес — S.dl {№: {id: 1|0}} (синхронізується з кодом прогресу).
function dN(){return today()-(window.DAY0||today())+1}
function dIds(n){return ((window.DAILY||{})[n]||[]).filter(function(id){return BY[id]})}
function dRes(n){return (S.dl||{})[n]||{}}
function dCnt(n){var r=dRes(n);return dIds(n).filter(function(id){return id in r}).length}
function dDone(n){var I=dIds(n),r=dRes(n);return I.length?I.every(function(id){return id in r}):Object.keys(r).length>=5}
function dOk(n){var r=dRes(n);return dIds(n).filter(function(id){return r[id]}).length}
function dStreak(){var n=dN(),k=0;if(!dDone(n))n--;while(n>=1&&dDone(n)){k++;n--}return k}
function dTotal(){return Object.keys(S.dl||{}).filter(function(n){return dDone(+n)}).length}
function dGrid(n){var r=dRes(n);return dIds(n).map(function(id){return id in r?(r[id]?'🟩':'🟥'):'⬜'}).join('')}
function sq(n,t){return '<svg class="i i-'+n+'" viewBox="0 0 32 32" role="img" aria-label="'+t+'"><use href="#i-'+n+'"/></svg>'}
function dGridH(n){var r=dRes(n);return dIds(n).map(function(id){return id in r?(r[id]?sq('sqg','правильно'):sq('sqr','помилка')):sq('sqe','ще не пройдено')}).join('')}
function dLeft(){var d=new Date(),m=24*60-d.getHours()*60-d.getMinutes();return (m>=60?Math.floor(m/60)+' год ':'')+(m%60)+' хв'}
function startDaily(){var n=dN(),I=dIds(n),r=dRes(n),Q=I.filter(function(id){return !(id in r)});if(!I.length)return go('#/');if(!Q.length)return dailyRes(n);
  logEv('daily_start',{n:n,left:Q.length});start.opt={daily:n,fixed:1};start(Q,'Щоденна п\'ятірка №'+n,'daily',true,false)}
function dailyCard(){var n=dN(),I=dIds(n);if(!I.length)return '';var c=dCnt(n),ds=dStreak(),done=c==I.length;
  return '<div class="dcard'+(done?' done':'')+'"><div class="dc-h"><span class="dc-i">🧩</span><span class="tm"><b>Щоденна п\'ятірка №'+n+'</b><i>'+(done?dOk(n)+' з '+I.length+' правильно · нова через '+dLeft():'5 тестів КРОК 1 · ті самі для всіх · 2 хвилини')+'</i></span>'+(ds?'<span class="chip">🔥 '+ds+'</span>':'')+'</div>'+
   '<div class="dc-g">'+dGridH(n)+'</div>'+
   (done?'<button class="btn alt" id="bdl">Мій результат і розбір</button>':'<button class="btn" id="bdl">'+(c?'▶ Продовжити ('+c+' з '+I.length+')':'🧩 Почати п\'ятірку')+'</button>')+'</div>'}
// 18.12: «Зимовий челендж» — CH.d днів п'ятірки дня підряд; window.CH={n0: № п'ятірки 1-го дня, d, m: дата старту}. Пропущений день можна надолужити до кінця челенджу.
function chK(){return window.CH?dN()-CH.n0+1:-99}
function chOn(){var k=chK();return !!window.CH&&k>=-4&&k<=CH.d+7}
function chNs(){var a=[];for(var i=0;i<CH.d;i++)a.push(CH.n0+i);return a}
function chDone(){return chNs().filter(function(n){return dDone(n)}).length}
function chGrid(){var k=chK();return chNs().map(function(n,i){return dDone(n)?'❄️':i+1<k?'❌':i+1==k?'🔹':'⬜'}).join('')}
function chGridH(){var k=chK();return chNs().map(function(n,i){return dDone(n)?sq('sqs','день '+(i+1)+' пройдено'):i+1<k?sq('sqx','день '+(i+1)+' пропущено'):i+1==k?sq('sqt','сьогодні'):sq('sqe','день '+(i+1)+' попереду')}).join('')}
function chMiss(){var k=chK();return chNs().filter(function(n,i){return i+1<k&&!dDone(n)})}
function chBadge(c){return c>=CH.d?'Сніжний професор КРОКу 🏆':c>=7?'Морозостійкий 💪':c>=4?'Сніжинка в дорозі ❄️':'Розминка зроблена 🙂'}
function chText(c){return '❄️ Зимовий челендж EasyFarmMed: '+c+' з '+CH.d+' днів\n'+chGrid()+'\n'+chBadge(c)+'\nЩодня 5 тестів КРОК 1 з фармакології — приєднуйся 👇'}
function chGo(n){var I=dIds(n),r=dRes(n),Q=I.filter(function(id){return !(id in r)});if(!I.length)return go('#/');if(!Q.length)return dailyRes(n);
  logEv('ch_start',{n:n,k:n-CH.n0+1,today:n==dN()?1:0});start.opt={daily:n,fixed:1};start(Q,'❄️ Челендж · день '+(n-CH.n0+1)+' з '+CH.d,'daily',true,false)}
function chCard(){if(!chOn())return '';var k=chK(),c=chDone(),M=chMiss(),h='<div class="chcard"><div class="dc-h"><span class="dc-i">❄️</span><span class="tm"><b>Зимовий челендж</b><i>';
  if(k<1)return h+'Старт '+CH.m+' · '+CH.d+' днів по 5 тестів КРОК 1 · 2 хвилини на день</i></span></div><p class="chtx">Пройди п\'ятірку дня '+CH.d+' днів поспіль — отримаєш звання і картинку для сторіс. Пропустив день — надолужиш до кінця челенджу.</p></div>';
  if(k>CH.d)return !c?'':h+'Завершено · '+c+' з '+CH.d+' днів</i></span></div><div class="dc-g ten sqe-h">'+chGridH()+'</div><p class="chtx"><b>'+chBadge(c)+'</b></p><button class="btn alt" id="bchi">🖼 Картинка для сторіс</button></div>';
  var tn=dN(),td=dDone(tn);
  return h+'День '+k+' з '+CH.d+' · пройдено '+c+'</i></span>'+(dStreak()?'<span class="chip">🔥 '+dStreak()+'</span>':'')+'</div><div class="dc-g ten sqe-h">'+chGridH()+'</div>'+
   (!td?'<button class="btn" id="bch" data-ch="'+tn+'">'+(dCnt(tn)?'▶ Продовжити день '+k:'❄️ Пройти день '+k)+'</button>':M.length?'<button class="btn" id="bch" data-ch="'+M[0]+'">↩ Надолужити день '+(M[0]-CH.n0+1)+'</button>':'<p class="chtx">✅ Сьогодні зроблено. Наступний день — через '+dLeft()+'.</p>')+
   (td?'<button class="btn alt" id="bdl">Результат і розбір дня '+k+'</button>':'')+'</div>'}
function bindCh(){var b=$('bch');if(b)b.onclick=function(){chGo(+b.dataset.ch)};var i=$('bchi');if(i)i.onclick=function(){var c=chDone();shareImg({pct:Math.round(100*c/CH.d),ok:c,a:CH.d,title:'Зимовий челендж ❄️',big:c+'/'+CH.d,sub:'днів челенджу пройдено',duel:chBadge(c).replace(/ [^ ]+$/,''),text:chText(c)})}}
function bindDaily(){var b=$('bdl');if(b)b.onclick=function(){var n=dN();if(dDone(n))dailyRes(n);else startDaily()}}
function dailyRes(n){var I=dIds(n),r=dRes(n),ok=dOk(n),c=dCnt(n),full=c==I.length,ds=dStreak(),pct=I.length?Math.round(100*ok/I.length):0;
  R=null;DSHOW=1;document.onkeydown=null;window.scrollTo(0,0);   // DSHOW — щоб завантаження прогресу з сервера не перекинуло на головну
  var head=!full?'П\'ятірка <em>не завершена</em>':ok==I.length?'Ідеально — <em>5 з 5</em> 🏆':ok>=4?'Чудово — <em>'+ok+' з 5</em>':ok>=3?'Непогано — <em>'+ok+' з 5</em>':'Пані КРОК <em>сьогодні сильніша</em>';
  var txt='🧩 Щоденна п\'ятірка №'+n+' · КРОК 1, фармакологія\n'+dGrid(n)+' '+ok+'/'+I.length+(ds>1?'\n🔥 '+plural(ds,'день','дні','днів')+' поспіль':'')+'\nТі самі 5 тестів для всіх — зможеш краще? 👇';
  var remc=TGW&&ON&&S.code&&!S.rem?'<div class="remc" id="remc"><b>🔔 Нагадувати про п\'ятірку?</b><span class="tm">Бот напише о 19:00, якщо п\'ятірка дня ще не пройдена або є що повторити. Вимкнути — /stop.</span><button class="btn" id="brem2">Так, нагадуй</button></div>':'';
  var A=I.filter(function(id){return id in r});
  app.innerHTML=bar()+'<h1>'+head+'</h1><p class="lead">Щоденна п\'ятірка №'+n+' · справжні тести КРОК 1 з фармакології</p>'+
   '<div class="dres"><div class="dc-g big">'+dGridH(n)+'</div>'+(window.CH&&n>=CH.n0&&n<CH.n0+CH.d&&chK()>=1?'<div class="dst">❄️ Зимовий челендж: день '+(n-CH.n0+1)+' · пройдено '+chDone()+' з '+CH.d+'<span class="dc-g ten sm">'+chGridH()+'</span></div>':'')+'<div class="dst">'+(ds?'🔥 '+plural(ds,'день','дні','днів')+' поспіль':'Повертайся завтра — почнеш серію 🔥')+' · нова п\'ятірка через '+dLeft()+'</div></div>'+
   (full?'<button class="btn share" id="bdsh">📤 Надіслати результат одногрупникам</button>':'<button class="btn" id="bdc">▶ Продовжити п\'ятірку ('+c+' з '+I.length+')</button>')+remc+
   (A.length?'<h2>Розбір</h2><ul class="list dlist">'+A.map(function(id){var t=BY[id];return '<li class="'+(r[id]?'ok':'no')+'"><small>'+(r[id]?'✓ правильно':'✗ помилка')+' · '+esc(t.topic)+(t.y?' · КРОК '+t.y.join(', '):'')+'</small>'+esc(t.q)+'<br><b>✓ '+esc(t.o[t.k])+'</b>'+(t.x?'<p>'+esc(t.x)+'</p>':'')+'</li>'}).join('')+'</ul>':'')+
   '<button class="btn'+(full?'':' alt')+'" id="bdm">🎲 Ще '+SER+' тестів КРОК з фармакології</button>'+
   '<div class="row nav"><button class="btn sm alt" data-go="#/">На головну</button><button class="btn sm alt" id="bdimg">🖼 Для сторіс</button></div>'+
   '<a class="btn alt" href="https://t.me/easyfarmmed" target="_blank" rel="noopener">Розбори й конспекти — Telegram '+HANDLE+'</a>';
  if($('bdsh'))$('bdsh').onclick=function(){logEv('share',{tag:'daily',n:n,ok:ok});shareLink(txt,SITE+'s/daily'+Math.min(5,ok)+'.html?d=daily')};
  if($('bdc'))$('bdc').onclick=startDaily;
  $('bdm').onclick=function(){start.opt={subj:'farm'};start(series(allIds(KBs('farm'))),'Мікс бази · Фармакологія','krokmix',true,false)};
  $('bdimg').onclick=function(){shareImg({pct:pct,ok:ok,a:I.length,title:'Щоденна п\'ятірка №'+n,text:txt})};
  app.querySelectorAll('[data-go]').forEach(function(x){x.onclick=function(){go(x.dataset.go)}});bindRem()}
// 06.12: новачок (ще жодної відповіді) — одна головна дія: п'ятірка; онбординг — після неї (дані 06.12: 10 з 32 людей відкривали тренажер і не відповіли жодного разу)
function anyAns(){return Object.keys(S.st).some(function(k){var x=S.st[k];return x&&(x.c+x.w)>0})}
function welcome(){OBN=1;var n=dN(),I=dIds(n);if(!welcome.l){welcome.l=1;logEv('welcome',{n:n})}
  app.innerHTML=bar()+panel('Привіт! Я — <em>Пані КРОК</em>','П\'ять питань. Подивимось, чи складеш.','owl','s','n')+
   '<p class="lead">Перевіримо, як ти знаєш фармакологію для КРОК 1? '+(I.length?'5 справжніх тестів з буклетів минулих років — 2 хвилини. Після кожної відповіді — пояснення.':'')+'</p>'+
   '<button class="btn" id="wgo">'+(I.length?'🧩 Почати п\'ятірку №'+n:'▶ Почати')+'</button>'+
   '<button class="lnk mut" id="wsk" style="display:block;margin:4px auto 0">Спершу подивитись тренажер</button>'+
   '<div class="wfx"><span>📚 '+plural(allIds(KB()).length,'тест','тести','тестів')+' КРОК 1 · '+plural(SUBJ.length,'предмет','предмети','предметів')+'</span><span>📝 розв\'язані робочі зошити з фармакології</span><span>🔁 помилки повертаються, доки не запам\'ятаєш</span><span>🆓 безкоштовно, без реєстрації</span></div>';
  $('wgo').onclick=function(){OBN=0;if(I.length)startDaily();else{S.wel=1;save();onboard()}};
  $('wsk').onclick=function(){S.wel=1;save();logEv('welcome_skip');onboard()}}
// 06.12: картки препаратів — серіями по 10 (раніше 34–53 одразу: людей це зупиняло, 0 відповідей)
function startCards(t){start.opt={ser:t.slug};start(series(cardIds(t)),'Картки препаратів · '+t.title,t.slug,false,false,false,true)}
// ---- 06.12: «Мій прогрес» (#/me) — точність, серії, активність, предмети, найслабші теми з кнопкою «Тренувати», пробні КРОКи, профіль ----
function answered(id){var x=S.st[id];return !!BY[id]&&id.slice(0,3)!='wu-'&&!!x&&(x.c+x.w)>0}
function weakTopics(k){return TOPICS.map(function(t){var a=ids(t).filter(answered);return {t:t,a:a.length,k:a.filter(known).length}}).filter(function(z){return z.a>=4&&z.k<z.a})
  .sort(function(p,q){return p.k/p.a-q.k/q.a||q.a-p.a}).slice(0,k||4)}
function smartIds(n){n=n||SER;var out=[],seen={};function add(L,k){for(var i=0;i<L.length&&out.length<n&&k>0;i++){var id=L[i];if(seen[id]||!BY[id])continue;seen[id]=1;out.push(id);k--}}
  var D=shuffle(dueIds()),W=shuffle(Object.keys(S.st).filter(function(id){return BY[id]&&id.slice(0,3)!='wu-'&&wrong(id)}));
  add(D,4);add(W,3);weakTopics(3).forEach(function(z){add(series(ids(z.t)).filter(fresh),2)});add(D,n);add(W,n);
  if(out.length<n)add(freshFirst(allIds(KBs('farm'))),n);return out}
function smartGo(){var L=smartIds();logEv('smart',{n:L.length});start(L,'Розумне тренування','mix',true,false)}
function me(){logEv('me');var all=Object.keys(S.st).filter(answered),c=0,w=0;all.forEach(function(k){c+=S.st[k].c;w+=S.st[k].w});
  var acc=c+w?Math.round(100*c/(c+w)):0,ln=all.filter(learned).length,sk=streak(),ds=dStreak(),dt=dTotal(),due=dueIds().length;
  var Dd=S.days||{},t0=today(),mx=1,bars=[];for(var i=13;i>=0;i--){var v=Dd[t0-i]||0;mx=Math.max(mx,v);bars.push(v)}
  var act='<div class="act">'+bars.map(function(v,i){return '<i class="'+(i==13?'td':'')+'" style="height:'+(v?Math.max(10,Math.round(100*v/mx)):4)+'%" title="'+v+'"></i>'}).join('')+'</div><div class="actl"><span>2 тижні тому</span><span>'+(Dd[t0]||0)+' сьогодні</span></div>';
  var WK=weakTopics(4),SB=SUBJ.map(function(z){var A=allIds(KBs(z.k)),a=A.filter(answered);return {z:z,n:A.length,a:a.length,k:a.filter(known).length}}).filter(function(x){return x.a}),
    WA=allIds().filter(answered),E=(S.exams||[]).slice(-5).reverse();
  function lab(L,v){return (L.filter(function(x){return x[0]==v})[0]||[])[1]}
  var P=S.prof&&!S.prof.skip?[lab(UNI,S.prof.u),lab(SPC,S.prof.sp),lab(KRS,S.prof.c)].filter(Boolean).join(' · '):'';
  function pr(k,a){var q=a?Math.round(100*k/a):0;return '<span class="pb"><i style="width:'+q+'%;background:'+(q>=PASS?'var(--teal)':q>=50?'#f59a23':'var(--red)')+'"></i></span>'}
  app.innerHTML=bar()+'<a class="back" href="#/">← На головну</a><h1>Мій <em>прогрес</em></h1>'+
   (all.length?'':'<p class="lead">Тут з\'явиться твоя статистика після перших відповідей. Почни з п\'ятірки дня — 2 хвилини.</p>')+
   '<div class="mst"><div><b>'+all.length+'</b><i>'+pw(all.length,'питання','питання','питань')+' пройдено</i></div><div><b>'+acc+'%</b><i>відповідей правильні</i></div><div><b>'+ln+'</b><i>вивчено напам\'ять</i></div>'+
   '<div><b>🔥 '+sk+'</b><i>'+pw(sk,'день','дні','днів')+' поспіль</i></div><div><b>🧩 '+dt+'</b><i>'+pw(dt,'п\'ятірка','п\'ятірки','п\'ятірок')+(ds>1?' · серія '+ds:'')+'</i></div><div><b>🔁 '+due+'</b><i>на повторення</i></div></div>'+
   (all.length?'<button class="btn" id="bsm">🧠 Розумне тренування: '+SER+' питань</button><p class="cov" style="text-align:center">повторення + твої помилки + нове з найслабших тем</p>':'<button class="btn" id="bme0">🧩 Почати п\'ятірку дня</button>')+
   '<div class="sec">Активність за 2 тижні</div><div class="card">'+act+'</div>'+
   (WK.length?'<div class="sec">Найслабші теми</div><div class="mlist">'+WK.map(function(z,i){var q=Math.round(100*z.k/z.a);return '<button class="mrow" data-wk="'+i+'">'+ic(q<50?'🟥':'🟧')+'<span class="tm">'+esc(z.t.title)+'<small>'+(z.t.krok?esc(sTitle(z.t.subj||'farm'))+' · ':'Зошит · ')+z.k+' з '+z.a+' правильно · '+q+'%</small>'+pr(z.k,z.a)+'</span><span class="chev t">Тренувати ›</span></button>'}).join('')+'</div>':'')+
   (SB.length||WA.length?'<div class="sec">За розділами</div><div class="mlist">'+(WA.length?'<a class="mrow" href="#/">'+ic('📝')+'<span class="tm">Робочі зошити<small>'+WA.length+' з '+allIds().length+' питань · '+WA.filter(known).length+' правильно</small>'+pr(WA.filter(known).length,WA.length)+'</span><span class="chev">›</span></a>':'')+
     SB.map(function(x){var pp=kbPred(x.z.k);return '<a class="mrow" href="#/krok/'+x.z.k+'">'+ic(({farm:'💊',pf:'🫀',pm:'🔬',bh:'🧬',fz:'⚡',an:'🦴',hs:'🧫',mb:'🦠',bl:'🧪',en:'🇬🇧'})[x.z.k]||'📚')+'<span class="tm">'+esc(x.z.t)+'<small>'+x.a+' з '+x.n+' тестів · '+x.k+' правильно'+(pp?' · прогноз '+pp.p+' %':'')+'</small>'+pr(x.k,x.a)+'</span><span class="chev">›</span></a>'}).join('')+'</div>':'')+
   (E.length?'<div class="sec">Пробні КРОКи</div><div class="mlist">'+E.map(function(e){return '<div class="mrow">'+ic(e.p>=PASS?'✅':'📉')+'<span class="tm">'+esc(sTitle(e.s||'farm'))+' · '+e.p+' %<small>'+e.ok+' з '+e.n+' · '+(t0-e.d==0?'сьогодні':t0-e.d==1?'вчора':plural(t0-e.d,'день','дні','днів')+' тому')+'</small></span></div>'}).join('')+'</div>':'')+
   '<div class="sec">Профіль</div><div class="mlist"><button class="mrow" id="bprof">'+ic('🎓')+'<span class="tm">'+(P?esc(P):'Не вказано')+'<small>де вчишся, спеціальність, курс</small></span><span class="chev t">Змінити ›</span></button></div>'+
   syncCard()+'<div class="foot">Статистика рахується з відповідей у цьому тренажері · навчальний матеріал, не клінічна рекомендація</div>';
  if($('bsm'))$('bsm').onclick=smartGo;if($('bme0'))$('bme0').onclick=startDaily;
  app.querySelectorAll('[data-wk]').forEach(function(b){b.onclick=function(){var z=WK[+b.dataset.wk];logEv('weak',{key:z.t.slug});if(z.t.krok)start.opt={ser:z.t.slug,subj:z.t.subj||'farm'};else start.opt={ser:z.t.slug};start(series(ids(z.t)),'Серія · '+z.t.title,z.t.slug,false,false)}});
  $('bprof').onclick=function(){delete S.prof;save();onboard()};bindSync()}
// ---- 06.12: «⚠ Помилка в питанні?» — подія report (бот пересилає власнику, tg_report.py). У буклетах 2021–2026 ключ визначили ми — так ловимо помилки ----
var RQ=['Неправильна відповідь у ключі','Помилка в тексті питання','Немає правильного варіанта','Інше'];
function report(t,mine){var d=document.createElement('div');d.className='ovl';
  if(!ON){d.innerHTML='<div class="ovb rpt"><b>Помилка в питанні?</b><p>Напиши нам у Telegram — виправимо.</p><a class="btn" href="https://t.me/easyfarmmed" target="_blank" rel="noopener">Telegram '+HANDLE+'</a><button class="btn alt" id="rqx">Закрити</button></div>';document.body.appendChild(d);$('rqx').onclick=function(){d.remove()};return}
  d.innerHTML='<div class="ovb rpt"><b>Що не так із питанням?</b><div class="chips">'+RQ.map(function(x,i){return '<button class="chp" data-i="'+i+'">'+x+'</button>'}).join('')+'</div>'+
   '<textarea id="rqn" maxlength="280" rows="3" placeholder="Коментар (необов\'язково): яка, на твою думку, правильна відповідь і чому"></textarea>'+
   '<button class="btn" id="rqs" disabled>Надіслати</button><button class="btn alt" id="rqx">Скасувати</button></div>';
  document.body.appendChild(d);var ri=-1;
  d.querySelectorAll('.chp').forEach(function(b){b.onclick=function(){d.querySelectorAll('.chp').forEach(function(x){x.classList.remove('on')});b.classList.add('on');ri=+b.dataset.i;$('rqs').disabled=false}});
  $('rqx').onclick=function(){d.remove()};d.onclick=function(e){if(e.target===d)d.remove()};
  $('rqs').onclick=function(){logEv('report',{q:t.id,r:ri,qt:t.q.slice(0,160),ans:t.o[t.k].slice(0,100),me:String(mine||'').slice(0,100),note:($('rqn').value||'').slice(0,280)});flushEv();
    S.rpt=S.rpt||{};S.rpt[t.id]=1;save();var bq=$('brq');if(bq){bq.disabled=true;bq.textContent='✓ Повідомлення надіслано'}
    d.querySelector('.ovb').innerHTML='<b>Дякуємо! 🙏</b><p>Перевіримо питання і виправимо, якщо є помилка. Такі повідомлення роблять тренажер кращим для всіх.</p><button class="btn" id="rqo">Добре</button>';$('rqo').onclick=function(){d.remove()}}}
// 29.11: «Виклик одногрупнику» — ті самі ≤10 питань за посиланням t.me/EasyFarmMedBot?startapp=duel<тема:3><рахунок:1><питання:4×N>
// (≤ 48 символів: тема — короткий хеш slug, кожне питання — останні 6 hex його id у 4 символах base64url). Без сервера.
var B64='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_',SITE='https://easyfarmmed.github.io/',DSHOW=0;
function th(s){var h=5381;for(var i=0;i<s.length;i++)h=((h*33)^s.charCodeAt(i))>>>0;return ('00'+(h%46656).toString(36)).slice(-3)}
function e24(h){var n=parseInt(h,16),s='';for(var i=0;i<4;i++){s=B64.charAt(n&63)+s;n=n>>>6}return s}
function d24(s){var n=0;for(var i=0;i<4;i++)n=n*64+B64.indexOf(s.charAt(i));return ('00000'+n.toString(16)).slice(-6)}
function canDuel(r){return !!(r&&r.ser&&!r.q.length&&r.all.length>=3&&r.all.length<=10&&r.all.every(function(id){return /[0-9a-f]{6}$/.test(id)}))}
function duelCode(r,ok){return 'duel'+th(r.ser)+Math.min(ok,35).toString(36)+r.all.map(function(id){return e24(id.slice(-6))}).join('')}
function duelParse(sp){var m=(sp||'').match(/^duel([0-9a-z]{3})([0-9a-z])((?:[\w-]{4}){3,10})$/);if(!m)return null;
  var hs=m[3].match(/[\w-]{4}/g).map(d24),best=null;
  TOPICS.forEach(function(t){if(th(t.slug)!=m[1])return;var pool=ids(t).concat(cardIds(t),t.kb||[]),f=[];
    hs.forEach(function(h){for(var i=0;i<pool.length;i++)if(pool[i].slice(-6)==h){f.push(pool[i]);break}});if(!best||f.length>best.ids.length)best={t:t,ids:f}});
  if(!best||best.ids.length<3)return null;best.s=Math.min(parseInt(m[2],36),hs.length);best.n=hs.length;return best}
function duelIntro(D){DSHOW=1;window.scrollTo(0,0);logEv('duel_open',{key:D.t.slug,s:D.s,n:D.n});
  app.innerHTML=bar()+panel('Тобі кинули <em>виклик</em> ⚔️','Ну що, покажеш клас?','kro','h')+
   '<p class="lead">Одногрупник відповів правильно на <b>'+D.s+' з '+D.n+'</b> у темі «'+esc(D.t.title)+'». Ті самі '+plural(D.ids.length,'питання','питання','питань')+' — зможеш краще?</p>'+
   '<button class="btn" id="dgo">⚔️ Прийняти виклик</button><button class="btn alt" id="dhome">На головну</button>'+
   '<div class="foot">Тренажер КРОК 1 з фармакології · тести робочого зошита · безкоштовно</div>';
  $('dgo').onclick=function(){DSHOW=0;start.opt={ser:D.t.slug,duel:{s:D.s,n:D.n}};start(D.ids,'Виклик · '+D.t.title,D.t.slug,false,false)};
  $('dhome').onclick=function(){DSHOW=0;go('#/')}}
function shareLink(text,url){var tg='https://t.me/share/url?url='+encodeURIComponent(url)+'&text='+encodeURIComponent(text);
  if(TGW&&TGW.openTelegramLink)return TGW.openTelegramLink(tg);
  if(navigator.share)return navigator.share({text:text,url:url}).catch(function(){});
  window.open(tg,'_blank','noopener')}
function shareUrl(pct,d){return SITE+'s/'+Math.max(0,Math.min(100,Math.round(pct/10)*10))+'.html?d='+d}   // сторінка з картинкою-прев'ю (og:image) → перенаправляє в бота
// 29.11: картинка результату для сторіс (1080×1920, canvas): поділитись файлом, де можна; інакше — показати, щоб зберегти
function storyImg(o,cb){var W=1080,H=1920,c=document.createElement('canvas');c.width=W;c.height=H;var x=c.getContext('2d');
    function wrap(t,cx,y,mw,lh){var w=String(t).split(' '),line='',ys=y;for(var i=0;i<w.length;i++){var tt=line?line+' '+w[i]:w[i];if(x.measureText(tt).width>mw&&line){x.fillText(line,cx,ys);line=w[i];ys+=lh}else line=tt}x.fillText(line,cx,ys);return ys}
  function im(f,vb,w,h){return new Promise(function(ok){var g=new Image(),u=URL.createObjectURL(new Blob(['<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+vb+'" width="'+w+'" height="'+h+'" preserveAspectRatio="xMidYMax meet">'+f+'</svg>'],{type:'image/svg+xml'}));
    g.onload=g.onerror=function(){ok(g);setTimeout(function(){URL.revokeObjectURL(u)},4000)};g.src=u})}
  function rr(X,Y,w,h,q,f,st,lw){x.beginPath();x.moveTo(X+q,Y);x.arcTo(X+w,Y,X+w,Y+h,q);x.arcTo(X+w,Y+h,X,Y+h,q);x.arcTo(X,Y+h,X,Y,q);x.arcTo(X,Y,X+w,Y,q);x.closePath();x.fillStyle=f;x.fill();if(st){x.lineWidth=lw;x.strokeStyle=st;x.stroke()}}
  var who=o.pct>=80?['capy','h']:o.pct>=50?['kro','t']:['owl','s'],F='Rubik, sans-serif',ink='#10262f';
  var fonts=document.fonts&&document.fonts.load?Promise.all([document.fonts.load('800 60px Rubik','КРОК 1'),document.fonts.load('600 40px Rubik','КРОК 1')]).catch(function(){}):Promise.resolve();
  Promise.all([im(HR.letters(),'-26 -28 502 262',502,262),im(HR[who[0]](who[1]),HV[who[0]],520,560),fonts]).then(function(A){
    var g=x.createRadialGradient(W/2,1330,60,W/2,1200,1250);g.addColorStop(0,'#35c4b0');g.addColorStop(1,'#0b5a58');x.fillStyle=g;x.fillRect(0,0,W,H);
    x.fillStyle='rgba(255,255,255,.07)';for(var a=0;a<12;a++){var t=a*Math.PI/6+.1;x.beginPath();x.moveTo(W/2,1330);x.arc(W/2,1330,1900,t,t+Math.PI/12);x.fill()}
    x.textAlign='center';if(A[0].width)x.drawImage(A[0],W/2-215,96,430,224);
    rr(80,372,W-160,770,60,ink);rr(80,356,W-160,770,60,'#fff',ink,9);
    x.fillStyle=ink;x.font='800 56px '+F;var yb=wrap(o.title,W/2,452,800,66);
    var R=Math.min(232,(1035-yb-36)/2-28),cy=(yb+36+1035)/2,col=o.pct>=80?'#17a566':o.pct>=50?'#f59a23':'#e5484d';x.lineWidth=52;x.lineCap='round';
    x.strokeStyle='#dbe9e7';x.beginPath();x.arc(W/2,cy,R,0,Math.PI*2);x.stroke();
    if(o.pct>0){x.strokeStyle=col;x.beginPath();x.arc(W/2,cy,R,-Math.PI/2,-Math.PI/2+Math.PI*2*o.pct/100);x.stroke()}
    x.fillStyle=ink;x.textBaseline='middle';x.font='800 '+(o.big?96:o.pct>=100?100:118)+'px '+F;x.fillText(o.big||o.pct+'%',W/2,cy+6);x.textBaseline='alphabetic';
    x.fillStyle='#51707a';x.font='600 38px '+F;x.fillText(o.sub||(o.ok+' з '+o.a+' правильно з першої спроби'),W/2,1088);
    if(A[1].width)x.drawImage(A[1],W/2-230,1150,460,495);
    rr(80,1642,W-160,124,44,ink);rr(80,1630,W-160,124,44,'#ffcf3f',ink,9);x.fillStyle=ink;x.font='800 48px '+F;x.fillText(o.duel||('Пані КРОК '+(o.a-o.ok)+' : '+o.ok+' Я'),W/2,1709);
    x.fillStyle='#fff';x.font='700 42px '+F;x.fillText('t.me/EasyFarmMedBot',W/2,1838);c.toBlob(cb,'image/png')})}
function shareImg(o){logEv('img',{p:o.pct});storyImg(o,function(b){if(!b)return;var f=null;try{f=new File([b],'easyfarmmed-'+o.pct+'.png',{type:'image/png'})}catch(e){}
  if(f&&navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f],text:o.text}).catch(function(){});else showImg(b)})}
function showImg(b){var u=URL.createObjectURL(b),d=document.createElement('div');d.className='ovl';
  d.innerHTML='<div class="ovb"><img src="'+u+'" alt="Картинка результату"><p>'+(TGW?'Зроби скріншот або натисни й утримуй картинку, щоб зберегти, — і додай у сторіс 📲':'Збережи картинку і додай у сторіс 📲')+'</p>'+
   (TGW?'':'<a class="btn" href="'+u+'" download="easyfarmmed-result.png">Завантажити</a>')+'<button class="btn alt" id="ovx">Закрити</button></div>';
  document.body.appendChild(d);d.querySelector('#ovx').onclick=function(){d.remove();URL.revokeObjectURL(u)}}
function svg(f,vb){return '<svg viewBox="'+(vb||'-200 -190 400 380')+'" preserveAspectRatio="xMidYMax meet" aria-hidden="true">'+f+'</svg>'}
// 23.12: герої серії. hero(хто, настрій): capy — Капі-лікар ('h' радіє, 's' суворий), owl — Пані КРОК ('s' примружена, 'a' здивована), kro — Крокусь ('h' радіє, 't' думає, 's' сумний), av — голова Капі
var HV={capy:'-150 -262 300 352',owl:'-172 -268 344 470',kro:'-126 -134 252 404',av:'-160 -262 320 400',adr:'-215 -190 440 390',ryat:'-135 -142 300 362',sonya:'-145 -160 300 290',atro:'-115 -140 320 346',morfi:'-150 -150 300 320'};
function hero(k,m){return svg(HR[k](m),HV[k])}
function panel(h,say,k,m,cls){return '<div class="hp'+(cls?' '+cls:'')+'"><div class="hpt"><h1>'+h+'</h1>'+(say?'<p class="say">'+say+'</p>':'')+'</div><div class="hpa">'+hero(k,m)+'</div></div>'}
var LOGO='<svg class="lg" viewBox="-26 -28 502 262" role="img" aria-label="EFM">'+HR.letters()+'</svg>';
// герой теми: у кого тема схожа на «роль» героя — той і зустрічає; решта — Крокусь
var TH={'kb-adreno':['adr'],'kb-kholino':['atro'],'kb-otruyennia':['ryat','h'],'kb-analhetyky':['morfi'],'kb-snodiini':['sonya','w'],'kb-protyalerg':['sonya','w'],'kb-kardio':['capy','h'],'kb-hipertenz':['capy','h'],vitaminy:['capy','h']},
 TI={hormony:'syr',protyzapalni:'flame',biofarm:'anti',vitaminy:'orange'};
function confetti(){var C=['#ffcf3f','#2fcf86','#ff5442','#4fc0f5','#8b6cf0'],h='';for(var i=0;i<22;i++)h+='<i style="left:'+(i*4.5+Math.random()*3).toFixed(1)+'%;background:'+C[i%5]+';animation-delay:'+(Math.random()*.5).toFixed(2)+'s"></i>';return '<div class="cf" aria-hidden="true">'+h+'</div>'}
function resHero(p){return '<div class="sch">'+(p>=80?hero('capy','h'):p>=50?hero('kro','t'):hero('owl','s'))+'</div>'+(p>=80?confetti():'')}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function $(id){return document.getElementById(id)}
var app=$('app'),R=null;
// 23.12: усе, що пишеться в сторінку, проходить через em() — емодзі стають нашими іконками (у текстах для пересилання лишаються емодзі)
document.body.insertAdjacentHTML('afterbegin',sprite());
(function(){var d=Object.getOwnPropertyDescriptor(Element.prototype,'innerHTML');Object.defineProperty(app,'innerHTML',{get:function(){return d.get.call(this)},set:function(h){d.set.call(this,em(h))}})})();
function bar(){return '<div class="top"><a class="brand" href="#/" aria-label="EasyFarmMed — на головну">'+LOGO+'<span>Тренажер</span></a><a class="tg" href="https://t.me/easyfarmmed" target="_blank" rel="noopener">✈ Канал</a></div>'}
// 19.11: «правильно» = остання відповідь правильна (росте одразу під час проходження); «вивчено» = 2 правильні поспіль
function known(id){return (S.st[id]||{}).s>=1}
function prog(a){var n=a.filter(known).length,l=a.filter(learned).length;return '<div class="pb"><i style="width:'+(a.length?100*n/a.length:0)+'%"></i></div><span class="pn">'+n+' / '+a.length+' правильно'+(l?' · '+l+' вивчено':'')+'</span>'}
function pw(n,a,b,c){var d=n%10,h=n%100;return d==1&&h!=11?a:d>=2&&d<=4&&(h<12||h>14)?b:c}
function plural(n,a,b,c){var d=n%10,h=n%100;return n+' '+(d==1&&h!=11?a:d>=2&&d<=4&&(h<12||h>14)?b:c)}
// 22.11: дизайн — одна головна дія на екрані, теми списком, інструменти плитками, режими теми — списком
function ic(e){return '<span class="ic">'+e+'</span>'}
function rowProg(a){var n=a.filter(known).length;return '<span class="ts"><span class="pb"><i style="width:'+(a.length?100*n/a.length:0)+'%"></i></span>'+n+'/'+a.length+'</span>'}
function trow(t,sub){var a=ids(t);return '<a class="trow" href="#/t/'+t.slug+'"><span class="badge">'+(TI[t.slug]?icon(TI[t.slug]):esc(t.code))+'</span><span class="tm"><span class="tt">'+esc(t.title)+'</span>'+(sub?'<span class="tsub">'+sub+'</span>':'')+rowProg(a)+'</span><span class="chev">›</span></a>'}
function todayCard(){var D=dueIds(),sk=streak(),td=(S.days||{})[today()]||0,r=runOk(S.run)?S.run:null,
  any=Object.keys(S.st).some(function(k){var x=S.st[k];return x&&(x.c+x.w)>0}),nt=WB()[WB().length-1],main;
  var top='<div class="td-top"><span class="chip">🔥 '+(sk?plural(sk,'день','дні','днів')+' поспіль':'Почни серію')+'</span><span class="goal">Сьогодні '+Math.min(td,GOAL)+' з '+GOAL+(td>=GOAL?' ✓':'')+'<span class="pb"><i style="width:'+Math.min(100,100*td/GOAL)+'%"></i></span></span></div>';
  // 29.11: головна дія — «Готовий до пари» (тема тижня за 10 хв); повторення — друга кнопка; незавершений тест — тонкий рядок
  var a=ids(nt),C=cardIds(nt),kn=a.concat(C).filter(known).length,pm=prepMix(nt);
  main='<div class="td-k">Тема тижня</div><div class="td-h">'+esc(nt.title)+'</div><div class="td-s">10 хвилин: '+pm.nt+' тестів зошита'+(pm.nc?' + '+pm.nc+' картки':'')+(pm.nk?' + '+pm.nk+' тести КРОК':'')+' · '+kn+' з '+(a.length+C.length)+' правильно</div>'+
    '<button class="btn" id="bprep">✅ Підготуйся до пари</button>'+(D.length?'<button class="btn alt" id="brep">🔁 Повторення на сьогодні ('+Math.min(D.length,SER)+')</button>':'');
  if(window.FINAL){var F=finIds(),FA=F.a.concat(F.c,F.k),fk=FA.filter(known).length;   // 04.12: «Підсумковий» замість теми тижня
    main='<div class="td-k">Підсумковий</div><div class="td-h">Фармакологія: увесь семестр</div><div class="td-s">10 хвилин: 5 тестів зошита + 2 картки + 3 тести КРОК з поясненнями · '+fk+' з '+FA.length+' правильно</div>'+
      '<button class="btn" id="bfin0">✅ Готуюсь до підсумкового</button>'+(D.length?'<button class="btn alt" id="brep">🔁 Повторення на сьогодні ('+Math.min(D.length,SER)+')</button>':'')}
  var sub=r?'<div class="td-sub"><span class="tm">⏸ Не завершено: <b>'+esc(r.label)+'</b> · '+r.done+'/'+r.n+'</span><button class="lnk" id="brs">Продовжити</button><button class="rx" id="brn" aria-label="Скинути незавершений тест">✕</button></div>':'';
  // 24.11: нагадування від бота о 19:00 (лише в Telegram, коли вже є відповіді); 29.11 — одним дотиком
  var rem=TGW&&ON&&S.code&&any?(S.rem?'<div class="td-sub"><span class="tm mut">🔔 Нагадування о 19:00 увімкнено · вимкнути — /stop у чаті з ботом</span></div>'
    :'<div class="td-sub rem" id="remrow"><span class="tm">🔔 Нагадувати о 19:00, коли є що повторити</span><button class="lnk" id="brem">Увімкнути</button></div>'):'';
  return '<div class="today">'+(any?top:'')+main+sub+rem+'</div>'}
// 29.11: нагадування одним дотиком — дозвіл боту писати (requestWriteAccess) + підписаний запит (initData) у журнал подій;
// бот перевіряє підпис своїм токеном, вмикає нагадування і видаляє запис. Старий Telegram або збій — як раніше, через /start r_КОД.
function remindOn(cb){logEv('remind_on');
  function deep(){S.rem=1;save();openTg('https://t.me/EasyFarmMedBot?start=r_'+S.code);cb&&cb(true)}
  var can=TGW&&ON&&S.code&&TGW.requestWriteAccess&&(!TGW.isVersionAtLeast||TGW.isVersionAtLeast('6.9'));
  if(!can)return deep();
  try{TGW.requestWriteAccess(function(ok){if(!ok){logEv('remind_no');return cb&&cb(false)}
    api('/rest/v1/events',[{uid:S.uid,ev:'remind_req',p:{init:TGW.initData,code:S.code},src:S.lastSrc||S.src||null,tg:true}])
     .then(function(r){if(!r.ok)throw 0;S.rem=1;save();cb&&cb(true)}).catch(function(){deep()})})}catch(e){deep()}}
function remDone(ok){return '<span class="tm'+(ok?'':' mut')+'">'+(ok?'🔔 Готово! Бот напише о 19:00, коли буде що повторити':'Нагадування не увімкнено — можна пізніше')+'</span>'}
function bindRem(){var b=$('brem');if(b)b.onclick=function(){b.disabled=true;remindOn(function(ok){var row=$('remrow');if(row)row.innerHTML=em(remDone(ok))})};
  var b2=$('brem2');if(b2)b2.onclick=function(){b2.disabled=true;remindOn(function(ok){var c=$('remc');if(c)c.innerHTML=em(remDone(ok))})}}
// 29.11: онбординг — один екран (де вчишся, спеціальність, курс): знаємо, хто аудиторія; «Пропустити» — завжди
var UNI=[['nmu','НМУ ім. Богомольця'],['other','Інший медуніверситет']],SPC=[['med','Медицина'],['stom','Стоматологія'],['ped','Педіатрія'],['pharm','Фармація'],['psy','Мед. психологія'],['other','Інша']],
    KRS=[['2','2 курс'],['3','3 курс'],['4','4 курс'],['5','5–6 курс']],OBN=0;
function onboard(){var P={};OBN=1;
  function chips(g,L){return '<div class="chips" data-g="'+g+'">'+L.map(function(x){return '<button class="chp" data-v="'+x[0]+'">'+x[1]+'</button>'}).join('')+'</div>'}
  app.innerHTML=bar()+panel('Привіт! <em>Знайомимось</em>','Я Капі. Покажу лише те, що треба саме тобі.','capy','h')+'<p class="lead">Три дотики — і тренажер покаже потрібне саме тобі. Без реєстрації.</p>'+
   '<div class="sec">Де ти вчишся?</div>'+chips('u',UNI)+'<div class="sec">Спеціальність</div>'+chips('sp',SPC)+'<div class="sec">Курс</div>'+chips('c',KRS)+
   '<button class="btn" id="obok" disabled style="margin-top:20px">Готово →</button><button class="lnk mut" id="obsk" style="display:block;margin:0 auto">Пропустити</button>';
  app.querySelectorAll('.chips').forEach(function(g){g.querySelectorAll('.chp').forEach(function(b){b.onclick=function(){
    g.querySelectorAll('.chp').forEach(function(x){x.classList.remove('on')});b.classList.add('on');P[g.dataset.g]=b.dataset.v;$('obok').disabled=!(P.u&&P.sp)}})});
  $('obok').onclick=function(){OBN=0;S.prof={u:P.u,sp:P.sp,c:P.c||null,t:today()};save();logEv('profile',{u:P.u,sp:P.sp,c:P.c||null});window.scrollTo(0,0);home()};
  $('obsk').onclick=function(){OBN=0;S.prof={skip:1,t:today()};save();logEv('profile',{skip:1});window.scrollTo(0,0);home()}}
function home(){
  if(!S.prof)return (!anyAns()&&!S.wel)?welcome():onboard();OBN=0;
  var A=allIds(),W=A.filter(wrong),KA=allIds(KB()),nmix=Math.min(SER,A.length),other=S.prof.u=='other';
  var pr=kbPred(),FV=favIds();
  var kx=exRun(),pa=kbPred('all'),kk=KA.filter(known).length;
  var kbig=KB().length?'<div class="kbig"><div class="kh"><span class="kt"><b>База КРОК 1</b><i>'+plural(KA.length,'тест','тести','тестів')+' з буклетів 2007–2026, '+plural(SUBJ.length,'предмет','предмети','предметів')+'</i></span><span class="kow">'+hero('owl','s')+'</span></div>'+
    '<div class="kem">'+SUBJ.map(function(z){return '<button data-sj="'+z.k+'" aria-label="'+esc(z.t)+'">'+(({farm:'💊',pf:'🫀',pm:'🔬',bh:'🧬',fz:'⚡',an:'🦴',hs:'🧫',mb:'🦠',bl:'🧪',en:'🇬🇧'})[z.k]||'📚')+'<span>'+(({farm:'Фарма',pf:'Патфіз',pm:'Патан',bh:'Біохімія',fz:'Фізіо',an:'Анатомія',hs:'Гіста',mb:'Мікра',bl:'Біологія',en:'English'})[z.k]||esc(z.t))+'</span></button>'}).join('')+'</div>'+
    '<div class="kst">'+(kx?'🎓 Пробний КРОК триває · '+Object.keys(kx.a).length+' з '+kx.n:pa?'Прогноз КРОКу: <b>'+pa.p+' %</b>'+(pa.p>=PASS?' ✅':' · поріг '+PASS+' %'):kk?'<b>'+kk+'</b> правильних відповідей':'Справжні тести з іспитів минулих років')+'</div>'+
    '<div class="kbt"><button class="kb1" id="kbex">'+(kx?'▶ Продовжити КРОК':'🎓 Пробний КРОК')+'</button><button class="kb2" id="kbgo">Усі предмети</button></div></div>':'';
  // репліка Капі — за тим, що зараз важливо людині
  var due=dueIds().length,sk0=Math.max(streak(),dStreak()),td0=(S.days||{})[today()]||0,
    say=!anyAns()?'Почни з п\'ятірки дня: це 2 хвилини.':td0>=GOAL?'Мету дня виконано. Можна й мандаринку!':due>=5?'На повторення чекають '+plural(due,'питання','питання','питань')+'. Почнемо з них?':sk0>1?plural(sk0,'день','дні','днів')+' поспіль! Не зупиняйся.':'Помилки повертаються, доки не запам\'ятаєш.';
  app.innerHTML=bar()+panel('Тренажер <em>КРОК 1</em>',say,'capy','h')+
   (chOn()&&chK()>=1&&chK()<=CH.d?chCard():chCard()+dailyCard())+(other?kbig:'')+todayCard()+(GATE&&SUB!==true?'<div class="note">🎁 Перші '+FREE+' тестів — безкоштовно ('+Math.min(used(),FREE)+' з '+FREE+'). Далі — для підписників '+HANDLE+'.</div>':'')+
   (other?'':kbig)+
   '<div class="sec">Теми зошита</div>'+WB().reverse().map(function(t){return trow(t,plural(ids(t).length,'тест','тести','тестів')+(t.cards&&t.cards.length?' · '+plural(t.cards.length,'картка','картки','карток'):''))}).join('')+
   '<div class="sec">Тренування</div><div class="tiles">'+
    '<button class="tile night wide" id="bnight">'+ic('🌙')+'<span><b>Нічне чергування</b><i>Гра: врятуй трьох пацієнтів за 2 хвилини</i></span><span class="nga">'+hero('ryat','h')+'</span></button>'+
    '<button class="tile" data-n="'+nmix+'">'+ic('🎲')+'<b>Мікс тем</b><i>'+nmix+' тестів упереміш, як на іспиті</i></button>'+
    '<button class="tile" id="bw"'+(W.length?'':' disabled')+'>'+ic('🎯')+'<b>Мої помилки</b><i>'+(W.length?plural(W.length,'питання','питання','питань')+' з усіх тем':'поки немає')+'</i></button>'+
    (FV.length?'<button class="tile" id="bfvh">'+ic('⭐')+'<b>Обране</b><i>'+plural(FV.length,'питання','питання','питань')+'</i></button>':'')+
    '<button class="tile" id="bme">'+ic('📊')+'<b>Мій прогрес</b><i>слабкі теми й розумне тренування</i></button>'+
    '<button class="tile" id="bsh">'+ic('📤')+'<b>Поділитись</b><i>з одногрупниками</i></button>'+
    '<button class="tile prem'+(FV.length?'':' wide')+'" id="bexc">'+ic('💎')+'<b>Ексклюзив</b><i>матеріали EasyFarmMed — у боті</i></button>'+
   '</div>'+syncCard()+
   '<div class="foot">Навчальний матеріал, не клінічна рекомендація · '+(ON?'анонімна статистика відповідей (без імен) допомагає нам робити кращі ролики':'прогрес зберігається лише в цьому браузері')+'</div>';
  if($('kbex')){$('kbex').onclick=function(){if(exRun())examQ();else go('#/krok')};$('kbgo').onclick=function(){go('#/krok')};app.querySelectorAll('[data-sj]').forEach(function(b){b.onclick=function(){go('#/krok/'+b.dataset.sj)}})}
  bindSync();bindRep();bindRem();bindDaily();bindCh();$('bme').onclick=function(){go('#/me')};
  app.querySelectorAll('[data-n]').forEach(function(b){b.onclick=function(){start(shuffle(A).slice(0,+b.dataset.n),'Мікс усіх тем','mix',true,false)}});
  $('bw').onclick=function(){start(W,'Помилки з усіх тем','mix',true,false)};if($('bfvh'))$('bfvh').onclick=function(){start(FV,'Обране','mix',true,false)};
  $('bnight').onclick=function(){logEv('game',{from:'home',g:'shift'});location.href='/shift/?src=trainer'};
  $('bexc').onclick=function(){logEv('shop',{from:'home'});openTg('https://t.me/EasyFarmMedBot?start=shop')};
  $('bsh').onclick=function(){share('Тренажер тестів КРОК 1 з фармакології до робочого зошита: помилки повертаються, доки не запам\'ятаєш. Безкоштовно:','home')};
}
// ---- 29.11: База КРОК — кілька предметів (SUBJ), пробний КРОК, прогноз, пошук, обране, швидкий режим, топ-відповіді, буклети за роками ----
var PASS=64,XT=null,SUBJ=window.SUBJ||[{k:'farm',t:'Фармакологія'}];
function KBs(s){if(s=='all')return KB();return KB().filter(function(t){return (t.subj||'farm')==s})}
function sTitle(s){if(s=='all')return 'Усі предмети';var x=SUBJ.filter(function(z){return z.k==s})[0];return x?x.t:'Фармакологія'}
function sOk(s){return SUBJ.some(function(z){return z.k==s})}
function kbPred(s){s=s||'farm';var E=(S.exams||[]).filter(function(e){return (e.s||'farm')==s&&today()-e.d<=21});if(E.length){var e=E[E.length-1];return {p:e.p,src:'останнім пробним КРОКом ('+e.ok+' з '+e.n+')'}}
  var A=allIds(KBs(s)).filter(function(id){var x=S.st[id];return x&&(x.c+x.w)>0});if(A.length<20)return null;
  return {p:Math.round(100*A.filter(known).length/A.length),src:'твоїми відповідями в базі ('+A.length+')'}}
function predCard(pr){if(!pr)return '<div class="pred"><span class="pp">?</span><span class="pt"><b>Прогноз КРОКу</b><i>Пройди пробний КРОК або 20 тестів бази — покажу, чи склав би ти сьогодні.</i></span></div>';
  var ok=pr.p>=PASS;return '<div class="pred '+(ok?'ok':'no')+'"><span class="pp">'+pr.p+'%</span><span class="pt"><b>Якби КРОК був сьогодні: '+(ok?'склав ✅':'поки не склав')+'</b><i>поріг КРОКу — '+PASS+' % · за '+pr.src+'</i></span></div>'}
function favIds(){return Object.keys(S.fav||{}).filter(function(id){return S.fav[id]&&BY[id]})}
function exRun(){var x=S.ex;return x&&x.q&&x.q.length&&x.dl&&x.q.every(function(id){return BY[id]})?x:null}
function mmss(ms){var s=Math.max(0,Math.ceil(ms/1000)),m=Math.floor(s/60);return m+':'+('0'+s%60).slice(-2)}
function exBar(x){var lf=x.dl-Date.now(),a=Object.keys(x.a).length;
  return '<div class="resume"><span class="ri">🎓</span><span class="rt"><b>Пробний КРОК триває · '+esc(sTitle(x.s||'farm'))+'</b><i>'+a+' з '+x.n+' відповідей · '+(lf>0?'залишилось '+mmss(lf):'час вийшов')+'</i></span><button class="btn sm" id="bxr">'+(lf>0?'Продовжити':'Результат')+'</button></div>'}
// 30.11: комплексний КРОК (s='all') — питання з УСІХ предметів, частки орієнтовно; спершу ті, яких людина ще не бачила
var XW={pf:13,pm:13,farm:13,bh:12,fz:11,mb:11,an:10,hs:9,bl:8};
function freshFirst(a){a=shuffle(a);return a.filter(function(id){var x=S.st[id];return !x||!(x.c+x.w)}).concat(a.filter(function(id){var x=S.st[id];return x&&(x.c+x.w)}))}
function mixAll(n){var Z=SUBJ.filter(function(z){return z.k!='en'&&allIds(KBs(z.k)).length}),W=0;Z.forEach(function(z){W+=XW[z.k]||8});
  var c=Z.map(function(z){var e=n*(XW[z.k]||8)/W;return {k:z.k,n:Math.floor(e),r:e-Math.floor(e)}}),left=n-c.reduce(function(a,b){return a+b.n},0);
  c.slice().sort(function(a,b){return b.r-a.r}).slice(0,left).forEach(function(x){x.n++});
  var q=[];c.forEach(function(x){q=q.concat(freshFirst(allIds(KBs(x.k))).slice(0,x.n))});return shuffle(q)}
function examStart(n,s){s=s||'farm';if(locked())return gate();var q=s=='all'?mixAll(n):shuffle(allIds(KBs(s))).slice(0,n);S.ex={q:q,a:{},i:0,n:q.length,s:s,t0:Date.now(),dl:Date.now()+q.length*60000,l:S.exl?1:0};save();logEv('exam_start',{n:q.length,s:s,learn:S.exl?1:0});examQ()}
// 30.11: два режими пробного КРОКу — «Іспит» (відповіді в кінці) і «З відповідями» (правильна одразу після відповіді); вибір пам'ятається (S.exl)
function exMode(){return '<button class="exsw'+(S.exl?' on':'')+'" type="button"><span class="ei">'+(S.exl?'📖':'🎓')+'</span><span class="tm"><b>Показувати відповідь одразу</b><small>'+exTxt()+'</small></span><span class="sw'+(S.exl?' on':'')+'"><i></i></span></button>'}
function exTxt(){return S.exl?'після кожного питання — Пані КРОК і правильна відповідь':'вимкнено — як на іспиті: усі відповіді в кінці'}
function bindExMode(){app.querySelectorAll('.exsw').forEach(function(b){b.onclick=function(){S.exl=S.exl?0:1;save();b.classList.toggle('on',!!S.exl);b.querySelector('.sw').classList.toggle('on',!!S.exl);b.querySelector('small').textContent=exTxt();b.querySelector('.ei').innerHTML=em(S.exl?'📖':'🎓')}})}
function examQ(){var x=exRun();clearInterval(XT);if(!x)return go('#/krok');if(Date.now()>=x.dl)return examEnd(true);
  var LF=x.q.filter(function(id){return !(id in x.a)});if(!LF.length)return examEnd(false);
  var i=x.i%x.n,k=0;while(k<x.n&&(x.q[i] in x.a)){i=(i+1)%x.n;k++}x.i=i;
  var id=x.q[i],t=BY[id],ord=shuffle(t.o.map(function(_,j){return j})),done=x.n-LF.length;window.scrollTo(0,0);document.onkeydown=null;
  app.innerHTML=bar()+'<div class="exh"><span class="ext">⏱ <span id="tmr">'+mmss(x.dl-Date.now())+'</span></span><span>'+done+' з '+x.n+' відповідей</span></div><div class="bar"><i style="width:'+(100*done/x.n)+'%"></i></div>'+
   '<div class="q"><small>ПРОБНИЙ КРОК'+(x.l?' · З ВІДПОВІДЯМИ':'')+' · '+esc(sTitle(x.s||'farm')).toUpperCase()+' · ПИТАННЯ '+(i+1)+' З '+x.n+'</small>'+esc(t.q)+'</div>'+
   ord.map(function(kk,j){return '<button class="opt" data-k="'+kk+'"><i>'+L[j]+'</i><span>'+esc(t.o[kk])+'</span></button>'}).join('')+
   '<div id="exf"></div><div class="row" id="exr"><button class="btn sm alt" id="exs">Пропустити →</button><button class="btn sm alt" id="exe">Завершити</button></div>'+
   '<p class="cov" style="margin-top:10px">'+(x.l?'Режим «з відповідями»: після кожної відповіді видно правильну. Результат і розбір — у кінці.':'Як на іспиті — без підказок: відповіді й розбір у кінці.')+' Пропущені питання повернуться.</p>';
  var bs=app.querySelectorAll('.opt'),busy=0;bs.forEach(function(b){b.onclick=function(){if(busy)return;busy=1;x.a[id]=+b.dataset.k;x.i=i+1;save();
    if(!x.l){b.classList.add('sel');return setTimeout(examQ,150)}
    var g=+b.dataset.k===t.k;bs.forEach(function(o){var kk=+o.dataset.k;o.disabled=true;if(kk===t.k)o.classList.add('ok');else if(o===b)o.classList.add('bad');else o.classList.add('dim')});
    $('exf').innerHTML=em(krok(g,t,+b.dataset.k))+'<button class="rq" id="brq"'+(S.rpt&&S.rpt[id]?' disabled>✓ Повідомлення надіслано':'>'+em('⚠ Помилка в питанні?'))+'</button>';if($('brq'))$('brq').onclick=function(){report(t,t.o[+b.dataset.k])};try{if(TGW&&TGW.HapticFeedback)TGW.HapticFeedback.notificationOccurred(g?'success':'error')}catch(e){}
    $('exr').innerHTML='<button class="btn" id="exn">Далі →</button><button class="btn sm alt" id="exe">Завершити</button>';
    $('exn').onclick=examQ;$('exe').onclick=function(){if(confirm('Завершити пробний КРОК? Питання без відповіді зарахуються як помилки.'))examEnd(false)};
    document.onkeydown=function(e){if(e.key=='Enter'||e.key==' '){e.preventDefault();examQ()}};$('exn').scrollIntoView({block:'nearest',behavior:'smooth'})}});
  document.onkeydown=function(e){var n=parseInt(e.key,10);if(n>=1&&n<=bs.length)bs[n-1].click()};
  $('exs').onclick=function(){x.i=i+1;save();examQ()};
  $('exe').onclick=function(){if(confirm('Завершити пробний КРОК? Питання без відповіді зарахуються як помилки.'))examEnd(false)};
  XT=setInterval(function(){var e=$('tmr');if(!e||!S.ex){clearInterval(XT);return}var ms=S.ex.dl-Date.now();e.textContent=mmss(ms);if(ms<=60000)e.parentNode.classList.add('warn');if(ms<=0){clearInterval(XT);examEnd(true)}},1000)}
function examEnd(timeout){clearInterval(XT);var x=S.ex;if(!x)return go('#/krok');delete S.ex;document.onkeydown=null;window.scrollTo(0,0);
  var sj=x.s||'farm',stl=sTitle(sj),ok=0,ans=0,by={},miss=[];
  x.q.forEach(function(id){var t=BY[id];if(!t)return;var a=x.a[id],g=a===t.k,tp=sj=='all'?sTitle(TS_OF(id)):t.topic;by[tp]=by[tp]||[0,0];by[tp][1]++;if(g){ok++;by[tp][0]++}else miss.push(id);
    if(a!=null){ans++;var s=st(id);if(g){s.c++;s.s++}else{s.w++;s.s=0}sched(s,g);markDay();logAns(t,g,true,'exam')}});
  var p=Math.round(100*ok/x.n),pass=p>=PASS,sec=Math.round((Math.min(Date.now(),x.dl)-x.t0)/1000),col=pass?'var(--teal)':p>=50?'#f59a23':'var(--red)';
  S.exams=(S.exams||[]).concat([{d:today(),n:x.n,ok:ok,p:p,s:sj}]).slice(-30);save();
  logEv('exam_finish',{n:x.n,ok:ok,p:p,pass:pass?1:0,ans:ans,sec:sec,timeout:timeout?1:0,s:sj});
  var rows=Object.keys(by).map(function(k){return [k,by[k][0],by[k][1]]}).sort(function(a,b){return a[1]/a[2]-b[1]/b[2]});
  var txt=(pass?'Склав пробний КРОК: ':'Пробний КРОК: ')+stl.toLowerCase()+' — '+p+'% ('+ok+' з '+x.n+'), поріг — '+PASS+' %. Перевір себе — безкоштовно, у Telegram:';
  app.innerHTML=bar()+'<h1>'+(pass?'Склав <em>КРОК</em> ✅':timeout?'Час <em>вийшов</em>':'Поки не <em>склав</em>')+'</h1><p class="lead">Пробний КРОК · '+esc(stl.toLowerCase())+' · '+plural(x.n,'питання','питання','питань')+'</p>'+
   '<div class="score"><div class="ring" style="--p:'+p+';--c:'+col+'"><b>'+p+'%</b></div><div class="sc"><b>'+ok+' з '+x.n+'</b>правильно · поріг КРОКу '+PASS+' %<br>'+(timeout?'час вийшов':'час: '+mmss(sec*1000))+(ans<x.n?' · без відповіді: '+(x.n-ans):'')+'</div>'+resHero(p)+'</div>'+
   '<p class="lead">'+(pass?(p>=85?'Пані КРОК аплодує. Тримай рівень — повторюй помилки.':'Склав! Запас невеликий — пройди помилки, щоб він виріс.'):'До порогу — '+(PASS-p)+' %. Почни з найслабших тем нижче.')+'</p>'+
   (miss.length?'<button class="btn" id="b2">Пройти помилки ('+miss.length+')</button>':'')+
   '<button class="btn alt" id="bxa">Ще один пробний КРОК</button>'+
   '<h2>'+(sj=='all'?'За предметами':'За темами')+' — найслабші зверху</h2><div class="mlist">'+rows.map(function(r){var q=Math.round(100*r[1]/r[2]);return '<div class="mrow"><span class="tm">'+esc(r[0])+'<small>'+r[1]+' з '+r[2]+' · '+q+'%</small><span class="pb"><i style="width:'+q+'%;background:'+(q>=PASS?'var(--teal)':q>=50?'#f59a23':'var(--red)')+'"></i></span></span></div>'}).join('')+'</div>'+
   '<div class="row nav"><button class="btn sm alt" data-go="#/krok'+(sj=='all'?'':'/'+sj)+'">'+(sj=='all'?'До бази КРОК':'До бази: '+esc(stl))+'</button><button class="btn sm alt" data-go="#/">Усі теми</button></div>'+
   '<button class="btn share" id="bsh">📤 Поділитись результатом</button><button class="btn alt" id="bimg">🖼 Картинка результату для сторіс</button>'+
   (miss.length?'<h2>Помилки — правильні відповіді</h2><ul class="list">'+miss.map(function(i){var t=BY[i];return '<li><small>'+(sj=='all'?esc(sTitle(TS_OF(i)))+' · ':'')+esc(t.topic)+'</small>'+esc(t.q)+'<br><b>✓ '+esc(t.o[t.k])+'</b></li>'}).join('')+'</ul>':'');
  if($('b2'))$('b2').onclick=function(){start.opt={subj:sj=='all'?null:sj};start(miss,'Помилки пробного КРОКу','krokmix',true,false)};
  $('bxa').onclick=function(){examStart(x.n,sj)};
  app.querySelectorAll('[data-go]').forEach(function(b){b.onclick=function(){go(b.dataset.go)}});
  $('bsh').onclick=function(){logEv('share',{tag:'exam'});shareLink(txt,shareUrl(p,'share-exam'))};
  $('bimg').onclick=function(){shareImg({pct:p,ok:ok,a:x.n,title:'Пробний КРОК · '+stl.toLowerCase(),duel:pass?'Склав! Поріг '+PASS+' %':'Поріг '+PASS+' % — ще трохи',text:txt})}}
// пошук по всіх тестах (бази всіх предметів + зошити): назва препарату чи слово; і/и, є/е, ї/і — однаково
function nrm(s){return String(s).toLowerCase().replace(/[ʼ’'`]/g,'').replace(/[иы]/g,'і').replace(/ё/g,'е').replace(/ї/g,'і').replace(/є/g,'е')}
var NX=null;function search(q,sj){if(!NX){NX={};TOPICS.forEach(function(t){t.tests.forEach(function(x){NX[x.id]=nrm(x.q+' '+x.o.join(' '))})})}
  var w=nrm(q).split(/\s+/).filter(function(s){return s.length>=2}).map(function(s){return s.length>=6?s.slice(0,s.length-2):s});if(!w.length)return [];   // «гіпоксія» знайде й «гіпоксії»
  return Object.keys(NX).filter(function(id){return (!sj||(TS_OF(id)==sj))&&w.every(function(s){return NX[id].indexOf(s)>=0})})}
var TSUB=null;function TS_OF(id){if(!TSUB){TSUB={};TOPICS.forEach(function(t){t.tests.forEach(function(x){TSUB[x.id]=t.krok?(t.subj||'farm'):'wb'})})}return TSUB[id]}
function bindSearch(sj){var inp=$('kq'),out=$('kres'),tm=null;if(!inp)return;
  inp.oninput=function(){clearTimeout(tm);tm=setTimeout(function(){var v=inp.value.trim();if(nrm(v).replace(/\s/g,'').length<3){out.innerHTML='';return}
    var F=search(v,sj=='farm'?null:sj);if(sj=='farm')F=F.filter(function(id){var z=TS_OF(id);return z=='farm'||z=='wb'});
    var kb=F.filter(function(id){return TS_OF(id)!='wb'}).length;
    out.innerHTML=F.length?'<div class="krh"><span>Знайдено: <b>'+F.length+'</b>'+(kb&&kb<F.length?' (КРОК — '+kb+', зошит — '+(F.length-kb)+')':'')+'</span><button class="btn sm" id="kgo">Тренувати '+Math.min(F.length,50)+'</button></div>'+
      F.slice(0,6).map(function(id){var t=BY[id];return '<div class="kri"><small>'+esc(t.topic)+'</small>'+esc(t.q.length>140?t.q.slice(0,140)+'…':t.q)+'<b>✓ '+esc(t.o[t.k])+'</b></div>'}).join('')+(F.length>6?'<div class="kri mut">…і ще '+(F.length-6)+'</div>':'')
      :'<div class="kri mut">Нічого не знайдено. Спробуй іншу форму слова.</div>';
    if($('kgo'))$('kgo').onclick=function(){logEv('search',{q:nrm(v).slice(0,20),n:F.length,s:sj});start.opt={subj:sj};start(shuffle(F).slice(0,50),'Пошук: '+v,'krokmix',true,false)}},250)}}
// вибір предмета
function krokChooser(){var x=exRun();
  app.innerHTML=bar()+'<a class="back" href="#/">← На головну</a><h1>База <em>КРОК</em></h1><p class="lead">Справжні тести КРОК 1 з буклетів 2007–2026. Пройди комплексний КРОК або обери предмет.</p>'+
   (x?exBar(x):'')+(SUBJ.length>1?'<div class="cx"><b>🎓 Комплексний КРОК — усі предмети</b><i>Як справжній іспит: питання з усіх '+SUBJ.filter(function(z){return z.k!='en'}).length+' предметів упереміш, щоразу новий набір (спершу ті, яких ти ще не бачив).'+(kbPred('all')?' Прогноз: '+kbPred('all').p+' %'+(kbPred('all').p>=PASS?' ✅':''):'')+'</i>'+exMode()+'<button class="btn" id="bxa50">50 питань · 50 хв</button><button class="btn alt" id="bxa150">Повний КРОК: 150 питань</button></div><div class="sec">Окремий предмет</div>':'')+'<div class="mlist">'+SUBJ.map(function(z){var A=allIds(KBs(z.k)),kn=A.filter(known).length,pr=kbPred(z.k);
     return '<button class="mrow" data-s="'+z.k+'">'+ic(({farm:'💊',pf:'🫀',pm:'🔬',bh:'🧬',fz:'⚡',an:'🦴',hs:'🧫',mb:'🦠',bl:'🧪',en:'🇬🇧'})[z.k]||'📚')+'<span class="tm">'+esc(z.t)+'<small>'+plural(A.length,'тест','тести','тестів')+' · '+kn+' правильно'+(pr?' · прогноз '+pr.p+' %'+(pr.p>=PASS?' ✅':''):'')+'</small><span class="pb"><i style="width:'+(A.length?100*kn/A.length:0)+'%"></i></span></span><span class="chev">›</span></button>'}).join('')+
   '</div><div class="foot">Тести КРОК — дослівно; до найчастіших питань фармакології є наші пояснення. У буклетах 2021–2026 офіційного ключа немає, там відповідь визначили ми (позначка «наш розбір»). Помітив помилку — натисни «Помилка в питанні?» під тестом. Навчальний матеріал, не клінічна рекомендація.</div>';
  if($('bxr'))$('bxr').onclick=examQ;bindExMode();if($('bxa50')){$('bxa50').onclick=function(){examStart(50,'all')};$('bxa150').onclick=function(){examStart(150,'all')}}
  app.querySelectorAll('[data-s]').forEach(function(b){b.onclick=function(){go('#/krok/'+b.dataset.s)}})}
function krokHome(s){s=s||'farm';var stl=sTitle(s),far=s=='farm';
  var KL=KBs(s),A=allIds(KL),W=A.filter(wrong),n=A.filter(known).length,FV=favIds().filter(function(id){return TS_OF(id)==s}),x=exRun(),YA=A.filter(function(id){return BY[id].y}),YR=years(s),RP=YA.filter(function(id){return BY[id].y.length>1});
  if(S.ex&&!x){delete S.ex;save()}
  function O(){start.opt={subj:s}}
  app.innerHTML=bar()+'<a class="back" href="#/krok">'+(SUBJ.length>1?'← Усі предмети':'← На головну')+'</a><h1>База КРОК: <em>'+esc(stl)+'</em></h1><p class="lead">'+plural(A.length,'тест','тести','тестів')+' КРОК 1 — дослівно, як на іспитах минулих років · '+n+' правильно</p>'+
   resumeCard()+(x?exBar(x):'')+predCard(kbPred(s))+
   exMode()+'<button class="btn" id="bx50">🎓 Пробний КРОК: 50 питань · 50 хв</button>'+
   '<div class="srch"><input id="kq" type="search" placeholder="Пошук: '+(far?'препарат':'слово')+' або фраза" autocomplete="off" enterkeyhint="search"><div id="kres"></div></div>'+
   '<div class="mlist">'+
    '<button class="mrow" id="bmx">'+ic('🎲')+'<span class="tm">Мікс бази: '+SER+' тестів<small>швидке тренування з усіх тем</small></span><span class="chev">›</span></button>'+
    (far?'<button class="mrow" id="btop">'+ic('🏆')+'<span class="tm">Топ-відповіді КРОКу<small>препарати, які найчастіше є правильною відповіддю</small></span><span class="chev">›</span></button>':'')+
    (YR.length?'<button class="mrow" id="byr">'+ic('📅')+'<span class="tm">Буклети за роками<small>КРОК '+YR[YR.length-1]+'–'+YR[0]+' · '+plural(YA.length,'тест','тести','тестів')+' з роком</small></span><span class="chev">›</span></button>':'')+
    (RP.length?'<button class="mrow" id="brp">'+ic('🔁')+'<span class="tm">Повторювались на КРОКу<small>'+plural(RP.length,'питання','питання','питань')+', що траплялись 2+ роки — найімовірніші</small></span><span class="chev">›</span></button>':'')+
    '<button class="mrow" id="bfv"'+(FV.length?'':' disabled')+'>'+ic('⭐')+'<span class="tm">Обране<small>'+(FV.length?plural(FV.length,'питання','питання','питань'):'тисни ☆ на питанні, щоб зберегти складне')+'</small></span><span class="chev">›</span></button>'+
    '<button class="mrow" id="bw"'+(W.length?'':' disabled')+'>'+ic('🎯')+'<span class="tm">Помилки з бази<small>'+(W.length?plural(W.length,'питання','питання','питань'):'поки немає')+'</small></span><span class="chev">›</span></button>'+
    '<button class="mrow" id="bx150">'+ic('📝')+'<span class="tm">Великий пробний КРОК<small>'+Math.min(150,A.length)+' питань · '+Math.min(150,A.length)+' хв</small></span><span class="chev">›</span></button>'+
    '<button class="mrow" id="bfz2">'+ic('⚡')+'<span class="tm">Швидкий режим<small>після правильної відповіді — одразу далі</small></span><span class="sw'+(S.fast?' on':'')+'"><i></i></span></button>'+
   '</div>'+
   '<div class="sec">Теми</div>'+KL.map(function(t){return trow(t,plural(ids(t).length,'тест','тести','тестів'))}).join('')+
   '<div class="foot">Тести КРОК — дослівно; до найчастіших питань фармакології є наші пояснення. Навчальний матеріал, не клінічна рекомендація.</div>';
  bindExMode();$('bx50').onclick=function(){examStart(50,s)};$('bx150').onclick=function(){examStart(150,s)};if($('bxr'))$('bxr').onclick=examQ;
  $('bmx').onclick=function(){O();start(shuffle(A).slice(0,SER),'Мікс бази · '+stl,'krokmix',true,false)};
  if($('btop'))$('btop').onclick=function(){go('#/krok/farm/top')};if($('byr'))$('byr').onclick=function(){go('#/krok/'+s+'/years')};
  if($('brp'))$('brp').onclick=function(){O();start(series(RP,20),'Повторювались на КРОКу · '+stl,'krokmix',true,false)};
  $('bfv').onclick=function(){O();start(FV,'Обране · '+stl,'krokmix',true,false)};
  $('bw').onclick=function(){O();start(W,'Помилки з бази · '+stl,'krokmix',true,false)};
  $('bfz2').onclick=function(){S.fast=!S.fast;save();this.querySelector('.sw').classList.toggle('on',!!S.fast)};
  bindSearch(s)}
// 29.11: буклети за роками (поле y — роки КРОКу; тест, що був кілька років, є в кожному з них)
function years(s){var o={};allIds(KBs(s||'farm')).forEach(function(id){(BY[id].y||[]).forEach(function(y){o[y]=1})});return Object.keys(o).map(Number).sort(function(a,b){return b-a})}
function krokYears(s){s=s||'farm';var Y=years(s),A=allIds(KBs(s));logEv('years',{s:s});
  app.innerHTML=bar()+'<a class="back" href="#/krok/'+s+'">← База: '+esc(sTitle(s))+'</a><h1>Буклети <em>за роками</em></h1><p class="lead">'+esc(sTitle(s))+': тести КРОК 1 за роками іспиту. Питання, що траплялись кілька років, позначені 🔁 — їх найчастіше повторюють.</p><div class="mlist">'+
   Y.map(function(y){var a=A.filter(function(id){return (BY[id].y||[]).indexOf(y)>=0}),kn=a.filter(known).length,rp=a.filter(function(id){return BY[id].y.length>1}).length;
     return '<button class="mrow" data-y="'+y+'">'+ic('📅')+'<span class="tm">КРОК '+y+'<small>'+plural(a.length,'тест','тести','тестів')+(rp?' · 🔁 '+rp:'')+' · '+kn+' правильно</small><span class="pb"><i style="width:'+(a.length?100*kn/a.length:0)+'%"></i></span></span><span class="chev">›</span></button>'}).join('')+
   '</div><div class="foot">Роки — за джерелом тестів. Навчальний матеріал, не клінічна рекомендація.</div>';
  app.querySelectorAll('[data-y]').forEach(function(b){b.onclick=function(){var y=+b.dataset.y,a=A.filter(function(id){return (BY[id].y||[]).indexOf(y)>=0});start.opt={subj:s};start(a,'КРОК '+y+' · '+sTitle(s),'krokmix',true,false)}})}
function krokTop(){var T=window.KTOP||[];logEv('top');
  app.innerHTML=bar()+'<a class="back" href="#/krok/farm">← База: Фармакологія</a><h1>Топ-відповіді <em>КРОКу</em></h1><p class="lead">Препарати, які найчастіше є правильною відповіддю в базі КРОК. Знаєш їх — закриваєш десятки питань.</p>'+
   '<button class="btn" id="btall">🏆 Тренувати топ-10 (20 тестів)</button><div class="mlist">'+
   T.map(function(x,i){var kn=x.ids.filter(known).length;return '<button class="mrow" data-i="'+i+'"><span class="rk">'+(i+1)+'</span><span class="tm">'+esc(x.a)+'<small>правильна відповідь '+plural(x.n,'раз','рази','разів')+' · '+kn+' з '+x.ids.length+' правильно</small></span><span class="chev">›</span></button>'}).join('')+
   '</div><div class="foot">Порахував за базою КРОК у тренажері: скільки разів препарат — правильна відповідь.</div>';
  app.querySelectorAll('[data-i]').forEach(function(b){b.onclick=function(){var x=T[+b.dataset.i];start.opt={subj:'farm'};start(x.ids,'Топ КРОКу · '+x.a,'krokmix',true,false)}});
  $('btall').onclick=function(){var a=[];T.slice(0,10).forEach(function(x){a=a.concat(x.ids)});start.opt={subj:'farm'};start(shuffle(a).slice(0,20),'Топ-відповіді КРОКу','krokmix',true,false)}}
function topic(slug){
  var t=TOPICS.filter(function(x){return x.slug==slug})[0];if(!t)return home();
  var a=ids(t),W=a.filter(wrong),F=a.filter(function(i){return !learned(i)}),n=a.filter(known).length,C=(t.cards||[]).map(function(q){return q.id});
  app.innerHTML=bar()+(t.krok?'<a class="back" href="#/krok/'+(t.subj||'farm')+'">← База: '+esc(sTitle(t.subj||'farm'))+'</a>':'<a class="back" href="#/">← Усі теми</a>')+'<h1>'+esc(t.title)+'</h1><p class="lead">'+esc(t.code)+' · '+plural(a.length,'тест','тести','тестів')+(t.krok?' бази КРОК':' у форматі КРОК 1')+'</p>'+
   (S.run&&S.run.key==slug?resumeCard():'')+
   '<div class="sumc"><span class="tm"><span class="big">'+n+' <small>з '+a.length+'</small></span><span class="ts">правильно · '+a.filter(learned).length+' вивчено · найкраще '+(S.best[slug]||0)+' з '+a.length+'</span><span class="pb"><i style="width:'+(a.length?100*n/a.length:0)+'%"></i></span></span>'+(TH[slug]?hero(TH[slug][0],TH[slug][1]):hero('kro',!n?'t':'h'))+'</div>'+
   '<button class="btn" id="b1">'+(left(a)?'Почати: ':'Ще раз: ')+plural(Math.min(SER,a.length),'тест','тести','тестів')+'</button>'+
   '<div class="sec">Інші режими</div><div class="mlist">'+
   (!t.krok&&C.length?'<button class="mrow" id="bpr">'+ic('✅')+'<span class="tm">Готовий до пари<small>10 хвилин: тести зошита + картки препаратів</small></span><span class="chev">›</span></button>':'')+
   (t.kb&&t.kb.length?'<button class="mrow" id="bkb">'+ic('🎓')+'<span class="tm">Тести КРОК до теми ('+t.kb.length+')<small>справжні питання іспитів минулих років · '+t.kb.filter(known).length+' правильно</small></span><span class="chev">›</span></button>':'')+
   (a.length>SER?'<button class="mrow" id="ball">'+ic('📝')+'<span class="tm">Усі тести підряд ('+a.length+')<small>довго — як на модулі</small></span><span class="chev">›</span></button>':'')+
   (t.warm&&t.warm.length?'<button class="mrow" id="bwu">'+ic('🔥')+'<span class="tm">Розминка<small>'+plural(t.warm.length,'просте питання','прості питання','простих питань')+' перед тестами</small></span><span class="chev">›</span></button>':'')+
   (C.length?'<button class="mrow" id="bcd">'+ic('💊')+'<span class="tm">Картки препаратів<small>по 10 · ефекти, механізм, група · '+C.filter(known).length+' з '+C.length+'</small></span><span class="chev">›</span></button>':'')+
   '<button class="mrow" id="b2"'+(W.length?'':' disabled')+'>'+ic('🎯')+'<span class="tm">Лише помилки<small>'+(W.length?plural(W.length,'питання','питання','питань'):'поки немає')+'</small></span><span class="chev">›</span></button>'+
   '<button class="mrow" id="b3"'+(F.length&&F.length<a.length?'':' disabled')+'>'+ic('📌')+'<span class="tm">Невивчені<small>'+(F.length&&F.length<a.length?plural(F.length,'питання','питання','питань'):'з\'являться після першого проходження')+'</small></span><span class="chev">›</span></button>'+
   '</div><div class="foot">Навчальний матеріал, не клінічна рекомендація</div>';
  if($('bcd'))$('bcd').onclick=function(){startCards(t)};
  if($('bwu'))$('bwu').onclick=function(){start(t.warm.map(function(q){return q.id}),'Розминка · '+t.title,slug,false,false,true)};
  $('b1').onclick=function(){startSeries(t)};if($('ball'))$('ball').onclick=function(){start(a,t.title,slug,false,true)};if($('bpr'))$('bpr').onclick=function(){startPrep(t)};
  if($('bkb'))$('bkb').onclick=function(){start(series(t.kb,SER),'КРОК до теми · '+t.title,slug,true,false)};
  $('b2').onclick=function(){start(W,t.title,slug,false,false)};$('b3').onclick=function(){start(F,t.title,slug,false,false)};
}
function start(list,label,key,mixed,full,warm,cards){var o=start.opt||{};start.opt=null;if(!list.length)return;logEv('start',{key:key,n:list.length,warm:!!warm,ser:o.ser?1:0,prep:o.prep?1:0,duel:o.duel?1:0,fin:o.fin?1:0,dl:o.daily||0});var Q0=o.fixed?list.slice():shuffle(list);if(start.first){var f0=start.first;Q0=[f0].concat(Q0.filter(function(x){return x!=f0}));start.first=null}R={q:Q0,all:list.slice(),n:list.length,done:0,first:{},miss:[],label:label,key:key,mixed:mixed,full:full,warm:!!warm,cards:!!cards,ser:o.ser||null,prep:!!o.prep,fin:!!o.fin,duel:o.duel||null,subj:o.subj||null,daily:o.daily||null};keepRun();window.scrollTo(0,0);next()}
// 19.11: незавершений тест не губиться — зберігається після кожної відповіді (у браузері й на сервері разом із прогресом)
function keepRun(){S.rt=Date.now();if(R){S.run=JSON.parse(JSON.stringify(R))}else delete S.run;save()}
function runOk(r){return r&&r.q&&r.q.length&&r.all&&r.q.every(function(id){return BY[id]})}
function resume(){var r=S.run;if(!runOk(r))return;logEv('resume',{key:r.key});R=JSON.parse(JSON.stringify(r));window.scrollTo(0,0);next()}
function restart(){var r=S.run;if(!r)return;if(r.daily)return startDaily();start.opt={ser:r.ser,prep:r.prep,fin:r.fin,duel:r.duel};start(r.all.filter(function(id){return BY[id]}),r.label,r.key,r.mixed,r.full,r.warm,r.cards)}
// 20.11: тонка смужка замість великої картки (користувач: «маячить в очі»); ✕ — скинути незавершений тест
function resumeCard(){var r=S.run;if(!runOk(r))return '';var a=Object.keys(r.first||{}).length;
  return '<div class="resume"><span class="ri">⏸</span><span class="rt"><b>'+esc(r.label)+'</b><i>не завершено · '+r.done+'/'+r.n+'</i></span>'+
   '<button class="btn sm" id="brs">Продовжити</button><button class="rx" id="brn" aria-label="Скинути незавершений тест" title="Скинути">✕</button></div>'}
function dropRun(){delete S.run;S.rt=Date.now();save();route()}
function bindResume(){if($('brs'))$('brs').onclick=resume;if($('brn'))$('brn').onclick=dropRun}
function next(){
  next.tk=(next.tk||0)+1;
  if(!R)return home();if(!R.q.length)return finish();if(!R.warm&&!R.duel&&!R.daily&&locked())return gate();GSHOW=0;   // виклик (≤10 питань) доводимо до результату без замка
  var id=R.q[0],t=BY[id],ord=shuffle(t.o.map(function(_,k){return k})),fv=!!(S.fav&&S.fav[id]);window.scrollTo(0,0);
  var kind=R.warm?'РОЗМИНКА':id.slice(0,3)=='dc-'?'КАРТКА ПРЕПАРАТУ':'ТЕСТ';
  app.innerHTML=bar()+'<div class="bar"><i style="width:'+(100*R.done/R.n)+'%"></i></div><div class="meta"><span class="ml"><button class="mback" id="bhome" title="На головну" aria-label="На головну">←</button>'+(R.daily?'🧩 П\'ятірка №'+R.daily:R.done+' з '+R.n+' зараховано')+'</span>'+(R.daily?'<span>питання '+Math.min(dCnt(R.daily)+1,dIds(R.daily).length)+' з '+dIds(R.daily).length+'</span>':'<span>залишилось: '+R.q.length+'</span>')+'</div>'+
   '<div class="qtools"><button class="fav'+(fv?' on':'')+'" id="bfav">'+(fv?'★ В обраному':'☆ В обране')+'</button><button class="fz'+(S.fast?' on':'')+'" id="bfz" title="Після правильної відповіді — одразу далі">⚡ Швидко</button></div>'+
   '<div class="q"><small>'+(t.y?'КРОК '+t.y.join(', ')+(t.y.length>1?' · 🔁 '+t.y.length+' РОКИ':'')+' · ':'')+(t.a?'ВІДПОВІДЬ — НАШ РОЗБІР · ':'')+(R.mixed?esc(t.topic).toUpperCase()+' · ':'')+kind+(t.m?' · КІЛЬКА ПРАВИЛЬНИХ':'')+(R.first[id]===false?' · ЩЕ РАЗ':'')+'</small>'+esc(t.q)+'</div>'+(t.m&&(S.hm||0)<3?'<div class="mhint">☑️ Тут кілька правильних: познач <b>усі</b>, потім натисни «Перевірити»</div>':'')+
   ord.map(function(k,j){return '<button class="opt'+(t.m?' mul':'')+'" data-k="'+k+'"><i>'+(t.m?'':L[j])+'</i><span>'+esc(t.o[k])+'</span></button>'}).join('')+
   (t.m?'<button class="btn" id="chk" disabled>Перевірити</button>':'')+'<div id="fb"></div>'+
   '<button class="endb" id="bend">'+(Object.keys(R.first).length?'Завершити тест і побачити результат':'✕ Вийти')+'</button>';
  $('bend').onclick=function(){finish(true)};
  $('bhome').onclick=function(){go('#/')};   // 07.12: стрілочка в шапці — на головну; S.run збережено, тест можна продовжити
  // 29.11: ☆ обране і ⚡ швидкий режим (після правильної — одразу далі, без бульбашки)
  $('bfav').onclick=function(){S.fav=S.fav||{};if(S.fav[id])delete S.fav[id];else S.fav[id]=1;save();var on=!!S.fav[id];this.classList.toggle('on',on);this.textContent=on?'★ В обраному':'☆ В обране';logEv('fav',{on:on?1:0})};
  $('bfz').onclick=function(){S.fast=!S.fast;save();this.classList.toggle('on',!!S.fast)};
  function fast(ok){if(!ok||!S.fast)return;var tk=next.tk;$('fb').innerHTML='<div class="fastok">✓ Правильно</div>';setTimeout(function(){if(next.tk===tk&&R)next()},600)}
  var bs=app.querySelectorAll('.opt'),ans=false,mine='';
  // спільне після відповіді: прогрес, повторення, бульбашка Пані КРОК
  function fin(ok,html){var s=st(id),first=!(id in R.first);if(first)R.first[id]=ok;logAns(t,ok,first,R.daily?'daily':R.warm?'warm':R.cards?'cards':R.prep?'prep':R.mixed?'mix':'topic');
    if(R.daily&&first){var dd=(S.dl=S.dl||{})[R.daily]=S.dl[R.daily]||{};if(!(id in dd))dd[id]=ok?1:0;Object.keys(S.dl).forEach(function(k){if(+k<R.daily-60)delete S.dl[k]})}
    R.q.shift();if(ok){s.c++;s.s++;R.done++}else{s.w++;s.s=0;if(R.daily)R.done++;else R.q.splice(Math.min(3,R.q.length),0,id);if(R.miss.indexOf(id)<0)R.miss.push(id)}
    if(first&&!R.warm){sched(s,ok);markDay()}
    keepRun();
    $('fb').innerHTML=em(html)+'<button class="btn" id="nx">Далі →</button>'+(t.slug&&!R.warm&&id.slice(0,3)!='dc-'?'<button class="rq" id="brq"'+(S.rpt&&S.rpt[id]?' disabled>✓ Повідомлення надіслано':'>'+em('⚠ Помилка в питанні?'))+'</button>':'');
    if($('brq'))$('brq').onclick=function(){report(t,mine)};$('bend').textContent='Завершити тест і побачити результат';
    var fbx=$('fb');if(fbx.scrollIntoView)setTimeout(function(){fbx.scrollIntoView({behavior:'smooth',block:'nearest'})},60);
    try{if(TGW&&TGW.HapticFeedback)TGW.HapticFeedback.notificationOccurred(ok?'success':'error')}catch(e){}
    $('nx').onclick=next}
  if(t.m){   // 22.11: множинний вибір — позначити всі правильні, потім «Перевірити»
    var sel={};
    function nsel(){return Object.keys(sel).filter(function(k){return sel[k]}).length}
    bs.forEach(function(b){b.onclick=function(){if(ans)return;var k=+b.dataset.k;sel[k]=!sel[k];b.classList.toggle('sel',!!sel[k]);$('chk').disabled=!nsel()}});
    $('chk').onclick=function(){if(ans||!nsel())return;ans=true;var ks=t.ks,miss=[],extra=[];
      bs.forEach(function(x){var k=+x.dataset.k,c=ks.indexOf(k)>=0,sx=!!sel[k];x.classList.add(c&&sx?'ok':c?'miss':sx?'bad':'dim');if(c&&!sx)miss.push(t.o[k]);if(!c&&sx)extra.push(t.o[k])});
      S.hm=(S.hm||0)+1;mine=Object.keys(sel).filter(function(k){return sel[k]}).map(function(k){return t.o[k]}).join('; ');$('chk').remove();fin(!miss.length&&!extra.length,krokM(!miss.length&&!extra.length,t,miss,extra));fast(!miss.length&&!extra.length)};
    document.onkeydown=function(e){var n=parseInt(e.key,10);if(n>=1&&n<=bs.length&&!ans)bs[n-1].click();else if(e.key=='Enter'){if($('nx'))$('nx').click();else if($('chk'))$('chk').click()}};
    return}
  function pick(b){if(ans)return;ans=true;var k=+b.dataset.k,ok=k==t.k;mine=t.o[k];
    bs.forEach(function(x){var kk=+x.dataset.k;x.classList.add(kk==t.k?'ok':x==b?'bad':'dim')});
    fin(ok,krok(ok,t,k)+rozbir(t,ord,k));fast(ok)}
  bs.forEach(function(b){b.onclick=function(){pick(b)}});
  document.onkeydown=function(e){var n=parseInt(e.key,10);if(n>=1&&n<=bs.length)pick(bs[n-1]);else if(e.key=='Enter'&&$('nx'))$('nx').click()};
}
// 22.11: бульбашка Пані КРОК для множинного вибору — що пропущено і що зайве
function krokM(ok,t,miss,extra){var m=(ok?PRAISE:SCOLD)[Math.floor(Math.random()*4)];
  return '<div class="krok '+(ok?'good':'bad')+'">'+face(ok)+
    '<div class="kbub"><small>'+(ok?'Капі-лікар':'Пані КРОК')+'</small><b>'+m+'</b>'+(miss.length?'<span class="kw">Пропущено: '+esc(miss.join(', '))+'</span>':'')+(extra.length?'<span class="kw">Зайве: '+esc(extra.join(', '))+'</span>':'')+
    (t.x?'<p>'+esc(t.x)+'</p>':'')+'</div></div>'}
function finish(early){
  var r=R;R=null;delete S.run;S.rt=Date.now();document.onkeydown=null;
  if(r.daily){save();logEv('daily_done',{n:r.daily,ok:dOk(r.daily),a:dCnt(r.daily),early:!!early});if(window.CH&&chK()>=1&&chK()<=CH.d+7&&r.daily>=CH.n0&&r.daily<CH.n0+CH.d&&chDone()==CH.d&&!S.chd){S.chd=1;save();logEv('ch_done',{k:chK()})}if(!dCnt(r.daily))return go('#/');return dailyRes(r.daily)}
  var k=Object.keys(r.first),a=k.length,ok=k.filter(function(i){return r.first[i]}).length,done=!r.q.length,perfect=done&&ok==r.n;
  logEv('finish',{key:r.key,a:Object.keys(r.first).length,ok:Object.keys(r.first).filter(function(i){return r.first[i]}).length,n:r.n,done:!r.q.length,early:!!early});
  var back=(r.key=='mix'||r.key=='rep')?'#/':r.key=='krokmix'?'#/krok'+(r.subj?'/'+r.subj:''):'#/t/'+r.key;
  if(!a){save();go(back);return}   // ще не відповідав — просто вийти
  if(!r.warm&&!r.cards&&done){S.runs[r.key]=(S.runs[r.key]||0)+1;if(r.full)S.best[r.key]=Math.max(S.best[r.key]||0,ok)}save();
  var TP=TOPICS.filter(function(x){return x.slug==r.key})[0],pct=Math.round(100*ok/a),col=pct>=80?'var(--teal)':pct>=50?'#f59a23':'var(--red)';
  // 29.11: серія (по 10) — «Ще 10» з тієї ж теми; «Готовий до пари» — свій заголовок; одразу після серії — нагадування одним дотиком
  var TS=r.ser?TOPICS.filter(function(x){return x.slug==r.ser})[0]:null,TA=TS?(r.cards?cardIds(TS):ids(TS).concat(r.prep?cardIds(TS):[])):[],tk=TA.filter(known).length;
  var shTxt=r.warm?'Розім\'явся перед тестами КРОК 1 з фармакології («'+(TP?TP.title:'')+'») — '+pct+'%. Тренажер до робочого зошита, безкоштовно:'
    :r.fin?'Готуюсь до підсумкового з фармакології: '+pct+'% з першої спроби 💪 Пані КРОК 0 : '+ok+' Я. 10 хвилин — і ти теж готовий:'
    :r.prep&&TS?'Готуюсь до пари з фармакології («'+TS.title+'»): '+pct+'% з першої спроби 💪 Пані КРОК 0 : '+ok+' Я. 10 хвилин — і ти теж готовий:'
    :'Пройшов тренажер «'+r.label+'»: '+pct+'% з першої спроби ('+ok+' з '+a+') 💪 Пані КРОК 0 : '+ok+' Я. Спробуй і ти — тести КРОК 1 до робочого зошита з фармакології:';
  var head=r.fin?(pct>=80?'Готовий до <em>підсумкового</em> ✅':pct>=50?'Майже <em>готовий</em>':'Ще серія — і <em>готовий</em>'):r.prep?(pct>=80?'Готовий до <em>пари</em> ✅':pct>=50?'Майже <em>готовий</em>':'Ще серія — і <em>готовий</em>'):(perfect?'Ідеально!':done?'Зараховано всі '+r.n:'Тест <em>завершено</em>');
  var remc=TGW&&ON&&S.code&&!S.rem?'<div class="remc" id="remc"><b>🔔 Нагадати завтра о 19:00?</b><span class="tm">Бот напише, лише коли буде що повторити — щоб не забулось до пари й до КРОКу.</span><button class="btn" id="brem2">Так, нагадуй</button></div>':'';
  // 29.11: виклик — результат проти суперника; після будь-якої серії ≤10 — «Кинь виклик одногрупнику»
  var DU=r.duel&&done?{him:r.duel.s,n:r.all.length}:null;
  if(DU){head=ok>DU.him?'Перемога! 🏆':ok==DU.him?'Нічия 🤝':'Цього разу — <em>суперник</em>';logEv('duel_done',{key:r.ser,ok:ok,s:DU.him,n:DU.n,win:ok>DU.him?1:ok==DU.him?0:-1})}
  var dc=canDuel(r)&&TS?'<div class="duelc"><b>⚔️ '+(DU?'Відповісти на виклик':'Кинь виклик одногрупнику')+'</b><span class="tm">'+(DU?'Надішли свій результат — хай спробує ще раз.':'Ті самі '+plural(r.all.length,'питання','питання','питань')+' — хто відповість краще? Посилання відкриється в Telegram.')+'</span>'+
    '<button class="btn share" id="bduel">⚔️ '+(DU?'Виклик у відповідь':'Кинути виклик')+'</button></div>':'';
  app.innerHTML=bar()+'<h1>'+head+'</h1><p class="lead">'+esc(r.label)+'</p>'+
   '<div class="score"><div class="ring" style="--p:'+pct+';--c:'+col+'"><b>'+pct+'%</b></div><div class="sc"><b>'+ok+' з '+a+'</b>правильно з першої спроби'+(done?'':'<br>відповіді на '+a+' з '+r.n+' питань')+'</div>'+resHero(pct)+'</div>'+
   (DU?'<div class="vs"><span><b>'+ok+'</b>Ти</span><i>:</i><span><b>'+DU.him+'</b>Суперник</span></div>':'')+
   (TS?'<p class="cov">У темі «'+esc(TS.title)+'»: '+tk+' з '+TA.length+' правильно</p>':'')+
   '<p class="lead">'+(perfect?'Пані КРОК тебе не підловить.':pct>=80?'Дуже добре! Помилки нижче — пройди їх ще раз.':pct>=50?'Непогано. Помилки нижче — пройди їх ще раз, і відсоток виросте.':'Пані КРОК поки веде — пройди помилки ще раз, вони повертаються, доки не запам\'ятаєш.')+'</p>'+
   (r.warm&&TP?'<button class="btn" id="bgo">Тепер — тести зошита ('+TP.tests.length+') →</button>':'')+
   (TS?'<button class="btn" id="bmore">'+(r.cards?'Ще '+plural(Math.min(SER,TA.length),'картка','картки','карток'):'Ще '+(r.prep?SER:Math.min(SER,ids(TS).length)))+(left(TA)?' →':' на закріплення →')+'</button>':'')+
   (r.fin?'<button class="btn" id="bfin">Ще 10 до підсумкового →</button>':'')+
   (r.miss.length&&!r.warm?'<button class="btn'+(TS||r.fin?' alt':'')+'" id="b2">Пройти помилки ('+r.miss.length+')</button>':'')+
   (TS?'':'<button class="btn'+(r.fin||r.warm||(r.miss.length&&!r.warm)?' alt':'')+'" id="b1">'+(r.warm?'Розминка ще раз':'Пройти тест ще раз')+'</button>')+
   dc+remc+
   '<div class="row nav">'+(r.key=='mix'||r.key=='rep'?'':'<button class="btn sm alt" data-go="'+back+'">'+(r.key=='krokmix'?'До бази КРОК':'До теми')+'</button>')+'<button class="btn sm alt" data-go="#/">Усі теми</button></div>'+
   (dc?'':'<button class="btn share" id="bsh">📤 Поділитись результатом</button>')+'<button class="btn alt" id="bimg">🖼 Картинка результату для сторіс</button>'+
   (r.miss.length?'<h2>Помилки — правильні відповіді</h2><ul class="list">'+r.miss.map(function(i){var t=BY[i];return '<li>'+(r.mixed?'<small>'+esc(t.topic)+'</small>':'')+esc(t.q)+'<br><b>✓ '+esc(t.o[t.k])+'</b></li>'}).join('')+'</ul>':'')+
   '<a class="btn alt" href="https://t.me/easyfarmmed" target="_blank" rel="noopener">Розбори й конспекти — Telegram '+HANDLE+'</a>';
  if($('bsh'))$('bsh').onclick=function(){logEv('share',{tag:'res'});shareLink(shTxt,shareUrl(pct,'share-res'))};if($('bgo'))$('bgo').onclick=function(){start(ids(TP),TP.title,TP.slug,false,true)};
  if($('bduel'))$('bduel').onclick=function(){logEv('duel_new',{key:r.ser,n:r.all.length,ok:ok,re:DU?1:0});
    shareLink('⚔️ '+(DU?'Відповідаю на виклик':'Кидаю тобі виклик')+': '+ok+' з '+r.all.length+' правильно в темі «'+TS.title+'» (фармакологія, КРОК 1). Ті самі питання — зможеш краще?',shareUrl(100*ok/r.all.length,duelCode(r,ok)))};
  $('bimg').onclick=function(){shareImg({pct:pct,ok:ok,a:a,title:TS?TS.title:r.label,duel:DU?'Я '+ok+' : '+DU.him+' суперник':null,text:shTxt})};
  app.querySelectorAll('[data-go]').forEach(function(x){x.onclick=function(){go(x.dataset.go)}});
  if($('b1'))$('b1').onclick=function(){start(r.all.filter(function(id){return BY[id]}),r.label,r.key,r.mixed,r.full,r.warm,r.cards)};if($('b2'))$('b2').onclick=function(){start(r.miss.slice(),r.label,r.key,r.mixed,false)};
  if($('bmore'))$('bmore').onclick=function(){if(r.cards)startCards(TS);else if(r.prep)startPrep(TS);else{if(TS.krok)start.opt={subj:TS.subj||'farm'};startSeries(TS)}};if($('bfin'))$('bfin').onclick=startFinal;bindRem();
}
// 20.11: перехід, що спрацьовує й тоді, коли адреса вже така сама (посилання на той самий #… нічого не робило)
function go(h){if((location.hash||'#/')==h)route();else location.hash=h}
// ---- 19.11: «Поділитись» — пересилання в Telegram (у Mini App), системне меню телефона або Telegram у новій вкладці ----
function share(text,tag){logEv('share',{tag:tag});var url='https://t.me/EasyFarmMedBot?startapp=share-'+tag,tg='https://t.me/share/url?url='+encodeURIComponent(url)+'&text='+encodeURIComponent(text);
  if(TGW&&TGW.openTelegramLink)return TGW.openTelegramLink(tg);
  if(navigator.share)return navigator.share({text:text,url:url}).catch(function(){});
  window.open(tg,'_blank','noopener')}
// ---- 18.11: тренажер лише для підписників каналу (вмикається "gate": true у .site_config.json, коли розгорнуто функцію check-sub) ----
var GATE=ON&&!!CFG.gate,SUB=GATE?null:true,BOTAPP='https://t.me/EasyFarmMedBot?startapp=',FREE=10,GSHOW=0;
function used(){var n=0;Object.keys(S.st).forEach(function(k){var x=S.st[k];if(k.slice(0,3)!='wu-'&&x&&(x.c+x.w)>0)n++});return n}
function locked(){return GATE&&SUB!==true&&used()>=FREE}
function after(){if(!GSHOW)return;if(SUB===true){logEv('gate_pass');GSHOW=0;if(R)next();else route()}else gate()}  // результат перевірки прийшов, поки видно замок
function openTg(u){if(TGW&&TGW.openTelegramLink)TGW.openTelegramLink(u);else window.open(u,'_blank','noopener')}
document.addEventListener('click',function(e){var a=e.target&&e.target.closest?e.target.closest('.kpost'):null;if(!a)return;e.preventDefault();logEv('post_open',{key:a.dataset.k,u:a.getAttribute('href')});openTg(a.getAttribute('href'))});
function subCheck(cb){if(!GATE)return cb&&cb();if(!TGW){SUB='web';return cb&&cb()}
  if(S.subOk&&Date.now()-S.subOk<6*3600e3){SUB=true;return cb&&cb()}
  SUB=null;cb&&cb();
  fetch(CFG.url.replace(/\/$/,'')+'/functions/v1/check-sub',{method:'POST',headers:hdr(),body:JSON.stringify({initData:TGW.initData})})
   .then(function(r){return r.json().then(function(j){return {s:r.status,j:j}})})
   .then(function(x){if(x.j&&x.j.member===true){SUB=true;S.subOk=Date.now()}else if(x.j&&x.j.member===false){SUB=false;S.subOk=0}else SUB=true;save();cb&&cb()})
   .catch(function(){SUB=true;cb&&cb()})}   // збій сервера — не блокуємо підписників
function gate(){if(!GSHOW)logEv('gate',{used:used()});GSHOW=1;window.scrollTo(0,0);var tg='<svg viewBox="0 0 24 24" width="22" height="22" style="vertical-align:-5px;margin-right:8px"><circle cx="12" cy="12" r="12" fill="#fff"/><path d="M5.5 11.8l11-4.3c.5-.2 1 .1.8.9l-1.9 8.8c-.1.6-.5.8-1 .5l-2.9-2.1-1.4 1.3c-.2.2-.3.3-.6.3l.2-2.9 5.3-4.8c.2-.2 0-.3-.3-.1l-6.5 4.1-2.8-.9c-.6-.2-.6-.6.1-.9z" fill="#2aabee"/></svg>';
  if(SUB===null){app.innerHTML=bar()+'<div class="hero">'+hero('kro','t')+'</div><p class="lead" style="text-align:center">Перевіряю підписку на канал…</p>';return}
  var web=SUB==='web';
  app.innerHTML=bar()+panel(FREE+' тестів <em>пройдено!</em>','Гарний старт. Йдемо далі?','capy','h')+
   '<p class="lead">'+(web?'Перші '+FREE+' тестів — безкоштовно для всіх. Далі тренажер відкривається в Telegram для підписників каналу '+HANDLE+' — теж безкоштовно.':'Перші '+FREE+' тестів — для всіх. Щоб продовжити, підпишись на канал '+HANDLE+' — і відкриються всі тести. Безкоштовно.')+'</p>'+
   (web?'<button class="btn share" id="g1">'+tg+'Відкрити тренажер у Telegram</button><button class="btn alt" id="g2">Спершу підписатись на канал</button>'
       :'<button class="btn share" id="g2">'+tg+'Підписатись на '+HANDLE+'</button><button class="btn alt" id="g3">Я підписався — перевірити</button>')+
   '<div class="note">У каналі — ролики, конспекти, розбори тестів і PDF до кожної теми.</div><a class="btn alt" href="#/" style="margin-top:14px">На головну</a>';
  if($('g1'))$('g1').onclick=function(){logEv('gate_tg');openTg(BOTAPP+(S.lastSrc||'web'))};
  $('g2').onclick=function(){logEv('gate_sub');openTg('https://t.me/easyfarmmed')};
  if($('g3'))$('g3').onclick=function(){logEv('gate_check');S.subOk=0;subCheck(after)}}
function route(){document.onkeydown=null;R=null;OBN=0;DSHOW=0;clearInterval(XT);window.scrollTo(0,0);GSHOW=0;var km=location.hash.match(/^#\/krok(?:\/(\w+))?(?:\/(\w+))?/);if(km){var k1=km[1],k2=km[2];if(k1=='top'||k2=='top')krokTop();else if(k1=='years')krokYears('farm');else if(k1&&sOk(k1))(k2=='years'?krokYears(k1):krokHome(k1));else if(SUBJ.length>1)krokChooser();else krokHome('farm')}else if(/^#\/me\b/.test(location.hash))me();else{var m=location.hash.match(/^#\/t\/([\w-]+)/);if(m)topic(m[1]);else home()}bindResume()}
window.addEventListener('hashchange',route);if(!S.d0){S.d0=today();save()}route();subCheck(after);
// схожі питання: за спільними словами (≥5 літер) у питанні й варіантах
function wset(t){var o={};(t.q+' '+t.o.join(' ')).toLowerCase().split(/[^a-zа-яіїєґ0-9-]+/).forEach(function(w){if(w.length>=5)o[w.slice(0,7)]=1});return o}
function near(id,pool,n){var a=wset(BY[id]);return shuffle(pool).map(function(x){var b=wset(BY[x]),k=0;for(var w in b)if(a[w])k++;return [k,x]}).sort(function(p,q){return q[0]-p[0]}).slice(0,n).map(function(p){return p[1]})}
// 22.11: глибокі посилання з Telegram/браузера: startapp=q-<id питання> → це питання + ще 5 з теми; startapp=kartky → картки найновішої теми
(function(){var sp='';try{sp=(TGW&&(TGW.initDataUnsafe||{}).start_param)||((location.search.match(/[?&]src=([\w-]{1,64})/)||[])[1]||'')}catch(e){}   // 06.12: кнопка web_app (нагадування) не має start_param — беремо ?src=
  if(/[?&]from=game/.test(location.search))sp='';   // 12.12: прийшли з гри кнопкою «Тренажер» — не перекидати назад у гру
  if(/^shift/.test(sp)){logEv('deep',{game:sp});location.replace('/shift/?src='+sp);return}   // 22.12: startapp=shift → «Нічне чергування»
  if(/^game/.test(sp)){logEv('deep',{game:sp});location.replace('/shift/?src='+sp);return}   // 23.12: платформер прибрано — старі посилання startapp=game ведуть у «Нічне чергування»
  var D=duelParse(sp);if(D){logEv('deep',{duel:D.t.slug});duelIntro(D);return}   // 29.11: виклик одногрупника
  var mt=sp.match(/^t-([\w-]{3,40})$/);   // 03.12: startapp=t-<slug теми> → одразу сторінка теми (напр. t-kb-kholino — тести КРОК: холінергічні)
  if(mt){var tt=TOPICS.filter(function(t){return t.slug==mt[1]})[0];if(tt){logEv('deep',{t:tt.slug});location.hash='#/t/'+tt.slug;return}}
  var ms=sp.match(/^s-([a-z]{2,4})$/);   // 14.12: startapp=s-<предмет> → сторінка предмета бази КРОК (напр. s-mb — мікробіологія)
  if(ms&&TOPICS.some(function(t){return t.krok&&(t.subj||'farm')==ms[1]})){logEv('deep',{s:ms[1]});location.hash='#/krok/'+ms[1];return}
  var m=sp.match(/^q-([\w-]{3,60})$/);
  if(m&&BY[m[1]]){var id=m[1],tp=TOPICS.filter(function(t){return t.slug==BY[id].slug})[0],rest=near(id,ids(tp).filter(function(x){return x!=id}),5);
    logEv('deep',{q:id});start.opt={fixed:1,subj:tp.krok?(tp.subj||'farm'):null};start(rest.concat([id]),(tp.krok?'Схожі тести КРОК':'Схожі тести')+' · '+tp.title,tp.krok?'krokmix':tp.slug,!!tp.krok,false);return}   // 06.12: тест дня вже розв'язали в каналі — спершу схожі, він — останнім
  if(/^(winter|ch)/.test(sp)&&window.CH){logEv('deep',{ch:chK()});OBN=0;var kk=chK();if(kk>=1&&kk<=CH.d&&!dDone(dN()))chGo(dN());else location.hash='#/';return}
  if(/^daily/.test(sp)&&dIds(dN()).length){logEv('deep',{daily:dN()});OBN=0;startDaily();return}
  if(/^kartky/.test(sp)){var T=WB().filter(function(t){return t.cards&&t.cards.length}),tc=T[T.length-1];
    if(tc){logEv('deep',{cards:tc.slug});startCards(tc)}}})();
logEv('open',{h:(/^#\/[\w\/-]*$/.test(location.hash)?location.hash:'#/').slice(0,40),day:today()-S.d0,due:dueIds().length,streak:streak()});
if(TGW){try{TGW.ready();TGW.expand();var dk=window.matchMedia&&matchMedia('(prefers-color-scheme:dark)').matches,hc=dk?'#0c1d24':'#e6f4f2';if(TGW.isVersionAtLeast&&TGW.isVersionAtLeast('6.9'))TGW.setHeaderColor(hc);if(TGW.isVersionAtLeast&&TGW.isVersionAtLeast('6.1'))TGW.setBackgroundColor(hc)}catch(e){}
  var cdone=0;function useCode(v){if(cdone)return;cdone=1;if(v&&/^[A-Z2-9]{12}$/.test(v))S.code=v;else if(!S.code)S.code=rnd(12,B32);save();
    try{TGW.CloudStorage.setItem('efm_code',S.code,function(){})}catch(e){}pull(function(){if(!R&&!GSHOW&&!DSHOW&&!(OBN&&!S.prof))route()})}
  var cs=TGW.CloudStorage&&(!TGW.isVersionAtLeast||TGW.isVersionAtLeast('6.9'));
  if(cs){try{TGW.CloudStorage.getItem('efm_code',function(err,v){useCode(err?null:v)})}catch(e){useCode(null)}setTimeout(function(){useCode(null)},4000)}
  else useCode(null)}
else if(S.code)pull(function(){if(!R&&!DSHOW&&!(OBN&&!S.prof))route()});
flush();document.addEventListener('visibilitychange',function(){if(document.visibilityState=='hidden'){flush();flushEv();pushNow(true)}});
window.addEventListener('pagehide',function(){flush();pushNow(true)});
if(TGW&&TGW.onEvent)try{TGW.onEvent('viewportChanged',function(){pushNow(true)})}catch(e){}
setInterval(function(){pushNow(false)},15000);   // страховка: незбережене — раз на 15 с
