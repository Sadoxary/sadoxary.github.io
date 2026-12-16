const $ = s => document.querySelector(s);
const stage = $('#stage'), dialog = $('#modal'), content = $('#content');
const nav = $('#nav'), toggle = $('#toggle'), lang = $('#lang'), sound = $('#audio');
const invite = 'https://discord.gg/QdpbY6YZv';
const routes = ['home','about','community','party','guide','gallery'];
const art = ['harbor','thanalan','shroud','camp','road'];
const src = i => 'assets/' + art[i] + '.webp';
let en=false, scene=0, photo=0, topic=0, chapter=0;
const t = (ru, english) => en ? english : ru;
const names = () => t(['Лимса Ломинса','Уль’да','Гридания','Привал у Ишгарда','Дорога к побережью'],['Limsa Lominsa','Ul’dah','Gridania','By the gates of Ishgard','The coastal road']);
const regions = () => t(['Ла Носка','Таналан','Чёрный лес','Куртас','Ла Носка'],['La Noscea','Thanalan','Black Shroud','Coerthas','La Noscea']);
const startingClasses = ['Marauder, Arcanist','Gladiator, Pugilist, Thaumaturge','Archer, Lancer, Conjurer'];
const external = 'target="_blank" rel="noopener noreferrer"';
const discordIcon = `<svg viewBox="0 0 32 26" width="25" height="22" aria-hidden="true" fill="currentColor">
  <path d="M7 3Q10 1 13 1L14 3H18L19 1Q22 1 25 3Q30 10 30 20Q27 23 22 24L20 21L23 19Q16 22 9 19L12 21L10 24Q5 23 2 20Q2 10 7 3ZM12 10a2.6 3.1 0 1 0 0 6.2A2.6 3.1 0 1 0 12 10M20 10a2.6 3.1 0 1 0 0 6.2A2.6 3.1 0 1 0 20 10" fill-rule="evenodd"/></svg>`;
const join = () => `<a class="gold join" href="${invite}" ${external}>${discordIcon}Discord</a>`;
const partyLink = () => `<a class="play" href="#party"><b><svg viewBox="0 0 28 28" width="25" height="25" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true">
<circle cx="11" cy="9" r="4"/><path d="M3 22a8 7 0 0 1 16 0M18 5a4 4 0 0 1 0 8M20 15a7 7 0 0 1 5 7"/></svg></b>${t('Собрать пати','Form a party')}</a>`;
const filigree = `<svg viewBox="0 0 300 48" class="filigree" fill="none" stroke="currentColor" aria-hidden="true">
<path d="M1 34H114L130 28 150 36 170 28 186 34H299M52 30H103L110 34M248 30H197L190 34M111 34Q150 -7 189 34M126 34Q150 1 174 34" stroke-width=".8"/>
<path d="M150 0L154 22 169 27 154 30 150 47 146 30 131 27 146 22Z M95 30L100 34 95 38 90 34Z M205 30L210 34 205 38 200 34Z" fill="currentColor"/>
<circle cx="150" cy="27" r="13"/><circle cx="119" cy="17" r="1.5"/><circle cx="181" cy="17" r="1.5"/></svg>`;
const dust = '<div class="dust" aria-hidden="true">' + Array.from({length:42},(_,i)=>
  `<i style="left:${i*71%100}%;width:${i%3+1}px;height:${i%3+1}px;animation-duration:${9+i%13}s;animation-delay:-${i*2.7}s"></i>`).join('') + '</div>';

const back = i => `<img class="backdrop ${art[i]}" alt="" src="${src(i)}"><div class="shade"></div>${dust}`;
function home(){
  return `<section class="screen home ${scene?'alt':''}">${back(scene)}
    <div class="hero">${filigree}
      <h1 aria-label="FFXIV ✦ Unite"><span>FFXIV</span><small>Unite</small></h1>
      <p class="motto">${t('СНГ сообщество','CIS community')}<br>Final Fantasy XIV</p>
      <div class="actions">${join()}${partyLink()}</div>
    </div>
    <div class="bar">
      <a class="tease" href="#community"><img src="${src(3)}" alt="">
        <span><small>FFXIV ✦ Unite</small>${t('Впервые у нас?','New to the community?')}</span>
      </a>
      <div class="scenes"><button id="region" data-do="photo" data-i="${scene}">${regions()[scene]} · ${names()[scene]}</button><div class="dots">${names().map((name,i)=>`<button aria-label="${regions()[i]} · ${name}" aria-pressed="${scene===i}" data-do="scene" data-i="${i}"></button>`).join('')}</div></div>
    </div>
  </section>`;
}
const trialUrl = 'https://freetrial.finalfantasyxiv.com/na/';
function chapters(){
  return [
    [4,t('Мир','World'),t('Твой путь в Эорзее','Your road through Eorzea'),
      t('Final Fantasy XIV — сюжетная онлайн-ролевая игра. Создай персонажа и выбери первый класс. От него зависит, где начнётся твоя история — в портовой Лимсе Ломинсе, пустынной Уль’де или лесной Гридании.',
        'Final Fantasy XIV is a story-driven online RPG. Create a character and pick a class. That choice sets your starting city — the port of Limsa Lominsa, the desert city of Ul’dah or the forest haven of Gridania.'),
      t('Между сюжетными заданиями можно отправиться на рыбалку, смастерить наряд или поучаствовать в гонках на чокобо в «Золотом блюдце».',
        'Between quests, try fishing, craft an outfit or head to the Gold Saucer for a chocobo race.'),
      '#gallery',t('Стартовые города','Starting cities')],
    [0,t('Профессии','Jobs'),t('Один герой, много ролей','One hero, many roles'),
      t('Сегодня ты прикрываешь группу в роли паладина, а завтра лечишь друзей белой магией. На одном персонаже можно открыть разные профессии и развивать каждую отдельно.',
        'Protect the party as a paladin today and heal your friends as a white mage tomorrow. You can unlock and level different jobs on a single character.'),
      t('Попробуй три роли в бою. Танк удерживает внимание противников, целитель поддерживает группу, а DPS наносит основной урон.',
        'Try three combat roles. Tanks keep enemies focused on them, healers sustain the party and DPS deal most of the damage.'),
      links[2],t('Справочник профессий','Job guide')],
    [3,t('Группа','Party'),t('Вместе или в своём темпе','Together or at your pace'),
      t('Для первого похода в подземелье можно найти игроков через Duty Finder. А если хочется спокойно изучить маршрут, выбери сюжетное подземелье с поддержкой Duty Support и возьми в команду игровых персонажей.',
        'Use Duty Finder to match with players for your first dungeon. Prefer exploring at your own pace? Choose a supported story dungeon in Duty Support and take NPC allies along.'),
      t('Хочешь пройти с русскоязычной группой? Подготовь объявление для Discord. Если играешь на Free Trial, попроси кого-нибудь пригласить тебя в группу.',
        'Want a Russian-speaking party? Prepare a post for Discord. On the Free Trial, ask another player to send you a party invite.'),
      '#party',t('Собрать пати','Form a party')],
    [2,'Free Trial',t('До 80-го уровня бесплатно','Free through level 80'),
      t('В пробную версию входят A Realm Reborn и три дополнения — Heavensward, Stormblood и Shadowbringers. Ограничения по времени нет. При переходе на полную версию персонаж и прогресс сохраняются.',
        'The Free Trial includes A Realm Reborn, Heavensward, Stormblood and Shadowbringers. There is no playtime limit, and your progress carries over to the full game.'),
      t('Можно пользоваться Duty Finder и принимать приглашения в группу. Набор через Party Finder, вступление в Free Company, торговля и PvP недоступны.',
        'You can use Duty Finder and accept party invitations. Recruiting through Party Finder, joining Free Companies, trading and PvP are unavailable.'),
      invite,'Discord']
  ];
}
function about(){
  const sections=chapters();
  const [i,,title,first,second,href,label]=sections[chapter];
  return `<section class="screen inner about">${back(i)}
    <div class="copy">
      <span class="label">Final Fantasy XIV Online</span>
      <div class="tabs">${sections.map((entry,k)=>`<button data-do="chapter" data-i="${k}" aria-pressed="${chapter===k}">${entry[1]}</button>`).join('')}</div>
      <div aria-live="polite"><h2>${title}</h2><p>${first}</p><p>${second}</p></div>
      <div class="actions">
        <a class="gold" href="${trialUrl}" ${external}>${t('Играть бесплатно','Play for free')}</a>
        <a class="more" href="${href}" ${href.startsWith('#')?'':external}>${chapter===3?discordIcon:''}${label}</a>
      </div>
    </div>
  </section>`;
}
function community(){
  const topics = [
    [3,t('Знакомство','Introductions'),t('Встречаемся в Эорзее','Meet us in Eorzea'),
     t('FFXIV ✦ Unite объединяет тех, кто играет в Final Fantasy XIV и общается по-русски. Заходи в Discord и расскажи, как зовут твоего персонажа, на каком мире ты играешь и чем хочешь заняться сегодня.','FFXIV ✦ Unite is a place to play Final Fantasy XIV together in Russian. Drop into Discord with your character name, home world and plans for the evening.')],
    [0,t('Новичкам','First steps'),t('Первое подземелье','Your first dungeon'),
     t('Идёшь в Састашу впервые? Скажи об этом в группе. Если хочешь посмотреть все кат-сцены или разобраться в механиках без подсказок, добавь это в объявление.','Heading to Sastasha for the first time? Tell your party. Add a note if you want to watch every cutscene or figure out mechanics without hints.')],
    [4,t('Совместная игра','Playing together'),t('Куда идём сегодня?','Where to today?'),
     t('Позови друзей на рулетки, собери группу на карты сокровищ или предложи маршрут для съёмки в /gpose. Для рейда укажи сложность, знакомые механики и нужные роли.','Invite friends to run roulettes, hunt for treasure or explore new /gpose spots. For raids, mention difficulty, progression point and open roles.')]
  ];
  const [i,,title,description]=topics[topic];
  return `<section class="screen inner">${back(i)}
    <div class="copy">
      <span class="label">FFXIV ✦ Unite</span>
      <h2>${title}</h2><p>${description}</p>
      <div class="tabs">${topics.map((entry,k)=>`<button data-do="topic" data-i="${k}" aria-pressed="${topic===k}">${entry[1]}</button>`).join('')}</div>
      <div class="actions">${join()}${partyLink()}</div>
    </div>
  </section>`;
}

const links = [
  "https://eu.finalfantasyxiv.com/lodestone/community_finder/",
  "https://eu.finalfantasyxiv.com/lodestone/playguide/",
  "https://eu.finalfantasyxiv.com/jobguide/battle/",
  "https://eu.finalfantasyxiv.com/lodestone/worldstatus/",
  "https://eu.finalfantasyxiv.com/lodestone/news/",
  "https://eu.finalfantasyxiv.com/lodestone/character/"
];
function guide(){
  const titles=t(['Поиск сообщества','Первые шаги','Боевые профессии','Статус миров','Новости FFXIV','Поиск персонажей'],
    ['Community Finder','Getting started','Combat jobs','Server status','FFXIV news','Character search']);
  const hints=t(['Подбери Free Company или Linkshell на своём мире.','Разберись с интерфейсом и основами игры.','Посмотри умения, комбинации и шкалы профессий.','Проверь, доступен ли мир перед входом.','Посмотри объявления и расписание техработ.','Найди профиль по имени и миру.'],
    ['Find a Free Company or a Linkshell on your world.','Learn the controls and the basics of play.','Browse actions, combos and job gauges.','Check world availability before you log in.','Read announcements and maintenance updates.','Look up a profile by name and world.']);
  return `<section class="screen collection"><div>
    <div class="label">The Lodestone · EN</div><h2>${t('Игрокам','Player resources')}</h2>
    <div class="links">${[1,2,0,5,3,4].map(i=>`<a href="${links[i]}" ${external}>
      <strong>${titles[i]}</strong><span>${hints[i]}</span></a>`).join('')}</div>
    <p class="credit">${t('FFXIV ✦ Unite — фанатское сообщество. Официальные материалы игры принадлежат Square Enix.','FFXIV ✦ Unite is a fan community. Official game materials belong to Square Enix.')}</p>
  </div></section>`;
}
function gallery(){
  return `<section class="screen collection"><div><div class="label">${t('Иллюстрации Unite','Unite artwork')}</div>
    <h2>${t('Галерея Эорзеи','Eorzea gallery')}</h2>
    <div class="grid">${names().map((name,i)=>`<button data-do="photo" data-i="${i}"><img alt="" src="${src(i)}"><span><small class="label">${regions()[i]}</small>${name}</span></button>`).join('')}</div>
  </div></section>`;
}
const activity = () => t(['Рулетки','Подземелье','Испытание','Рейд','Карты сокровищ','Фотопрогулка','Другое'],
  ['Roulettes','Dungeon','Trial','Raid','Treasure maps','Photo walk','Other']);
const roles = () => t(['Танк','Хилер','DPS'],['Tank','Healer','DPS']);
const draft={type:0, duty:'', world:'', time:'', note:'', roles:[]};
function party(){
  const fields = [
    ['duty',t('Название','Duty or activity'),t('Например, Састаша','e.g. Sastasha')],
    ['world',t('Мир или дата-центр','World or data center'),'Light, Chaos…'],
    ['time',t('Когда по твоему времени','Your local time'),'']
  ];
  return `<section class="screen collection party"><div>
    <div class="label">FFXIV ✦ Unite</div>
    <h2>${t('Собрать пати','Form a party')}</h2>
    <div class="columns">
      <form id="recruit">
        <label>${t('Активность','Activity')}<select name="type">${activity().map((a,i)=>`<option value="${i}">${a}</option>`).join('')}</select></label>
        ${fields.map(([name,label,placeholder])=>`<label>${label}<input type="${name==='time'?'datetime-local':'text'}" name="${name}" placeholder="${placeholder}" maxlength="80"></label>`).join('')}
        <fieldset><legend>${t('Кого ищем','Roles needed')}</legend>
          ${roles().map((v,i)=>`<label><input type="checkbox" name="role" value="${i}">${v}</label>`).join('')}
        </fieldset>
        <label class="note">${t('Пожелания','Notes')}<textarea name="note" rows="2" maxlength="400" placeholder="${t('Иду впервые, смотрим кат-сцены','First run, watching cutscenes')}"></textarea></label>
      </form>
      <div class="message">
        <h3>${t('Объявление','Recruitment post')}</h3>
        <div id="preview" tabindex="0" aria-live="polite"></div>
        <p>${t('Скопируй текст и вставь его в чат Discord. Время отобразится в часовом поясе каждого игрока.','Copy the post into Discord. Each player will see their own local time.')}</p>
        <button class="gold" data-do="copy">${t('Скопировать','Copy post')}</button>
        <a class="chat" href="${invite}" ${external}>${discordIcon} Discord</a>
        <div role="status" id="feedback"></div>
      </div>
    </div>
  </div></section>`;
}
function message(raw=false){
  const txt = s=>s.trim().replaceAll('@','@\u200b');
  const when=draft.time?new Date(draft.time):null;
  const time=when && Number.isFinite(+when)?
    (raw?'<t:'+Math.floor(+when/1000)+':f>':when.toLocaleString(en?'en-GB':'ru-RU',{dateStyle:'medium',timeStyle:'short'}))
    :t('По договорённости','Flexible');
  return [
    t('Собираю пати','Looking for a party')+' • '+[activity()[draft.type],txt(draft.duty)].filter(Boolean).join(' — '),
    draft.world.trim()?t('Мир / ДЦ','World / DC')+' · '+txt(draft.world):'',
    t('Когда','When')+' · '+time,
    t('Ищем','Needed')+' · '+(draft.roles.map(i=>roles()[i]).join(', ')||t('любые роли','any role')),
    txt(draft.note)
  ].filter(Boolean).join('\n');
}

function bindForm(){
  const form=$('#recruit');
  for(const name of ['type','world','time','duty','note'])form.elements[name].value=draft[name];
  for(const item of form.querySelectorAll('[name="role"]'))item.checked=draft.roles.includes(item.value);
  const update=()=>{
    const data=new FormData(form);
    for(const name of ['type','world','time','duty','note'])draft[name]=data.get(name);
    draft.roles=data.getAll('role');
    $('#preview').textContent=message();
    $('#feedback').textContent='';
  };
  form.addEventListener('input',update);
  form.onsubmit=e=>e.preventDefault();
  update();
}
async function copyPost(){
  const output=$('#feedback');
  if(draft.time && new Date(draft.time)<=new Date()){
    output.textContent=t('Время сбора уже прошло. Выбери новое время.','That time has passed. Pick a future time.');
    return;
  }
  try{
    await navigator.clipboard.writeText(message(true));
    output.textContent=t('Скопировано. Теперь вставь в Discord.','Copied. Paste into Discord.');
  }catch{
    const preview=$('#preview');
    if(!preview)return;
    preview.textContent=message(true);
    const range=document.createRange();range.selectNodeContents(preview);
    const sel=getSelection();sel.removeAllRanges();sel.addRange(range);
    output.textContent=t('Скопируй выделенный текст вручную.','Copy the selected text manually.');
  }
}
function menu(open){
  toggle.setAttribute('aria-expanded',open);
  nav.classList.toggle('open',open);
}
function render(){
  const labels = t(['Главная','Об игре','Сообщество','Сбор пати','Игрокам','Эорзея'],['Home','About','Community','Party','Resources','Eorzea']);
  const hash=location.hash.slice(1);
  const page = Math.max(0,routes.indexOf(hash));
  if(art.includes(hash))scene=art.indexOf(hash);
  $('.brand small').textContent=t('СНГ сообщество','CIS community');
  menu(false);
  document.documentElement.lang=en?'en':'ru';
  document.title=labels[page]+' · FFXIV ✦ Unite';
  nav.innerHTML=routes.map((r,i)=>`<a href="#${r}" ${i===page?'aria-current="page"':''}>${labels[i]}</a>`).join('');
  $('#lang span').textContent=en?'EN':'RU';
  lang.title=t('Switch to English','Переключить на русский');
  lang.setAttribute('aria-label',lang.title);
  sound.title=t('Музыка','Music');
  sound.setAttribute('aria-label',sound.title);
  toggle.setAttribute('aria-label',t('Меню','Menu'));
  $('#close').setAttribute('aria-label',t('Закрыть','Close'));
  stage.innerHTML=[home,about,community,party,guide,gallery][page]();
  if(routes[page]==='party')bindForm();
}
function show(type,html){
  dialog.className=type;
  content.innerHTML=html;
  if(!dialog.open) dialog.showModal();
  dialog.scrollTop=0;
}
function viewer(i){
  photo=(i+art.length)%art.length;
  show('viewer',`<img class="full" src="${src(photo)}" alt="${names()[photo]}"><div class="pager">
    <button data-do="prev">${t('Назад','Previous')}</button>
    <div class="caption"><h2 id="modal-heading">${regions()[photo]} · ${names()[photo]}</h2>
      ${photo<3?`<span>${t('Стартовые классы','Starting classes')} · ${startingClasses[photo]}</span>`:''}</div>
    <button data-do="next">${t('Далее','Next')}</button>
    <a download="unite-${art[photo]}.webp" href="${src(photo)}">${t('Скачать','Download')}</a></div>`);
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
function pick(key,i){
  if(key==='scene')scene=i;
  if(key==='topic')topic=i;
  if(key==='chapter')chapter=i;
  if(key==='scene'){
    const img=$('.backdrop');
    img.src=src(i);
    img.className='backdrop '+art[i];
    $('.home').classList.toggle('alt',!!i);
    $('#region').textContent=regions()[i]+' · '+names()[i];
    $('#region').dataset.i=i;
    history.replaceState(null,'','#'+art[i]);
    document.querySelectorAll('.dots button').forEach((b,k)=>b.setAttribute('aria-pressed',k===i));
  }else{
    render();
    $(`[data-do="${key}"][data-i="${i}"]`).focus({preventScroll:true});
  }
}

const actions={
  copy:copyPost,photo:viewer,next:()=>viewer(photo+1),prev:()=>viewer(photo-1)
};
document.addEventListener('click',event=>{
  const button=event.target.closest('[data-do]');
  if(button){
    const key=button.dataset.do, i=Number(button.dataset.i);
    if(['scene','topic','chapter'].includes(key))pick(key,i);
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
dialog.addEventListener('close',()=>{content.innerHTML=''});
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
  if(e.altKey||e.ctrlKey||e.metaKey||e.target.closest('form'))return;
  const dir=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;
  if(!dir)return;
  if(dialog.open){
    if(dialog.classList.contains('viewer'))viewer(photo+dir);
  }else if($('.home'))pick('scene',(scene+dir+art.length)%art.length);
  else if($('.about'))pick('chapter',(chapter+dir+chapters().length)%chapters().length);
  else if($('.inner'))pick('topic',(topic+dir+3)%3);
});
render();
