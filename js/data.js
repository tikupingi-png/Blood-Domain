/* Blood Domain: families, techniques, the skill tree, curses. No logic in here. */
(function(){
var BD=window.BD=window.BD||{};
/* w: how often the family comes up. own: how much likelier its techniques are than without it (added to TECH.w) */
BD.CLANS={
 none:{n:'No clan',k:'無',w:30,own:{},d:'Nobody ever told you what you are. You found out by yourself, and it wasn’t a nice day.',perk:'Learns faster: one Curse Point more at the start.',fx:{pts:1}},
 kugisaki:{n:'Kugisaki',k:'釘',w:12,own:{straw:60},d:'A village with one bus. Everybody there knows what your grandmother does with the nails.',perk:'Hits harder with bare hands.',fx:{body:1}},
 kurogane:{n:'Kurogane',k:'鉄',w:12,own:{iron:60},d:'Smiths. They’ve been putting curses into steel for four hundred years, and lately into themselves.',perk:'More health.',fx:{hp:15}},
 mizuchi:{n:'Mizuchi',k:'蛟',w:12,own:{water:60},d:'They live at a lake that isn’t on any map. In dry summers you can see the roofs.',perk:'More cursed energy.',fx:{ce:10}},
 inumaki:{n:'Inumaki',k:'狗',w:10,own:{speech:70},d:'A family that has tried to let its technique die out. At table they pass each other notes.',perk:'Better control.',fx:{control:1}},
 fushiguro:{n:'Fushiguro',k:'伏',w:8,own:{shadows:12,none:30},d:'The branch that walked away from the Zenin and never sent a new address.',perk:'Dodges better.',fx:{dodge:.1}},
 kamo:{n:'Kamo',k:'加',w:7,own:{blood:55},d:'One of the three great families. They keep a book of who’s got the right blood, and in what amount.',perk:'More cursed energy and better control.',fx:{ce:5,control:1}},
 zenin:{n:'Zenin',k:'禪',w:6,own:{shadows:14,projection:40,none:14},d:'One of the three great families. If you aren’t a sorcerer you aren’t a person there. They say it at breakfast.',perk:'Trained since you could walk: stronger body.',fx:{body:1,hp:5}},
 okkotsu:{n:'Okkotsu',k:'乙',w:4,own:{},even:1,d:'Distant relatives of somebody very sad and very strong. Nobody can say what you’ll turn out to be.',perk:'An enormous amount of cursed energy. Every technique is equally likely.',fx:{ce:30}},
 gojo:{n:'Gojō',k:'五',w:3,own:{limitless:70},six:.04,d:'One of the three great families. It consists of one man, and a lot of people who talk about him.',perk:'The only family that can be born with the Six Eyes.',fx:{control:1,ce:10}}};
/* moves: c cost, p power. fx: pin (loses the next turn), bleed, shield, ally (helps for n turns), mark (next hit), dodge, brk (goes through a guard), self (costs you health), drain, heal
   the five steps of a technique: a (you've got it from the start), b, passive, c, max, domain */
BD.TECHS={
 limitless:{n:'Limitless',k:'無限',w:1,rare:1,d:'The space between you and everything else is as long as you like. Without the Six Eyes it eats your cursed energy alive.',
  a:{n:'Infinity',c:16,p:0,fx:{dodge:1,ce:0},d:'The next blow gets slower and slower, and never arrives.'},b:{n:'Lapse: Blue',c:22,p:34,fx:{pin:.5},d:'Everything’s pulled to one point. So are they.'},pas:{n:'Always On',d:'The first blow of every fight never reaches you.',fx:{first:1}},c:{n:'Reversal: Red',c:30,p:58,fx:{brk:1},d:'The same thing the other way round. It isn’t polite.'},max:{n:'Hollow Purple',c:52,p:130,fx:{brk:1},d:'Blue and Red at the same time. What it touches hasn’t been there.'},
  dom:{n:'Unlimited Void',k:'無量空処',rule:'They know everything at once, and so they can’t do anything.',fx:{pin:3,p:40}}},
 shadows:{n:'Ten Shadows',k:'十種影法術',w:1.5,rare:1,d:'You make a shape with your hands, and something comes out of your shadow and wants to be told what to do.',
  a:{n:'Divine Dogs',c:11,p:13,fx:{ally:3},d:'Two dogs. They stay and bite for three rounds.'},b:{n:'Nue',c:15,p:24,fx:{pin:.45},d:'An owl with a mask, and lightning in its wings.'},pas:{n:'The Shadow Holds You',d:'Dodging works more often.',fx:{dodge:.15}},c:{n:'Toad and Rabbits',c:17,p:16,fx:{pin:.6,dodge:1},d:'Too many rabbits to see you, and a tongue out of nowhere.'},max:{n:'Max Elephant',c:34,p:84,fx:{pin:.5},d:'It’s an elephant. It falls on them.'},
  dom:{n:'Chimera Shadow Garden',k:'嵌合暗翳庭',rule:'The floor’s one single shadow, and all of them come out of it.',fx:{ally:5,p:46}}},
 projection:{n:'Projection Sorcery',k:'投射呪法',w:5,d:'A second has twenty-four frames. You plan all of them in advance, and then your body does exactly that.',
  a:{n:'Twenty-Four Frames',c:10,p:18,fx:{dodge:.5},d:'You hit them, and you’re gone before it hurts.'},b:{n:'Freeze Frame',c:14,p:12,fx:{pin:.75},d:'One touch. If they don’t follow the frames, they stand still.'},pas:{n:'Planned Ahead',d:'You act first: every fourth round you get a second move.',fx:{extra:4}},c:{n:'Speed on Speed',c:18,p:40,fx:{},d:'Every step’s faster than the one before.'},max:{n:'Breaking the Sound',c:32,p:88,fx:{brk:1},d:'They hear it afterwards.'},
  dom:{n:'Time Cell Moon Palace',k:'時胞月宮殿',rule:'Whoever moves in here tears themselves apart, cell by cell.',fx:{pin:1,bleed:22,p:36}}},
 blood:{n:'Blood Manipulation',k:'赤血操術',w:5,d:'Your blood does what you want, inside and outside. You carry bags of it, and airports are difficult.',
  a:{n:'Slicing Exorcism',c:10,p:17,fx:{bleed:4},d:'A ring of blood that keeps on cutting.'},b:{n:'Crimson Binding',c:12,p:10,fx:{pin:.65},d:'It’s already round their arms.'},pas:{n:'Flowing Red Scale',d:'When you’re hurt you hit harder, up to half as much again.',fx:{rage:.5}},c:{n:'Convergence',c:16,p:26,fx:{mark:.6},d:'You press your hands together. The next blow’s worth much more.'},max:{n:'Piercing Blood',c:32,p:92,fx:{brk:1,bleed:6},d:'Faster than sound, at least at the beginning.'},
  dom:{n:'House of the Red Thread',k:'紅糸之家',rule:'Every drop they lose in here belongs to you.',fx:{bleed:16,heal:.35,p:34}}},
 speech:{n:'Cursed Speech',k:'呪言',w:5,d:'What you say happens. That’s why you hardly ever say anything, and order in restaurants by pointing.',
  a:{n:'“Stop.”',c:12,p:4,fx:{pin:.8,self:3},d:'They stop. Your throat pays for it.'},b:{n:'“Get crushed.”',c:18,p:42,fx:{brk:1,self:6},d:'The ceiling listens too.'},pas:{n:'Honey and Lemon',d:'Your voice costs you only half the health.',fx:{throat:.5}},c:{n:'“Sleep.”',c:20,p:0,fx:{pin:1,mark:.8,self:5},d:'They sleep. The next blow wakes them up.'},max:{n:'“Die.”',c:40,p:108,fx:{brk:1,self:18},d:'You shouldn’t say it to somebody stronger than you.'},
  dom:{n:'The Last Word',k:'遺言',rule:'Only one person’s allowed to talk in here. Their technique is a sentence, too.',fx:{lock:4,pin:1,p:44}}},
 straw:{n:'Straw Doll Technique',k:'芻霊呪法',w:7,d:'A doll, a hammer, nails, and something that belongs to them. A hair will do. So will a finger.',
  a:{n:'Nails',c:8,p:15,fx:{mark:.3},d:'They’re stuck in there now. You’ll need that later.'},b:{n:'Hairpin',c:14,p:34,fx:{},d:'You snap your fingers, and all of the nails go off.'},pas:{n:'A Hammer’s a Hammer',d:'Bare blows hit a quarter harder.',fx:{strike:.25}},c:{n:'Resonance',c:18,p:40,fx:{brk:1},d:'You hit the doll. It hurts them where nobody can reach.'},max:{n:'Nail Through Your Own Hand',c:28,p:98,fx:{brk:1,self:14},d:'If you’re connected, it works in both directions. You knew that before.'},
  dom:{n:'Hundred Nail Shrine',k:'百釘社',rule:'There’s a doll for everybody here. You’ve got a lot of nails.',fx:{bleed:20,p:42,mark:.5}}},
 spirit:{n:'Cursed Spirit Manipulation',k:'呪霊操術',w:2,rare:1,d:'You turn a beaten curse into a ball and swallow it. It tastes like a cloth that’s been used to wipe up sick. After that it’s yours.',
  a:{n:'Let One Out',c:10,p:12,fx:{ally:3},d:'Something small with a lot of teeth. It stays for three rounds.'},b:{n:'Swallow',c:14,p:20,fx:{drain:8},d:'You take a bite out of what they’re made of.'},pas:{n:'Collection',d:'Every curse you’ve beaten makes yours a bit stronger, up to a third.',fx:{coll:1}},c:{n:'Two at Once',c:20,p:24,fx:{ally:4,dodge:.4},d:'One bites, and one stands in the way.'},max:{n:'Maximum: Uzumaki',c:42,p:118,fx:{brk:1},d:'All of them, stirred into one single blow.'},
  dom:{n:'Parade Without End',k:'百鬼無尽',rule:'They’re all allowed out. They’ve been looking forward to it.',fx:{ally:6,p:50}}},
 boogie:{n:'Boogie Woogie',k:'不義遊戯',w:7,d:'You clap, and two things swap places. That’s all it does. It’s the most annoying technique in Japan.',
  a:{n:'Clap',c:8,p:12,fx:{dodge:.75},d:'You’re standing where they were. They’re standing where the blow lands.'},b:{n:'Clap Again',c:11,p:22,fx:{mark:.35},d:'From behind. Of course from behind.'},pas:{n:'Rhythm',d:'Every dodge that works makes your next blow a third harder.',fx:{rhythm:.33}},c:{n:'Didn’t Clap',c:12,p:30,fx:{pin:.55},d:'You only pretended. They fall for it every single time.'},max:{n:'Standing Ovation',c:26,p:80,fx:{dodge:1},d:'Eleven claps in three seconds.'},
  dom:{n:'Grand Finale',k:'千秋楽',rule:'Everything in here swaps places all the time. Only you know the beat.',fx:{pin:2,p:44,mark:.5}}},
 ratio:{n:'Ratio Technique',k:'十劃呪法',w:8,d:'You divide everything into ten parts. Where seven meets three, it breaks.',
  a:{n:'Seven to Three',c:9,p:20,fx:{},d:'There’s a weak point now. There wasn’t one before.'},b:{n:'Dull Blade',c:12,p:26,fx:{mark:.3},d:'It doesn’t have to be sharp. It has to be in the right place.'},pas:{n:'Overtime',d:'From the sixth round on you do a third more damage.',fx:{late:.33}},c:{n:'Collapse',c:20,p:46,fx:{pin:.4},d:'You hit the building, and the building does the rest.'},max:{n:'Exactly There',c:30,p:94,fx:{brk:1},d:'One line, drawn slowly, and then one blow.'},
  dom:{n:'Closing Time',k:'終業',rule:'Everything’s got a line at seven to three. Everything.',fx:{p:58,mark:1}}},
 iron:{n:'Black Iron Body',k:'黒鉄',w:10,d:'Your skin turns into cursed steel, a hand’s breadth at a time. You sink in swimming pools.',
  a:{n:'Iron Skin',c:9,p:8,fx:{shield:22},d:'A clang where you’re usually soft.'},b:{n:'Anvil',c:12,p:28,fx:{},d:'You let them fall onto your fist.'},pas:{n:'Rust Never Sleeps',d:'You start every fight with a plate on.',fx:{plate:16}},c:{n:'Red-Hot',c:16,p:22,fx:{bleed:8},d:'You hold on to them. You don’t let go.'},max:{n:'The Big Hammer',c:30,p:86,fx:{brk:1,shield:14},d:'There’s nothing clever about it.'},
  dom:{n:'The Forge at Midnight',k:'夜半鍛冶',rule:'Whatever they are, in here it can be beaten into another shape.',fx:{shield:60,p:44}}},
 water:{n:'Drowned Bell',k:'沈鐘',w:10,d:'There’s a bell at the bottom of your lake. When you ring it, water comes from wherever it happens to be.',
  a:{n:'Undertow',c:9,p:15,fx:{drain:5},d:'It pulls at their feet, and at what they’re made of.'},b:{n:'Rain Indoors',c:12,p:18,fx:{shield:14},d:'It’s difficult to hit somebody through a wall of water.'},pas:{n:'The Lake Gives',d:'You get more cursed energy back every round.',fx:{regen:4}},c:{n:'Deep Water',c:17,p:26,fx:{pin:.55},d:'They’ve forgotten which way’s up.'},max:{n:'The Bell',c:32,p:82,fx:{pin:.7},d:'You hear it in your teeth.'},
  dom:{n:'The Drowned Village',k:'水底村',rule:'Streets, lamps, washing on the line, all under water. Only you can breathe.',fx:{bleed:14,pin:1,drain:20,p:34}}},
 none:{n:'Heavenly Restriction',k:'天与呪縛',w:12,d:'You haven’t got a technique, and hardly any cursed energy. In exchange you’ve got a body that nobody’s got a word for.',body:4,
  a:{n:'Throw Something Heavy',c:0,p:16,fx:{},cd:2,d:'A bin, a bench, a door. Preferably theirs.'},b:{n:'Where Did They Go',c:0,p:20,fx:{dodge:.8},cd:3,d:'Without cursed energy you don’t show up. They look straight through you.'},pas:{n:'Built Like This',d:'Much more health, and bare blows hit harder.',fx:{strike:.3,hp:25}},c:{n:'Borrowed Blade',c:0,p:44,fx:{brk:1},cd:3,d:'It belongs to somebody else. You’ll give it back.'},max:{n:'One Good Blow',c:0,p:104,fx:{brk:1},cd:5,d:'Everything you’ve got, from the heel up.'},
  dom:{n:'Not on the List',k:'名簿外',norm:1,rule:'A domain’s made for people with cursed energy. It doesn’t even notice you. For four rounds you act twice.',fx:{extra:4,p:30}}}};
/* the skill tree: x 0 to 4 from left to right, y from the root (0) upwards. need: any one of them is enough */
BD.TREE=[
 {id:'root',x:2,y:0,c:0,n:'You',k:'己',d:'This is where it starts.'},
 {id:'t_a',x:2,y:1,c:0,need:['root'],tech:'a'},
 {id:'b1',x:1,y:1,c:1,need:['root'],n:'Thick Skin',k:'皮',d:'20 more health.',fx:{hp:20}},
 {id:'e1',x:3,y:1,c:1,need:['root'],n:'Deeper Well',k:'井',d:'15 more cursed energy.',fx:{ce:15}},
 {id:'b2',x:0,y:2,c:1,need:['b1'],n:'Heavier Fists',k:'拳',d:'Bare blows hit a fifth harder.',fx:{strike:.2}},
 {id:'b3',x:1,y:2,c:2,need:['b1'],n:'Footwork',k:'足',d:'Dodging works more often, and against quick blows too.',fx:{dodge:.2}},
 {id:'t_b',x:2,y:2,c:2,need:['t_a'],tech:'b'},
 {id:'e2',x:3,y:2,c:2,need:['e1'],n:'Slow Breath',k:'息',d:'You get more cursed energy back every round.',fx:{regen:3}},
 {id:'e3',x:4,y:2,c:1,need:['e1'],n:'Good Eyes',k:'眼',d:'Reading them doesn’t cost you a turn any more.',fx:{read:1}},
 {id:'f1',x:0,y:3,c:2,need:['b2','b3'],n:'Feel the Spark',k:'火',d:'The chance of a Black Flash comes up twice as often.',fx:{spark:1}},
 {id:'b4',x:1,y:3,c:3,need:['b3'],n:'Second Wind',k:'風',d:'Once in a fight, when you’re nearly down, you get a third of your health back.',fx:{wind:1}},
 {id:'t_p',x:2,y:3,c:3,need:['t_b'],tech:'pas'},
 {id:'e4',x:3,y:3,c:3,need:['e2'],n:'Simple Domain',k:'簡',d:'A small circle that’s yours. Half of every enemy technique stops at the edge.',fx:{simple:1}},
 {id:'e5',x:4,y:3,c:2,need:['e3','e2'],n:'Say It Out Loud',k:'開',d:'Explaining your technique makes it stronger still.',fx:{loud:1}},
 {id:'f2',x:0,y:4,c:3,need:['f1'],n:'Slow the Moment',k:'刻',d:'You’ve got more time to catch a Black Flash.',fx:{slow:1}},
 {id:'t_c',x:2,y:4,c:4,need:['t_p'],tech:'c'},
 {id:'e6',x:4,y:4,c:5,need:['e5','e4'],n:'Reverse Cursed Technique',k:'反',d:'Minus times minus is plus. You can heal yourself in a fight.',fx:{rct:1}},
 {id:'f3',x:0,y:5,c:4,need:['f2'],n:'In the Zone',k:'極',d:'After a Black Flash you hit a third harder until the end of the fight.',fx:{zone:1}},
 {id:'t_m',x:2,y:5,c:6,need:['t_c'],tech:'max'},
 {id:'t_d',x:2,y:6.2,c:10,need:['t_m'],tech:'dom'}];
/* curses. plan: what they do, in this order (h heavy, q quick, t their technique, g guard, c charge). ans: what helps against the technique. say: what you see */
BD.FOES={
 gum:{n:'The Thing Under the Desk',g:4,hp:58,at:9,art:'gum',plan:'qqhg',tech:{n:'Sticky',ans:'dodge',d:'It wants to stick you to the floor.',pin:1},say:{h:'It pulls itself back like a rubber band.',q:'It flicks at you, twice, from the side.',t:'Threads are coming out of it, everywhere.',g:'It rolls itself up into a ball.',c:'It’s chewing. It’s getting bigger.'}},
 lost:{n:'Lost Property',g:4,hp:66,at:10,art:'lost',plan:'qhtqg',tech:{n:'Finders Keepers',ans:'guard',d:'It takes what you’re carrying: your cursed energy.',drain:10},say:{h:'Forty umbrellas open at once.',q:'Two gloves come flying at your face.',t:'A child’s mitten beckons to you.',g:'It piles its suitcases up in front of itself.',c:'It’s looking for something that belongs to you.'}},
 number:{n:'Please Take a Number',g:4,hp:66,at:10,art:'number',plan:'qgthc',tech:{n:'Not Your Turn',ans:'strike',d:'If it finishes the sentence, you’ve got to wait.',pin:1},say:{h:'It lifts the whole counter.',q:'It stamps. Left, right.',t:'“Number four hundred and…” it begins.',g:'It lowers the shutter.',c:'It’s taking a very long breath.'}},
 cold:{n:'Cold Corner',g:3,hp:118,at:16,art:'cold',plan:'qhctgq',tech:{n:'Out of Order',ans:'guard',d:'It spits out everything it’s ever swallowed.',mul:2.1},say:{h:'It tips forward. It weighs four hundred kilos.',q:'Cans. Very fast.',t:'Something’s rattling inside it. Coins. Teeth.',g:'The flap falls shut.',c:'All of its lights are going on.'}},
 green:{n:'The Little Green Man',g:3,hp:110,at:16,art:'green',plan:'qtqhg',tech:{n:'Wait',ans:'dodge',d:'As long as it’s red, you stand still, and something’s coming down the road.',mul:2.3},say:{h:'It’s bending the lamp post back.',q:'It’s running on the spot, and then it isn’t on the spot.',t:'The light changes to red.',g:'It’s standing. Perfectly straight.',c:'It’s blinking. Faster and faster.'}},
 rent:{n:'The Landlord',g:3,hp:128,at:16,art:'rent',plan:'hgqtqc',tech:{n:'Notice to Leave',ans:'strike',d:'It’s reading something out. At the end of it you’re out on the street.',mul:1.8,drain:8},say:{h:'It takes the door off its hinges.',q:'It throws its keys. All of them.',t:'It unfolds a letter.',g:'It puts the chain on.',c:'It’s doing sums.'}},
 locker:{n:'Locker Twenty-Four',g:3,hp:108,at:14,art:'locker',plan:'qhqtg',tech:{n:'It’s Dark in Here',ans:'strike',d:'It wants to shut you in.',pin:1,mul:1.2},say:{h:'All the doors swing open together.',q:'Bang. Bang.',t:'One single door opens, quite slowly.',g:'It’s shut. It’s locked. It’s listening.',c:'Something’s knocking from the inside.'}},
 guard:{n:'The Lifeguard',g:2,hp:205,at:21,art:'guard',plan:'qhtgqhc',tech:{n:'Rescue',ans:'dodge',d:'It wants to save you. It saves people by holding them under.',mul:2,pin:1},say:{h:'It’s climbing down from the high chair.',q:'The ring on its rope, there and back.',t:'It stretches out both arms, very gently.',g:'It turns its back on you and looks at its watch.',c:'It takes a breath. All of the water in the pool goes up a bit.'}},
 guard2:{n:'The Lifeguard, awake',g:1,hp:262,at:22,art:'guard2',plan:'thqcthq',tech:{n:'Nobody Drowns on My Watch',ans:'dodge',d:'The whole pool stands up.',mul:2.2,drain:8},say:{h:'It’s got four arms now. All of them are lifting you.',q:'Whistle. Rope. Whistle.',t:'The water’s leaving the pool, and it’s taking the lamps with it.',g:'It’s listening for somebody. It isn’t you.',c:'It’s counting to twenty-two.'}},
 spar:{n:'Suzu',g:4,hp:70,at:8,art:'spar',human:1,plan:'qgqhc',tech:{n:'Jar',ans:'strike',d:''},say:{h:'She takes a run-up.',q:'Elbow, then the other elbow.',t:'She opens a jar.',g:'She’s waiting for you.',c:'She’s shaking out her wrists.'}}};
BD.GRADES=['Grade 4','Grade 3','Semi-grade 2','Grade 2','Semi-grade 1','Grade 1','Special Grade'];
})();
