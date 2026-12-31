/* 70 Days: daily check-offs, the fast, and optional sign-in.
   On the device: localStorage "70days" = { owner, fast, days }.
   In Firestore:  users/{uid} = { fast, days, updatedAt }.
   days = { "24": { m: true, t: true, e: false, f: true } } (morning, 10:02, evening, fast). */
{
const $=i=>document.getElementById(i),SDK='https://www.gstatic.com/firebasejs/10.12.2/';
const KEY='70days',PRAY=['m','t','e'],ticks=[...document.querySelectorAll('.tick input')],box=$('mine');

/* ---------- this device ---------- */
let canSave=true,me={owner:null,fast:'',days:{}};
try{
  const old=JSON.parse(localStorage.getItem(KEY)||'null');
  if(old&&typeof old==='object')me={owner:old.owner||null,fast:old.fast||'',days:old.days||{}};
  else me.fast=localStorage.getItem('70days-fast')||'';
}catch(e){}
const keepLocal=()=>{try{localStorage.setItem(KEY,JSON.stringify(me));localStorage.removeItem('70days-fast');canSave=true}catch(e){canSave=false}};

/* ---------- drawing ---------- */
const today=()=>SITE.real(),of=n=>me.days[n]||{};
$('squares').innerHTML=Array.from({length:70},(_,i)=>`<a href="#day-${i+1}" data-n="${i+1}">${i+1}</a>`).join('');
$('ideas').innerHTML=['Social media','Sweets','Alcohol','Shopping','TV and streaming'].map(x=>`<button class="b" type="button">${x}</button>`).join('');
function draw(){
  const n=SITE.day,t=today(),shut=n>t;
  ticks.forEach(c=>{c.checked=!!of(n)[c.dataset.k];c.disabled=shut});
  $('ticknote').textContent=t<1?'You can start checking these off on January 18.':shut?"This day hasn't come yet.":!canSave?"This browser won't save your progress.":'';
  let prayed=0;
  document.querySelectorAll('#squares a').forEach(a=>{
    const d=of(a.dataset.n),c=PRAY.filter(k=>d[k]).length;if(c)prayed++;
    a.style.setProperty('--p',c*33.4+'%');a.classList.toggle('all',c===3);a.classList.toggle('kept',!!d.f);a.classList.toggle('now',+a.dataset.n===t);
    a.setAttribute('aria-label',`Day ${a.dataset.n}, ${SITE.fmt(SITE.dateOf(+a.dataset.n),{month:'long',day:'numeric'})}: ${c} of 3 prayers${d.f?', fast kept':''}`);
  });
  $('total').textContent=t<1?'We begin January 18. Your days will fill in here.':prayed?`You've prayed on ${prayed} ${prayed===1?'day':'days'} so far.`:'Your first check-off will show up here.';
  if(document.activeElement!==box)box.value=me.fast;
  document.querySelectorAll('#ideas button').forEach(b=>b.setAttribute('aria-pressed',b.textContent===me.fast));
  $('saved').textContent=!canSave&&!user?"This browser won't save your choice, so write it down somewhere you'll see it.":user?'Saved to your account.':'Saved only on this device.';
}

/* ---------- changes ---------- */
let user=null,fb=null,db=null,auth=null,stop=null,fastTimer=0;
const failed=()=>say("That didn't save to your account. Check your connection, then try again.",true);
const push=data=>{if(user)fb.setDoc(fb.doc(db,'users',user.uid),{...data,updatedAt:fb.serverTimestamp()},{merge:true}).catch(failed)};
ticks.forEach(c=>c.onchange=()=>{
  const n=SITE.day;me.days[n]={...of(n),[c.dataset.k]:c.checked};
  keepLocal();push({days:{[n]:{[c.dataset.k]:c.checked}}});draw();
});
const sendFast=()=>{if(fastTimer){clearTimeout(fastTimer);fastTimer=0;push({fast:me.fast})}};
const setFast=v=>{me.fast=v.trim().slice(0,60);keepLocal();clearTimeout(fastTimer);fastTimer=setTimeout(sendFast,700);draw()};
box.oninput=()=>setFast(box.value);box.onblur=sendFast;
$('ideas').onclick=e=>{const b=e.target.closest('button');if(b){box.value=b.textContent;setFast(b.textContent)}};
addEventListener('pagehide',sendFast);addEventListener('daychange',draw);

/* ---------- account ---------- */
const say=(t,bad)=>{$('msg').textContent=t||'';$('msg').className=bad?'bad':''};
const WORDS={
  'auth/invalid-email':"That email address doesn't look right.",
  'auth/missing-email':'Enter your email address first.',
  'auth/missing-password':'Enter your password.',
  'auth/invalid-credential':"That email and password don't match. Try again, or reset your password.",
  'auth/wrong-password':"That password doesn't match. Try again.",
  'auth/user-not-found':"That email and password don't match. Try again, or reset your password.",
  'auth/user-disabled':'This account has been turned off. Contact the church office.',
  'auth/email-already-in-use':"There's already an account for that email. Sign in instead.",
  'auth/weak-password':'Choose a longer password, at least 6 characters.',
  'auth/password-does-not-meet-requirements':'Choose a stronger password.',
  'auth/too-many-requests':'Too many tries. Wait a few minutes, then try again.',
  'auth/network-request-failed':"Couldn't reach the sign-in service. Check your connection and try again."};
const why=e=>WORDS[e&&e.code]||(console.error(e),'Sign-in is not working right now. Your progress is still saved on this device.');

let loading=null;
const load=()=>loading||(loading=(async()=>{
  const [a,b,c]=await Promise.all(['app','auth','firestore'].map(m=>import(`${SDK}firebase-${m}.js`)));
  fb={...a,...b,...c};
  const app=fb.initializeApp(window.FIREBASE_CONFIG);
  auth=fb.getAuth(app);
  try{db=fb.initializeFirestore(app,{localCache:fb.persistentLocalCache({tabManager:fb.persistentMultipleTabManager()})})}catch(e){db=fb.getFirestore(app)}
  fb.onAuthStateChanged(auth,onUser);
  await auth.authStateReady();
})().catch(e=>{loading=null;throw e}));

function show(){
  $('out').hidden=!!user;$('in').hidden=!user;
  if(user)$('who').textContent=user.email;
  draw();
}
function onUser(u){
  if(stop){stop();stop=null}
  user=u;
  // Signed out elsewhere: keep what's here as this device's own, ready to merge at the next sign-in.
  if(!u){if(me.owner){me.owner=null;keepLocal()}show();return}
  // Someone else's saved copy on this device never mixes into this account.
  const guest=me.owner===null?{fast:me.fast,days:me.days}:null;
  if(me.owner!==u.uid&&!guest)me={owner:null,fast:'',days:{}};
  $('sync').textContent='Loading your progress…';
  let merged=!guest;
  stop=fb.onSnapshot(fb.doc(db,'users',u.uid),{includeMetadataChanges:true},snap=>{
    // Wait for the server before the first merge, so an old copy can't win.
    if(!merged&&snap.metadata.fromCache)return;
    if(snap.metadata.fromCache&&!snap.exists())return;
    const d=snap.data()||{};
    me.owner=u.uid;me.days=d.days||{};if(!fastTimer)me.fast=d.fast||'';
    if(!merged){
      merged=true;
      const add={};
      for(const n in guest.days)for(const k in guest.days[n])if(guest.days[n][k]&&!of(n)[k]){(add[n]=add[n]||{})[k]=true;me.days[n]={...of(n),[k]:true}}
      const data={};
      if(Object.keys(add).length)data.days=add;
      if(!me.fast&&guest.fast)me.fast=data.fast=guest.fast;
      if(Object.keys(data).length)push(data);
    }
    keepLocal();
    $('sync').textContent=snap.metadata.hasPendingWrites?'Saving…':snap.metadata.fromCache?"You're offline. Your changes will save when you reconnect.":'Your progress is saved to your account.';
    draw();
  },e=>{console.error(e);$('sync').textContent='';say("You're signed in, but your progress couldn't be loaded. Try again in a few minutes.",true)});
  show();
}

let creating=false,busy=false;
const mode=c=>{creating=c;$('go').textContent=c?'Create account':'Sign in';$('swap').textContent=c?'Already have an account? Sign in':'New here? Create an account';$('reset').hidden=c;$('pw').autocomplete=c?'new-password':'current-password';say('')};
const run=async(f,wait)=>{if(busy)return;busy=true;say(wait||'');try{await f()}catch(e){say(why(e),true)}busy=false};
$('open').onclick=()=>{$('open').hidden=true;$('form').hidden=false;$('email').focus();
  load().catch(()=>say("Couldn't reach the sign-in service. Check your connection and try again.",true))};
$('swap').onclick=()=>mode(!creating);
$('form').onsubmit=e=>{e.preventDefault();run(async()=>{
  const em=$('email').value.trim(),pw=$('pw').value;
  if(!em)throw{code:'auth/missing-email'};if(!pw)throw{code:'auth/missing-password'};
  await load().catch(()=>{throw{code:'auth/network-request-failed'}});
  await(creating?fb.createUserWithEmailAndPassword:fb.signInWithEmailAndPassword)(auth,em,pw);
  $('pw').value='';say(creating?'Your account is ready.':'Welcome back.');
},'One moment…')};
$('reset').onclick=()=>run(async()=>{
  const em=$('email').value.trim();if(!em)throw{code:'auth/missing-email'};
  await load().catch(()=>{throw{code:'auth/network-request-failed'}});
  try{await fb.sendPasswordResetEmail(auth,em)}catch(e){if(e.code!=='auth/user-not-found')throw e}
  say('If there is an account for that email, a reset link is on its way. Check your spam folder too.');
},'One moment…');
// Leaving clears this device, so the next person here starts fresh.
const wipe=async()=>{
  try{localStorage.removeItem(KEY)}catch(e){}
  try{await fb.terminate(db);await fb.clearIndexedDbPersistence(db)}catch(e){}
  location.reload();
};
$('leave').onclick=()=>run(async()=>{
  sendFast();
  const saved=await Promise.race([fb.waitForPendingWrites(db).then(()=>true),new Promise(r=>setTimeout(r,6000,false))]);
  if(!saved){say("Some changes haven't saved yet. Connect to the internet, then sign out.",true);return}
  if(stop){stop();stop=null}
  await fb.signOut(auth);await wipe();
},'Signing out…');
$('del').onclick=()=>{$('delform').hidden=false;$('del').hidden=true;$('delpw').focus()};
$('keep').onclick=()=>{$('delform').hidden=true;$('del').hidden=false;$('delpw').value='';say('')};
$('delform').onsubmit=e=>{e.preventDefault();run(async()=>{
  const pw=$('delpw').value;if(!pw)throw{code:'auth/missing-password'};
  await fb.reauthenticateWithCredential(user,fb.EmailAuthProvider.credential(user.email,pw));
  clearTimeout(fastTimer);fastTimer=0;if(stop){stop();stop=null}
  await fb.deleteDoc(fb.doc(db,'users',user.uid));
  await fb.deleteUser(user);await wipe();
},'Deleting…')};

if(!window.FIREBASE_CONFIG){$('out').hidden=true;$('privacy').hidden=true}
else if(me.owner)load().catch(()=>say("Couldn't reach your account just now. Your progress is still on this device.",true));
draw();
}
