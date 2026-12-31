/* 70 Days, For Families: Read, Pray, Sing on Mondays, Wednesdays and Fridays, plus Easter Sunday.
   Stories follow The Jesus Storybook Bible by Sally Lloyd-Jones. It is copyrighted, so only titles are listed here:
   never add its text or pictures.
   FAMILY has one entry per week: the song, its motions, a YouTube video id if there is one, then a day for Mon, Wed and Fri:
   [story title, its page in the book, Bible passage, question, prayer, activity].
   Every song here was published before 1929, so its words may be printed. */
const FAMILY=[
{song:["This Is My Father's World",["This is my Father's world,","And to my listening ears","All nature sings, and round me rings","The music of the spheres."]],move:"Put your hands behind your ears and listen for the music.",video:"LeJw_Lm9ohY",days:[
 ["The Story and the Song",12,"Psalm 19:1–4","How does the sky tell us about God?",["Dear God,","the whole sky sings about You.","Help us listen.","Amen."],"Look out a window together. Everyone name one thing God made."],
 ["The Beginning: A Perfect Home",18,"Genesis 1:26–31","What is your favorite thing God made?",["Dear Father,","You made the whole world,","and You made me.","Amen."],"Move like your favorite animal. Can everyone guess what it is?"],
 ["The Terrible Lie",28,"Genesis 3:1–13","What did Adam and Eve do when they were scared?",["Dear Father,","when we do wrong,","help us run to You.","Amen."],"Everyone hide! Then call out, “Where are you?” and run in for a hug."]]},
{song:["Praise God, from Whom All Blessings Flow",["Praise God, from whom all blessings flow;","Praise Him, all creatures here below;","Praise Him above, ye heavenly host;","Praise Father, Son, and Holy Ghost."]],move:"Point up high, then down low, then up high again.",days:[
 ["A New Beginning",38,"Genesis 9:8–17","What does a rainbow help us remember?",["Dear God,","You keep Your promises.","Thank You for the rainbow.","Amen."],"Make rain by tapping your fingers on the floor. Then draw a big rainbow in the air."],
 ["Son of Laughter",56,"Genesis 21:1–6","What made Sarah laugh?",["Dear God,","nothing is too hard for You.","Thank You for making us laugh.","Amen."],"Take turns trying to make each other laugh."],
 ["The Present",62,"Genesis 22:1–14","How did God take care of Abraham and Isaac?",["Dear Father,","You gave a lamb for Isaac.","You gave Jesus for us.","Amen."],"Hold hands and say, “God will provide.” Say it soft, then loud."]]},
{song:["Amazing Grace",["Amazing grace! How sweet the sound","That saved a wretch like me!","I once was lost, but now am found,","Was blind, but now I see."]],move:"Cover your eyes, then open them wide on “now I see!”",days:[
 ["The Forgiving Prince",76,"Genesis 50:15–21","How did Joseph treat his brothers?",["Dear God,","You can use bad things for good.","Help us forgive.","Amen."],"Shake hands with each person and say, “I forgive you.”"],
 ["God to the Rescue!",84,"Exodus 3:1–10","What did God say He saw and heard?",["Dear God,","You hear us when we cry.","You come to rescue us.","Amen."],"Take off your shoes like Moses. You're on holy ground!"],
 ["God Makes a Way",92,"Exodus 14:21–31","What did God do when there was no way out?",["Dear God,","when we are stuck,","You make a way.","Amen."],"Stand in two lines like walls of water. Take turns walking through the middle."]]},
{song:["Savior, Like a Shepherd Lead Us",["Savior, like a shepherd lead us,","Much we need Thy tender care;","In Thy pleasant pastures feed us,","For our use Thy folds prepare."]],move:"Walk in a line behind one leader, like sheep.",days:[
 ["Ten Ways to be Perfect",100,"Exodus 20:1–17","Why does God give us His commandments?",["Dear Father,","we can't be perfect.","Thank You that Jesus is.","Amen."],"Hold up ten fingers. How many commandments can you name together?"],
 ["The Young Hero and the Horrible Giant",122,"1 Samuel 17:41–50","Why wasn't David afraid of the giant?",["Dear God,","You are bigger","than anything that scares us.","Amen."],"Stand tall and stomp like a giant. Then stand small and brave like David."],
 ["The Good Shepherd",130,"Psalm 23","How does a shepherd take care of his sheep?",["Dear Jesus,","You are our Good Shepherd.","Stay close to us.","Amen."],"One person is the shepherd. Everyone else, follow like sheep. Baa!"]]},
{song:["What a Friend We Have in Jesus",["What a friend we have in Jesus,","All our sins and griefs to bear!","What a privilege to carry","Everything to God in prayer!"]],move:"Link arms with the person next to you and sway.",days:[
 ["Operation “No More Tears!”",144,"Isaiah 40:9–11","What good news did God tell His people?",["Dear Father,","You see every tear.","Thank You for sending Jesus.","Amen."],"Gently wipe pretend tears off each other's cheeks. Then smile big!"],
 ["Daniel and the Scary Sleepover",152,"Daniel 6:16–23","How did God take care of Daniel?",["Dear God,","when we are scared at night,","You are right here with us.","Amen."],"Roar like hungry lions. Then close your mouths tight. Not a sound!"],
 ["God's Messenger",160,"Jonah 1:12–17","Where was Jonah when he prayed?",["Dear God,","even when we run away,","You still love us.","Amen."],"Crawl under a blanket together. You're inside the big fish!"]]},
{song:["Joy to the World",["Joy to the world, the Lord is come!","Let earth receive her King;","Let every heart prepare Him room,","And heaven and nature sing."]],move:"Jump on “Joy!” and spin around on “heaven and nature sing.”",days:[
 ["He's Here!",176,"Luke 2:1–7","Where was Jesus born?",["Dear Jesus,","You came to be with us.","We're so glad You did.","Amen."],"Rock a pretend baby in your arms. Shh, whisper, “He's here!”"],
 ["The Light of the Whole World",184,"Luke 2:8–20","Who heard the good news first?",["Dear Jesus,","You are the light of the world.","Shine on us.","Amen."],"Turn off the lights. Then turn on one flashlight and shine it on everyone."],
 ["Heaven Breaks Through",200,"Matthew 3:13–17","What did the Father say about Jesus?",["Dear Father,","thank You for Jesus","and for Baptism.","Amen."],"Get a little water on your fingers and feel it. Remember the day Jesus was baptized."]]},
{song:["Take My Life and Let It Be",["Take my life and let it be","Consecrated, Lord, to Thee;","Take my moments and my days,","Let them flow in ceaseless praise."]],move:"Hold out your open hands like you're giving God a present.",days:[
 ["Let's Go!",208,"Mark 1:16–20","What did the fishermen do when Jesus called them?",["Dear Jesus,","You call us too.","Help us follow You.","Amen."],"Pull in a big, heavy net full of fish. Then drop it and follow the leader!"],
 ["A Little Girl and a Poor Frail Lady",214,"Luke 8:49–56","What did Jesus do for the little girl?",["Dear Jesus,","You are stronger than sickness.","You are even stronger than death.","Amen."],"Pretend to be fast asleep. When someone says, “Child, get up!” jump up!"],
 ["How to Pray",222,"Matthew 6:9–13","What can we talk to God about?",["Dear Father,","thank You that we can","talk to You anytime.","Amen."],"Say the Lord's Prayer together. Make up a motion for each line."]]},
{song:["Jesus Loves Me",["Jesus loves me! This I know,","For the Bible tells me so.","Little ones to Him belong;","They are weak, but He is strong.","Yes, Jesus loves me! Yes, Jesus loves me!","Yes, Jesus loves me! The Bible tells me so."]],move:"Clap your hands every time you sing “Yes!”",days:[
 ["The Captain of the Storm",236,"Mark 4:35–41","What did Jesus say to the storm?",["Dear Jesus,","the wind and waves obey You.","Help us when we're afraid.","Amen."],"Rock back and forth in a stormy boat. When someone says, “Peace! Be still!” freeze."],
 ["Filled Full!",244,"Matthew 14:15–21","How much food was left over?",["Dear Jesus,","You give us food","and so much more.","Amen."],"Pass a snack around so everyone gets some. Is there any left over?"],
 ["The Friend of Little Children",256,"Mark 10:13–16","How does Jesus feel about children?",["Dear Jesus,","You love children.","You love me!","Amen."],"Make one great big family hug."]]},
{song:["All Glory, Laud, and Honor",["All glory, laud, and honor","To Thee, Redeemer, King,","To whom the lips of children","Made sweet hosannas ring."]],move:"March in a parade and wave your hands like palm branches.",days:[
 ["The Man Who Didn't Have Any Friends (None)",264,"Luke 19:1–10","What changed when Zacchaeus met Jesus?",["Dear Jesus,","You came to find us.","Help us be a friend.","Amen."],"Stand on your tiptoes like Zacchaeus and try to see Jesus. Then come down when He calls!"],
 ["Running Away",272,"Luke 15:11–24","What did the father do when his son came home?",["Dear Father,","when we do wrong,","You still love us.","Amen."],"Someone goes to the door. When they come back in, run and hug them."],
 ["Washed with Tears",280,"Luke 7:36–50","How did the woman show Jesus she loved Him?",["Dear Jesus,","we are sorry for our sins.","Thank You for forgiving us.","Amen."],"Put a little lotion on each other's hands and say, “You are forgiven.”"]]},
{song:["Were You There",["Were you there when they crucified my Lord?","Were you there when they crucified my Lord?","Oh, sometimes it causes me to tremble, tremble, tremble.","Were you there when they crucified my Lord?"]],move:"Sing it slowly and softly, holding hands.",days:[
 ["The Servant King",286,"John 13:3–15","How can we serve each other this week?",["Dear Jesus,","You washed Your friends' feet.","Teach us to serve.","Amen."],"Help take off someone's shoes, or bring them something they need."],
 ["A Dark Night in the Garden",294,"Mark 14:32–36","What did Jesus do when He was sad?",["Dear Jesus,","You prayed when You were sad.","We can pray to You too.","Amen."],"Kneel down together and be very quiet, like Jesus in the garden."],
 ["The Sun Stops Shining",302,"Luke 23:33–46","What did Jesus say about the people who hurt Him?",["Dear Jesus,","You died on the cross","because You love us.","Amen."],"Stretch your arms out wide like the cross. Whisper, “Jesus loves me this much.”"]]}
];
const EASTER={song:["Jesus Christ Is Risen Today",["Jesus Christ is risen today, Alleluia!","Our triumphant holy day, Alleluia!","Who did once upon the cross, Alleluia!","Suffer to redeem our loss. Alleluia!"]],move:"Jump every time you sing “Alleluia!”",day:["God's Wonderful Surprise",310,"Matthew 28:1–10","What did the angel say?",["Dear Jesus,","You are alive!","Alleluia!","Amen."],"Jump up and shout, “He is risen!” Everyone answers, “He is risen indeed!”"]};
{
const $=i=>document.getElementById(i),KEY='70days-family';
const list=[];FAMILY.forEach((f,w)=>f.days.forEach((d,i)=>list.push({n:w*7+1+i*2,w,d,song:f.song,move:f.move,video:f.video})));
list.push({n:70,w:9,d:EASTER.day,song:EASTER.song,move:EASTER.move});
const bible=r=>'https://www.biblegateway.com/passage/?version=ESV&search='+encodeURIComponent(r.replace(/–/g,'-'));
// Today's page, or the next one coming up on the days between.
const next=()=>list.find(x=>x.n>=SITE.real())||list[list.length-1];
// Stars are kept only on this device.
let stars={};try{stars=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){}
const STAR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 1.8l3.1 6.6 7.2.9-5.3 5 1.4 7.1L12 17.9l-6.4 3.5L7 14.3l-5.3-5 7.2-.9z"/></svg>';
const say=x=>SITE.fmt(SITE.dateOf(x.n),{weekday:'long',month:'long',day:'numeric'});
$('trail').insertAdjacentHTML('beforeend',list.map(x=>`<a href="#day-${x.n}" data-n="${x.n}"${x.n===70?' class="easter"':''}>${x.n===70?'Easter':`<small>${SITE.fmt(SITE.dateOf(x.n),{month:'short'})}</small>${SITE.dateOf(x.n).getDate()}`}${STAR}</a>`).join(''));
// Lay the stones out back and forth, like a board game.
function lay(){
  const t=$('trail'),W=t.clientWidth,size=W<460?58:66,cols=Math.max(4,Math.min(8,Math.floor(W/(size+22)))),gap=(W-size)/(cols-1),row=size+30,pts=[];
  [...t.querySelectorAll('a')].forEach((a,i)=>{const r=Math.floor(i/cols),c=i%cols,x=(r%2?cols-1-c:c)*gap,y=r*row+(c%2?12:0)+6;a.style.cssText=`left:${x}px;top:${y}px;width:${size}px;height:${size}px`;pts.push([x+size/2,y+size/2])});
  t.style.height=Math.ceil(list.length/cols)*row+24+'px';$('road').setAttribute('points',pts.join(' '));
}
new ResizeObserver(lay).observe($('trail'));
let now=null;
// The song's video loads only when someone taps it. Where a page can't show YouTube, the link opens it there instead.
function setVideo(x){
  const v=$('fvid');v.dataset.id=x.video||'';v.hidden=!x.video;$('fplayer').replaceChildren();$('fplayer').hidden=true;
  if(x.video)v.href='https://www.youtube.com/watch?v='+x.video;
}
$('fvid').onclick=e=>{
  if(!/(^|\.)github\.io$/.test(location.hostname))return;
  e.preventDefault();
  const f=document.createElement('iframe');
  f.src='https://www.youtube-nocookie.com/embed/'+$('fvid').dataset.id+'?autoplay=1&rel=0';
  f.title=now.song[0];f.allow='autoplay; encrypted-media; fullscreen; picture-in-picture';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';
  const a=Object.assign(document.createElement('a'),{href:$('fvid').href,textContent:'Watch on YouTube',target:'_blank',rel:'noopener'});
  $('fplayer').replaceChildren(f,a);$('fplayer').hidden=false;$('fvid').hidden=true;
};
function draw(){
  const m=/^#day-(\d+)$/.exec(location.hash),up=next(),x=m&&list.find(y=>y.n>=+m[1])||up;
  $('fdate').textContent=SITE.fmt(SITE.dateOf(x.n),{weekday:'long',month:'long',day:'numeric'})+({24:' · Ash Wednesday',68:' · Good Friday',70:' · Easter Sunday'}[x.n]||'');
  $('fback').hidden=x===up;now=x;$('fact').textContent=x.d[5];$('fmove').textContent=x.move;
  $('fstory').textContent=x.d[0];$('fpage').textContent='Page '+x.d[1];$('fref').textContent=x.d[2];$('fref').href=bible(x.d[2]);$('fask').textContent=x.d[3];
  const lines=(el,a)=>{el.replaceChildren(...a.map(t=>Object.assign(document.createElement('span'),{textContent:t})))};
  lines($('fpray'),x.d[4]);$('fsong').textContent=x.song[0];if($('fvid').dataset.id!==(x.video||''))setVideo(x);lines($('fwords'),x.song[1]);
  const got=!!stars[x.n],early=x.n>SITE.real(),n=list.filter(y=>stars[y.n]).length;
  $('done').disabled=early;$('done').setAttribute('aria-pressed',got);$('donetext').textContent=got?'We did it!':'We read, prayed and sang!';
  $('starnote').textContent=early?`Come back ${say(x)} to add your star.`:got?'Your star is on the trail. Tap again to take it off.':'Tap to put a star on your trail.';
  $('count').textContent=n?`You have ${n} ${n===1?'star':'stars'}!`:'Your first star goes here soon!';
  document.querySelectorAll('#trail a').forEach((a,i)=>{const y=list[i],s=!!stars[y.n];a.classList.toggle('star',s);a.setAttribute('aria-label',say(y)+', '+y.d[0]+(s?', star':''));y===x?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')});
}
$('done').onclick=()=>{
  if(stars[now.n])delete stars[now.n];else{stars[now.n]=1;party()}
  try{localStorage.setItem(KEY,JSON.stringify(stars))}catch(e){}
  draw();
};
function party(){
  const p=$('party');p.innerHTML=Array.from({length:28},(_,i)=>`<i style="--x:${Math.round(Math.random()*340-170)}px;--y:${-Math.round(70+Math.random()*150)}px;--r:${Math.round(Math.random()*720)}deg;background:${['#ffc928','#ff6f59','#35b56a','#2f9be0','#9a5bd6'][i%5]}"></i>`).join('');
  setTimeout(()=>p.replaceChildren(),1500);
}
addEventListener('hashchange',()=>{draw();scrollTo(0,0)});
document.addEventListener('visibilitychange',()=>{if(!document.hidden)draw()});
draw();
}
