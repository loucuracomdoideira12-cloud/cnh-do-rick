
const $=id=>document.getElementById(id);
const cards=[
['CONDUTOR','Gerencie sua<br><b>habilitação</b>','#00a85e','#fff','M4 17l3-9h18l3 9v9h-4v-3H8v3H4zm4-2h16l-2-5H10z'],
['VEÍCULOS','Acesso ao <b>CRLV-e</b>,<br>venda digital','#ffcd29','#101010','M4 17l3-9h18l3 9v9h-4v-3H8v3H4zm4-2h16l-2-5H10z'],
['INFRAÇÕES','Visualize e pague infrações<br>com até <b>40% de desconto</b>','#223b90','#fff','M16 2l11 5v8q0 9-11 15Q5 24 5 15V7zm-2 7v10h4V9zm0 12v4h4v-4z'],
['EDUCAÇÃO','Conheça nossa<br><b>plataforma de cursos</b>','#68b6ef','#101010','M1 11l15-7 15 7-15 7zm6 6 9 4 9-4v7q-9 7-18 0z']];
function driver(){show('driver','CONDUTOR');$('avatar').hidden=true}
const services=[
['CNH','M2 5h20v14H2z M2 9h20 M6 13h3 M13 13h5 M13 16h3'],
['SERVIÇOS PARA CNH','M3 18l3-14h9l2 8 M10 6v3 M9 12v3 M14 18l3 3 5-7'],
['CADASTRO POSITIVO','M15 7a3 3 0 1 1-6 0 3 3 0 1 1 6 0 M4 21v-3a8 8 0 0 1 14-5 M13 18l3 3 6-7'],
['CREDENCIAL DE ESTACIONAMENTO','M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M15 7H9v10h6 M9 12h5']];
for(const [label,path] of services){const button=document.createElement('button');button.innerHTML='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+path+'"/></svg>'+label;button.onclick=()=>label==='CNH'?openLicense():note(label,label,'O presente do Lucas está no cartão CNH.','Voltar para Condutor',driver);document.querySelector('.services').append(button)};let current='login';
function show(page,heading){current=page;$('bell').toggleAttribute('hidden',page!=='panel');for(const id of ['login','panel','detail','driver','license'])$(id).hidden=id!==page;$('heading').textContent=heading;$('back').hidden=page==='login';$('avatar').hidden=page!=='panel';window.scrollTo(0,0)}
function dashboard(){show('panel','RODRIGO RODRIGUES FERNANDES')}
function note(tag,title,copy,action,callback){show('detail',tag);$('tag').textContent=tag;$('title').textContent=title;$('copy').textContent=copy;$('next').textContent=action;$('next').onclick=callback}
function reveal(){note('PRESENTE DE ANIVERSÁRIO','Pegadinha! 🎉','Seu pai e eu combinamos essa surpresa só pra ver sua cara. Feliz 18 anos! A primeira volta depois da prova é com a gente, hein?','Voltar ao início',reset)}
function reset(){$('form').reset();$('key').type='password';$('eye').setAttribute('aria-label','Mostrar chave');$('msg').textContent='';show('login','INSERIR CHAVE DE ACESSO')}
cards.forEach(([name,desc,color,ink,path],i)=>{const btn=document.createElement('button');btn.className='tile';btn.style.setProperty('--c',color);btn.style.setProperty('--ink',ink);btn.innerHTML='<strong>'+name+'</strong><span>'+desc+'</span><svg aria-hidden="true" viewBox="0 0 32 32"><path fill="currentColor" fill-rule="evenodd" d="'+path+'"/></svg>';btn.onclick=()=>i===0?driver():note(name,name[0]+name.slice(1).toLowerCase(),'A surpresa de hoje está na área Condutor.','Voltar ao painel',dashboard);$('panel').append(btn)});
$('form').onsubmit=e=>{e.preventDefault();if($('key').value.trim()==='1010')dashboard();else{$('msg').textContent='Chave incorreta. Tente novamente.';$('key').select()}};
$('hint').onclick=()=>{$('msg').textContent='Dica de aniversário: digite o número dez duas vezes.'};
$('eye').onclick=()=>{const hidden=$('key').type==='password';$('key').type=hidden?'text':'password';$('eye').setAttribute('aria-label',hidden?'Ocultar chave':'Mostrar chave')};
$('back').onclick=()=>current==='license'?driver():current==='panel'?reset():current==='detail' && services.some(([label])=>label===heading.textContent)?driver():dashboard();
function stampLicense(now = new Date()){
  const date = now.toLocaleDateString('pt-BR',{day:'2-digit',month:'2-digit',year:'numeric'});
  const time = now.toLocaleTimeString('pt-BR',{hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false});
  $('heading').dataset.updated = 'Atualizado em: '+date+' - '+time;
}
function openLicense(){show('license','HABILITAÇÃO');gallery.scrollLeft=0;updateDots();stampLicense()}
let pullStart = null;
document.addEventListener('touchstart',event=>{
  pullStart = current==='license' && window.scrollY<=0 && event.touches.length===1
    ? {y:event.touches[0].clientY,x:event.touches[0].clientX} : null;
},{passive:true});
document.addEventListener('touchmove',event=>{
  if(!pullStart)return;
  const touch=event.touches[0];
  if(event.touches.length!==1 || Math.abs(touch.clientX-pullStart.x)>45){pullStart=null;return}
  if(touch.clientY-pullStart.y>Math.max(10,Math.abs(touch.clientX-pullStart.x)*1.5) && event.cancelable)event.preventDefault();
},{passive:false});
document.addEventListener('touchend',event=>{
  if(pullStart && current==='license' && event.changedTouches[0].clientY-pullStart.y>=64)stampLicense();
  pullStart=null;
},{passive:true});
document.addEventListener('touchcancel',()=>{pullStart=null},{passive:true});const gallery=document.getElementById('gallery');
const indicators=document.querySelectorAll('#license .dots i');
function updateDots(){
  const index=Math.round(gallery.scrollLeft/(gallery.clientWidth||1));
  indicators.forEach((dot,i)=>dot.classList.toggle('active',i===index));
}
gallery.addEventListener('scroll',updateDots,{passive:true});document.getElementById('alwaysEntry').onclick=function(event){if(typeof dashboard==='function'){event.preventDefault();if(key.value.trim()==='1010')dashboard();else msg.textContent='Chave incorreta. Tente novamente.'}};document.documentElement.classList.add('js-ready');
