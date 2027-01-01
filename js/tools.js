/* Blood Domain: cursed tools, and the rule that every enemy has. No screen in here.
   A tool isn't a number, it's a move: one thing that it does, and one thing that it costs (docs/story-plan.md). You own as many as you like and carry two into a fight, or three without a technique.
   G.tl[id]={w: fights won with it, left: what's left of it}, G.hold=[what you carry]. After KNOW wins a tool knows you (up).
   yen: what Mrs Tokita wants for it, grade: when she offers it. Without yen it isn't for sale. use: how often in a fight, cd: rounds until it can be used again, free: doesn't take your turn.
   Canon: Black Rope, Dragon-Bone, Playful Cloud. The others are ours. */
(function(){
var BD=window.BD,I='#0a0204',P='#e9dcc3',R='#e0263a',G0='#c9a25a';
BD.KNOW=5;
BD.TOOLS={
nail:{s:'Nail',n:'The Shadow Nail',yen:9000,use:2,m:'Nail its shadow down',d:'You nail its shadow to the floor. It can’t do anything this round, or in the next one.',c:'Two nails a fight.',up:'You’ve got a third nail.'},
bell:{s:'Bell',n:'The Bell That Says “Here”',yen:7000,cd:5,free:1,m:'Ring it',d:'Whatever it was planning, it drops it and comes at you with one big blow. You know that, so you can dodge. It doesn’t take your turn.',c:'That blow’s a third harder, if you don’t.',up:'You can ring it again two rounds sooner.'},
umbrella:{s:'Umbrella',n:'The One-Time Umbrella',yen:8000,use:1,m:'Put it up',d:'Whatever’s coming doesn’t reach you. If it’s their technique, it goes back to where it came from.',c:'Once a fight. After that it’s an umbrella.',up:'It opens twice.'},
ladle:{s:'Ladle',n:'The Dented Ladle',yen:4000,cd:5,m:'Take a sip',d:'There’s always soup in it. Nobody knows whose. You get a fifth of your health back.',c:'You’re busy eating. This round every blow gets you.',up:'It’s a quarter now. There are dumplings in it.'},
scales:{s:'Scales',n:'The Butcher’s Scales',yen:18000,cd:3,m:'Put something on them',d:'You lay some of your own health on one side. They lose three times as much on the other, and no guard helps against that.',c:'An eighth of your health, every time.',up:'They give four times as much.'},
clock:{s:'Clock',n:'The Clock Without a Three',yen:24000,grade:2,use:1,free:1,m:'Turn it back',d:'Your health and your cursed energy are what they were two rounds ago. It doesn’t take your turn.',c:'Once a fight. And the enemy keeps theirs, too.',up:'Your techniques are ready again as well.'},
stop:{s:'Full Stop',n:'The Full Stop',yen:36000,grade:4,cd:6,m:'End the sentence',d:'A blade as long as a finger. Once it’s touched them, their technique and their rule are off for three rounds.',c:'You’ve got to get very close: whatever’s coming hits you in full.',up:'It lasts for four rounds.'},
rope:{s:'Rope',n:'The Black Rope',left:6,cd:2,m:'Use up a piece',d:'Goes through every guard and every shell, and breaks them for good.',c:'Every piece is gone for ever. There are six.',up:'You’ve learned to cut the pieces thinner. It hits harder.'},
dragon:{s:'Dragon',n:'Dragon-Bone',cd:1,m:'Give it all back',d:'The sword remembers every blow that lands on you or on your guard, and gives them all back at once.',c:'You have to take the blows first.',up:'It remembers half as much again.'},
cloud:{s:'Cloud',n:'Playful Cloud',cd:3,m:'Three sections, three blows',d:'It’s got no trick at all. It hits as hard as you’re strong.',c:'For somebody with a weak body it’s only a heavy stick.',up:'You can swing it a round sooner.'}};
BD.owns=function(id){return !!(BD.G.tl&&BD.G.tl[id]);};
BD.knows=function(id){return BD.owns(id)&&BD.G.tl[id].w>=BD.KNOW;};
BD.carries=function(){return BD.G.tech==='none'&&!BD.G.asleep?3:2;};
BD.getTool=function(id){var G=BD.G;G.tl=G.tl||{};G.hold=G.hold||[];if(!G.tl[id])G.tl[id]={w:0};if(BD.TOOLS[id].left)G.tl[id].left=BD.TOOLS[id].left;if(G.hold.indexOf(id)<0&&G.hold.length<BD.carries())G.hold.push(id);};
BD.hold=function(id){var G=BD.G,i=G.hold.indexOf(id);if(!BD.owns(id))return false;if(i>=0)G.hold.splice(i,1);else{if(G.hold.length>=BD.carries())G.hold.shift();G.hold.push(id);}BD.save();return true;};
BD.noSale=function(id){var G=BD.G,t=BD.TOOLS[id];if(BD.owns(id))return 'It’s yours';if(!t.yen)return 'Not for sale';if((t.grade||0)>G.grade)return 'From '+BD.GRADES[t.grade].toLowerCase()+' on';if(G.yen<t.yen)return 'You’ve got ¥'+G.yen.toLocaleString('en-GB');return '';};
BD.buyTool=function(id){if(BD.noSale(id))return false;BD.G.yen-=BD.TOOLS[id].yen;BD.getTool(id);BD.save();return true;};

/* the rule of an enemy: [kind, name, what you see of it]. Kinds (fight.js): learn, plate, eat, grow, twice, half */
BD.RULE={
learn:'Do the same thing twice running, and the second time only does half.',plate:'Until something breaks it, half of every blow stays outside: a piercing move, a Black Flash, or any hit while it’s gathering strength.',
eat:'Every round in which you don’t hurt it, it gets some of its health back.',grow:'It hits harder every round. Be quick.',twice:'Its quick blows come twice. A dodge only helps against the first one.',half:'When it’s down to half, it uses its technique at once, and from then on it hits harder.'};
var U={number:['grow','The queue’s getting longer'],cold:['plate','Sheet metal'],green:['twice','Green, red, green'],rent:['grow','Interest'],locker:['plate','Locked'],guard:['half','He won’t let go'],guard2:['eat','The pool’s filling up'],spar:['learn','She’s listening'],
mask:['learn','It’s seen that one'],train:['twice','Two carriages'],toy:['eat','New stuffing'],nobody:['grow','Nobody’s coming'],door:['plate','By order'],mahito:['learn','He’s watching how you do it'],form:['grow','Another copy'],roots:['eat','It’s raining'],itsuki:['twice','There’s a second blade'],
wash:['twice','Spin cycle'],lift:['half','It’s stuck between two floors'],song:['learn','It knows that verse'],warder:['half','It’s lost count'],caller:['grow','Next, please'],swarm:['eat','There are always more'],ogi:['half','Self-pity'],naoyac:['twice','Faster than the noise'],sukuna:['learn','He only needs to see it once']};
BD.rules=function(){Object.keys(U).forEach(function(k){var e=BD.FOES[k];if(!e)throw Error('rule for nobody: '+k);e.rule={k:U[k][0],n:U[k][1],d:BD.RULE[U[k][0]]};});};BD.rules();

/* what it looks like */
var T={
nail:'<path d="M86 30h28l-8 120-6 34-6-34z" fill="#8d98a8"/><path d="M70 14h60l6 20H64z" fill="#6a7484"/><path d="M40 176q60-26 120 0-60 26-120 0z" fill="'+I+'"/>',
bell:'<path d="M100 20q50 8 48 74l18 40H34l18-40Q50 28 100 20z" fill="'+G0+'"/><circle cx="100" cy="150" r="17" fill="'+I+'"/><path d="M92 4h16v20H92z" fill="'+R+'"/><path d="M62 100q38 22 76 0-4 26-38 26t-38-26z" fill="'+I+'"/>',
umbrella:'<path d="M100 16C50 16 16 54 10 98q15-13 30 0 15-13 30 0 15-13 30 0 15-13 30 0 15-13 30 0 15-13 30 0C184 54 150 16 100 16z" fill="#a3121f"/><path d="M100 20v146q0 20-20 20t-20-16" stroke="#6a4632" stroke-width="9" fill="none"/><circle cx="100" cy="62" r="17" fill="'+P+'"/><circle cx="100" cy="64" r="7" fill="'+I+'"/>',
ladle:'<path d="M124 10l16 6-36 110-16-6z" fill="#8d98a8"/><path d="M34 112q52 26 96 0 2 62-48 66-48-4-48-66z" fill="#a9b2be"/><path d="M34 112q52-22 96 0-44 24-96 0z" fill="#d9a04a"/><circle cx="70" cy="112" r="9" fill="'+P+'"/><path d="M46 78q-10-14 0-26M74 74q-10-14 0-26" stroke="'+P+'" stroke-width="5" fill="none"/>',
scales:'<path d="M95 20h10v150H95zM60 168h80v14H60z" fill="'+G0+'"/><path d="M24 44h152v9H24z" fill="'+G0+'"/><path d="M36 50L14 112h48zM164 50l-22 52h46z" fill="none" stroke="'+G0+'" stroke-width="4"/><path d="M8 112h60q-30 36-60 0zM138 102h56q-28 34-56 0z" fill="#b9903f"/><path d="M38 112c-20-8-16-28 0-22 16-6 20 14 0 22z" fill="'+R+'"/>',
clock:'<circle cx="100" cy="100" r="82" fill="#6a4632"/><circle cx="100" cy="100" r="68" fill="'+P+'"/><path d="M96 40h8v14h-8zM96 146h8v14h-8zM40 96h14v8H40z" fill="'+I+'"/><path d="M140 84l20 32M160 84l-20 32" stroke="'+R+'" stroke-width="6"/><path d="M100 100L70 66M100 100l8-42" stroke="'+I+'" stroke-width="8" stroke-linecap="round"/><circle cx="100" cy="100" r="8" fill="'+R+'"/>',
stop:'<path d="M150 22l26 26-76 70-20-20z" fill="#c8d2de"/><path d="M66 86l46 46-14 12-46-46z" fill="'+G0+'"/><path d="M72 112l16 16-46 46-18-18z" fill="#57222a"/><circle cx="156" cy="156" r="18" fill="'+I+'"/>',
rope:'<path d="M30 60q70-50 140 0t-20 60-110 10 20-46 90 6 10 80-100 10" stroke="'+I+'" stroke-width="20" fill="none" stroke-linecap="round"/><path d="M30 60q70-50 140 0t-20 60-110 10 20-46 90 6 10 80-100 10" stroke="#4a4050" stroke-width="7" stroke-dasharray="9 9" fill="none"/>',
dragon:'<path d="M160 10l24 24L82 138l-22-20z" fill="#d9cdb4"/><path d="M150 32l14 12M132 50l14 12M114 68l14 12M96 86l14 12" stroke="#7a5a4a" stroke-width="6"/><path d="M44 104l54 54-14 12-54-52z" fill="#8a7a62"/><path d="M52 132l18 18-34 34-18-18z" fill="#3a241c"/><circle cx="64" cy="136" r="10" fill="'+R+'"/>',
cloud:'<path d="M22 30l18-14 46 62-18 14zM92 84l70-8 2 22-70 8zM112 124l20-10 34 66-20 10z" fill="#a3121f"/><path d="M22 30l18-14 8 11-18 14zM68 82l18-14 6 9-18 14zM92 84l14-2 2 23-14 1zM148 78l14-2 2 22-14 2zM112 124l20-10 6 11-20 10zM140 178l20-10 6 12-20 10z" fill="'+G0+'"/><path d="M84 86q6 6 12 8M150 98q-14 8-22 20" stroke="#8d98a8" stroke-width="6" stroke-dasharray="6 4" fill="none"/>'};
BD.toolArt=function(id){return BD.inked(T[id]);};

/* how you get to them: the woman who doesn't sell anything */
BD.WHO.tokita={n:'Mrs Tokita',d:''};
BD.pack({
tokita:{t:'Keys Cut, Shoes Mended',week:3,bg:'shop',b:`
# a @tokita
Between a noodle shop and a car park there’s a shop as wide as a door. KEYS CUT, SHOES MENDED, it says. Nobody’s ever had a key cut there.
?side:sorcerer| “Kirishima sent you,” says the woman behind the counter. “She’s still got an arm of mine on the slate.”
?side:curse| “Nakano sent you,” says the woman behind the counter. “Then count your fingers when you leave. Not because of me. Because of him.”
She puts three things on the counter. None of them looks like anything. All three of them are looking at you.
“The first one’s on loan,” says Mrs Tokita. “You don’t choose the strongest one. You choose the one whose price you can stand.”
> The nail => “Good for people who’ve got something big coming, and need the time for it,” says Mrs Tokita. She wraps it in yesterday’s paper. Your shadow takes a small step to the side. -> end ; tool:nail ; keep:tokita ; log:Mrs Tokita lent you the Shadow Nail.
> The bell => “Good for people who can jump,” says Mrs Tokita. “Don’t ring it in here.” All her shoes are pointing at you. -> end ; tool:bell ; keep:tokita ; log:Mrs Tokita lent you the Bell That Says “Here”.
> The umbrella => “Good for people who don’t like reading,” says Mrs Tokita. Outside it’s raining. You don’t put it up. You’ve understood it at once. She nods. -> end ; tool:umbrella ; keep:tokita ; log:Mrs Tokita lent you the One-Time Umbrella.`},
laundry:{t:'Eleven Machines',week:23,when:'shibuyadone',bg:'shop',b:`
# a
There’s one launderette left that’s got electricity. Everybody comes here. There are eleven machines, and sixty people in their last pair of trousers.
Nobody’s talking about it. They’re talking about fabric softener.
?mentorsaved&side:sorcerer| Kirishima’s holding a sock up to the light as though it were a report. “Whose is *this*?” It’s yours.
?!gorodead&side:sorcerer| Gorō’s drawn up a timetable for the dryers. It works. Two people are crying because something works.
?saved| Haru’s sitting on machine number seven. It’s the one that wobbles.
> Fold things. Other people’s as well => You fold for three hours. Somewhere in between there you notice that you haven’t counted anybody the whole time. -> end ; heal:60 ; control+1 ; log:In November you folded other people’s washing for three hours.
> Fall asleep on the warm pile => Nobody wakes you. When you open your eyes, there are four jackets on top of you, and you only know one of them. -> end ; heal:100 ; log:In November you slept on a pile of warm washing.
> “Does anybody want to play cards?” => There are two cards missing. A policeman, a curse user and a grandmother are cheating as hard as they can. The grandmother wins. -> end ; heal:50 ; energy+1 ; log:In November a grandmother cheated you out of three hundred yen.`}});
})();
