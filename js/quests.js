/* Blood Domain: quests that only you get, because of what you can do, what you did as a child, what you carry, or whom you've lost.
   own:1, why: why it's you they're asking, from: the earliest week, when: what has to be true. In the fight there's a task of its own: goal:fast:6 (win within 6 rounds), goal:hold:6 (not before round 6), goal:clean:60 (60 % health left),
   goal:notech (no technique), goal:read (read it first). "goal" is true afterwards if you managed it. */
(function(){
var BD=window.BD;
Object.assign(BD.WHO,{kota2:{n:'Kōta',d:''},piano:{n:'The big boy from the underpass',d:''},chess:{n:'Mr Hatano',d:''}});
BD.GOALS={fast:['Win within # rounds',function(f,n){return f.n<=n;}],hold:['Keep it busy until round #',function(f,n){return f.n>=n;}],clean:['Finish with at least #% of your health',function(f,n){return f.p.hp>=f.p.max*n/100;}],notech:['Don’t use your technique',function(f){return !f.tq;}],read:['Read it before you beat it',function(f){return f.read>0;}]};
BD.goal=function(f){var m=/^(\w+)(?::(\d+))?$/.exec(f.o.goal||''),g=m&&BD.GOALS[m[1]];return g?{k:m[1],t:g[0].replace('#',m[2]),ok:!!g[1](f,+m[2])}:null;};
/* what's waiting for you, and nobody else */
BD.mine=function(){var G=BD.G;return Object.keys(BD.SCENES).filter(function(s){var x=BD.SCENES[s];return x.own&&!G.done[s]&&x.from<=G.week&&BD.is(x.when);}).sort(function(a,b){return BD.SCENES[a].from-BD.SCENES[b].from;}).slice(0,2);};
BD.pack({
/* ---- one for every technique ---- */
q_limitless:{t:'The Smallest Distance',own:1,from:5,when:'tech:limitless',why:'Nobody else can hold something without touching it',fear:2,place:'Under a kindergarten',bg:'school',b:`
# a
They were digging a hole for a sandpit, and found a bomb from 1945. It’s as long as a bath. On top of it there’s a curse sitting, and it’s counting.
“The army can’t get near it,” says the man in the helmet. “It counts faster when somebody touches anything.” He looks at your hands. “I’ve been told you don’t have to.”
> Put the distance between the bomb and the world, and climb in after it -> w / l ; fight:number ; goal:clean:60
# w
It’s stopped counting. You’re sitting in a hole with a bath full of explosive, and there’s a finger’s breadth of endlessness round it.
?goal| You’ve hardly got a scratch, and so the distance hasn’t moved. They can carry it out like a tray of eggs.
?!goal| You’re shaking, and the distance is shaking with you. They need four hours for eleven metres, and you can’t scratch your nose.
> ?goal| “Could you leave the hole?” ask the children => It turns into the deepest sandpit in the prefecture. They’ve put up a sign with your name on it, spelt wrongly. -> end ; yen+7000 ; control+2 ; log:You carried a bomb out from under a kindergarten without touching it.
> ?!goal| Hold on until it’s out => Afterwards somebody has to straighten your fingers for you, one by one. -> end ; yen+5000 ; control+1 ; log:You held a bomb for four hours without touching it.
# l
You wake up on the grass. It’s still counting, more slowly. They’ve moved the kindergarten instead. It’s at the swimming pool now, and the children think that’s a great improvement.
> “Sorry.” -> end ; yen+500`},
q_shadows:{t:'The Girl Without One',own:1,from:5,when:'tech:shadows',why:'Somebody’s lost a shadow, and you’ve got a lot of them',fear:1,place:'A hospital garden',bg:'house',b:`
# a
Ward six. There’s a girl standing in the evening sun, she’s called Nao, and behind her there’s nothing on the ground. It was still there on Monday, she says. Since Tuesday she’s been getting colder.
Your dogs are sniffing at the spot. The black one growls at a row of lockers by the wall. One of the doors is a bit too dark.
“It’s gone when the sun’s gone,” says Nao. She’s thought about it. “Then there isn’t any shadow for it to hold on to.”
> Open the door, before the sun goes down -> w / l ; fight:locker ; goal:fast:6
# w
It’s full of shadows in there. They’re hanging side by side like coats: a man’s, a dog’s, one with a hat.
?goal| The sun’s still on the wall. Nao’s slips out from between the others and runs to her, and for a moment she’s got two heads.
?!goal| The sun’s gone. There’s a small one left at the back, and it doesn’t know any more whom it belongs to.
> ?goal| Let all the others go as well => They go off over the lawn in every direction. Somewhere in the town eleven people are warm all of a sudden. -> end ; control+2 ; pts+1 ; yen+4000 ; log:You gave eleven people their shadows back.
> ?!goal| “It can stay with me until it remembers.” => It stays for nine days and sleeps between the dogs. On the tenth it’s gone. In the evening the hospital rings up. -> end ; energy+1 ; yen+3500 ; log:A lost shadow lived with you for nine days.
# l
It’s dark in there. When you come to, both dogs are lying on top of you, and Nao’s given you her blanket, although she’s the one who’s cold.
> Come back tomorrow, with your teacher -> end ; yen+500`},
q_projection:{t:'Frame Nine',own:1,from:5,when:'tech:projection',why:'You’re the only one who sees the pictures in between',fear:2,place:'A crossing with a camera',bg:'city',b:`
# a
A policeman’s showing you a film. A man’s walking over a crossing. In the next second he isn’t there. “We’ve looked at it two hundred times,” he says.
You only look once. There are twenty-four pictures in a second, and here there are twenty-three. Somebody’s taken out the ninth.
And somebody’s living in it.
> Step into the gap -> w / l ; fight:green ; goal:fast:5
# w
It’s quiet in the ninth picture. All the cars are standing still. There are five people in here with briefcases and shopping bags, and they’re in the middle of a step.
?goal| You’ve been quick. For them it hasn’t been longer than a blink.
?!goal| It took you too long. One of them’s blinked, and he’s understood where he is.
> ?goal| Push all five of them on by one picture => Five people arrive on the other side. One of them’s three years late for an appointment. He apologises to it. -> end ; control+2 ; yen+6000 ; ppl+5 ; log:You fetched five people out of a twenty-fourth of a second.
> ?!goal| Push them on, and stay with the one who knows => He’s called Okabe. He rings you up in the evenings sometimes and asks what time it is. You always tell him exactly. -> end ; control+1 ; energy+1 ; yen+5000 ; ppl+5 ; log:You fetched five people out of a twenty-fourth of a second. One of them still rings you up.
# l
It throws you out into picture ten. That’s the one with the bus.
> Lie there for a bit -> end ; yen+500`},
q_blood:{t:'Group O, Urgent',own:1,from:5,when:'tech:blood',why:'The bags only listen to you',fear:2,place:'A hospital’s blood bank',bg:'house',b:`
# a
“They’re moving,” says the night nurse. Behind the glass there are three hundred bags of blood in a refrigerator. They’re all leaning to the same side. They’re leaning towards you.
“There are two people lying upstairs who need some of that by midnight. And whoever’s in there gets bigger when somebody bleeds.”
> Go in, and don’t bleed -> w / l ; fight:cold ; goal:clean:65
# w
The bags are hanging straight again. You could say one word to them, and they’d all stand to attention.
?goal| There’s not a drop of yours on the floor. The nurse counts up. They’re all there.
?!goal| You did bleed. It took forty bags with it when it burst. The nurse counts up, and then she counts again.
> ?goal| Carry them up, in the right order => They’re humming quietly in the crate. Two people are going to wake up tomorrow and ask for breakfast. -> end ; energy+2 ; yen+6000 ; log:You guarded three hundred bags of blood, and didn’t add to them.
> ?!goal| Roll up your sleeve => “That’s too much,” says the nurse at some point. “I know how much I’ve got,” you say. You really do. To the drop. -> end ; body+1 ; energy+1 ; hurt:25 ; yen+5000 ; log:There’s some of your blood in two people you’ve never seen.
# l
It’s drunk from you. Now it knows what you taste of. The nurse dragged you out by your feet, and locked up.
> Drink orange juice -> end ; yen+500`},
q_speech:{t:'Somebody Who Can’t Hear You',own:1,from:5,when:'tech:speech',why:'It’s about not saying a word',fear:1,place:'A school concert',bg:'school',b:`
# a
Two hundred people are sitting in a gymnasium, and every one of them would do what you say. That’s the difficulty. Behind the curtain there’s something standing and singing along, and each time it sings along, a child forgets its part.
Next to you there’s a girl of about nine with two hearing aids. She’s switched them off. She’s the only one who hasn’t forgotten anything. She looks at your collar, and then at you, and she writes on her programme: YOU CAN’T SAY ANYTHING EITHER?
> Nod. Go behind the curtain -> w / l ; fight:number ; goal:notech
# w
It’s sitting on the floor with its mouth full of other people’s songs.
?goal| You haven’t said one word. In the hall nobody’s noticed anything, except for a girl who’s seen your shadow on the curtain.
?!goal| You did say something, only one word, and quietly. In the hall two hundred people stopped, all at once. One of the mothers fell off her chair.
> ?goal| Sit down next to her again => She’s teaching you sign language, from her programme. By the interval you can say “hungry”, “idiot” and “friend”. It costs your throat nothing. You’d never thought of that. -> end ; control+2 ; pts+1 ; yen+3000 ; log:A girl taught you to talk without your voice. It’s the best trick you know.
> ?!goal| Write an apology on a programme => She reads it through to everybody in signs. Nobody understands it. She looks very pleased. -> end ; control+1 ; yen+3000 ; log:You apologised to a whole gymnasium in writing.
# l
You’ve forgotten what you wanted to say. For you that’s quite a serious injury.
> Write it down next time -> end ; yen+500`},
q_straw:{t:'Two Hundred and Six Nails',own:1,from:5,when:'tech:straw',why:'Somebody’s been using dolls, and doing it badly',fear:2,place:'A shrine in the woods',bg:'mountain',b:`
# a
There’s a very old cedar behind the shrine, and it’s full of straw dolls. They’ve all been nailed on at night, by people who hate somebody. Two hundred and six. There’s a name on every one of them.
Most of the nails are crooked. People who hate are bad at hammering.
Something’s formed behind the tree out of all that, and it’s collecting debts.
> Read a few of the names first, and then it -> w / l ; fight:rent ; goal:read
> Just hit it -> w / l ; fight:rent ; goal:read
# w
It’s falling apart into slips of paper.
?goal| You’d looked at it properly. That’s why you’ve noticed the doll right at the bottom, at the height of a child. It says DADDY on it, and the nail’s only been pushed in.
?!goal| Right at the bottom there was one at the height of a child. You only see it now. It’s burnt along with the others, and you’ll never know what was on it.
> ?goal| Look for the child => He’s seven, and he lives two streets away. You don’t say much. You show him how you pull out a nail without breaking anything. Then you ring somebody up who’s allowed to knock on doors like that one. -> end ; control+1 ; body+1 ; pts+1 ; yen+5000 ; log:You pulled two hundred and six nails out of a tree, and one out of a boy.
> Pull out all of the nails => It takes until the morning. You’ve kept them. They’re good nails, they’ve only been used for the wrong thing. -> end ; body+2 ; yen+4000 ; log:You pulled two hundred and six nails out of a tree.
# l
Now there’s a two hundred and seventh doll. It’s very well made. It looks like you.
> Take it with you, carefully -> end ; yen+500`},
q_spirit:{t:'Somebody for Chess',own:1,from:5,when:'tech:spirit',why:'He wants you to take it with you, not to kill it',fear:1,place:'Flat 11, third floor',bg:'house',b:`
# a @chess
Mr Hatano’s eighty-three. He’s got two cups on the table and a chess board, and opposite him there’s a curse sitting. It’s got a cardigan on.
“I made it myself, I think,” he says. “After my wife. I didn’t do it on purpose. It plays quite well.” He coughs for a long time. “I’ve got until the autumn. And then it’ll be on its own, and it’ll get *bad*. People say that you’ve got room.”
The curse has stood up. It’s understood. It doesn’t want to.
> “You’ve got to be beaten first. I’m sorry. Those are the rules.” -> w / l ; fight:guest ; goal:clean:50
> “Keep it until the autumn. I’ll come back.” -> wait
# wait @chess
He thinks about that for as long as about a difficult move. “That’s a good answer,” he says. He sets up the pieces. “Do you play?” You lose four times, twice against him, and twice against it.
> Come on Thursdays from now on -> autumn ; energy+1
# autumn @chess
In October he opens the door, and he’s put its cardigan in a bag. “It’s time,” says Mr Hatano.
It gets up by itself. It pushes the table to the wall, so that nothing gets broken, and it bows. It knows the rules. It wants you to do it properly.
> Bow, too -> w / l ; fight:guest ; goal:clean:50 ; log:You lost at chess every Thursday until October.
# w @chess
It’s lying on the carpet with a white pawn in its hand.
?goal| “You were careful,” says Mr Hatano. He noticed. You hadn’t hit it once more than you had to.
?!goal| There’s a leg off the table, and a dent in the wall. You hold up the board while he looks for the white king.
> Hold out your hand to it => It looks round at him. He nods. “Off you go,” he says. “They’ll have somebody who can play.” -> end ; pet:guest ; yen+2000 ; energy+1 ; log:You took Mr Hatano’s chess partner with you.
# l @chess
“It’s only frightened,” says Mr Hatano, and he puts a cushion under your head. It’s gone back to its chair. It’s ashamed of itself.
> “I’ll come again.” -> end ; hurt:5`},
q_boogie:{t:'The Lady in the Box',own:1,from:5,when:'tech:boogie',why:'A trick’s gone wrong, and it’s your kind of trick',fear:1,place:'A small theatre',bg:'shop',b:`
# a
The Great Momoi’s been sawing the same lady in half for thirty years. Yesterday he opened the box, and somebody else was in there.
“I clap,” he says, “and she’s on the other side of the stage. It’s only a trapdoor. I swear that it’s only a trapdoor.” He’s still got his make-up on. He’s been sitting in front of the box all night, and talking to it. Her name’s Yoshie. She’s his sister.
> Lie down in the box. Clap -> w / l ; fight:locker ; goal:fast:6
# w
On the other side it’s just as small and just as dark, and there’s a lady of sixty lying there in sequins. “You took your time,” says Yoshie.
?goal| There’s still air. You clap, and something surprised is lying in the trapdoor, and you’re both on the stage.
?!goal| There isn’t much air left. You’ve got one clap, and you don’t know for how many people.
> ?goal| Take a bow => There are only the cleaners there. They stand up for it. The Great Momoi can’t clap. He’s got both hands over his face. -> end ; control+2 ; yen+5000 ; log:You swapped places with a lady in a box. The cleaners gave you a standing ovation.
> ?!goal| Send her first => It takes eleven minutes until he’s found the trick in the lid. You’ve thought about a lot of things in there. You’ve got a new rule: always look for the trick in the lid. -> end ; body+1 ; control+1 ; yen+5000 ; log:You sent a lady out of a box, and waited in it for eleven minutes.
# l
You clap, and you’re lying in the orchestra pit, in a kettledrum.
> Climb out of the kettledrum -> end ; yen+500`},
q_ratio:{t:'Eleven Metres of Wall',own:1,from:5,when:'tech:ratio',why:'It’s got to be hit in exactly one place',fear:2,place:'An old cinema, before it’s pulled down',bg:'ruin',b:`
# a
The wall’s eleven metres high, and it’s got to come down today. It’s got to come down to the left, because there are people living on the right. The firm had it worked out by a computer. Then the computer began to cry.
“There’s something in the lift shaft,” says the foreman. “It leans against it whenever we measure.”
You look at the wall. Seven parts, three parts. The line’s there. But it’s moving.
> Go into the shaft -> w / l ; fight:locker ; goal:clean:60
# w
It’s stopped leaning. The line’s holding still.
?goal| Your hand’s steady. You’ve only got one blow, and you know exactly where it belongs.
?!goal| Your hand’s shaking, and you’ve only got one blow. You count again. And again.
> ?goal| There => It makes the sound of somebody putting down a very heavy book. Eleven metres, to the left. On the right a woman’s watering her geraniums, and she hasn’t even looked up. -> end ; control+2 ; yen+7000 ; log:You laid an eleven-metre wall down to the left with one blow.
> ?!goal| “Get them out of the house on the right. Just in case.” => It falls to the left. Forty people are standing in the street in their slippers and grumbling at you. You’ve never liked being grumbled at so much. -> end ; control+1 ; energy+1 ; yen+5000 ; ppl+40 ; log:The wall fell to the left. You’d cleared the house on the right all the same.
# l
You’ve been sitting in the cellar for two hours with half a cinema above you. You divide up your sandwich. Seven to three.
> Wait for the foreman -> end ; yen+500`},
q_iron:{t:'The Bell That Went to the War',own:1,from:5,when:'tech:iron',why:'They need somebody who sounds right',fear:2,place:'A temple without a bell',bg:'mountain',b:`
# a
In 1943 they fetched the temple’s bell and turned it into shells. Since then there’s been an empty beam. And every evening at six something comes up the steps and hits everything that’s there, because it’s looking for the sound.
“It won’t go until it’s heard it,” says the monk. “Six strokes. The last one who stood there for it is in hospital.” He knocks on your shoulder, very politely. Clang. “Ah,” he says.
> Stand under the beam, and hold out until the sixth stroke -> w / l ; fight:cold ; goal:hold:6
# w
?goal| Six. You can still feel the last one in your teeth. It’s gone all the way down into the valley, and down there the dogs have stopped barking.
?!goal| It’s lying there, and it only got as far as the fourth. It’s looking at the beam. You’ve won, and that wasn’t the point.
> ?goal| Let it listen until it’s died away => It takes a whole minute. Then there’s only an old man’s shadow on the steps, he bows, and he goes down them. The monk’s crying into his sleeve. “That was an F,” he says. -> end ; body+2 ; pts+1 ; yen+4000 ; log:You were a temple bell for six strokes. It was an F.
> ?!goal| Hit yourself. Twice more => Clang. Clang. It hurts more when you do it yourself. But now it’s six. -> end ; body+1 ; hurt:10 ; yen+4000 ; log:You were a temple bell for six strokes. The last two you struck yourself.
# l
You were two strokes short. You’ve got a dent, at the back. It’ll come out again, says the monk. He’s no idea, but he says it nicely.
> Practise humming -> end ; yen+500`},
q_water:{t:'Who’s Ringing Down There',own:1,from:5,when:'tech:water',why:'You can hear which bell it is',fear:2,place:'A reservoir, 4 a.m.',bg:'sea',b:`
# a
They drowned a village for the dam, in 1961. Everybody had moved out. That’s what it says on the sign. Since the spring there’s been ringing at four in the morning, and every time there’s an empty pair of shoes standing on the bank.
It isn’t your bell. Yours is calling people home. This one’s calling them down.
There are three pairs of shoes there tonight. One of them’s still warm.
> Go down, for as long as your breath lasts -> w / l ; fight:rent ; goal:fast:7
# w
It was the man who hadn’t moved out. He’s been sitting in his kitchen for fifty-seven years and wondering where everybody’s got to.
?goal| You’ve still got breath for one sentence. And three people are lying on the kitchen floor as though they were asleep.
?!goal| You’ve got no breath left. You’ve got two hands, and there are three people.
> ?goal| “They’ve built you a new street, further up.” => He hadn’t known. He takes his hat off the hook. You carry three people up, and the ringing stops, in the middle. -> end ; energy+2 ; ppl+3 ; yen+5000 ; log:You told a man in a drowned village where everybody had moved to.
> ?!goal| Pull the plug out of the lake => You ring, once, with everything you’ve got. The whole reservoir gets up and moves over by eleven metres. The engineers are still writing reports about it. All three are alive. You aren’t allowed back there. -> end ; energy+1 ; body+1 ; ppl+3 ; hurt:15 ; yen+1000 ; log:You moved a reservoir over by eleven metres. You aren’t allowed back there.
# l
You float up with your own shoes in your hand. Somebody’d taken them off for you down there, and put them together neatly.
> Ring up the ones with the diving gear -> end ; yen+500`},
q_none:{t:'Not on the Film',own:1,from:5,when:'tech:none',why:'For a curse you aren’t there. That’s the whole job',fear:2,place:'A bank vault',bg:'city',b:`
# a
“Two hundred sorcerers have tried to get past that door,” says the lady from the bank. “It smells them. It smelt one of them on the *telephone*.” She’s looking at a piece of paper with your measurements on it. Somebody’s written at the bottom: NOTHING. REALLY NOTHING.
It’s the nicest thing that’s ever been written about you.
In the vault there’s an old woman’s wedding ring, in box 40. Nobody’s been able to get at it since 1998, and she’s ninety-four. That’s the whole job.
> Walk past it, get the ring, and be quick when it does notice -> w / l ; fight:rent ; goal:fast:6
# w
It still doesn’t quite know what hit it. It was looking in the other direction the whole time.
?goal| Nobody’s heard anything. On the film afterwards you can see a curse being beaten up by an empty corridor.
?!goal| You can hear sirens. It wasn’t very quiet, and the door’s lying in the street.
> ?goal| Take her the ring => “It’s too big for me now,” she says. She puts it on your thumb. It fits. She doesn’t want it back, she only wanted to know that it wasn’t down there by itself. -> end ; body+2 ; yen+6000 ; log:You fetched a ring out of a vault. You aren’t on the film.
> ?!goal| Put the door back, and then take her the ring => “Did it make a lot of trouble?” she asks. “No,” you say. There’s plaster in your hair. She picks it out. -> end ; body+1 ; control+1 ; yen+4000 ; log:You fetched a ring out of a vault, and put the door back.
# l
It noticed you when you said “excuse me”. You were too well brought up.
> Work on that -> end ; yen+500`},
/* ---- because of what you did, when you were small ---- */
q_kota:{t:'Second Window on the Left',own:1,from:7,when:'kota',why:'On your first day at school you sat down next to somebody',fear:1,place:'A tower block',bg:'city',b:`
# a @kota2
Somebody’s been asking for you at the gate. He’s two heads taller than in the photograph from the first class. “I don’t know if you remember me,” says Kōta. “There was something on my desk. You made it go away. Nobody else ever *saw* it.”
He’s holding on to his cap. “There’s one sitting on my sister now. I told her that I know somebody.” He’s been telling her that for nine years.
> “Of course I remember you.” -> w / l ; fight:green ; goal:clean:50
# w @kota2
She’s eleven, she’s called Emi, and she’s sleeping. It’s the first time in two weeks.
?goal| You sit down on the carpet with him as though it were nothing. He’s got cocoa. He’s obviously been practising what he’d say.
?!goal| You’re bleeding on to the carpet. He’s got a whole drawer full of plasters. He’s been collecting them, in case you came by.
> “Why did you go on telling her about me?” => “Because it was true,” says Kōta. “There aren’t that many things.” -> end ; pts+2 ; heal:30 ; yen+1000 ; keep:kotafriend ; log:Kōta’s been telling people for nine years that he knows somebody.
> Show him how you look at them so that they get embarrassed => He can’t see them. He practises all the same, on the curtain. The curtain does look a bit embarrassed. -> end ; control+2 ; heal:20 ; keep:kotafriend ; log:You taught Kōta how to stare down something he can’t see.
# l @kota2
“It’s all right,” says Kōta, and he lifts you on to the sofa. He isn’t disappointed. That’s the worst of it. He sits down in front of his sister’s door with a broom.
> Write your telephone number on his cap, on the inside -> end ; hurt:5`},
q_look:{t:'The Boy You Looked Away From',own:1,from:7,when:'lookedaway',why:'You remember his satchel',fear:2,place:'A flat that’s been empty since 2009',bg:'house',b:`
# a
On the list of jobs there’s an address. You know the name next to it. It’s a boy’s from the first class, he had something lying on his desk, and you looked away. He moved house that summer.
It moved with him. And when he moved again, it stayed. It’s had nine years to grow.
> Look at it this time -> w / l ; fight:cold ; goal:read
# w
?goal| You looked at it properly, all of it, for as long as it took. On the inside of it somebody’s scratched words with a pair of compasses: DOES ANYBODY SEE THIS.
?!goal| It’s gone before you’d had a proper look at it. Underneath, on the wallpaper, somebody’s scratched something, and half of it’s missing: DOES ANYBODY S
> Find out where he’s living => He’s fifteen. He plays in goal. He’s all right, somebody at his next school saw it, and she didn’t look away. You stand behind the fence for the whole second half. He’s very good. -> end ; energy+2 ; pts+1 ; yen+3000 ; log:The boy you looked away from plays in goal now. Somebody else had helped him.
> Scratch YES underneath it => Nobody’s going to read it. You do it very neatly all the same. -> end ; control+2 ; yen+3000 ; log:You answered a question that was nine years old.
# l
It doesn’t even remember you. Why should it? You didn’t do anything.
> Get up, and come back another time -> end ; hurt:5`},
q_map:{t:'Place Number Forty-Two',own:1,from:9,when:'map',why:'You once drew a map, and somebody’s added to it',fear:2,place:'Your old street',bg:'city',b:`
# a
Your map’s come in the post. Forty-one bad places, in your handwriting, with the small ticks. You’d left it at home, in a drawer.
Somebody’s drawn in a forty-second. It’s the house in which you grew up. Underneath it says in pencil: ONLY SINCE YOU LEFT. It’s your mother’s writing.
> Go home -> w / l ; fight:rent ; goal:clean:55
# w
It was in the cupboard under the stairs, and it was made of waiting. She’s been putting out two cups every evening.
?goal| Nothing’s broken. In the kitchen she’s pretending that she hasn’t heard anything. She’s put out two cups.
?!goal| The banister’s gone. “I never liked it,” says your mother straight away.
> Put a tick next to forty-two, and stay for supper => “You could draw that map again,” she says. “Only with the good places.” You get as far as three before it’s dark. This kitchen’s number one. -> end ; heal:100 ; pts+2 ; log:You ticked off the forty-second place, and stayed for supper.
> Promise her that you’ll ring up on Sundays => You keep to it. It’s the only thing in this whole year that you’re always on time for. -> end ; heal:60 ; energy+2 ; keep:sundays ; log:You ring up your mother on Sundays.
# l
She drives it back into the cupboard with a wet tea towel, and she can’t even see it. “NOT with my child,” she says to the coats.
> Let her put a plaster on you -> end ; heal:30`},
q_foot:{t:'Somebody Else’s Foot of the Bed',own:1,from:10,when:'hunted',why:'He’s looking for you, and he’s got your socks',fear:3,place:'A children’s ward, at night',bg:'house',b:`
# a @foot
He’s standing at the end of bed four. He’s got smaller. He’s gone from house to house for five years, and everywhere they woke up and screamed. He hasn’t got a mouth any more. He must’ve put it down somewhere.
In the bed there’s a boy lying awake. He isn’t frightened. He’s showing him his toy digger.
He turns round, and he sees you. He holds up something that’s round his wrist. It’s a sock.
> “You can’t stay with him. You know what happens.” -> w / l ; fight:footman ; goal:clean:40
> ?sockgift| “You’ve kept both of them.” -> kept
# kept @foot
He nods. He takes them off. It takes a long time, because his hands are shaking, and then he puts them down at the end of the bed, folded, the way your mother used to do it.
He’s understood what a present is: it’s something that you can give back.
> Take him by the hand, and go out with him => You walk until it gets light. At a bus stop there’s nobody holding your hand any more. There’s a coat hanging over the bench. You’ve still got one of the socks. You don’t know why it doesn’t weigh nothing. -> end ; pts+4 ; control+2 ; energy+1 ; log:He gave you your socks back. Then there was only a coat left.
# w @foot
He’s sitting on the floor in front of you, as small as the first time.
?goal| You were careful with him. He’s noticed. He’s holding your sleeve.
?!goal| You’ve hit him the way you’d have liked to when you were ten. It doesn’t feel the way you’d imagined.
> Say goodbye to him => “I was the first one you had,” it says somewhere, without a mouth. Then there’s a coat lying there. You hang it on the hook by the door, where coats belong. -> end ; pts+3 ; energy+2 ; log:You said goodbye to the one at the foot of the bed.
# l @foot
He tucks you in, in bed five. He does it very well. He’s seen it often enough. In the morning he’s gone, and so’s the digger.
> Buy the boy a new one -> end ; yen-900 ; hurt:5`},
q_piano:{t:'Pianos, Upwards',own:1,from:8,when:'tookit/talkit',why:'Somebody from the underpass would like to say thank you',fear:1,place:'A removal van',bg:'city',b:`
# a @piano
“It’s YOU,” says a very big young man, and lets go of his end of a wardrobe. You know him. When you were twelve there was something sitting on his back that was as heavy as a piano.
He’s called Daigo, and he carries pianos for a living now. “I’ve got a feeling for it,” he says seriously. Today he’s got one on the fourth floor that gets heavier on every landing. His colleague’s lying under it, and he’s making jokes, and they’re getting quieter.
> Get underneath it with him -> w / l ; fight:locker ; goal:fast:6
# w @piano
It was sitting inside, between the strings.
?goal| You were quick. The colleague gets up, counts his ribs, and tells the last joke through to the end. It isn’t good. You all laugh yourselves sick.
?!goal| The colleague’s got three broken ribs. Daigo carries him down four floors as if he were made of glass.
> “Do you still think about it?” => “On every staircase,” says Daigo. He’s rung up every single one of them, all the ones from back then. Two of them work here. He presses a card into your hand: FREE REMOVALS, FOR EVER. -> end ; body+2 ; yen+3000 ; keep:daigo ; log:The big boy from the underpass carries pianos now. You’ve got free removals for ever.
> Ask him to show you how you lift properly => From the legs. Breathe out. And don’t ever hate the piano. -> end ; body+2 ; pts+1 ; keep:daigo ; log:Daigo showed you how to carry something heavy.
# l @piano
He’s holding up the piano with one hand, and you with the other. “I’ve got you,” says Daigo. “I’ve got you.” He’s been waiting four years to say that.
> “Thank you.” -> end ; hurt:5 ; keep:daigo`},
q_hunter:{t:'The Same Puddle',own:1,from:6,when:'hunter',why:'You went to bad places on your own, when you were a child',fear:1,place:'Behind your old school',bg:'yard',b:`
# a
Something’s following you. Small, at a distance, and very bad at hiding. At the third corner you stop, and it runs into you. It’s a girl, ten or so, with two plasters and a torch.
“You can see them, too,” she says. “I watched you. I’ve done four on my own.” She’s holding up four fingers. She’s missing a tooth. She’s exactly as proud as you were.
Behind her the puddle’s getting deeper.
> “Get behind me. And watch how I do it.” -> w / l ; fight:number ; goal:clean:70
# w
?goal| You did it slowly, so that she could see everything. She’s copied your feet. She doesn’t know that.
?!goal| It wasn’t a good lesson. “You’re *bleeding*,” she says, and she’s suddenly only ten.
> Tell her what nobody told you => That you’re allowed to be frightened. That you’ve got to sleep. That there’s a school for it, in the mountains, and that it can wait for five years. She writes it all down. Under it you write your telephone number. -> end ; control+2 ; pts+1 ; keep:pupil ; log:A girl called Hibiki’s got your telephone number, and a list of things that nobody told you.
> Buy her an ice cream, and take her home => Her father opens the door. You say that she fell off her bicycle. He looks at you, and then at her, and he says: “She hasn’t got a bicycle.” You know that sentence from somewhere. You stay for tea, and tell them both the truth. -> end ; energy+1 ; control+1 ; pts+1 ; yen-400 ; keep:pupil ; log:You told a girl’s father the truth. He’d been waiting for somebody to.
# l
You wake up, and she’s sitting next to you with her torch, and has been keeping watch. “It’s all right,” she says kindly. “I lost the first one, too.”
> “Thank you, colleague.” -> end ; hurt:5 ; keep:pupil`},
/* ---- because of what you carry ---- */
q_bell:{t:'Where the Bell Comes From',own:1,from:8,when:'tool:bell',why:'The Bell That Says “Here” has been ringing by itself',fear:1,place:'A house by the railway line',bg:'house',b:`
# a
It’s been ringing in your bag since Tuesday, always in the same direction. In the end you’re standing in front of a house with a very low garden gate. There’s a hook next to the door. There’s nothing hanging on it.
“They hung it round our Shiro’s neck,” says the old man. “So that he’d always know where my wife was. She was blind, and he was deaf. They were a good team.” He’s looking past you. “What’s that standing behind you?”
It’s come along because you rang.
> Ring it, once, properly -> w / l ; fight:green ; goal:clean:55
# w
?goal| It’s quiet. On the other side of the railway line something white’s sitting and looking over, with its head on one side. Then it’s gone.
?!goal| The gate’s in the pond. On the other side of the railway line something white’s looking over, rather reproachfully.
> Hang the bell on the hook for the night => In the morning it’s standing outside your door. There are paw marks round it. It’s decided, and it rings a bit more brightly than before. -> end ; know:bell ; pts+1 ; log:You took the bell home for a night. It came back.
> “Do you want it back?” => “No,” says the old man. “It wants to be needed.” He polishes it for you for an hour and a half. -> end ; know:bell ; heal:40 ; log:You know now whom the bell belonged to: a deaf dog and a blind woman.
# l
You ring and ring, and nobody comes. Then something warm licks your ear. When you open your eyes, there’s nobody there.
> Go home -> end ; hurt:5`},
q_nail:{t:'Whose Shadow Is That?',own:1,from:8,when:'tool:nail',why:'There’s still somebody hanging on the Shadow Nail',fear:1,place:'A wall by the river',bg:'bridge',b:`
# a
There’s the shadow of a man on a wall by the river, and there’s no man standing in front of it. There’s a hole through the shadow’s hand. Your nail fits into it exactly.
He’s turned his head to you. He’s been hanging there since 1971. He’s opening and shutting his mouth, and he’s pointing at something that’s coming up the towpath. It’s what he was nailed up as bait for.
> Put yourself in front of him -> w / l ; fight:cold ; goal:hold:5
# w
?goal| You held it up for long enough. Behind you he’s worked his hand free. He’s shaking it, like somebody who’s been lying on his arm.
?!goal| It was over so quickly that he’s still got one finger stuck. He’s looking at you as if that were typical of people like you.
> Let him go => He doesn’t go. He stands behind your own shadow, a bit to the left, and when you drive in the nail, there are four hands on the hammer now. -> end ; know:nail ; pts+1 ; log:The man on the nail is free. He’s stayed, a bit to the left of your own shadow.
> Ask him who did it => He makes the shape on the wall with his hands: a narrow shop, a door, a woman. Mrs Tokita gives you a cup of tea and doesn’t say anything for a very long time. “I was twenty,” she says. “I’ve been looking for him for forty-seven years. You don’t find a shadow at night.” -> end ; know:nail ; yen+8000 ; keep:tokitanail ; log:You found the man whom Mrs Tokita had nailed to a wall in 1971. She’d been looking for him.
# l
He’s caught you. He’s only a shadow, he can’t do that. He did it all the same.
> Sit next to the wall until it gets light -> end ; hurt:5`},
q_umb:{t:'Lost Property, Second Counter',own:1,from:8,when:'tool:umbrella',why:'The One-Time Umbrella’s on a list of missing things',fear:1,place:'The lost property office',bg:'station',b:`
# a
“One umbrella, red, one eye,” reads the man behind the counter. “Reported missing on the third of June 1984. By a Miss Aki, aged six.” He looks over his glasses. “Is that it?”
The umbrella’s turned its eye away.
The other umbrellas on the shelf, all four thousand of them, have begun to open.
> Put yours up -> w / l ; fight:lost ; goal:clean:70
# w
Four thousand umbrellas are lying about as though there’d been a storm.
?goal| The man hasn’t got a hair out of place. “Impressive,” he says. “Sign here.”
?!goal| The man crawls out from under his desk. “We’re closed,” he says.
> Look for Miss Aki => She’s forty now. She’s got a daughter. She looks at the umbrella, and she’s six. “It opened once,” she says. “A lorry. I hadn’t even seen it.” She strokes its handle. “I lost it on purpose. I thought, somebody else will need it, too.” -> end ; know:umbrella ; pts+1 ; log:A little girl once lost the umbrella on purpose, so that somebody else would have it.
> Fill in the form. Reason for loss: “It was needed” => He stamps it. It’s the first form in thirty-four years that’s made him smile. He gives you a voucher for a bicycle lamp. -> end ; know:umbrella ; control+1 ; yen+1500 ; log:The umbrella’s off the list.
# l
You wake up under four thousand umbrellas. It’s quite dry, at any rate.
> Take a number -> end ; hurt:5`},
/* ---- because of whom you've lost ---- */
q_goro:{t:'The 8.04',own:1,from:23,when:'gorodead&side:sorcerer',why:'Gorō left a timetable behind, with something entered in it',fear:2,place:'Platform 3',bg:'station',b:`
# a
In Gorō’s exercise book there’s an entry for November that he can’t have known anything about: 8.04, PLATFORM 3, SOMEBODY SHOULD BE THERE. He’d always entered things like that. He just had a feeling for when somebody’s late.
There haven’t been any trains since Shibuya. At 8.03 there are nine people standing on the platform with suitcases. They’ve heard an announcement.
At 8.04 something’s coming in.
> Stand at the edge of the platform. “Mind the gap.” -> w / l ; fight:locker2 ; goal:fast:9
# w
The doors are open, and there’s nothing behind them but seats.
?goal| You were on time. Nobody’d got in yet. A small boy asks where the conductor is.
?!goal| Two of them had got in already. You pulled them out by their rucksacks.
> Put on his cap => It’s too big for you. “This train terminates here,” you say. “All change, please.” Your voice only goes at the last word. Nine people thank you. He’d have written down what time it was. So you do. -> end ; ppl+9 ; pts+3 ; xp+120 ; log:8.04, platform 3. Somebody was there.
> Walk home with the nine of them, along the track => You’ve got the exercise book, and you read out the stations to them, although there’s nobody there any more. Every one of them gets off where they live. -> end ; ppl+9 ; energy+2 ; heal:40 ; log:You walked nine people home along the railway line, and read out the stations.
# l
It went without you. In the evening it came back empty, and there was nobody missing. They’d got out at the first stop. “There was an announcement,” says one of them. “A young man. Very polite. He said that we were on the wrong train.”
> Sit down on the platform for a while -> end ; pts+1 ; heal:20 ; log:Somebody made an announcement on the 8.04. It wasn’t you.`},
q_kiri:{t:'What’s on the Slate',own:1,from:23,when:'mentordead&side:sorcerer&tokita',why:'Kirishima owed Mrs Tokita an arm',fear:2,place:'Mrs Tokita’s back room',bg:'shop',b:`
# a @tokita
“She’s still got an arm of mine on the slate,” says Mrs Tokita. She isn’t looking at you. “I made it for her in 1999. She never collected it. She said that she’d got used to it, and somebody else would need it more.”
It’s in a long box. It’s made of wood and brass, and it’s clenched its fist. For a week it’s been banging against the lid at night. It wants to know where she is.
> Open the box, and tell it -> w / l ; fight:arm ; goal:clean:40
# w @tokita
It’s lying there quite quietly. It’s opened its hand.
?goal| You hadn’t fought it. You’d only held on to it until it could believe it.
?!goal| The back room’s going to need new shelves. And a new wall.
> Shake its hand => It doesn’t let go for a long time. Then it taps on your palm, short, long, short. It’s what she always did on the blackboard, when somebody’d got something right. Mrs Tokita’s gone to put the kettle on. She’s forgotten to light the stove. -> end ; body+2 ; pts+3 ; log:You told Kirishima’s arm that she isn’t coming any more.
> Take it to the tomato plant => You dig it in next to it, up to the elbow. In the spring it’ll be holding it up. Mrs Tokita crosses out the line on the slate. Then she wipes the whole slate. -> end ; energy+2 ; control+1 ; pts+1 ; keep:armgarden ; log:Kirishima’s arm is holding up the tomato plant.
# l @tokita
“It hits like her,” says Mrs Tokita, and she gives you a cold spoon for your eye. You both laugh, and then neither of you’s laughing any more.
> Sit there with her -> end ; heal:20 ; pts+1`}
});
Object.assign(BD.FOES,{
 guest:{n:'Somebody for Chess',g:3,hp:112,at:13,art:'guest',plan:'gqhtqc',tech:{n:'Check',ans:'dodge',d:'It knows where you’re going to step. Step somewhere else.',mul:1.8},say:{h:'It’s picking up the table.',q:'Pawn. Pawn.',t:'It’s looking at where you’re going to be standing.',g:'It’s castled.',c:'It’s thinking. It’s got its chin in its hand.'}},
 footman:{n:'Somebody at the Foot of the Bed',g:2,hp:225,at:22,art:'footman',plan:'gqthqc',tech:{n:'Always at the End',ans:'strike',d:'He wants a beginning. He’s reaching for your name.',mul:1.9,drain:8},say:{h:'He bends down. He’s got a long way to bend.',q:'The sleeves. Left, right.',t:'He’s leaning over you, as if he wanted to tuck you in.',g:'He’s drawn his collar up.',c:'He’s getting taller. He’s touching the ceiling.'},bye:'He sits down on the floor.'},
 locker2:{n:'The 8.04',g:1,hp:520,at:40,art:'train',plan:'hqgtqc',tech:{n:'All Aboard',ans:'strike',d:'If it finishes the announcement, everybody gets in.',mul:1.8},say:{h:'It isn’t braking.',q:'The doors. Open, shut.',t:'“The train now standing at platform three…”',g:'The doors are locked.',c:'It’s pulling out, and it’s taking a run-up.'}},
 arm:{n:'An Arm Made of Brass',g:1,hp:470,at:38,art:'arm',plan:'hqqtgc',tech:{n:'Good Grip',ans:'dodge',d:'It wants to hold on to you, and not let go again.',mul:1.8,pin:1},say:{h:'It’s making a fist.',q:'A slap, and one with the back of the hand.',t:'It’s holding out its hand to you, open.',g:'It’s lying on the floor, quite stiff.',c:'You can hear its springs being wound up.'},bye:'It opens its hand.'}});
var X={guest:['learn','It knows that opening'],footman:['grow','He’s getting taller'],locker2:['half','It’s running late'],arm:['twice','Forehand, backhand']};
Object.keys(X).forEach(function(k){BD.FOES[k].rule={k:X[k][0],n:X[k][1],d:BD.RULE[X[k][0]]};});
Object.assign(BD.PET,{guest:{m:'“Your move”',c:9,p:14,fx:{dodge:.6,mark:.4},d:'It knows where they’ll step. Now you do, too.',at:'Mr Hatano’s flat. That’s a quest of yours'}});
if(BD.CHANGES)BD.CHANGES.push(['kotafriend','Kōta’s sister can sleep. He’d always said that he knew somebody.'],['pupil','Hibiki’s got a list of things that nobody told you when you were small.'],['tokitanail','Mrs Tokita’s found the man she’d been looking for since 1971.'],['armgarden','There’s an arm holding up the tomato plant behind the boiler room.']);
})();
