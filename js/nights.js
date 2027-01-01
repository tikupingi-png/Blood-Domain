/* Blood Domain: what you find when you go out at night. Small stories, one evening long, each of them once in a life.
   night: the grade from which it can happen (1 = from the start). at: the town, [Tokyo, Kyoto]. When they run out, BD.patrol falls back on a plain fight. */
(function(){
var BD=window.BD;
BD.pack({
n_claw:{t:'Three Goes for 500 Yen',night:1,when:'!shibuyadone',fear:0,place:'An arcade, just before it shuts',at:['Ikebukuro','Umeda'],bg:'city',b:`
# a
In the claw machine at the back there’s a penguin nobody’s ever won. Tonight it’s knocking on the glass. Next to it a man in a suit’s been feeding in coins for two hours. “My daughter’s seen it,” he says. “It’s only that I’ve promised.”
> Reach in through the flap -> w / l ; fight:claw
> Give him your last three coins first => He gets it by its foot. It drops. He gets it by its foot. It drops. “It’s *always* like that,” he says, close to tears. Then the claw turns round, and looks at the two of you. -> w / l ; fight:claw ; yen-300
# w
All the prizes come out at once. He doesn’t want any of them, only the penguin. He puts it inside his jacket, so that it won’t get cold.
> Play one more round => You win a penguin as well. It doesn’t knock. -> end ; yen+2500 ; heal:10
# l
It’s picked you up by your collar, and it’s dropped you again, three times, just short of the exit. Apparently that’s the principle.
> Go home -> end ; hurt:6 ; yen+500`},
n_booth:{t:'Four in the Picture',night:1,when:'!shibuyadone',fear:0,place:'A photo booth under the railway line',at:['Kichijōji','Kyoto'],bg:'station',b:`
# a
Two girls in school uniform are holding a strip of photos under a lamp. “There were three of us,” says one. “There’s four of us in the picture,” says the other. Then they both look round, because there are only two of them.
The curtain of the booth’s shut. Under it you can see a pair of trainers.
> Get in, and smile -> w / l ; fight:booth
> Get in, and don’t smile ~ It wants a nice face from you -> w / l ; fight:booth ; goal:fast:4
# w
?goal| It only got as far as the first flash. You look awful in it.
?!goal| Four flashes. In the first one you look quite good.
The third girl falls out through the curtain, with hearts and cat’s ears drawn on her face. “How long have I been in there?” “Eleven minutes,” say the others, and then they won’t let go of her, all the way to the train.
> Keep the strip => There’s only you in it now, four times. In the last one you’re laughing. You don’t remember that. -> end ; yen+2500 ; pts+1
# l
It’s printed you out. You’re very flat, for a while, and you’ve got stars in your eyes.
> Peel yourself off the wall -> end ; hurt:6 ; yen+500`},
n_fridge:{t:'Whose Pudding Was It?',night:1,fear:1,place:'The kitchen of a shared house',at:['Nakano','Ōtsu'],bg:'house',b:`
# a
There are seven people living here, and one fridge, and they’ve stopped talking to each other. They only write notes. It started with a pudding. “PLEASE DON’T.” “WHO WAS THIS.” “I KNOW THAT IT WAS YOU, KENJI.” There are two hundred notes on the door by now, and the door’s breathing.
> Open the fridge -> w / l ; fight:fridge
> Call everybody into the kitchen first => Seven people in pyjamas. Nobody’s looking at anybody. “Who was it?” you ask. It takes four minutes. “Me,” says the smallest one. “I thought it was mine. And then it was too late to say so.” The fridge’s getting smaller. It doesn’t like that at all. -> w / l ; fight:fridge ; goal:fast:5 ; control+1
# w
?goal| They’re all standing there and watching. Somebody claps.
?!goal| There’s yoghurt on the ceiling. It’s from 2011.
Kenji’s sitting on the floor and reading the notes, one after another. “It really wasn’t me,” he says. “I know,” says the smallest one.
> Put a new note on the door => PUDDING ON SUNDAY. FOR EVERYBODY. They’ve kept it up, every week. -> end ; yen+2500 ; pts+1 ; log:Seven people in a shared house are talking to each other again. It was about a pudding.
# l
You wake up between the milk and the leeks. There’s a note on your forehead. THIS ISN’T MINE.
> Shut the door behind you -> end ; hurt:6 ; yen+500`},
n_cat:{t:'Something Behind the Machine',night:1,when:'!shibuyadone',fear:0,place:'A car park, four in the morning',at:['Setagaya','Fushimi'],bg:'city',b:`
# a
Something’s crying behind the drinks machine. It’s thin and high, and it’s been going on for hours. An old man’s standing there in his slippers with a torch. “I’ve rung everybody up,” he says. “Nobody believes me. My wife says that it’s a ghost.”
You feel for the cursed energy. There isn’t any.
> Lie down on your stomach => Two eyes. Four legs. It’s as big as a potato, and it’s very, very angry. -> c
> “It’s dangerous. Stand back, please.” => You put up a curtain, just to be on the safe side. You’re ready for anything. It’s a cat. -> c
# c
It takes an hour, a tin of tuna and most of your right sleeve. At the end it’s sitting in the old man’s slipper and behaves as if it had always lived there.
“What do I owe you?” he asks. “For the ghost?”
> “Nothing. It wasn’t one.” => “I’ll tell my wife that it was,” he says. “A big one.” -> end ; heal:25 ; control+1 ; keep:nightcat ; log:At four in the morning you saved somebody who was as big as a potato.
> “Three thousand. It was a big one.” => He pays up straight away, beaming. That’s worth it to him. You’ve got scratches up to your elbow. You’ve earned it. -> end ; yen+3000 ; keep:nightcat`},
n_lunch:{t:'He Doesn’t Need to Know',night:1,when:'!shibuyadone',fear:1,place:'The last train home',at:['Tachikawa','Uji'],bg:'station',b:`
# a
Opposite you a man’s fallen asleep, with his tie over his shoulder. On his back there’s something sitting, as big as a fridge, with its arms round his neck, and it’s holding a numbered ticket. He’s had backache for two years. He thinks that it’s his chair.
> Take it off him without waking him up ~ Control decides -> q / n ; test:control|7
> Pull it out through the window at the next stop -> w / l ; fight:number ; goal:fast:5
# q
One finger after another. It’s like taking a sleeping child off somebody. At the last one he sighs, and it goes out like a candle. The whole carriage has got lighter.
He gets off at his stop, and he stretches. You can hear it crack. Then he stands there on the platform, quite baffled, and starts hopping.
> Look away => You grin until the terminus. -> end ; xp+50 ; pts+2 ; control+1 ; log:You’ve taken something off a man’s back. He thinks that it was the new chair.
# n
Its eye opens. It lays a finger on its lips. Then it reaches for you.
> Out of the door with it -> w / l ; fight:number
# w
?goal| The doors were only open for nine seconds. That was enough for you.
?!goal| You’ve missed the last train because of it. So has it.
Through the window you can see him. He’s woken up, and he’s moving his shoulders as if he’d got a new pair.
> Walk home -> end ; xp+30 ; yen+3000 ; pts+1
# l
You ride as far as the depot. Now *you’ve* got backache.
> Ring up Dr Ieiri’s answering machine -> end ; hurt:8 ; xp+20`},
n_taxi:{t:'To the Cemetery, Please',night:2,when:'!shibuyadone',fear:1,place:'A taxi in the rain',at:['Shinjuku','Kyoto'],bg:'city',b:`
# a
The taxi driver won’t set off. “I’ll be honest with you,” he says. “Every time it rains there’s a woman. Soaking wet. Always to the cemetery. And when we get there there’s only a puddle. It’s been eleven years.” He’s holding the steering wheel with both hands. “She’s never paid. That’s not it. I only want to know if I’m doing it right.”
It’s raining. The rear door opens.
> Move over, and say good evening => She nods. Water’s running out of her sleeves. It’s as cold as a cellar. “Is it still far?” she asks. She sounds about forty. -> t
> Exorcise her -> x
# x
It wouldn’t be difficult. She’s hardly there. She only looks at you, and then at the driver in the mirror. “Has he been waiting for long?” she asks.
> Let your hand sink again => The driver breathes out. You hadn’t noticed that he’d been holding his breath. -> t
> Do it => It’s done in a second. The seat’s dry. The driver goes on looking in the mirror for a while. “Right,” he says. He doesn’t put the meter on. He doesn’t say another word, all the way. -> end ; xp+40 ; yen+5000 ; control-1
# t
“My daughter’s there,” she says. “I was late.” You look at the back of the driver’s head. He’s turned the radio off.
> “What was she called?” => She tells you. It’s a long journey, and it’s about swimming lessons, and a front tooth, and a red bicycle. When you get there the gate’s open, and there’s a girl standing under the lamp with a red umbrella. She’s got a gap in her teeth. “You’re LATE,” she calls. -> g
# g
In the back there’s no puddle this time. There’s a ten-yen piece from 1974, and it’s quite warm.
> Give it to the driver => He’s drilled a hole in it, and hung it up on his mirror. When it rains now he drives a bit more slowly, just in case. -> end ; yen+4000 ; energy+1 ; pts+2 ; keep:nighttaxi ; log:You went to the cemetery in a taxi, with somebody who was late.`},
n_moth:{t:'The Last Streetlight',night:2,fear:1,place:'A road between two rice fields',at:['Hachiōji','Kameoka'],bg:'yard',b:`
# a
There are forty streetlights on this road, and thirty-nine of them are out. Under the last one somebody’s put a folding chair, and there’s a girl of about nineteen in a reflective jacket sitting on it. She’s from the electricity company. “I change the bulbs,” she says, “and it eats them.”
Above you something’s beating its wings, and the light’s flickering.
> “Switch it off.” => “Then we can’t see anything.” “Neither can it.” She looks at you, and then she pulls the plug. -> w / l ; fight:moth ; goal:clean:50
> Climb up the lamp post -> w / l ; fight:moth
# w
?goal| In the dark it was only a moth. It was looking for the lamp, and so it flew straight into you.
?!goal| You’ve got dust all over you, and it’s glowing.
Then they all come on, one after another, right down to the village, forty of them. Somewhere a dog starts barking. Somebody opens a window.
> Count along with her => “Thirty-eight, thirty-nine, FORTY!” She’s jumping up and down in her steel-toed boots. -> end ; yen+5000 ; pts+1 ; log:Forty streetlights are working again between two rice fields.
# l
You’re lying in the rice field. She’s shining a torch in your face. “I’ve got more bulbs,” she says. “Don’t worry.”
> Hand her one -> end ; hurt:8 ; yen+1000`},
n_exam:{t:'Question Fourteen',night:2,when:'!shibuyadone',fear:2,place:'A cram school at midnight',at:['Nishi-Tōkyō','Hikone'],bg:'school',b:`
# a
Everybody’s gone home, apart from one. He’s seventeen, he’s got a headband on with CERTAIN VICTORY on it, and he’s been stuck on question fourteen since nine o’clock. He hasn’t noticed that the sheet’s been growing. It’s hanging down over the edge of the table. It’s got hold of his ankle.
“Just a minute,” he says without looking up. “I’ve nearly got it.”
> Keep it off him until he’s got it ~ He’d never forgive you otherwise -> w / l ; fight:form ; goal:hold:6
> Tear up the sheet -> w / l ; fight:form
# w
?goal| “ROOT SEVEN!” he shouts, and throws his arms up in the air. He hasn’t noticed any of it. He’s only wondering why the blackboard’s lying on the floor.
?!goal| He’s looking at the scraps. “I’d nearly got it,” he says. Then he lays his head down on the table, and he’s asleep before you’ve picked up the last one.
His father’s waiting outside in the car. He’s been waiting every evening, since April. He’s got a flask with him.
> Bring the boy down => “Did he do it?” asks the father. “Yes,” you say. It’s true, either way. -> end ; yen+4500 ; pts+1 ; control+1
# l
“WRITTEN WARNING,” it says on the sheet that’s lying on your face. Next to you the boy’s still writing. He’s on question fifteen.
> Put his jacket round his shoulders -> end ; hurt:10 ; yen+1200`},
n_bath:{t:'Closing Time',night:3,when:'!shibuyadone',fear:2,place:'A public bath from 1955',at:['Adachi','Sakai'],bg:'house',b:`
# a
Tomorrow they’re pulling it down. There’s only one customer left, eighty-eight years old, with a towel on his head. “I’ve been coming here every evening since it opened,” he says out of the steam. “My wife was always in the other half. We used to shout over the wall when we were ready.”
On the other side of the wall the water’s going round and round, and there shouldn’t be anybody in there.
> Go round and have a look -> w / l ; fight:wash
> Let him shout first => “READY, FUMI?” he calls. It’s quiet over there. Even the water’s stopped. Then somebody knocks on the tiles, twice. His face’s wet, but it was anyway. What’s coming over the wall after that isn’t Fumi. -> w / l ; fight:wash ; goal:clean:40
# w
?goal| He hasn’t noticed anything. You’ve told him that it was the boiler.
?!goal| Mount Fuji’s got a crack in it, right across the wall. They’ll be pulling it down tomorrow anyway.
He gets dressed slowly. At the counter he puts down the money for two.
> Walk him home => He walks on the outside, next to the road. He’s always done that. -> end ; yen+7000 ; heal:40 ; pts+1 ; keep:nightbath ; log:On the last evening in a public bath somebody shouted over the wall, and somebody knocked.
# l
You’ve never been so clean.
> Dry yourself off -> end ; hurt:10 ; yen+2000`},
n_song:{t:'One Song Left',night:3,when:'!shibuyadone',fear:2,place:'Room eight, until five in the morning',at:['Shinjuku','Umeda'],bg:'city',b:`
# a
He’s booked the small room for one person, and two glasses. Every year, on the third, he sings her song. He can’t sing. He never could. That’s why she married him, she always said, it made her laugh so much.
Something’s sitting in the loudspeaker, and it’s learned the song by now.
> Hold it back until he’s finished ~ There are only three verses -> w / l ; fight:song ; goal:hold:6
> Pull out the plug -> w / l ; fight:song
# w
?goal| He hits the last note. He misses it, more like, by quite a lot. SCORE: 31, it says on the screen. He’s laughing. “Thirty-one,” he says to the other glass. “That’s a record.”
?!goal| It’s quiet. He’s standing there with the microphone, in the middle of verse two. “Never mind,” he says. “She knew how it goes on.”
> Sing the last one with him => 24 points. It’s the worst that they’ve ever had in the whole building. They’ve framed it. -> end ; yen+6500 ; heal:20 ; energy+1 ; log:24 points for a duet. They’ve framed it.
# l
It’s got your voice. You get it back in the morning, and it’s hoarse.
> Nod -> end ; hurt:10 ; yen+2000`},
n_er:{t:'Cubicle Four',night:3,fear:3,place:'An emergency room',at:['Edogawa','Nara'],bg:'house',b:`
# a
“I haven’t got time for you,” says the nurse. “If you can walk, you can wait.” She’s been on duty for nineteen hours. Behind her the lights are going out, one cubicle after another, and she’s pushing a new lamp into each of them. “It does that every night,” she says. “I can’t see it. But it can’t stand it when I’m quicker.”
In cubicle four there’s a boy with a broken arm, and he can see it. He’s looking straight past you.
> “Shut your eyes. Count to a hundred.” ~ He mustn’t be frightened: nothing may go wrong -> w / l ; fight:warder ; goal:clean:50
> Straight in -> w / l ; fight:warder
# w
?goal| “Ninety-eight, ninety-nine, a hundred.” He opens his eyes. There’s only you. “Was there anything?” you ask. “No,” he says. He sounds almost disappointed.
?!goal| He’d opened his eyes at thirty. “That,” he says, “was the best thing that I’ve ever seen.”
The nurse’s putting the last lamp back. It stays on. She looks at it for a bit, and then she sits down, right there on the floor, for the first time in nineteen hours.
> Bring her a coffee => “You’re bleeding,” she says. She does your bandage sitting down. -> end ; yen+8500 ; heal:50 ; pts+1
# l
You’re in cubicle five. “I *said* you’d have to wait,” says the nurse.
> Wait -> end ; hurt:12 ; heal:20 ; yen+2000`},
n_rival:{t:'Two for the Same Lift',night:3,when:'!shibuyadone',fear:2,place:'An office tower, ground floor',at:['Yokohama','Kōbe'],bg:'city',b:`
# a
Somebody’s already standing in front of the lift, in a good coat, with a face like three days of rain. “This one’s mine,” he says. “It’s my job. I’ve got a piece of paper.” You’ve got a piece of paper, too. It’s got the same stamp on it.
Inside the lift something’s laughing.
> “Rock, paper, scissors.” => He takes it terribly seriously. He’s rolled up his sleeves. Paper. Paper. Scissors. Scissors. After nine rounds the lift opens by itself, because it’s got bored. -> t
> “Together. Halves.” => “I don’t do halves,” he says. The lift opens. He’s looking at what’s in it. “All right,” he says. “Halves.” -> t
# t
It’s a curse with a very small sense of humour, and with room for eight people. “After you,” he says. “No, after *you*.” The doors are already shutting.
> Get in -> w / l ; fight:lift ; goal:fast:6
# w
?goal| “Not bad,” he says. It sounds as if it had hurt him.
?!goal| “I’d have been quicker,” he says. He’s got a footprint on his coat, and it isn’t yours.
You divide up the money on the stairs, down to the last yen. There’s one left over.
> “Rock, paper, scissors.” => He wins. He’ll tell people about it for years. -> end ; yen+6000 ; xp+40 ; pts+1 ; log:In an office tower you lost one yen to a man in a good coat.
# l
He’s got you out by your collar. He doesn’t say anything. He only leaves you his card. ALSO AVAILABLE ON SUNDAYS.
> Keep it -> end ; hurt:10 ; yen+2500`},
n_ninth:{t:'A Light on the Ninth Floor',night:1,when:'shibuyadone',fear:2,place:'An evacuated block of flats',at:['Nakano','Umeda'],bg:'ruin',b:`
# a
The whole district’s been cleared. There’s one light, on the ninth floor, and there isn’t any electricity. She’s sixty, she’s got a camping lamp, and there are fourteen cats in the flat. Two of them are hers.
“They told us to leave our animals behind,” she says. “So I made a list. Who’s got a key under the mat.” She’s been to thirty flats. On foot. “I’ve only got four more.”
Something’s walking about on the stairs, and it’s using people’s doorbells.
> Go and get the other four with her -> w / l ; fight:locker ; goal:hold:5
> “I’ll go. Give me the list.” -> w / l ; fight:locker
# w
?goal| She’d got the last one by the time that you’d finished. It’s a tortoise. “It was on the list,” she says.
?!goal| Three cats and a tortoise. The tortoise bit you.
At six you carry fourteen baskets down nine floors, and then the rest. At the checkpoint the soldier looks at all of it. “No animals,” he says. Then he looks at her, and lifts up the barrier.
> Carry the tortoise => She’s put up a list at the shelter, with photos. By the end of the week they’ve all been fetched. Nearly all of them. She’s got five cats now. -> end ; yen+4000 ; ppl+1 ; heal:20 ; pts+2 ; keep:nightcats ; log:You carried a tortoise down from the ninth floor.
# l
She’s bandaged you up with a tea towel. There’s a cat lying on your chest. “You stay there,” she says. “I’ve only got four more.”
> Hold the lamp for her -> end ; hurt:10 ; yen+1000`},
n_wall:{t:'Has Anybody Seen Him?',night:1,when:'shibuyadone',fear:1,place:'A wall by the station, full of pictures',at:['Kichijōji','Ōtsu'],bg:'station',b:`
# a
There are thousands of them. WAS WEARING A BLUE COAT. LIKES TRAINS. PLEASE RING, EVEN AT NIGHT. A man’s standing there with a roll of tape, and he’s putting his up over and over again, because the wind keeps taking it off.
In front of the wall something’s sitting, quite small, and it’s tearing off the bottom strips with the telephone numbers, and eating them.
> Get rid of it -> w / l ; fight:lost
> Hold the corner for him first => He tapes all the way round. “He’s always late,” he says. “He’ll be late this time, too.” You nod. You don’t know whether that’s right. It’s what you do. -> w / l ; fight:lost ; goal:fast:4
# w
?goal| It had only got as far as the seven.
?!goal| It coughs up paper, very small bits of it. You spend two hours putting telephone numbers back together.
> Look along the wall => One of them you know. You were there. You could ring up. -> k
# k
WAS WEARING A GREEN SCARF. You saw a green scarf, on the thirty-first of October, going up some stairs. Upwards. Towards the outside.
> Ring up, even though it’s night => It’s picked up before it’s rung. You tell them about the stairs. It isn’t much. “Upwards?” asks a woman. “Are you sure? *Upwards?*” She asks you three times. In December there’s a strip of paper over the picture. FOUND. -> end ; ppl+1 ; pts+2 ; control+1 ; keep:nightscarf ; log:You rang somebody up about a green scarf. It had been going upwards.
> Don’t. You aren’t sure => You write down the number. You’re still carrying it round with you. -> end ; yen+3000 ; pts+1
# l
It’s eaten your telephone number. You never quite find out who can’t reach you now.
> Help him with the tape, anyway -> end ; hurt:8 ; yen+800`}
});
Object.assign(BD.FOES,{
claw:{n:'Three Goes for 500',g:4,hp:64,at:10,art:'claw',plan:'hqcthg',bye:'The music’s stopped.',tech:{n:'Nearly',ans:'dodge',d:'It wants to lift you up, and then drop you. It always drops you.',mul:1.9},say:{h:'The claw’s coming down, quite slowly, and it’s very big.',q:'Plastic eggs. A whole salvo of them.',t:'It’s lining itself up above you. Left a bit. Left a bit.',g:'It’s let down the glass.',c:'It’s playing its tune, and it’s getting faster.'}},
booth:{n:'Say Cheese',g:4,hp:62,at:10,art:'booth',plan:'tqhqg',bye:'It prints one last strip. It’s black.',tech:{n:'Three, Two, One',ans:'guard',d:'The flash. Put your arms up in front of your eyes.',mul:1.8},say:{h:'The stool comes flying out, spinning.',q:'Flash. Flash.',t:'“Three!” says a cheerful voice. “Two!”',g:'It’s pulled the curtain shut.',c:'It’s changing the paper. It’s humming.'}},
fridge:{n:'Shared Shelf',g:4,hp:76,at:11,art:'fridge',plan:'qhgtqc',bye:'It hums, quite normally.',tech:{n:'To Whom It May Concern',ans:'strike',d:'It’s writing you a note. Don’t let it finish.',mul:1.9},say:{h:'The door. With everything that’s in it.',q:'Leftovers. They’re alive.',t:'“IT HAS COME TO MY ATTENTION…”',g:'It’s shut, and somebody’s put a lock on it.',c:'It’s set itself to minus eighteen.'}},
moth:{n:'What the Lamp Brings',g:3,hp:116,at:15,art:'moth',plan:'qqhtgc',bye:'It folds its wings, and it’s dust.',tech:{n:'Lights Out',ans:'dodge',d:'It puts out the light and comes from above. Don’t stay where you are.',mul:2},say:{h:'It folds up its wings and lets itself fall.',q:'Dust in your eyes, and then the edge of a wing.',t:'The light’s going out.',g:'It’s wrapped itself up in its own wings.',c:'It’s sucking up the light. Its belly’s glowing.'}}});
var X={claw:['half','Last go'],booth:['twice','Flash, and flash again'],fridge:['grow','Past its best'],moth:['twice','Left wing, right wing']};
Object.keys(X).forEach(function(k){BD.FOES[k].rule={k:X[k][0],n:X[k][1],d:BD.RULE[X[k][0]]};});
Object.assign(BD.PET,{
claw:{m:'Nearly',c:6,p:10,fx:{pin:.5},d:'It picks them up. And it drops them.',at:'An arcade, at night'},
booth:{m:'Flash',c:6,p:8,fx:{dodge:.7},d:'They see nothing but stars for a round.',at:'A photo booth, at night'},
fridge:{m:'Note on the door',c:7,p:9,fx:{lock:3},d:'They’ve got to read it to the end. No technique in the meantime.',at:'A shared house, at night'},
moth:{m:'Into the light',c:9,p:18,fx:{mark:.5},d:'The dust on them glows. You can’t miss them.',at:'The last streetlight, at night'}});
/* what's out there tonight: a story, as long as there are any left for your grade, otherwise only something to fight */
var plain=BD.patrol;
BD.nights=function(){var G=BD.G;return Object.keys(BD.SCENES).filter(function(k){var x=BD.SCENES[k];return x.night&&!G.done[k]&&x.night<=G.grade+1&&BD.is(x.when);});};
BD.patrol=function(){var G=BD.G,L=BD.nights(),p=plain(),id=L.length?L[(G.week*5+G.act*3)%L.length]:null,s;if(!id)return p;s=BD.SCENES[id];return {id:id,place:s.place,fear:s.fear,foe:p.foe,pay:0};};
BD.CHANGES.push(['nightcat','An old man’s got a cat that used to live behind a drinks machine'],['nighttaxi','There’s a taxi with a ten-yen piece on its mirror, and it drives a bit more slowly in the rain'],['nightcats','There are fourteen cats and a tortoise that weren’t left behind'],['nightscarf','Somebody with a green scarf’s been found']);
})();
