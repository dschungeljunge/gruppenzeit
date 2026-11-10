const $ = id => document.getElementById(id);
const phases = [
  ['Auftrag verstehen','Klärt, was am Ende vorliegen soll.','Lest den Auftrag. Beschreibt in eigenen Worten, was ihr am Ende zeigen sollt.',10,'book'],
  ['Rollen verteilen','Teilt die Aufgaben in der Gruppe auf.','Vereinbart, wer woran arbeitet, wer auf die Zeit achtet und wer die Ergebnisse sammelt.',15,'roles'],
  ['Ergebnis erarbeiten','Setzt eure Ideen gemeinsam um.','Bearbeitet eure Teilaufgaben. Tragt eure Beiträge zu einem gemeinsamen Ergebnis zusammen.',50,'pen'],
  ['Ergebnis prüfen','Vergleicht euer Ergebnis mit dem Auftrag.','Geht den Auftrag Punkt für Punkt durch. Ergänzt, was noch fehlt.',15,'check'],
  ['Abschluss vorbereiten','Macht euer Ergebnis bereit zum Zeigen.','Haltet eure Kernaussage fest. Bereitet die Abgabe oder Vorstellung vor.',10,'flag']
];
const paths = {
  clock:'<path fill="#fde70e" d="M27 5l4 5-1 13-6 7-13 1-8-8L2 14l6-9 10-2z"/><path d="M16 8l-.5 9 7 3M9 5l1-3m12 2 2-2"/>',
  timer:'<path d="M11 4h9m-5 0v4m10 0 2-2M16 9C1 8 2 30 16 30s15-21 0-21zm0 4-1 7 5 2"/>',
  play:'<path d="M8 4l17 12L8 28z"/>',
  book:'<path d="M3 6q7-2 13 2 5-4 13-3l-1 19q-6-1-12 3-6-4-13-3zm13 2v19M6 11l6 1m8-1 5-2"/>',
  roles:'<circle cx="11" cy="10" r="4"/><circle cx="23" cy="11" r="3.5"/><path d="M2 26q1-11 9-11t9 11zm18-9q8-3 10 8h-7"/>',
  pen:'<path d="m5 26 2-8L23 3q3 0 6 5L13 24zm3-8 5 6m6-18 6 6M5 28l21 1"/>',
  check:'<path d="m6 5 20 1-1 22-20-1zM9 16l5 5 9-12"/>',
  flag:'<path d="m7 29 1-25q5-3 10 1t9 0l-1 13q-5 2-10-1t-8 0"/>'
};
function icon(name){return '<svg aria-hidden="true" viewBox="0 0 34 34">'+paths[name]+'</svg>'}
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon));
const input=$('minutes');
const presets=[15,30,45,60];
let total=0, deadline=0, paused=null, interval=null;
const clock=seconds=>Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0');
const length=(seconds)=>seconds%60 ? clock(seconds)+' min' : seconds/60+' min';
function allocation(minutes){return phases.map(p=>Math.round(minutes*60*p[3]/100))}
function setMinutes(n){input.value=n;plan()}
function plan(){
  const valid=input.validity.valid && input.value!=='';
  const n=Number(input.value);
  const times=allocation(n);
  $('sum').textContent=valid?n+' min gesamt':'';
  $('less').disabled=valid && n<=1;
  $('more').disabled=valid && n>=240;
  $('steps').innerHTML=phases.map(([title,caption,,,symbol],i)=>'<li><i class="motif">'+icon(symbol)+'</i><div><strong>'+title+'</strong><p>'+caption+'</p></div><span class="duration">'+(valid?length(times[i]):'—')+'</span></li>').join('');
  Array.from($('presets').children).forEach((b,i)=>b.setAttribute('aria-pressed',String(valid && n===presets[i])));
}
presets.forEach(n=>{const b=document.createElement('button');b.type='button';b.textContent=n+' min';b.onclick=()=>setMinutes(n);$('presets').append(b)});
input.oninput=plan;
$('less').onclick=()=>setMinutes(Math.max(1,Math.min(240,(Math.round(Number(input.value))||1)-1)));
$('more').onclick=()=>setMinutes(Math.max(1,Math.min(240,(Math.round(Number(input.value))||0)+1)));
const remaining=()=>Math.max(0,paused??(deadline-Date.now()));
function tick(){
  const seconds=Math.ceil(remaining()/1000);
  $('timer').textContent=clock(seconds);
  let end=0;
  const i=allocation(total/60).findIndex(s=>(end+=s)>total-seconds);
  $('phaseIndex').textContent=i<0?'Abgeschlossen':'Phase '+(i+1)+' von 5';
  $('phaseTitle').textContent=i<0?'Zeit ist um':phases[i][0];
  $('hint').textContent=i<0?'Haltet euer Ergebnis für die Besprechung bereit.':phases[i][2];
  if(!seconds){clearInterval(interval);$('pause').hidden=true}
}
$('planner').onsubmit=e=>{
  e.preventDefault();total=Number(input.value)*60;deadline=Date.now()+total*1000;paused=null;
  $('setup').hidden=true;$('session').hidden=false;$('viewLabel').textContent='Klassenansicht';
  $('pause').hidden=false;$('pause').textContent='Pausieren';$('timerLabel').textContent='Verbleibende Arbeitszeit';
  tick();interval=setInterval(tick,250);window.scrollTo(0,0);$('pause').focus();
};
$('pause').onclick=()=>{
  if(paused===null){paused=remaining()}else{deadline=Date.now()+paused;paused=null}
  $('pause').textContent=paused===null?'Pausieren':'Fortsetzen';
  $('timerLabel').textContent=paused===null?'Verbleibende Arbeitszeit':'Zeit angehalten';tick();
};
$('fullscreen').hidden=!document.fullscreenEnabled;
$('fullscreen').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{$('fullscreen').hidden=true}};
document.onfullscreenchange=()=>$('fullscreen').textContent=document.fullscreenElement?'Vollbild verlassen':'Vollbild';
function reset(){clearInterval(interval);$('session').hidden=true;$('setup').hidden=false;$('viewLabel').textContent='Lehrpersonenansicht';if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});input.focus()}
$('back').onclick=()=>remaining()?$('confirmEnd').showModal():reset();
$('confirmEnd').onclose=()=>{if($('confirmEnd').returnValue==='end')reset();$('confirmEnd').returnValue=''};
plan();
