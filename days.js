// 70 Days: the readings. Each day is [Scripture, catechism title, words to learn, the rest of the text].
// Catechism text excerpted from Luther's Small Catechism, The Great Sending Edition, by Gospelers
// (https://www.thegreatsending.org/catechism), shared under CC BY-SA 4.0.
const WEEKS=["Commandments 1–3","Commandments 4–6","Commandments 7–10 and the Close","The Creed","Lord's Prayer: opening to 4th Petition","Lord's Prayer: 5th Petition to Amen","Baptism","Confession","The Lord's Supper","Holy Week and Easter: the Passion and Resurrection"];
const LOOK="Look back over the week";
const DAYS=[
// Week 1
["Exodus 20:1–6","The First Commandment","You shall have no other gods.",""],
["Matthew 6:19–24","The First Commandment: what is this?","We should fear, love and trust in God above all things.",""],
["Psalm 50:14–15","The Second Commandment","You shall not misuse the name of your God.",""],
["Matthew 5:33–37","The Second Commandment: what is this?","We should fear and love God so that we do not curse, swear, practice witchcraft, lie, or deceive by His name, but call upon it in every trouble, pray, praise, and give thanks.",""],
["Exodus 20:8–11","The Third Commandment","You shall set apart the day of worship.",""],
["Luke 10:38–42","The Third Commandment: what is this?","We should fear and love God so that we do not despise preaching and His Word, but hold it sacred, and gladly hear and learn it.",""],
["Matthew 20:1–16",LOOK,"Say Commandments 1 to 3 from memory, by yourself or around the table.","Which one stayed with you this week?"],
// Week 2
["Ephesians 6:1–4","The Fourth Commandment","You shall honor your father and your mother.",""],
["Luke 2:41–52","The Fourth Commandment: what is this?","We should fear and love God so that we do not despise or anger our parents or those in authority over us, but honor them, and serve and obey, love and value them.",""],
["Matthew 5:21–26","The Fifth Commandment","You shall not kill.",""],
["Luke 10:25–37","The Fifth Commandment: what is this?","We should fear and love God so that we do not physically hurt or harm our neighbor, but help and support him in every bodily need.",""],
["Genesis 2:18–25","The Sixth Commandment","You shall not commit adultery.",""],
["1 Corinthians 6:18–20","The Sixth Commandment: what is this?","We should fear and love God so that we live chastely and decently in our words and actions, and everyone loves and honors their spouse.",""],
["Luke 8:4–15",LOOK,"Say Commandments 1 to 6 from memory, by yourself or around the table.","Whom can you help or honor this week?"],
// Week 3
["Luke 19:1–10","The Seventh Commandment","You shall not steal.","We should fear and love God so that we do not take our neighbor's money or possessions, or get them by deception or dishonesty, but help him to improve and protect his property and income."],
["James 3:1–12","The Eighth Commandment","You shall not bear false witness against your neighbor.","We should fear and love God so that we do not lie about our neighbor, betray him, slander him, or give him a bad reputation, but defend him, speak well of him, and put the best construction on everything."],
["Luke 12:13–21","The Ninth Commandment","You shall not covet your neighbor's house.","We should fear and love God so that we do not seek to get our neighbor's inheritance or house by deceit, or take it by a pretense of justice, but help and be of service to him in keeping it."],
["Philippians 4:10–13","The Tenth Commandment","You shall not covet your neighbor's wife, servants, animals, or anything that belongs to your neighbor.","We should fear and love God so that we do not alienate, force or entice away our neighbor's wife, servants, or cattle, but urge them to stay and do their duty."],
["Matthew 22:34–40","What does God say about all these commandments?","I the Lord your God am a jealous God, visiting the iniquity of the fathers on the children to the third and the fourth generation of those who hate me, but showing steadfast love to thousands of those who love me and keep my commandments.",""],
["Romans 3:19–28","The Close: what is this?","God threatens to punish all who break these commandments. Therefore, we should fear His wrath and not do anything contrary to these commandments.","But He promises grace and every blessing to all who keep these commandments. Therefore, we should also love and trust in Him, and gladly do what He commands."],
["Luke 18:31–43",LOOK,"Say all Ten Commandments from memory, by yourself or around the table.","Where did they show you that you need Jesus?"],
// Week 4
["Genesis 1:26–31","The First Article: creation","I believe in God the Father Almighty, Maker of heaven and earth.",""],
["Matthew 6:25–34","The First Article: what is this?","I believe that God has made me and all creatures;","that He has given me my body and soul, eyes, ears, and all my limbs, my reason and all my senses, and still looks after them. He also gives me clothing and shoes, food and drink, house and home, wife and children, land, animals, and everything I own. He richly and daily supplies me with everything I need to support this body and life. He shields me from all danger, and guards and protects me from all evil. All this He does out of pure fatherly, divine goodness and mercy, without any merit or worthiness in me. For all this I owe it to Him to thank and praise, serve and obey Him. This is most certainly true."],
["Philippians 2:5–11","The Second Article: redemption","And in Jesus Christ, His only Son, our Lord, who was conceived by the Holy Spirit, born of the Virgin Mary, suffered under Pontius Pilate, was crucified, died, and was buried.","He descended into hell. The third day He rose again from the dead. He ascended into heaven, and sits at the right hand of God the Father Almighty. From thence He will come to judge the living and the dead."],
["1 Peter 1:17–21","The Second Article: what is this?","I believe that Jesus Christ—true God, begotten of the Father from eternity, and also true man, born of the Virgin Mary—is my Lord,","who has redeemed me, a lost and condemned creature, bought me, and won me from all sins, from death and from the power of the devil; not with gold or silver, but with His holy, precious blood and with His innocent suffering and death; in order that I may be His own, and live under Him in His kingdom and serve Him in everlasting righteousness, innocence, and blessedness, just as He is risen from the dead, lives and reigns to all eternity. This is most certainly true."],
["John 14:23–27","The Third Article: sanctification","I believe in the Holy Spirit, the holy Christian church, the communion of saints, the forgiveness of sins, the resurrection of the body, and the life everlasting. Amen.",""],
["Acts 2:37–47","The Third Article: what is this?","I believe that I cannot by my own reason or strength believe in Jesus Christ, my Lord, or come to Him; but the Holy Spirit has called me by the Gospel, enlightened me with His gifts, sanctified and kept me in the true faith;","just as He calls, gathers, enlightens, and sanctifies the whole Christian Church on earth, and keeps it with Jesus Christ in the one true faith. In this Christian Church, He daily and richly forgives all my sins and the sins of all believers. On the last day He will raise me and all the dead and give everlasting life to me and to all believers in Christ. This is most certainly true."],
["Matthew 4:1–11",LOOK,"Say the Creed from memory, by yourself or around the table.","What has the Father given you, the Son done for you, and the Spirit worked in you?"],
// Week 5
["Luke 11:1–13","The Lord's Prayer: introduction","Our Father who art in heaven.","Here God tenderly urges us to believe that He is our true Father and that we are His true children, so that we may ask Him confidently and with full conviction, as dear children ask their dear father."],
["Ezekiel 36:22–28","The First Petition","Hallowed be Thy name.","God's name is certainly holy in itself; but we pray in this petition that it may become holy among us also."],
["Colossians 1:9–14","The Second Petition","Thy kingdom come.","The kingdom of God comes by itself even without our prayer; but we pray in this petition that it would come to us also."],
["Matthew 26:36–46","The Third Petition","Thy will be done on earth as it is in heaven.","The good and gracious will of God is certainly done without our prayer; but we pray in this petition that it may be done among us also."],
["Psalm 145:14–21","The Fourth Petition","Give us this day our daily bread.","God gives daily bread, even without our prayer, to all evil people; but we pray in this petition that He would lead us to recognize this and to receive our daily bread with thanksgiving."],
["1 Timothy 2:1–6","What is meant by daily bread?","Everything that belongs to the support and needs of the body,","such as food, drink, clothing, shoes, house, property, land, animals, money, goods, a devout spouse, devout children, devout workers, devout and faithful rulers, good government, good weather, peace, health, discipline, honor, good friends, faithful neighbors, and other such things."],
["Matthew 15:21–28",LOOK,"Pray the Lord's Prayer slowly, stopping after each line.","What daily bread are you thankful for this week?"],
// Week 6
["Psalm 32","The Fifth Petition","And forgive us our trespasses, as we forgive those who trespass against us.",""],
["Matthew 18:21–35","The Fifth Petition: what is this?","We pray in this petition that our Father in heaven would not look upon our sins, nor refuse our petitions because of them;","for we are worthy of none of the things for which we pray, neither have we deserved them. Instead, we pray that He would grant them all to us by grace; for we daily sin much, and we truly deserve nothing but punishment. In the same way, on our part, we will also sincerely forgive and willingly do good to those who sin against us."],
["James 1:12–18","The Sixth Petition","And lead us not into temptation.","God certainly tempts no one; but we pray in this petition that God would guard and keep us, so that the devil, the world, and our flesh may not deceive or mislead us into false belief, despair, and other great shame and vice; and that, though they attack us, we would finally overcome and win the victory."],
["2 Timothy 4:16–18","The Seventh Petition","But deliver us from evil.","We pray in this petition, in summary, that our Father in heaven would deliver us from every kind of evil of body and soul, property and honor; and that finally, when our last hour comes, He would give us a blessed end and graciously take us from this valley of tears to Himself into heaven."],
["2 Corinthians 1:18–22","Amen","“Amen, Amen,” that is, “Yes, yes, it shall be so.”","I should be certain that these petitions are acceptable to our Father in heaven and that he hears them; for He Himself has commanded us to pray in this way, and has promised that He will hear us."],
["Matthew 6:5–15","The whole Lord's Prayer","Pray the Lord's Prayer from memory. Pause at each petition and name one person or need.",""],
["Luke 11:14–28",LOOK,"Pray the Lord's Prayer with someone else today.","Is there someone you need to forgive, or ask to forgive you?"],
// Week 7
["Matthew 3:13–17","What is Baptism?","Baptism is not only plain water, but it is the water set in God's command and joined to God's Word.",""],
["Matthew 28:16–20","Which is that word of God?","“Go therefore and make disciples of all nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit.”","Christ, our Lord, says this in the last chapter of Matthew."],
["1 Peter 3:18–22","What is the gift or benefit of Baptism?","It brings about forgiveness of sins, rescues from death and the devil, and gives eternal salvation to all who believe this, as the words and promises of God declare.",""],
["Mark 16:14–16","Which are these words and promises of God?","“Whoever believes and is baptized will be saved, but whoever does not believe will be condemned.”","Christ our Lord says this in the last chapter of Mark."],
["Titus 3:4–8","How can water do such great things?","Of course it is not the water that does them, but the word of God, which is in and with the water, and the faith that trusts this word of God in the water.","For without the word of God the water is just water and no baptism. But with the word of God it is a baptism, that is, a water of life rich in grace, and a washing of new birth by the Holy Spirit."],
["Romans 6:1–11","What does such baptizing with water signify?","It signifies that the old Adam in us should, by daily remorse and repentance, be drowned and die with all sins and evil desires, and that a new person should daily come forth and arise, to live before God in righteousness and purity forever.",""],
["John 6:1–15",LOOK,"Make the sign of the cross and remember: God put His name on you in Baptism.","Tell someone the story of your Baptism, or ask to hear theirs. Not baptized yet? Talk with a pastor today."],
// Week 8
["1 John 1:5–2:2","What is Confession?","Confession consists of two parts. One is that we confess our sins.","The other is that we receive absolution, or forgiveness, from the confessor, as from God Himself, by no means doubting but firmly believing that by it our sins are forgiven before God in heaven."],
["Psalm 19:12–14","Which sins should we confess?","Before God we should plead guilty of all sins, even those of which we are unaware, as we do in the Lord's Prayer.","But before the confessor we should confess only those sins which we know and feel in our hearts."],
["Luke 18:9–14","Which are these?","Consider your place in life according to the Ten Commandments.","Are you a father, mother, son, daughter, husband, wife or servant? Have you been disobedient, unfaithful, lazy, angry, rude or quarrelsome? Have you hurt anyone by words or actions; have you stolen, neglected or wasted anything, or done any harm?"],
["Psalm 51:1–12","A brief form of Confession","I, a poor sinner, confess before God that I am guilty of all sins.","For all this I am sorry, and I pray for grace. I want to do better."],
["Luke 15:11–24","The words of forgiveness","By the command of our Lord Jesus Christ I forgive you your sins, in the name of the Father and of the Son and of the Holy Spirit. Amen. Depart in peace.","A pastor can speak these words to you in person. Ask for a time to confess and hear them."],
["John 20:19–23","What is the Office of the Keys?","The Office of the Keys is that special authority which Christ has given to His church on earth","to forgive the sins of repentant sinners, but to withhold forgiveness from the unrepentant as long as they do not repent."],
["John 8:46–59",LOOK,"Name one sin that still weighs on you. In Christ, it is forgiven.","You don't have to carry it by yourself. Your pastor would be glad to listen."],
// Week 9
["Luke 22:14–20","What is the Sacrament of the Altar?","It is the true body and blood of our Lord Jesus Christ, under the bread and wine, for us Christians to eat and to drink, instituted by Christ Himself.",""],
["1 Corinthians 11:23–26","Where is this written?","Our Lord Jesus Christ, on the night when He was betrayed, took bread, and when He had given thanks, He broke it and gave it to the disciples and said: “Take, eat; this is My body, which is given for you. This do in remembrance of Me.”","In the same way also He took the cup after supper, and when He had given thanks, He gave it to them saying, “Drink of it, all of you; this cup is the new testament in My blood, which is shed for you for the forgiveness of sins. This do, as often as you drink it, in remembrance of Me.”"],
["Matthew 26:26–29","What is the benefit of such eating and drinking?","Where there is forgiveness of sins, there is also life and salvation.","These words, “Given, and shed for you, for the forgiveness of sins,” show us that in the Sacrament forgiveness of sins, life, and salvation are given us through these words."],
["1 Corinthians 10:14–17","How can bodily eating and drinking do such great things?","Indeed, it is not the eating and drinking that does them, but rather these words: “Given, and shed for you, for the forgiveness of sins.”","These words, along with the eating and drinking, are the main thing in the Sacrament; and whoever believes these words has what they say, namely, the forgiveness of sins."],
["1 Corinthians 11:27–32","Who, then, receives this Sacrament worthily?","That person is truly worthy and well prepared who has faith in these words: “Given and shed for you for the forgiveness of sins.”","Fasting and bodily preparation are indeed a fine outward discipline. But whoever does not believe these words or doubts them is unworthy and ill-prepared; for the words “For you” require nothing but believing hearts."],
["Matthew 11:28–30","Given and shed for you","“Given and shed for you for the forgiveness of sins.”","Learn these words by heart, so they are with you when you come to the altar."],
["Matthew 21:1–9",LOOK,"Hosanna! Holy Week begins. Say what the Lord's Supper gives: forgiveness of sins, life, and salvation.","Who could you invite to worship with you this week?"],
// Week 10
["Mark 11:15–19","Suffered under Pontius Pilate","suffered under Pontius Pilate, was crucified, died, and was buried","This week we return to the Second Article, one phrase at a time."],
["Mark 12:28–34","He has redeemed me","who has redeemed me, a lost and condemned creature",""],
["Mark 14:1–11","Not with gold or silver","bought me, and won me from all sins, from death and from the power of the devil; not with gold or silver",""],
["Mark 14:12–25","Given and shed for you","“Given and shed for you for the forgiveness of sins.”","Tonight Jesus gives His disciples the Supper."],
["Mark 15:21–39","With His holy, precious blood","but with His holy, precious blood and with His innocent suffering and death",""],
["Mark 15:42–47","That I may be His own","in order that I may be His own, and live under Him in His kingdom and serve Him in everlasting righteousness, innocence, and blessedness",""],
["Mark 16:1–8","He is risen","just as He is risen from the dead, lives and reigns to all eternity. This is most certainly true.","Alleluia! Christ is risen. He is risen indeed. Alleluia!"]
];
// Evening Psalms, one for each day, from Intentional Wilderness. Each row is a week.
const PSALMS=[
"Psalm 19","Psalm 119:97–104","Psalm 4","Psalm 119:105–112","Psalm 81","Psalm 115","Psalm 92",
"Psalm 8","Psalm 15","Psalm 20","Psalm 95","Psalm 27","Psalm 62","Psalm 84",
"Psalm 128","Psalm 127","Psalm 112","Psalm 72","Psalm 133","Psalm 101","Psalm 146",
"Psalm 37:1–11","Psalm 41","Psalm 130","Psalm 119:9–16","Psalm 49","Psalm 82","Psalm 121",
"Psalm 12","Psalm 141","Psalm 34","Psalm 73","Psalm 119:33–40","Psalm 143","Psalm 25",
"Psalm 104","Psalm 139","Psalm 110","Psalm 87","Psalm 48","Psalm 17","Psalm 123",
"Psalm 142","Psalm 65","Psalm 28","Psalm 99","Psalm 96","Psalm 40","Psalm 122",
"Psalm 147","Psalm 67","Psalm 103","Psalm 85","Psalm 31:1–8","Psalm 46","Psalm 43",
"Psalm 29","Psalm 42","Psalm 66","Psalm 71","Psalm 30","Psalm 36","Psalm 24",
"Psalm 23","Psalm 111","Psalm 55","Psalm 116","Psalm 22","Psalm 16","Psalm 118"
];
