const $ = s => document.querySelector(s);
const stage = $('#stage'), dialog = $('#modal'), content = $('#content');
const nav = $('#nav'), toggle = $('#toggle'), sound = $('#audio');
const invite = 'https://discord.gg/QdpbY6YZv';
const routes=['home','about','chronicles','gallery','faq'];
const pictures='Под звёздами|В разгар боя|Крылатая компания|У ночного костра|На крыле дракона|Зал с часами|Закат над морем|Привал в подземелье|Полевой ужин|Встреча у фонтана|Дождь над площадью|Музыка у воды|На ступенях|Дорога к замку|Розовый склон|Над лугом|Погоня за птицей|Выше облаков'.split('|');
const src=i=>'assets/unite-'+i+'.webp';
let photo=0,chapter=0;
const t=ru=>ru;
const external = 'target="_blank" rel="noopener noreferrer"';
const discordIcon = `<svg viewBox="0 0 32 26" width="25" height="22" aria-hidden="true" fill="currentColor">
  <path d="M7 3Q10 1 13 1L14 3H18L19 1Q22 1 25 3Q30 10 30 20Q27 23 22 24L20 21L23 19Q16 22 9 19L12 21L10 24Q5 23 2 20Q2 10 7 3ZM12 10a2.6 3.1 0 1 0 0 6.2A2.6 3.1 0 1 0 12 10M20 10a2.6 3.1 0 1 0 0 6.2A2.6 3.1 0 1 0 20 10" fill-rule="evenodd"/></svg>`;
const join = () => `<a class="gold join" href="${invite}" ${external}>${discordIcon}Discord</a>`;

const filigree = `<svg viewBox="0 0 300 48" class="filigree" fill="none" stroke="currentColor" aria-hidden="true">
<path d="M1 34H114L130 28 150 36 170 28 186 34H299M52 30H103L110 34M248 30H197L190 34M111 34Q150 -7 189 34M126 34Q150 1 174 34" stroke-width=".8"/>
<path d="M150 0L154 22 169 27 154 30 150 47 146 30 131 27 146 22Z M95 30L100 34 95 38 90 34Z M205 30L210 34 205 38 200 34Z" fill="currentColor"/>
<circle cx="150" cy="27" r="13"/><circle cx="119" cy="17" r="1.5"/><circle cx="181" cy="17" r="1.5"/></svg>`;
const dust = '<div class="dust" aria-hidden="true">' + Array.from({length:42},(_,i)=>
  `<i style="left:${i*71%100}%;width:${i%3+1}px;height:${i%3+1}px;animation-duration:${9+i%13}s;animation-delay:-${i*2.7}s"></i>`).join('') + '</div>';

const back = i => `<img class="backdrop " alt="" src="${src(i)}"><div class="shade"></div>${dust}`;
function home(){
  return `<section class="screen home">${back(0)}
    <div class="hero">${filigree}
      <h1 aria-label="FFXIV ✦ Unite"><span>FFXIV</span><small>Unite</small></h1>
      <p class="motto">${t('СНГ сообщество','CIS community')}<br>Final Fantasy XIV</p>
      <div class="actions">${join()}<a class="social" href="https://vk.ru/ffxivunite" ${external}>ВКонтакте</a><a class="social" href="https://www.youtube.com/@FFXIVUnite_RU" ${external}>YouTube</a></div>
    </div>
  </section>`;
}
const trialUrl = 'https://freetrial.finalfantasyxiv.com/na/';
function chapters(){
  return [
    [4,t('Мир','World'),t('Твой путь в Эорзее','Your road through Eorzea'),
      t('Final Fantasy XIV — сюжетная онлайн-ролевая игра. Создай персонажа и выбери первый класс. По пути тебе встретятся попутчики, с которыми можно пройти всю историю.',
        'Final Fantasy XIV is a story-driven online RPG. Create a character and pick a class. That choice sets your starting city — the port of Limsa Lominsa, the desert city of Ul’dah or the forest haven of Gridania.'),
      t('Между сюжетными заданиями можно отправиться на рыбалку, смастерить наряд или поучаствовать в гонках на чокобо в «Золотом блюдце».',
        'Between quests, try fishing, craft an outfit or head to the Gold Saucer for a chocobo race.'),
      '#gallery',t('Галерея','Starting cities')],
    [1,t('Профессии','Jobs'),t('Один герой, много ролей','One hero, many roles'),
      t('Сегодня ты прикрываешь группу в роли паладина, а завтра лечишь друзей белой магией. На одном персонаже можно открыть разные профессии и развивать каждую отдельно.',
        'Protect the party as a paladin today and heal your friends as a white mage tomorrow. You can unlock and level different jobs on a single character.'),
      t('Попробуй три роли в бою. Танк удерживает внимание противников, целитель поддерживает группу, а DPS наносит основной урон.',
        'Try three combat roles. Tanks keep enemies focused on them, healers sustain the party and DPS deal most of the damage.'),
      'https://eu.finalfantasyxiv.com/jobguide/battle/',t('Справочник профессий','Job guide')],
    [3,t('Группа','Party'),t('Вместе или в своём темпе','Together or at your pace'),
      t('Для первого похода в подземелье можно найти игроков через Duty Finder. А если хочется спокойно изучить маршрут, выбери сюжетное подземелье с поддержкой Duty Support и возьми в команду игровых персонажей.',
        'Use Duty Finder to match with players for your first dungeon. Prefer exploring at your own pace? Choose a supported story dungeon in Duty Support and take NPC allies along.'),
      'В Discord можно найти компанию для первого прохождения. Если хочешь посмотреть все сюжетные сцены, предупреди об этом заранее.', invite,'Discord'],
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
function faq(){
 const items=[
 ['Можно ли играть бесплатно?','Да. В <a href="'+trialUrl+'" '+external+'>Free Trial</a> можно играть до 80-го уровня без ограничения по времени. В неё входят A Realm Reborn, Heavensward, Stormblood и Shadowbringers. Для полной версии нужно купить игру и оплачивать подписку после окончания включённого периода.'],
 ['Есть ли русский язык?','Официального перевода на русский нет. В UNITE мы общаемся по-русски и помогаем разобраться с заданиями и интерфейсом.'],
 ['Можно ли играть в одиночку?','Большую часть сюжета можно пройти самостоятельно. В подземельях с Duty Support тебе помогут игровые персонажи. Для некоторых испытаний понадобятся другие игроки, их подберёт Duty Finder.'],
 ['Можно ли играть с друзьями на Free Trial?','Да. Попроси друга с полной версией пригласить тебя в группу. Самостоятельно создавать группы на пробной версии нельзя.'],
 ['Нужно ли создавать нового персонажа для другой профессии?','Нет. После задания гильдии первого класса на 10-м уровне можно осваивать другие классы. Чтобы сменить класс, экипируй соответствующее оружие или инструмент.'],
 ['Где найти компанию для первого похода?','Загляни в <a href="'+invite+'" '+external+'>Discord UNITE</a>. Напиши, где играешь, какое подземелье хочешь пройти и когда тебе удобно.']
 ];
 return '<section class="screen inner questions">'+back(5)+'<div><span class="label">FFXIV ✦ UNITE</span><h2>Частые вопросы</h2>'+items.map(([q,r])=>'<details name="faq"><summary>'+q+'</summary><p>'+r+'</p></details>').join('')+'</div></section>';
}
function album(history){
 const stories=[[3,'После похода','Щиты можно отложить. У костра уже расстелили пледы, и кто-то достал гитару.'],[10,'Переждём дождь','Четверо у фонтана, один рассказчик и шляпа, под которой можно спрятаться от дождя.'],[4,'Держись крепче','Когда друг обещал показать мир с высоты, но забыл уточнить, за что держаться.']];
 const rows=history?stories:pictures.map((title,i)=>[i,title]);
 return '<section class="screen album"><div><span class="label">FFXIV ✦ UNITE</span><h2>'+(history?'Хроники UNITE':'Галерея')+'</h2><div class="shots">'+rows.map(([i,title,note])=>'<article><button data-do="photo" data-i="'+i+'"><img loading="lazy" src="assets/thumb-'+i+'.webp" alt=""><span>'+title+'</span></button>'+(note?'<p>'+note+'</p>':'')+'</article>').join('')+'</div></div></section>';
}
function menu(open){
  toggle.setAttribute('aria-expanded',open);
  nav.classList.toggle('open',open);
}
function render(){
  const labels=['Главная','Об игре','Хроники UNITE','Галерея','Частые вопросы'];
  const hash=(location.hash==='#guide'?'faq':location.hash.slice(1));
  const page = Math.max(0,routes.indexOf(hash));
  $('.brand small').textContent=t('СНГ сообщество','CIS community');
  menu(false);
  document.title=labels[page]+' · FFXIV ✦ Unite';
  nav.innerHTML=routes.map((r,i)=>`<a href="#${r}" ${i===page?'aria-current="page"':''}>${labels[i]}</a>`).join('');
  sound.title=t('Музыка','Music');
  sound.setAttribute('aria-label',sound.title);
  toggle.setAttribute('aria-label',t('Меню','Menu'));
  $('#close').setAttribute('aria-label',t('Закрыть','Close'));
  stage.innerHTML=[home,about,()=>album(true),()=>album(false),faq][page]();
}
function show(type,html){
  dialog.className=type;
  content.innerHTML=html;
  if(!dialog.open) dialog.showModal();
  dialog.scrollTop=0;
}
function viewer(i){
  photo=(i+pictures.length)%pictures.length;
  show('viewer',`<img class="full" src="${src(photo)}" alt="${pictures[photo]}"><div class="pager">
    <button data-do="prev">${t('Назад','Previous')}</button>
    <div class="caption"><h2 id="modal-heading">${pictures[photo]}</h2>
<span>${photo+1} / ${pictures.length}</span></div>
    <button data-do="next">${t('Далее','Next')}</button>
    <a download="unite-${photo}.webp" href="${src(photo)}">${t('Скачать','Download')}</a></div>`);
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
 chapter=i;
 render();
 document.querySelector('[data-do="chapter"][data-i="'+i+'"]').focus({preventScroll:true});
}
const actions={
  photo:viewer,next:()=>viewer(photo+1),prev:()=>viewer(photo-1)
};
document.addEventListener('click',event=>{
  const button=event.target.closest('[data-do]');
  if(button){
    const key=button.dataset.do, i=Number(button.dataset.i);
    if(key==='chapter')pick(key,i);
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
  }
  else if($('.about'))pick('chapter',(chapter+dir+chapters().length)%chapters().length);
});
render();

