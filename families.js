/* 70 Days, For Families: Read, Pray, Sing on Mondays, Wednesdays and Fridays, plus Easter Sunday.
   FAMILY has one entry per week: the song, then [Scripture, question, prayer] for Mon, Wed and Fri.
   ACT has something to do with each day's story, in the same order, Easter last. MOVE has each week's song motions.
   Every song here was published before 1929, so its words may be printed. */
const FAMILY=[
{song:["Jesus Loves Me",["Jesus loves me! This I know,","For the Bible tells me so.","Little ones to Him belong;","They are weak, but He is strong.","Yes, Jesus loves me! Yes, Jesus loves me!","Yes, Jesus loves me! The Bible tells me so."]],days:[
 ["Deuteronomy 6:4–7","When can our family talk about God together?",["Dear Father,","help us love You","more than anything else.","Amen."]],
 ["Psalm 100","What do you want to thank God for today?",["Dear God,","You are good.","Thank You for loving us.","Amen."]],
 ["Luke 10:38–42","What helps you listen to Jesus?",["Dear Jesus,","help us slow down","and listen to You.","Amen."]]]},
{song:["Take My Life and Let It Be",["Take my life and let it be","Consecrated, Lord, to Thee;","Take my moments and my days,","Let them flow in ceaseless praise."]],days:[
 ["Luke 2:41–52","How did Jesus treat Mary and Joseph?",["Dear Father,","thank You for our family.","Help us listen to each other.","Amen."]],
 ["Luke 10:25–37","Who needs our help this week?",["Dear Jesus,","You help us.","Show us who we can help.","Amen."]],
 ["Ephesians 4:31–32","How can we be kind to each other tonight?",["Dear Jesus,","You are kind to us.","Make us kind to each other.","Amen."]]]},
{song:["Praise God, from Whom All Blessings Flow",["Praise God, from whom all blessings flow;","Praise Him, all creatures here below;","Praise Him above, ye heavenly host;","Praise Father, Son, and Holy Ghost."]],days:[
 ["Luke 19:1–10","What changed when Zacchaeus met Jesus?",["Dear Jesus,","You came to find us.","Help us be fair and generous.","Amen."]],
 ["Proverbs 16:24","What kind words did you hear today?",["Dear God,","use our words","to help and not to hurt.","Amen."]],
 ["Philippians 4:10–13","What do you already have that makes you thankful?",["Dear Father,","You give us what we need.","Help us be thankful.","Amen."]]]},
{song:["This Is My Father's World",["This is my Father's world,","And to my listening ears","All nature sings, and round me rings","The music of the spheres."]],days:[
 ["Genesis 1:26–31","What is your favorite thing God made?",["Dear Father,","You made the whole world,","and You made me.","Amen."]],
 ["Philippians 2:5–8","What did Jesus do because He loves us?",["Dear Jesus,","You came down to save us.","Thank You.","Amen."]],
 ["John 14:26–27","How does the Holy Spirit help us?",["Dear Holy Spirit,","teach us about Jesus","and give us peace.","Amen."]]]},
{song:["What a Friend We Have in Jesus",["What a friend we have in Jesus,","All our sins and griefs to bear!","What a privilege to carry","Everything to God in prayer!"]],days:[
 ["Luke 11:1–4","What can we talk to God about?",["Dear Father,","thank You that we can","talk to You anytime.","Amen."]],
 ["Psalm 145:1–4","What is something great about God?",["Dear God,","Your name is holy.","You are great and good.","Amen."]],
 ["Matthew 6:25–27","What are you worried about?",["Dear Father,","You feed the birds.","You will take care of us.","Amen."]]]},
{song:["Savior, Like a Shepherd Lead Us",["Savior, like a shepherd lead us,","Much we need Thy tender care;","In Thy pleasant pastures feed us,","For our use Thy folds prepare."]],days:[
 ["Matthew 18:21–22","Is there someone you need to forgive?",["Dear Jesus,","You forgive us.","Help us forgive each other.","Amen."]],
 ["Psalm 23","How does a shepherd take care of his sheep?",["Dear Jesus,","You are our Good Shepherd.","Stay close to us.","Amen."]],
 ["Psalm 121","When do you need God's help?",["Dear Father,","watch over us tonight","and keep us safe.","Amen."]]]},
{song:["Holy, Holy, Holy",["Holy, holy, holy! Lord God Almighty!","Early in the morning our song shall rise to Thee;","Holy, holy, holy, merciful and mighty!","God in three Persons, blessed Trinity!"]],days:[
 ["Matthew 3:13–17","What did the Father say about Jesus?",["Dear Father,","thank You for Jesus,","Your beloved Son.","Amen."]],
 ["Matthew 28:18–20","What does Jesus promise at the end?",["Dear Jesus,","You are with us always,","even right now.","Amen."]],
 ["Galatians 3:26–27","What stories can we tell about a Baptism in our family or church?",["Dear Father,","thank You for Baptism,","where You give us Your name.","Amen."]]]},
{song:["Amazing Grace",["Amazing grace! How sweet the sound","That saved a wretch like me!","I once was lost, but now am found,","Was blind, but now I see."]],days:[
 ["Luke 15:1–7","How did the shepherd feel when he found his sheep?",["Dear Jesus,","when we are lost,","You come and find us.","Amen."]],
 ["Luke 15:11–24","What did the father do when his son came home?",["Dear Father,","when we do wrong,","You still love us.","Amen."]],
 ["Mark 2:1–12","What did Jesus give this man first?",["Dear Jesus,","we are sorry for our sins.","Thank You for forgiving us.","Amen."]]]},
{song:["All Glory, Laud, and Honor",["All glory, laud, and honor","To Thee, Redeemer, King,","To whom the lips of children","Made sweet hosannas ring."]],days:[
 ["John 6:5–13","What did Jesus do with a little bit of food?",["Dear Jesus,","You give us food","and so much more.","Amen."]],
 ["Matthew 26:26–28","What does Jesus give His disciples?",["Dear Jesus,","thank You for Your Supper","and for forgiving our sins.","Amen."]],
 ["Matthew 21:1–9","What did the people shout to Jesus?",["Hosanna, Jesus!","You are our King.","Come and save us.","Amen."]]]},
{song:["Were You There",["Were you there when they crucified my Lord?","Were you there when they crucified my Lord?","Oh, sometimes it causes me to tremble, tremble, tremble.","Were you there when they crucified my Lord?"]],days:[
 ["John 13:3–15","How can we serve each other this week?",["Dear Jesus,","You washed Your friends' feet.","Teach us to serve.","Amen."]],
 ["Mark 14:32–36","What did Jesus do when He was sad?",["Dear Jesus,","You prayed when You were sad.","We can pray to You too.","Amen."]],
 ["Luke 23:33–46","What did Jesus say about the people who hurt Him?",["Dear Jesus,","You died on the cross","because You love us.","Amen."]]]}
];
const ACT=[
 "Give your family a hug. Then say, “I love God with all my heart!” and put your hands on your heart.",
 "Make a joyful noise! Everyone shout “Thank You, God!” as loud as you can.",
 "Sit on the floor like Mary did. Be still and quiet while someone counts to ten.",
 "Pretend you're searching the whole house for Jesus. Then find Him in the temple!",
 "One person pretends to be hurt. Someone else comes over to help them up.",
 "Go around the room and say one kind thing to each person.",
 "Stand on your tiptoes like Zacchaeus and try to see Jesus. Then come down when He calls!",
 "Whisper something sweet in someone's ear, sweet like honey.",
 "Count ten things in this room you're thankful for. Go fast!",
 "Move like your favorite animal. Can everyone guess what it is?",
 "Stretch up as tall as you can. Then get down low, the way Jesus came down for us.",
 "Take a big, slow breath in. Blow it out softly. Say, “Jesus gives me peace.”",
 "Hold out your hands, open and empty. Then name one thing to ask God for.",
 "March around the room and call out, “God is great!”",
 "Flap your wings and fly around like a bird God takes care of.",
 "Try to count to seventy together. That's a lot of forgiving!",
 "One person is the shepherd. Everyone else, follow like sheep. Baa!",
 "Curl up small like you're asleep. God is awake, and He is watching over you.",
 "Get a little water on your fingers and feel it. Remember the day Jesus was baptized.",
 "Point up, down and all around. Jesus is with you everywhere!",
 "Put on a coat or a big shirt. In Baptism, we put on Christ!",
 "Hide something small and call it your sheep. Find it, then cheer!",
 "Someone goes to the door. When they come back in, run and hug them.",
 "Lie down flat like the man on the mat. Then hop up and walk!",
 "Pass a snack around so everyone gets some. Is there any left over?",
 "Hold a piece of bread together and say, “Thank You, Jesus.”",
 "Wave your arms like palm branches and shout, “Hosanna!”",
 "Help take off someone's shoes, or bring them something they need.",
 "Kneel down together and be very quiet, like Jesus in the garden.",
 "Stretch your arms out wide like the cross. Whisper, “Jesus loves me this much.”",
 "Jump up and shout, “He is risen!” Everyone answers, “He is risen indeed!”"
];
const MOVE=[
 "Clap your hands every time you sing “Yes!”",
 "Hold out your open hands like you're giving God a present.",
 "Point up high, then down low, then up high again.",
 "Put your hands behind your ears and listen for the music.",
 "Link arms with the person next to you and sway.",
 "Walk in a line behind one leader, like sheep.",
 "Stand up as tall as you can and hold up three fingers.",
 "Cover your eyes, then open them wide on “now I see!”",
 "March in a parade and wave your hands like palm branches.",
 "Sing it slowly and softly, holding hands."
];
const EASTER={song:["Jesus Christ Is Risen Today",["Jesus Christ is risen today, Alleluia!","Our triumphant holy day, Alleluia!","Who did once upon the cross, Alleluia!","Suffer to redeem our loss. Alleluia!"]],day:["Matthew 28:1–10","What did the angel say?",["Dear Jesus,","You are alive!","Alleluia!","Amen."]]};
{
const $=i=>document.getElementById(i),KEY='70days-family';
const list=[];FAMILY.forEach((f,w)=>f.days.forEach((d,i)=>list.push({n:w*7+1+i*2,w,d,song:f.song})));
list.push({n:70,w:9,d:EASTER.day,song:EASTER.song});
const bible=r=>'https://www.biblegateway.com/passage/?version=ESV&search='+encodeURIComponent(r.replace(/–/g,'-'));
// Today's page, or the next one coming up on the days between.
const next=()=>list.find(x=>x.n>=SITE.real())||list[list.length-1];
list.forEach((x,i)=>{x.act=ACT[i];x.move=x.n===70?'Jump every time you sing “Alleluia!”':MOVE[x.w]});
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
function draw(){
  const m=/^#day-(\d+)$/.exec(location.hash),up=next(),x=m&&list.find(y=>y.n>=+m[1])||up;
  $('fdate').textContent=SITE.fmt(SITE.dateOf(x.n),{weekday:'long',month:'long',day:'numeric'})+({24:' · Ash Wednesday',68:' · Good Friday',70:' · Easter Sunday'}[x.n]||'');
  $('fback').hidden=x===up;now=x;$('fact').textContent=x.act;$('fmove').textContent=x.move;
  $('fref').textContent=x.d[0];$('fref').href=bible(x.d[0]);$('fask').textContent=x.d[1];
  const lines=(el,a)=>{el.replaceChildren(...a.map(t=>Object.assign(document.createElement('span'),{textContent:t})))};
  lines($('fpray'),x.d[2]);$('fsong').textContent=x.song[0];lines($('fwords'),x.song[1]);
  const got=!!stars[x.n],early=x.n>SITE.real(),n=list.filter(y=>stars[y.n]).length;
  $('done').disabled=early;$('done').setAttribute('aria-pressed',got);$('donetext').textContent=got?'We did it!':'We read, prayed and sang!';
  $('starnote').textContent=early?`Come back ${say(x)} to add your star.`:got?'Your star is on the trail. Tap again to take it off.':'Tap to put a star on your trail.';
  $('count').textContent=n?`You have ${n} ${n===1?'star':'stars'}!`:'Your first star goes here soon!';
  document.querySelectorAll('#trail a').forEach((a,i)=>{const y=list[i],s=!!stars[y.n];a.classList.toggle('star',s);a.setAttribute('aria-label',say(y)+(s?', star':''));y===x?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current')});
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
