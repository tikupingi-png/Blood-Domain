/* Blood Domain: legends. One for every prefecture in the end, a few at a time. Real Japanese folk tales and city legends, told our own way.
   leg: the town on the map. Some of them are curses (they can be exorcised or absorbed), some of them only want something. */
(function(){
var BD=window.BD;
BD.pack({
l_slit:{t:'Am I Pretty?',leg:'Gifu',fear:2,place:'A street with one lamp',bg:'city',b:`
# a @slit
A woman in a long coat is standing under the lamp, with a mask over her mouth, like half of Japan in the hay fever season. “Am I pretty?” she asks.
Every child in Gifu knows that you mustn’t say no. Then she takes the mask off, from ear to ear, and asks again. Every child in Gifu knows that you mustn’t say yes either.
> “Yes.” => “Even like THIS?” The scissors were in her sleeve the whole time. -> w / l ; fight:slit
> “So-so.” => She stops. Since 1979 nobody’s ever said that to her again. She’s thinking about it. You can hear the scissors opening and shutting, quite slowly. -> s
> Hold out a boiled sweet to her -> c
# s @slit
“So-so,” she repeats. “What does that mean?”
> “That you look tired.” => She *is* tired. She sits down on the kerb. Forty years of asking, and every one of them ran away. “Nobody ever stays for the second question,” she says. -> c
> Run while she’s thinking -> w / l ; fight:slit ; goal:fast:9
# c @slit
It’s amber, the kind that they sell at shrine festivals. She pushes the mask up and puts it in her cheek. It clicks against her teeth, and she’s got a lot of them.
“My mother used to sew coats,” she says. “This is one of hers.” She stands up, and smooths it down. “You could’ve said that it’s a pretty coat.”
> “It’s a very pretty coat.” => She’s beaming, all the way round. Then there’s only the lamp, and a wrapper on the ground. There are still scissors in your pocket, small ones, for thread. -> end ; pts+3 ; control+1 ; keep:legslit ; log:In Gifu you told somebody that she had a pretty coat.
# w @slit
?goal| You were quicker than she was. She’s run a hundred metres in three seconds for forty years, and nobody ever turned round.
?!goal| Your sleeve’s in strips. They’re very neat strips.
She’s sitting under the lamp and holding her mask in both hands.
> Tie it back on for her => “Too tight?” you ask. “So-so,” she says. -> end ; pts+2 ; body+1 ; keep:legslit ; log:You met the woman from Gifu, and you’ve still got both of your cheeks.
# l @slit
She’s got the scissors on your cheek. Then there’s a bicycle bell, and two schoolchildren are shouting “POMADE, POMADE, POMADE!” at the tops of their voices. She’s gone. Nobody knows why it works. They’re very proud of themselves.
> “Thank you.” -> end ; hurt:15 ; xp+30`},
l_kappa:{t:'Cucumbers, and Good Manners',leg:'Tōno',fear:1,place:'A stream behind a temple',bg:'yard',b:`
# a @kappa
In Tōno they’ve got fishing rods with cucumbers on them, and you need a licence for it, with your photo on. You’ve been sitting here for two hours. Then the cucumber’s gone, and so’s the hook, and your left shoe as well.
He’s as big as a ten-year-old, green, and he’s got a bowl of water in the top of his head. “Sumo,” says the kappa. “If you win, I’ll tell you something. If I win, I’ll get the other shoe.”
> “All right. Sumo.” -> w / l ; fight:kappa
> Bow first, the way it ought to be => You bow, deeply. He’s well brought up, so he bows as well, just as deeply. The water runs out of his head. “Oh, NO,” says the kappa. -> b
# b @kappa
He’s sitting on the grass and can’t move a finger. “That’s how my grandfather got caught,” he says. “And his grandfather, too.” He’s looking at you sideways. You could do anything now. He knows that.
> Fill the bowl up again => You use your right shoe for it. He’s quiet for a while. Then he gives you back the left one, and shows you where you’ve got to hold somebody so that their bones go back into place. Kappa have always known that. People have only forgotten who they learned it from. -> end ; pts+3 ; control+1 ; heal:50 ; keep:legkappa ; log:A kappa in Tōno showed you how to set a bone. You filled up his head with a shoe.
> Ask him for the thing that he knows first => “Under the third bridge somebody’s lost a lot of money,” he says sulkily. It’s true. He doesn’t say goodbye. -> end ; yen+12000 ; keep:legkappa
# w @kappa
He’s lying on his back like a beetle. “Again,” says the kappa. “AGAIN.” You wrestle until it gets dark. Nobody’s done that with him since 1910.
> Share the last cucumber with him -> end ; pts+2 ; body+2 ; keep:legkappa ; log:You did sumo with a kappa until it got dark.
# l @kappa
You walk back to the bus stop barefoot. The driver looks at your feet and doesn’t even ask. “Cucumber?” he says. “Should’ve bowed.”
> Nod -> end ; hurt:8 ; xp+25`},
l_plates:{t:'Nine',leg:'Himeji',fear:2,place:'The well below the castle',bg:'yard',b:`
# a @plates
“One,” says somebody down in the well. “Two.” It’s a young voice, and it’s counting plates. Four hundred years ago Okiku was a maid up there in the castle. There were ten plates, and one was missing, and it wasn’t her fault.
“Seven. Eight. Nine.” Then there’s a pause. You ought to be out of here before the pause is over.
> “TEN!” you shout down => It’s silent. It’s silent for so long that you hear the pigeons turning over in their sleep. -> t
> Climb down to her => It isn’t only her who’s down there. It’s four hundred years of crying, and it’s got a shape by now. -> w / l ; fight:plates
> Go, before the pause is over => Behind you something’s crying that could stop if anybody wanted it to. You’ve still got it in your ears at breakfast. -> end
# t @plates
“…ten?” asks the voice. “There are ten?”
> “I’ve counted again. There are ten.” => “Then it wasn’t me,” says Okiku. She says it once more, to hear what it sounds like. In the morning there’s a plate lying on the edge of the well, old and white and with a blue rim. It’s the ninth one. She doesn’t need them any more. -> end ; pts+3 ; energy+1 ; keep:legplates ; log:In Himeji there was somebody missing a plate. You counted again.
# w @plates
Now it’s quiet enough to hear only her. “Nine,” says Okiku. You can tell that she’s holding her breath.
> “Ten.” => You can hear her laughing, quite softly, and then only the water. -> end ; pts+2 ; energy+1 ; keep:legplates ; log:In Himeji there was somebody missing a plate. You counted again.
# l @plates
“One,” says Okiku. “Two.” You’re lying on your back beside the well, and you’re in no position to contradict her.
> Listen to her until nine -> end ; hurt:15 ; xp+30`},
l_tanuki:{t:'The Great Badger War',leg:'Tokushima',fear:2,place:'A forest, with drums in it',bg:'yard',b:`
# a @tanuki
The raccoon dogs of Tokushima once fought a war that lasted for three days. Two hundred years ago. They’ve never stopped talking about it. Tonight’s the anniversary, and one side’s missing somebody.
“YOU!” shouts a small fat general with a leaf on his head. “You can do something! You’re on OUR side!” Nobody here can tell you any more which side that is, or what it was about. Something to do with a bathhouse.
> “What do I have to do?” => “DRUM,” says the general. -> d
> “You’re fighting because of a *bathhouse*?” => It gets very quiet in the forest. Four hundred pairs of eyes. That was the wrong thing to say. -> w / l ; fight:tanuki
# d @tanuki
They drum on their bellies. You’ve got to drum on yours. It’s about who keeps going for longest, and the others have got one who’s as big as a van.
> Drum until you drop ~ Body decides -> v / f ; test:body|9
> Turn into something big => You can’t. You only pretend. You’re standing there with your arms in the air, and you’re a mountain. There’s a silence, and then four hundred raccoon dogs laugh so much that the war’s over by half past two. -> v
# v @tanuki
The general’s crying. They’ve won, for the first time since 1837, or maybe everybody’s won, it isn’t quite clear. They carry you three times round the shrine. In the morning you’re lying in a field, covered up with leaves, and every one of them’s a banknote until you look at it properly. Nearly every one.
> Count them -> end ; yen+9000 ; pts+3 ; keep:legtanuki ; log:You won the Great Badger War of Tokushima. It was about a bathhouse.
# f @tanuki
At four o’clock you can’t feel your stomach any more. “That was the longest that anybody’s ever lasted for us,” says the general. He’s taking off his hat to you. Underneath there’s another leaf.
> Salute -> end ; body+1 ; pts+1 ; keep:legtanuki ; log:You drummed until four in the morning, in Tokushima.
# w @tanuki
The one who was as big as a van’s only as big as a cushion now. He’s holding out his paw to you. “Very realistic,” he says. Apparently it was a part of the programme.
> Shake it -> end ; pts+2 ; body+1 ; keep:legtanuki ; log:You took part in the Great Badger War. They’ve never had such a realistic one.
# l @tanuki
You wake up in the bathhouse. So that’s what it was about. It’s a very good bathhouse.
> Stay in for a bit longer -> end ; heal:40 ; xp+20`},
l_heike:{t:'They’ve Forgotten Your Ears',leg:'Shimonoseki',fear:3,place:'A shrine by the straits',bg:'sea',b:`
# a @heike
The Heike went down here with their whole court, and with a boy emperor who was six. Since then there’ve been lights on the water. They’re lonely. They come and fetch people who can tell stories, and they want to hear how it ended. Every night, until there’s nothing left of whoever’s telling it.
The priest’s painted you from head to toe with a sutra, so that they can’t see you. “Don’t say anything,” he told you. “Don’t move.” He’s eighty. He’s forgotten your ears.
It’s two in the morning. Armour’s coming up the steps, and it’s dripping.
> Stay quite still ~ Control decides -> q / n ; test:control|8
> Start telling the story => “It didn’t end here,” you say into the dark. The dripping stops. -> t
> Get up. You don’t hide -> w / l ; fight:heike
# q @heike
“There’s nobody here,” says a voice, right in front of you. “Only two ears.” Something cold touches the left one, and hesitates. “They’re very small,” it says. Then it’s going back down the steps again. You don’t breathe until it gets light.
> Breathe -> end ; pts+3 ; control+2 ; keep:legheike ; log:In Shimonoseki somebody had forgotten your ears. You’ve still got both of them.
# n @heike
Your left ear’s itching. You only twitch it, a tiny little bit. “THERE,” says the dark.
> Get up -> w / l ; fight:heike
# t @heike
You tell them about a boy of six who wanted to know where they were going. His grandmother said: there’s a capital under the waves, too. You tell it the way that it’s in the book. But then you carry on. You tell them what it looks like down there. That there are lanterns. That he’s learned how to ride a fish.
There’s sobbing in the armour, a hundred and fifty times over. At the front, very low down, somebody small’s standing and holding on to a sleeve.
> “And they were all there.” => “And they were all there,” a hundred and fifty voices repeat. In the morning the steps are dry. Since then the lights have been seen further out, and they look as if they were moving in a ring. -> end ; pts+4 ; energy+1 ; control+1 ; keep:legheike ; keep:heikestory ; log:You told the Heike how it goes on.
# w @heike
?!goal| The armour’s lying on the steps, and it’s empty, and there’s seawater running out of the sleeves.
A little hand’s picking up the helmet. It’s far too big for him. “Did we win?” he asks.
> “Yes.” -> end ; pts+2 ; body+1 ; keep:legheike ; log:A boy of six asked you whether they’d won. You said yes.
# l @heike
You’re lying in the priest’s garden, and your left ear’s bleeding, but it’s still on. “Oh dear,” says the priest. “The EARS.”
> “Yes. The ears.” -> end ; hurt:20 ; xp+40`},
l_station:{t:'This Stop Doesn’t Exist',leg:'Hamamatsu',fear:2,place:'The last train, somewhere after Hamamatsu',bg:'station',b:`
# a @station
The train ought to stop every five minutes. It hasn’t stopped for twenty. Then it does, and there’s a sign: KISARAGI. There’s no such stop. In 2004 somebody wrote about it on the internet, from her phone, until her battery ran out.
There isn’t any network. There are bells and a drum somewhere, a long way off. On the platform there’s a stationmaster, and he’s only got one leg. “Don’t walk on the rails,” he says. “It’s dangerous.” He’s smiling a bit too widely for that.
> Walk along the rails, through the tunnel => “I *told* you,” says the stationmaster, and he’s suddenly very close to you. -> w / l ; fight:station
> “When’s the next train?” => “2004,” he says. -> k
# k @station
There’s a woman sitting on the bench. She’s about twenty and she’s got a flip phone in her hand. The display’s dark. “Have you got a charger?” she asks. “I only wanted to say that I’m all right.”
> Give her your phone => No network. She types anyway. She types for a long time, and then she presses send, and puts the phone down next to you. “It’s only so that I’ve written it,” she says. -> g
> “Come on. We’re going through the tunnel.” -> w / l ; fight:station ; goal:hold:6
# g @station
You sit next to each other until it gets light. She tells you about a flat with a cat in it. Then a completely normal train comes in, with schoolchildren in it, and the stop’s called something else, and you’re sitting there alone.
At seven your phone buzzes. MESSAGE SENT.
> Look who it’s gone to => “Mum: I’m all right. It only took a bit longer.” Under it, after fourteen years, there are three dots. Somebody’s typing. -> end ; pts+3 ; control+1 ; energy+1 ; keep:legstation ; keep:hasumi ; log:You waited at a stop that doesn’t exist. A message got through.
# w @station
?goal| You held out until she was through. You heard her running, and then you heard a car, and somebody shouting “ARE YOU ALL RIGHT?”
?!goal| The tunnel’s got a name on it, and it isn’t the one that it ought to be.
At the other end there’s a petrol station, and the sun. The attendant gives you a coffee. “You’re the second one this morning,” he says. Or he’s been saying that since 2004.
> Drink the coffee -> end ; pts+2 ; body+1 ; keep:legstation ; log:You walked out of Kisaragi, along the rails.
# l @station
“The train on platform one is departing,” says the stationmaster. You’re in it. You don’t know how. You get out in Hamamatsu, and it’s three days later.
> Ring somebody up -> end ; hurt:15 ; xp+30`},
l_nun:{t:'Eight Hundred Camellias',leg:'Obama',place:'A cave behind a temple',bg:'house',b:`
# a @nun
Her father brought a fish home once that had a human face. None of the guests touched it. She was fifteen, and she was hungry. She’s been fifteen ever since, give or take, and that was eight hundred years ago.
Now she’s sitting in front of a cave in a nun’s habit, with soil under her fingernails. “I’ve planted a camellia for everybody I liked,” says the nun. “You can see where I’ve been in the whole country. Help me. My back’s eight hundred years old, even if it doesn’t look like it.”
> Dig => You dig. She tells you who it’s for. A ferryman. A dog. A woman who could whistle with two fingers. She remembers every single one. “That’s the work,” she says. “The rest’s only time.” -> p
> “Is there any of that fish left?” -> q
# q @nun
She looks at you for a long time. Then she takes out a little lacquered box, and there’s something in it, dry and pink, as big as a fingernail. “I’ve offered it to eleven people,” says the nun. “None of them wanted it any more after they’d helped me with the camellias.”
> Help with the camellias first => At the eleventh one you’ve understood it. You put the lid back on. She’s nodding. She isn’t even disappointed any more. -> p
> Take it => It tastes of salt, and of nothing. She’s shaking her head, but she lets you. It wasn’t enough for eight hundred years. But it was enough for something. “Plant something,” she says. “You’ll need it.” -> end ; body+3 ; keep:legnun ; keep:atefish ; log:In Obama you ate something that you shouldn’t have eaten.
# p @nun
The last one’s still a stick with two leaves on it. “And who’s this one for?” you ask.
“For you,” says the nun. “I always plant them while people can still see it.”
> Water it => It’s going to flower in February, when nothing else does. She’ll write to you. She writes very beautiful letters. -> end ; pts+3 ; energy+1 ; heal:50 ; keep:legnun ; log:In Obama there’s a camellia with your name on it.`},
l_snow:{t:'Don’t Tell Anybody',leg:'Nagano',place:'A hut above the snow line',bg:'house',b:`
# a @snow
The storm came in four minutes. You’ve found a hut, and a fire that somebody’s left there, and it’s just gone out. The door’s opening, and it isn’t the wind.
She’s quite white, and she’s leaning over you. Her breath’s like an open freezer. She’s done this often, you can see it. Then she stops. “You’re so young,” says the snow woman. She sounds annoyed.
“I’ll let you live,” she says. “But if you ever tell anybody about me, anybody at all, I’ll come back.”
> “I won’t tell anybody. I promise.” => A vow. You can feel it close, like a button on a collar. It’s warm again. In the morning there are footprints in front of the door that only lead away. -> end ; energy+2 ; pts+2 ; keep:legsnow ; log:In Nagano it snowed. That’s all.
> “Are you cold?” -> c
# c @snow
Nobody’s ever asked her that. She’s sitting down opposite the dead fire, with a lot of space in between. “Once I had ten children,” she says. “He promised me that he’d never tell it. And then he told it, one evening, by lamplight, because it was such a good story. He told it to *me*.”
> “What was he like?” => She tells you until it gets light. He was bad at cards and good at plaiting hair. At the end she’s put her hand on yours, just for a moment. There’s a white mark there, like a snowflake. It doesn’t go away, and in summer it’s nice and cool. -> end ; energy+2 ; control+1 ; keep:legsnow ; log:In Nagano it snowed. That’s all.`},
l_kiji:{t:'No Octopus',leg:'Naha',place:'A banyan tree on the beach',bg:'sea',b:`
# a @kiji
In the banyan tree somebody’s sitting, as big as a three-year-old and with hair as red as a traffic light. “You,” says the kijimunā. “Fishing. Now. I’ve got the boat and you’ve got the long arms.”
He’s the best fisherman on Okinawa. He only ever eats the left eye, and you can have the rest. There are two rules: no octopus. And you mustn’t, under any circumstances, break wind in the boat.
> Go fishing => You’ve never caught so much in your life. He’s walking about on the water and driving the fish towards you like chickens. At midnight something’s pulling on your line that’s got a lot of arms. -> o
> “What happens with an octopus?” => He’s turned as pale as somebody with red hair can. “We don’t say that word,” he says. -> o
# o @kiji
It’s an octopus. It’s looking at you over the edge of the boat. The kijimunā’s sitting on top of your head. You’ve never heard anybody scream so quietly.
> Put it back into the water, very gently => The octopus waves. That might’ve been a coincidence. “You’re my friend now,” says the kijimunā into your hair. “That’s for ever. I can’t do it any other way.” You eat grilled fish until the sun comes up. It’s all missing its left eye. -> end ; pts+2 ; body+1 ; heal:60 ; yen+6000 ; keep:legkiji ; log:On Okinawa you’ve got a friend with red hair. No octopus.
> Hold it up and shout “BOO” => He jumps out of the boat, over the reef, over the beach and into the tree. You hear him laughing and swearing at the same time. In the morning your shoes are full of fish heads. All of them have got a right eye. -> end ; pts+3 ; xp+60 ; keep:legkiji ; log:On Okinawa there’s somebody who’s angry with you, and who’ll never forget you.`},
l_amabie:{t:'Draw Me',leg:'Kumamoto',place:'A beach, just before dawn',bg:'sea',b:`
# a @amabie
It’s coming out of the sea, and it’s glowing. It’s got three legs, a beak, scales, and hair down to the ground. It’s standing in front of you as if it had come about a job.
“I’m Amabie,” it says. “I live in the sea. I’ve got something to tell you. But first draw me.”
> Draw it => You can’t draw. You’ve got a biro and a receipt. You’ve done the beak three times. -> d
> “Why?” => “Last time there was somebody here, it was 1846,” says Amabie. “He couldn’t draw either.” -> d
# d @amabie
It’s looking at your picture with its head on one side. “That’s a chicken,” it says. Then: “It’ll do.”
“Now listen,” says Amabie. “There’ll be six good harvests. And there’ll be an illness. Not this year, and not next year either. The year after that.” It taps on the receipt with one of its feet. “Show that to people then. All of them. It doesn’t make anybody well. But they’ll look at it, and they’ll laugh, and they’ll stay at home for one more evening.”
> Put the picture in your wallet => You keep it there for a long time. In two years’ time you’ll get it out again. -> end ; pts+2 ; control+1 ; keep:legamabie ; log:You’ve got a picture of a chicken in your wallet. You’re supposed to show it to people, in 2020.
> Hang it up in the village shop straight away => The shopkeeper puts it next to the till. By the evening there are four others hanging there, drawn by children. All of theirs are better. -> end ; pts+2 ; heal:30 ; ppl+12 ; keep:legamabie ; log:In a village shop in Kumamoto there are five pictures of somebody with three legs.`},
l_namahage:{t:'Any Lazy Children Here?',leg:'Oga',place:'A living room, with the door kicked in',bg:'house',b:`
# a @namahage
You’re only waiting for the bus. Mrs Satō’s pulled you inside, because of the cold, and there’s hotpot. Then the door flies open. There are three of them, in straw, with masks as big as washing-up bowls and with kitchen knives made of wood. “ANY LAZY CHILDREN HERE?” they roar. “ANY CRYBABIES?”
Mrs Satō’s grandson’s hanging round your neck. He’s four, and he’s screaming with all of his heart. He’s going to talk about it for a year.
Two of them have got trainers on. The third one hasn’t got any feet.
> “He’s been good. I’d put my hand in the fire for him.” => You’ve got to promise three things: that he brushes his teeth, that he eats his leeks, and that you’ll come back and check. The one without feet’s writing it down in a very old book. -> b
> “And what about YOU? Have you washed your hands?” => Two of them are laughing behind their masks. The third one isn’t. He looks at his hands for a long time. Then he goes outside and washes them in the snow. -> b
# b @namahage
They get a bowl of rice wine each, as is right and proper. Two of them take their masks off. It’s the postman and the postman’s brother. “Where’s the third one?” asks Mrs Satō.
“What third one?” asks the postman.
There’s a wisp of straw lying on the doormat. Whoever’s got one of those stays healthy for a year. Everybody knows that here.
> Give it to the boy => He takes it to nursery, and he sleeps with it, and he’s never eaten so many leeks in his life. -> end ; pts+3 ; energy+1 ; keep:legnama ; log:You stood up for somebody in Oga. He’s four, and he eats leeks now.
> Keep it -> end ; heal:100 ; body+2 ; keep:legnama ; log:You’ve got a wisp of straw from Oga in your pocket.`}
});
Object.assign(BD.WHO,{slit:{n:'The Woman in the Coat',d:'',art:1},kappa:{n:'The Kappa of Tōno',d:'',art:1},plates:{n:'Okiku',d:'',art:1},tanuki:{n:'The General',d:'',art:1},heike:{n:'The Heike',d:'',art:1},station:{n:'The Stationmaster',d:'',art:1},nun:{n:'The Nun of Obama',d:''},snow:{n:'Somebody White',d:''},kiji:{n:'The Kijimunā',d:''},amabie:{n:'Amabie',d:'',kj:'魚'},namahage:{n:'The Namahage',d:'',kj:'鬼'}});
/* up: these fights grow with you, because you can come at any time */
Object.assign(BD.FOES,{
slit:{n:'The Slit-Mouthed Woman',g:2,up:1,hp:190,at:19,art:'slit',plan:'qqtgqhc',bye:'The scissors clatter onto the road.',tech:{n:'Even Like This?',ans:'guard',d:'She asks a second time. There isn’t a right answer, only your arms in front of your face.',mul:1.9},say:{h:'The scissors, both hands.',q:'Snip. Snip.',t:'She’s taking the mask off.',g:'She’s pulled the mask up again.',c:'She’s running on the spot. She’s very, very fast.'}},
kappa:{n:'The Kappa of Tōno',g:3,up:1,hp:140,at:15,art:'kappa',plan:'hqgthqc',bye:'The water’s running out of his head.',tech:{n:'Into the Stream',ans:'strike',d:'He wants to pull you in. Push him over before he’s got hold of you.',mul:1.7,pin:1},say:{h:'He’s stamping, left, right, and now he’s coming.',q:'Slaps with a wet hand.',t:'He’s got you by your belt.',g:'He’s pulled himself into his shell.',c:'He’s straightening his bowl.'}},
plates:{n:'Nine Plates',g:2,up:1,hp:200,at:19,art:'plates',plan:'qhqtgqc',bye:'It breaks, very softly.',tech:{n:'The Pause After Nine',ans:'dodge',d:'After nine it screams. Don’t be standing by the well.',mul:2},say:{h:'The whole chain of the well, like a whip.',q:'Plates. They’re flying low.',t:'“Seven. Eight. Nine.”',g:'It’s pulled the lid over itself.',c:'It’s starting again at one.'}},
tanuki:{n:'Somebody as Big as a Van',g:2,up:1,hp:230,at:18,art:'tanuki',plan:'hcqhtgq',bye:'Pop. He’s only as big as a cushion now.',tech:{n:'Belly Drum',ans:'strike',d:'You can feel it in your teeth. Hit it before the third beat.',mul:1.8},say:{h:'He’s jumping. He’s actually jumping.',q:'Leaves. Each of them’s a fist.',t:'Boom. Boom.',g:'He’s a teapot. A very big teapot.',c:'He’s breathing in. He’s getting even bigger.'}},
heike:{n:'Armour With Nobody in It',g:1,up:2,hp:300,at:26,art:'heike',plan:'hqtghqc',bye:'The armour’s falling over, one piece after the other.',tech:{n:'The Capital Under the Waves',ans:'guard',d:'The sea’s coming up the steps. Hold on tight.',mul:1.9,drain:8},say:{h:'A sword that’s as long as you are.',q:'Arrows, out of the dark.',t:'You can hear the sea, and it’s much too close.',g:'They’re closing their ranks.',c:'Somebody’s blowing a shell.'}},
station:{n:'The Stationmaster',g:2,up:1,hp:210,at:20,art:'station',plan:'tqhgqhc',bye:'“Mind the gap,” he says.',tech:{n:'This Train Terminates Here',ans:'dodge',d:'It’s coming out of the tunnel without any lights on. Get off the rails.',mul:2},say:{h:'The signalling disc, edge on.',q:'The whistle. It’s as sharp as a knife.',t:'The rails are singing.',g:'The barrier’s down.',c:'He’s looking at his watch.'}}});
var X={slit:['twice','Both blades'],kappa:['half','He’s spilled half of it'],plates:['grow','One, two, three'],tanuki:['plate','It’s only a teapot'],heike:['eat','The tide’s bringing them back'],station:['learn','He knows the timetable']};
Object.keys(X).forEach(function(k){BD.FOES[k].rule={k:X[k][0],n:X[k][1],d:BD.RULE[X[k][0]]};});
Object.assign(BD.PET,{
slit:{m:'“Am I pretty?”',c:12,p:30,fx:{bleed:10},d:'They have to answer, and it’s always wrong.',at:'A legend, in Gifu'},
kappa:{m:'Sumo',c:10,p:22,fx:{pin:.8},d:'He pushes them out of the ring.',at:'A legend, in Tōno'},
plates:{m:'“Nine…”',c:13,p:20,fx:{mark:.9},d:'Everybody waits for ten. Your next blow comes first.',at:'A legend, in Himeji'},
tanuki:{m:'Belly drum',c:12,p:18,fx:{shield:45},d:'He makes himself as big as a van, and stands in front of you.',at:'A legend, in Tokushima'},
heike:{m:'They’re all there',c:17,p:30,fx:{ally:5,shield:25},d:'A hundred and fifty of them come up out of the floor, dripping.',at:'A legend, in Shimonoseki'},
station:{m:'This train terminates here',c:15,p:44,fx:{brk:1},d:'Out of a tunnel that wasn’t there a moment ago.',at:'A legend, somewhere after Hamamatsu'}});
BD.LEGENDS=Object.keys(BD.SCENES).filter(function(k){return BD.SCENES[k].leg;});
BD.legends=function(){var G=BD.G;return G.child?[]:BD.LEGENDS.filter(function(k){return !G.done[k];});};
BD.CHANGES.push(['legplates','There are ten plates in Himeji'],['heikestory','The lights off Shimonoseki are moving in a ring'],['hasumi','After fourteen years a mother got a message'],['legkiji','On Okinawa somebody with red hair thinks about you every day']);
})();
