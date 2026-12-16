const $ = s => document.querySelector(s);
const stage = $('#stage'), dialog = $('#modal'), content = $('#content');
const nav = $('#nav'), toggle = $('#toggle'), lang = $('#lang'), sound = $('#audio');
let en = false, scene = 0, person = 0, place = 0, photo = 0;
const t = (ru, english) => en ? english : ru;
const routes = ['home','people','world','news','gallery'];
const art = ['vesper','tower','garden','emil','rose'];
const src = i => 'assets/' + art[i] + '.webp';
const names = () => [
  t('Элиза Вейн','Eliza Vane'), t('Башня приливов','The Tide Tower'),
  t('Синий сад','The Blue Garden'), t('Эмиль Кроу','Emil Crow'), t('Роза Вельт','Rose Velt')
];
const people = () => [
  [0,t('Сыщица городского архива','Archive detective'),t('Элиза слышит последние звуки, которые запомнило стекло. Сегодня утром из осколка с башенной площади она услышала свой голос. В полночь она просила кого-то бежать.','Eliza can hear the last sounds remembered by glass. This morning a shard from the tower square spoke in her own voice. At midnight, she was telling someone to run.')],
  [3,t('Часовщик','Clockmaker'),t('Эмиль заводит башенные часы со дня исчезновения отца. Каждую ночь он сверяет их ход со своими карманными. Вчера стрелки впервые разошлись ровно на час.','Emil has wound the tower clock ever since his father disappeared. Each night he checks it against his pocket watch. Last night, for the first time, they disagreed by exactly one hour.')],
  [4,t('Хранительница сада','Keeper of the garden'),t('Роза выводит цветы, которые распускаются под бой курантов. В её журнале есть зарисовка с полуночной отметкой. На ней все бутоны ещё закрыты.','Rose grows flowers that open at the sound of the chimes. In her journal is a drawing marked midnight. Every bud is still closed.')]
];
const places = () => [
  t('Под мостами Веспера вода течёт в обе стороны. Каждый час башенные часы меняют направление течения. Если часы пропустят удар, лодки у нижних шлюзов окажутся в ловушке.','Water flows both ways under the bridges of Vesper. Every hour, the tower clock reverses the current. A missed chime could trap the boats at the lower gates.'),
  t('За стеклом старой оранжереи хранится первый циферблат Веспера. В его синих пластинах остаётся эхо каждого удара башенных часов. Ночью одна из пластин пропала.','The old conservatory holds the first clock face of Vesper. Each of its blue panes preserves an echo of the tower bells. One pane vanished overnight.')
];
const news = () => [
  [2,t('Дело открыто','New case'),t('Тайна пропавшего часа','The missing hour'),t('Сегодня ночью в Веспере после одиннадцати пробило сразу час. Из оранжереи исчезло синее стекло, а в архив доставили три противоречивых свидетельства. Восстановите ход событий по уликам.','Last night, the clock in Vesper struck one right after eleven. A blue pane disappeared from the conservatory. Three conflicting accounts reached the archive. Reconstruct the night from the clues.'),'case'],
  [0,t('Досье','Profiles'),t('Три свидетеля полуночи','Three witnesses to midnight'),t('Сыщица, часовщик и хранительница сада помнят разные версии одной ночи. Загляните в их досье и решите, чьим часам можно доверять.','A detective, a clockmaker and a gardener remember different versions of the same night. Read their profiles and decide whose clock to trust.'),'people'],
  [1,t('Атлас','Atlas'),t('Веспер после заката','Vesper after sunset'),t('Путь от башни до Синего сада занимает ровно двенадцать минут. На старых планах между ними проведена ещё одна линия. Она идёт под водой.','The walk from the tower to the Blue Garden takes exactly twelve minutes. Old maps show a second route between them. It runs underwater.'),'world']
];
const filigree = `<svg viewBox="0 0 300 48" class="filigree" fill="none" stroke="currentColor" aria-hidden="true">
<path d="M1 34H114L130 28 150 36 170 28 186 34H299M52 30H103L110 34M248 30H197L190 34M111 34Q150 -7 189 34M126 34Q150 1 174 34" stroke-width=".8"/>
<path d="M150 0L154 22 169 27 154 30 150 47 146 30 131 27 146 22Z M95 30L100 34 95 38 90 34Z M205 30L210 34 205 38 200 34Z" fill="currentColor"/>
<circle cx="150" cy="27" r="13"/><circle cx="119" cy="17" r="1.5"/><circle cx="181" cy="17" r="1.5"/></svg>`;
const dust = '<div class="dust" aria-hidden="true">' + Array.from({length:42},(_,i)=>
  `<i style="left:${i*71%100}%;width:${i%3+1}px;height:${i%3+1}px;animation-duration:${9+i%13}s;animation-delay:-${i*2.7}s"></i>`).join('') + '</div>';
const back = (i, portrait=false) => `<img class="backdrop ${art[i]} ${portrait?'portrait':''}" alt="" src="${src(i)}"><div class="shade"></div>${dust}`;
const caseButton = () => `<button class="gold" data-do="case">${t('Открыть дело','Open case')}</button>`;
function home(){
  const item = news()[0];
  return `<section class="screen home ${scene?'alt':''}">
    ${back(scene)}
    <div class="hero">${filigree}
      <h1><span>Vesper</span> <small>Archive</small></h1>
      <p class="motto">${t('Город, укравший полночь','The city that stole midnight')}</p>
      <div class="actions">${caseButton()}<button class="play" data-do="film"><b></b>${t('Смотреть тизер','Play teaser')}</button></div>
    </div>
    <div class="bar">
      <button class="tease" data-do="article" data-i="0"><img src="${src(2)}" alt=""><span><small>${item[1]}</small>${item[2]}</span></button>
      <div class="dots">${[0,1,2].map(i=>`<button aria-label="${names()[i]}" aria-pressed="${scene===i}" data-do="scene" data-i="${i}"></button>`).join('')}</div>
    </div>
  </section>`;
}

function inner(isPeople) {
  const who = people()[person], active = isPeople ? person : place;
  const list = isPeople ? people().map(x=>x[0]) : [1,2], i = list[active];
  return `<section class="screen inner ${isPeople?'people':''}">${back(i,i>2)}
    <div class="copy">
      <span class="label">${isPeople?who[1]:t('Мир Веспера','World of Vesper')}</span>
      <h2>${names()[i]}</h2><p>${isPeople?who[2]:places()[place]}</p>
      <div class="tabs">${list.map((id,k)=>`<button data-do="${isPeople?'person':'place'}" data-i="${k}" aria-pressed="${active===k}">${isPeople?`<img class="${art[id]}" src="${src(id)}" alt="${names()[id]}">`:names()[id]}</button>`).join('')}</div>
    </div>
  </section>`;
}
function collection(isNews){
  const grid = art.map((id,i)=>`<button data-do="photo" data-i="${i}"><img alt="" src="${src(i)}"><span>${names()[i]}</span></button>`).join('');
  const stories = news().map(([i,type,title],k)=>`<button class="row" data-do="article" data-i="${k}"><img alt="" src="${src(i)}"><span><small class="label">${type}</small>${title}</span></button>`).join('');
  return `<section class="screen collection"><div><h2>${isNews?t('Новости','News'):t('Галерея','Gallery')}</h2><div class="${isNews?'list':'grid'}">${isNews?stories:grid}</div></div></section>`;
}
function menu(open){
  toggle.setAttribute('aria-expanded',open);
  nav.classList.toggle('open',open);
}
function render(){
  const labels = t(['Главная','Герои','Мир','Новости','Галерея'],['Home','Characters','World','News','Gallery']);
  const page = Math.max(0,routes.indexOf(location.hash.slice(1)));
  menu(false);
  document.documentElement.lang=en?'en':'ru';
  document.title=labels[page]+' · Vesper Archive';
  nav.innerHTML=routes.map((r,i)=>`<a href="#${r}" ${i===page?'aria-current="page"':''}>${labels[i]}</a>`).join('');
  $('#lang span').textContent=en?'EN':'RU';
  lang.title=t('Switch to English','Переключить на русский');
  lang.setAttribute('aria-label',lang.title);
  sound.title=t('Музыка','Music');
  sound.setAttribute('aria-label',sound.title);
  toggle.setAttribute('aria-label',t('Меню','Menu'));
  $('#close').setAttribute('aria-label',t('Закрыть','Close'));
  stage.innerHTML=[home,()=>inner(true),()=>inner(false),()=>collection(true),()=>collection(false)][page]();
}
function show(type,html){
  dialog.className=type;
  content.innerHTML=html;
  if(!dialog.open) dialog.showModal();
  dialog.scrollTop=0;
}
function article(i){
  const [id,kind,title,text,target]=news()[i];
  const action = target==='case'?caseButton():`<a class="gold" href="#${target}">${i===1?t('К героям','Meet the cast'):t('К городу','Explore the city')}</a>`;
  show('story',`<img class="cover" src="${src(id)}" alt=""><div class="reading"><span class="label">${kind}</span><h2 id="modal-heading">${title}</h2><p>${text}</p>${action}</div>`);
}
function gallery(i){
  photo=(i+art.length)%art.length;
  show('viewer',`<img class="full" src="${src(photo)}" alt="${names()[photo]}"><div class="pager">
    <button data-do="prev">${t('Назад','Previous')}</button>
    <h2 id="modal-heading">${names()[photo]}</h2>
    <button data-do="next">${t('Далее','Next')}</button>
    <a download="vesper-${art[photo]}.webp" href="${src(photo)}">${t('Скачать','Download')}</a></div>`);
}
function openCase(){
  const clues = [
    [t('Журнал башни','Tower log'),t('В 23:59 счётчик на башне показывал 472. В 01:00 — 473. Счётчик прибавляет единицу за каждую минуту, пока идёт механизм.','The tower counter read 472 at 23:59 and 473 at 01:00. It advances once every minute the mechanism runs.')],
    [t('Карманные часы','Pocket watch'),t('Эмиль записал время последнего удара. На башне был час ночи, на его независимых часах — ровно полночь. Вечером показания совпадали.','Emil noted the final chime. The tower showed one, his independent watch showed midnight. They had agreed that evening.')],
    [t('Пломба','The seal'),t('Пломба на механизме цела. Но на ручке перевода стрелок осталась синяя стеклянная крошка.','The seal on the clockwork is intact. Blue glass dust coats the knob used to set the hands.')]
  ];
  const options=t(['Часы остановились на час','Кто-то перевёл стрелки вперёд','Эмиль забыл завести часы'],['The clock stopped for an hour','Someone moved the hands forward','Emil forgot to wind his watch']);
  show('case',`<div class="reading"><span class="label">${t('Дело городского архива','City archive case file')}</span>
    <h2 id="modal-heading">${news()[0][2]}</h2><p>${t('После 23:59 башенные часы показали 01:00. Изучите улики и объясните, куда исчез час.','At 23:59 the tower clock jumped to 01:00. Inspect the clues and explain the missing hour.')}</p>
    ${clues.map(([k,v])=>`<details><summary>${k}</summary><p>${v}</p></details>`).join('')}
    <p class="label">${t('Ваша версия','Your verdict')}</p>
    ${options.map((v,k)=>`<button class="answer" data-do="answer" data-i="${k}">${v}</button>`).join('')}
    <p id="result" role="status"></p></div>`);
}
function answer(i){
  const result=$('#result');
  result.textContent=[
    t('При остановке башня отстала бы. Сравните показания с карманными часами.','A stopped clock would fall behind. Compare it to the pocket watch.'),
    t('Дело раскрыто. Прошла всего минута. Кто-то перевёл стрелки, чтобы скрыть время кражи. Синее стекло связывает башню с оранжереей.','Case solved. Only a minute passed. Someone advanced the hands to disguise the time of the theft. The blue glass links the tower to the garden.'),
    t('Даже без часов Эмиля остаётся счётчик башни. Сколько минут он отсчитал?','Even without Emil’s watch, the tower has its own counter. How many minutes passed?')
  ][i];
  if(i===1){
    document.querySelectorAll('.answer').forEach(button=>button.disabled=true);
    result.insertAdjacentHTML('beforeend',`<br><button data-do="close" class="gold">${t('Закрыть дело','Close case')}</button>`);
  }
  result.scrollIntoView({block:'nearest'});
}

let ctx, loop, beat=0;
function chime(){
  if(!ctx || ctx.state!=='running') return;
  const melody=[74,81,77,76,74,null,69,null,70,77,81,84,81,null,77,null,69,76,81,79,76,74,72,null,67,74,77,76,73,null,69,null];
  const notes=[melody[beat]];
  if(beat%8===0)notes.push([50,46,45,43][beat/8],[57,53,52,50][beat/8]);
  for(const note of notes){
    if(!note)continue;
    const osc=ctx.createOscillator(), gain=ctx.createGain(), now=ctx.currentTime;
    osc.frequency.value=440*2**((note-69)/12);
    gain.gain.setValueAtTime(0,now);
    gain.gain.linearRampToValueAtTime(.052,now+.06);
    gain.gain.exponentialRampToValueAtTime(.0001,now+4);
    osc.connect(gain).connect(ctx.destination);
    osc.start(now);osc.stop(now+4);
  }
  beat=(beat+1)%melody.length;
}
async function music(){
  if(!ctx)ctx=new AudioContext();
  if(loop){
    clearInterval(loop);loop=null;await ctx.suspend();
  }else{
    await ctx.resume();chime();loop=setInterval(chime,580);
  }
  sound.setAttribute('aria-pressed',!!loop);
}
let tick, elapsed=0, paused=false;
function film(){
  const shots=[
    [1,t('В Веспере часы управляют рекой.','In Vesper, the clock commands the river.')],
    [2,t('Вчера река не повернула вспять.','Last night, the tide never turned.')],
    [3,t('«Мои часы показывали полночь».','“My watch said midnight.”')],
    [4,t('«А колокол пробил час».','“But the bell struck one.”')],
    [0,t('Кто украл полночь?','Who stole midnight?')]
  ];
  elapsed=0;paused=false;
  show('film',`<div class="sequence"><div id="shot"></div><div class="film-tools"><button data-do="pause" id="pause">${t('Пауза','Pause')}</button><progress value="0" max="200"></progress><button data-do="music" id="notes">${t('Музыка','Music')}</button></div></div>`);
  function frame(){
    const shot=shots[Math.floor(elapsed/40)];
    $('#shot').innerHTML=shot?`<div class="frame"><img alt="" src="${src(shot[0])}"></div><h2 id="modal-heading">${shot[1]}</h2>`:
      `<h2 id="modal-heading">Vesper Archive</h2>${caseButton()}`;
  }
  frame();
  tick=setInterval(()=>{
    if(paused)return;
    elapsed++;
    $('progress').value=elapsed;
    if(elapsed%40===0)frame();
    if(elapsed>=200){clearInterval(tick);$('#pause').textContent=t('Повторить','Replay');}
  },100);
}
function pause(){
  if(elapsed>=200)return film();
  paused=!paused;
  $('#pause').textContent=paused?t('Продолжить','Resume'):t('Пауза','Pause');
}
function pick(key,i){
  if(key==='scene')scene=i;
  if(key==='person')person=i;
  if(key==='place')place=i;
  if(key==='scene'){
    const img=$('.backdrop');
    img.src=src(i);
    img.className='backdrop '+art[i];
    $('.home').classList.toggle('alt',!!i);
    document.querySelectorAll('.dots button').forEach((b,k)=>b.setAttribute('aria-pressed',k===i));
  }else{
    render();
    $(`[data-do="${key}"][data-i="${i}"]`).focus({preventScroll:true});
  }
}

const actions={
  case:()=>{clearInterval(tick);openCase()}, answer, film, pause, music,
  close:()=>dialog.close(), article, photo:gallery,
  next:()=>gallery(photo+1),prev:()=>gallery(photo-1)
};
document.addEventListener('click',event=>{
  const button=event.target.closest('[data-do]');
  if(button){
    const key=button.dataset.do, i=Number(button.dataset.i);
    if(['scene','person','place'].includes(key))pick(key,i);
    else actions[key](i);
  }
  if(event.target.closest('a[href^="#"]')){
    menu(false);
    if(dialog.open)dialog.close();
  }
  if(event.target===dialog){
    const r=dialog.getBoundingClientRect();
    if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();
  }
});
dialog.addEventListener('close',()=>{clearInterval(tick);content.innerHTML=''});
$('#close').onclick=()=>dialog.close();
sound.onclick=music;
lang.onclick=()=>{en=!en;render()};
toggle.onclick=()=>menu(!nav.classList.contains('open'));
window.addEventListener('hashchange',()=>{
  if(dialog.open)dialog.close();
  render();window.scrollTo(0,0);stage.focus({preventScroll:true});
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape')menu(false);
  if(e.altKey||e.ctrlKey||e.metaKey)return;
  const dir=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;
  if(!dir)return;
  if(dialog.open){
    if(dialog.classList.contains('viewer'))gallery(photo+dir);
  }else if($('.home'))pick('scene',(scene+dir+3)%3);
  else if($('.people'))pick('person',(person+dir+3)%3);
  else if($('.inner'))pick('place',1-place);
});
render();
