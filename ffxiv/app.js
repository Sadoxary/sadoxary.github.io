const $ = s => document.querySelector(s);
const stage = $('#stage'), dialog = $('#modal'), content = $('#content');
const nav = $('#nav'), toggle = $('#toggle');
const invite = 'https://discord.gg/QdpbY6YZv';
const routes=['home','about','chronicles','gallery','faq'];
let pictures=[];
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
const primaUrl='https://angelicaproject.github.io/ProjectPrimaSite/';
function chapters(){
  return [
    [4,'Мир','Мир Final Fantasy XIV',
      'Final Fantasy XIV — сюжетная онлайн-ролевая игра, которая познакомила нас друг с другом. У каждого в UNITE своя история знакомства с Эорзеей.',
      'В конце года мы собираем вместе то, что запомнилось участникам. Иногда это победа над боссом, а иногда — вечер у костра после похода.',
      '#gallery','Галерея'],
    [5,'Evercold','Evercold',
      'В новом дополнении Воин Света отправится в Четвёртое отражение — мир, где мороз сковывает целые земли.',
      'Выход Evercold запланирован на 23 февраля 2027 года. В полном трейлере есть спойлеры к предыдущим главам истории.',
      'https://eu.finalfantasyxiv.com/evercold/','О дополнении',
      'https://www.youtube.com/watch?v=8mN8N5O5ru0','▶ Смотреть трейлер'],
    [9,'Русификатор','Project Prima',
      'Участники FFXIV UNITE помогают переводить Final Fantasy XIV на русский язык в рамках Project Prima. Это неофициальная локализация, которую создают игроки.',
      'Подробнее о русификаторе можно узнать на сайте проекта.',null,null,primaUrl,'Сайт Project Prima'],
    [1,'Профессии','Один герой, много ролей',
      'В FFXIV один персонаж может освоить несколько профессий. Сегодня паладин прикрывает друзей щитом, а завтра тот же герой лечит группу белой магией.',
      'В бою у каждой роли своя задача. Танк удерживает внимание противников, целитель поддерживает группу, а бойцы наносят основной урон.',
      'https://eu.finalfantasyxiv.com/jobguide/battle/','Справочник профессий'],
    [3,'Группа','Время вместе',
      'В подземелье можно отправиться с друзьями или найти попутчиков через Duty Finder. Во многих сюжетных подземельях компанию составляют персонажи игры.',
      'В нашем альбоме рядом с кадрами сражений есть и встречи у фонтана, и привалы, и совместные полёты. За каждым таким снимком — история участников UNITE.',
      '#gallery','Галерея'],
    [2,'Free Trial','Пробная версия',
      'В пробную версию входят A Realm Reborn и три дополнения — Heavensward, Stormblood и Shadowbringers. Максимальный уровень — 80. Ограничения по времени нет.',
      'Можно пользоваться Duty Finder и принимать приглашения в группу. Набор через Party Finder, вступление в Free Company, торговля и PvP недоступны.',
      '#faq','Частые вопросы']
  ];
}
function about(){
  const sections=chapters();
  const [i,,title,first,second,href,label,primary,action]=sections[chapter];
  return `<section class="screen inner about">${back(i)}
    <div class="copy">
      <span class="label">Final Fantasy XIV Online</span>
      <div class="tabs">${sections.map((entry,k)=>`<button data-do="chapter" data-i="${k}" aria-pressed="${chapter===k}">${entry[1]}</button>`).join('')}</div>
      <div aria-live="polite"><h2>${title}</h2><p>${first}</p><p>${second}</p></div>
      <div class="actions">
        ${primary?`<a class="gold" href="${primary}" ${primary.startsWith("#")?"":external}>${action}</a>`:""}
        ${href?`<a class="more" href="${href}" ${href.startsWith('#')?'':external}>${label}</a>`:""}
      </div>
    </div>
  </section>`;
}
function faq(){
 const items=[
 ['Когда хаотик?','За датой и временем сбора загляни в <a href="'+invite+'" '+external+'>Discord UNITE</a>, в канал «🎉・события-сервера».'],
 ['Можно ли играть бесплатно?','Да. В <a href="'+trialUrl+'" '+external+'>Free Trial</a> можно играть до 80-го уровня без ограничения по времени. В неё входят A Realm Reborn, Heavensward, Stormblood и Shadowbringers. Для полной версии нужно купить игру и оплачивать подписку после окончания включённого периода.'],
 ['Есть ли русский язык?','Официального перевода на русский нет. Участники UNITE помогают делать фанатский русификатор <a href="'+primaUrl+'" '+external+'>Project Prima</a>.'],
 ['Можно ли играть в одиночку?','Большую часть сюжета можно пройти самостоятельно. В подземельях с Duty Support тебе помогут игровые персонажи. Для некоторых испытаний понадобятся другие игроки, их подберёт Duty Finder.'],
 ['Можно ли играть с друзьями на Free Trial?','Да. Попроси друга с полной версией пригласить тебя в группу. Самостоятельно создавать группы на пробной версии нельзя.'],
 ['Нужно ли создавать нового персонажа для другой профессии?','Нет. После задания гильдии первого класса на 10-м уровне можно осваивать другие классы. Чтобы сменить класс, экипируй соответствующее оружие или инструмент.'],
 ['Где найти компанию для первого похода?','Загляни в <a href="'+invite+'" '+external+'>Discord UNITE</a>. Напиши, где играешь, какое подземелье хочешь пройти и когда тебе удобно.']
 ];
 return '<section class="screen inner questions">'+back(5)+'<div><span class="label">FFXIV ✦ UNITE</span><h2>Частые вопросы</h2>'+items.map(([q,r])=>'<details name="faq"><summary>'+q+'</summary><p>'+r+'</p></details>').join('')+'</div></section>';
}
const escapeText=value=>String(value??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
function credit(row){
 return (row.author?'<strong class="credit">'+escapeText(row.author)+'</strong>':'')+
   (row.description?'<p class="description">'+escapeText(row.description)+'</p>':'');
}
let request=0;
const validPhoto=row=>row?.title && /^\/ffxiv\/media\/[^?#]+\.(png|jpe?g|avif|webp)$/i.test(row.image)&&!row.image.includes('..');
function eventPath(title){
 return '#chronicles/'+encodeURIComponent(title);
}
function folders(box,events){
 box.classList.add('folders');
 box.innerHTML=events.map(event=>{
   const count=event.works?.filter(validPhoto).length||0;
   return `<a class="folder" href="${escapeText(eventPath(event.title))}">
     <img loading="lazy" src="${escapeText(event.image)}" alt="">
     <div><small class="label">${count?'Работ · '+count:'Альбом готовится'}</small>
     <h3>${escapeText(event.title)}</h3>${credit(event)}</div></a>`;
 }).join('')||'<p>Событий пока нет.</p>';
}
function album(history){
 const key=history?'chronicles':'gallery';
 const token=++request;
 pictures=[];
 fetch(key+'.json',{cache:'no-cache'}).then(response=>{
   if(!response.ok)throw Error();
   return response.json();
 }).then(rows=>{
   const box=$('.shots');
   if(token!==request||!box)return;
   if(history){
     const events=rows.filter(validPhoto);
     if(!location.hash.startsWith('#chronicles/'))return folders(box,events);
     const event=events.find(e=>eventPath(e.title)===location.hash);
     const heading=box.previousElementSibling;
     heading.previousElementSibling.innerHTML='<a href="#chronicles">← Все события</a>';
     heading.textContent=event?.title||'Альбом не найден';
     if(event)heading.insertAdjacentHTML('afterend','<div class="summary">'+credit(event)+'</div>');
     rows=event?.works||[];
   }
   pictures=rows.filter(validPhoto);
   box.innerHTML=pictures.map((row,i)=>{
     const thumb=row.image.replace(/^\/ffxiv\/media\/unite-(\d+)\.webp$/, 'assets/thumb-$1.webp');
     return '<article><button data-do="photo" data-i="'+i+'"><img loading="lazy" src="'+escapeText(thumb)+'" alt=""><span>'+escapeText(row.title)+'</span></button>'+credit(row)+'</article>';
   }).join('')||'<p>Публикаций пока нет.</p>';
 }).catch(()=>{if(token===request&&$('.shots'))$('.shots').textContent='Не удалось загрузить публикации. Обновите страницу.'});
 return '<section class="screen album"><div><span class="label">FFXIV ✦ UNITE</span><h2>'+(history?'Хроники UNITE':'Галерея')+'</h2><div class="shots">Загрузка…</div></div></section>';
}
function menu(open){
  toggle.setAttribute('aria-expanded',open);
  nav.classList.toggle('open',open);
}
function render(){
  const labels=['Главная','Об игре','Хроники UNITE','Галерея','Частые вопросы'];
  const hash=(location.hash==='#guide'?'faq':location.hash.slice(1));
  const page = Math.max(0,routes.indexOf(hash.split('/')[0]));
  $('.brand small').textContent=t('СНГ сообщество','CIS community');
  menu(false);
  document.title=labels[page]+' · FFXIV ✦ Unite';
  nav.innerHTML=routes.map((r,i)=>`<a href="#${r}" ${i===page?'aria-current="page"':''}>${labels[i]}</a>`).join('');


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
  show('viewer',`<div class="frame"><img class="full" src="${escapeText(pictures[photo].image)}" alt="${escapeText(pictures[photo].title)}">
    <button class="arrow" data-do="prev" aria-label="Предыдущий снимок"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 4l-8 8 8 8"/></svg></button>
    <button class="arrow" data-do="next" aria-label="Следующий снимок"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4l8 8-8 8"/></svg></button>
    </div><div class="pager">
    <div class="caption"><h2 id="modal-heading">${escapeText(pictures[photo].title)}</h2>
${credit(pictures[photo])}<span>${photo+1} / ${pictures.length}</span></div>
    <a download href="${escapeText(pictures[photo].image)}">${t('Скачать','Download')}</a></div>`);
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

