/* 70 Days: dates, the day's readings and the picture. Used by every page. */
{
const $=i=>document.getElementById(i),put=(i,t)=>{if($(i))$(i).textContent=t},DAY=864e5,start=new Date(2027,0,18);
const dateOf=n=>new Date(2027,0,17+n);
// Testing: add ?today=24 to any page to act as if it's Day 24 until the tab is closed.
let pretend=+new URLSearchParams(location.search).get('today');
try{if(pretend)sessionStorage.setItem('today',pretend);else pretend=+sessionStorage.getItem('today')}catch(e){}
const real=()=>{if(pretend)return pretend;const t=new Date();return Math.round((new Date(t.getFullYear(),t.getMonth(),t.getDate())-start)/DAY)+1};
const clamp=n=>Math.min(70,Math.max(1,n));
const fmt=(d,o)=>d.toLocaleDateString('en-US',o),short={month:'short',day:'numeric'};
const bible=r=>'https://www.biblegateway.com/passage/?version=ESV&search='+encodeURIComponent(r.replace(/–/g,'-'));
const church={24:'Ash Wednesday',28:'First Sunday in Lent',35:'Second Sunday in Lent',42:'Third Sunday in Lent',49:'Fourth Sunday in Lent',56:'Fifth Sunday in Lent',63:'Palm Sunday',67:'Maundy Thursday',68:'Good Friday',69:'Holy Saturday',70:'Easter Sunday'};
let cur=1,seen=real();

if($('rings'))$('rings').innerHTML=[40,80,122,166,212,262].map(o=>`<path d="M480 ${500+o}C640 ${470+o} 740 ${330+o} 850 ${215+o}Q935 ${130+o} 1010 ${215+o}C1090 ${310+o} 1150 ${370+o} 1200 ${390+o}"/>`).join('');
if($('list'))$('list').innerHTML=WEEKS.map((f,w)=>`<details id="week-${w+1}"><summary><span>Week ${w+1}, ${fmt(dateOf(w*7+1),short)}</span><b>${f}</b></summary><div class="days">${DAYS.slice(w*7,w*7+7).map((d,i)=>{const n=w*7+i+1;return `<a href="today.html#day-${n}" data-n="${n}"><strong>${fmt(dateOf(n),{weekday:'short',...short})}${church[n]?', '+church[n]:''}</strong>${d[0]}<br>${d[1]}</a>`}).join('')}</div></details>`).join('');
if($('refs'))$('refs').innerHTML=['Matthew 4:1–2','Mark 1:35','Mark 6:31','Luke 5:16','Luke 6:12'].map(r=>`<a href="${bible(r)}">${r}</a>`).join('<br>');

function show(n){
  cur=clamp(n);const d=DAYS[cur-1],w=Math.ceil(cur/7),t=real(),sun=cur%7===0;
  put('date',fmt(dateOf(cur),{weekday:'long',month:'long',day:'numeric'})+(church[cur]?' · '+church[cur]:''));
  put('num',`Day ${cur} of 70`);
  put('focus',`Week ${w}: ${WEEKS[w-1]}`);
  const left=1-t;
  put('status',t<1?`We begin together on Monday, January 18, ${left===1?'tomorrow':left+' days from now'}.`:t>70?'Christ is risen! The 70 days are complete, and every day is still here to pray again.':'Pray each day. Fast from one thing. Walk with us to Easter Sunday, March 28.');
  put('scr',d[0]);if($('scr'))$('scr').href=bible(d[0]);if($('back'))$('back').hidden=cur===clamp(t);
  put('psalm',PSALMS[cur-1]);if($('psalm'))$('psalm').href=bible(PSALMS[cur-1]);
  put('scrnote',sun?"Today's Gospel. Worship with your church family.":'Read it in your Bible, or tap to open it in the ESV.');
  put('ct',(sun&&cur<70?'':'Small Catechism: ')+d[1]);put('cq',d[2]);put('ca',d[3]||'');
  if($('src')){const f=SOURCE(cur);$('src').href=f.url;$('src').textContent='Read '+f.name+' in full';$('from').hidden=(sun&&cur<70)||cur===41} // review days are prompts, not catechism text
  if($('walk')){
    const p=$('walk'),L=p.getTotalLength(),k=(cur-1)/69,q=p.getPointAtLength(L*k);
    p.style.strokeDasharray=L*k+' '+L*2;p.style.visibility=k?'':'hidden';
    $('me').setAttribute('cx',q.x);$('me').setAttribute('cy',Math.min(q.y,484));
    $('sun').setAttribute('transform',`translate(0 ${390-230*k})`);
  }
  document.querySelectorAll('.days a').forEach(a=>+a.dataset.n===cur?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));
  document.querySelectorAll('#list details').forEach((e,i)=>{e.classList.toggle('cur',i+1===w);if(i+1===w)e.open=true});
  dispatchEvent(new Event('daychange'));
}
window.SITE={real,dateOf,fmt,get day(){return cur}};
// Only the Today page shows other days. Older links such as index.html#day-24 still find their way.
const onToday=!!$('scr'),asked=()=>{const m=/^#day-(\d+)$/.exec(location.hash);return m?+m[1]:0};
if($('walk')){
  const old={'#weeks':'weeks.html','#fast':'fast.html','#progress':'progress.html','#day':'today.html'}[location.hash]||(asked()?'today.html'+location.hash:'');
  if(old)location.replace(old);
}
const route=()=>show(onToday&&asked()||real());
addEventListener('hashchange',()=>{route();if(onToday)scrollTo(0,0)});
document.addEventListener('visibilitychange',()=>{const t=real();if(!document.hidden&&t!==seen){seen=t;if(!asked())route()}});
route();
// Links to other websites open in a new tab. Links between our own pages stay in this one.
addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href]');if(a&&/^https?:$/.test(a.protocol)&&a.host!==location.host){a.target='_blank';a.rel='noopener'}},true);
}
