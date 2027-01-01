/* Blood Domain: inside the colonies, November and December 2018. Eight players of our own, in the four colonies you know of.
   Points can be passed on (Higuruma's rule), so nobody has to die for them. A hundred points: one rule of your own.
   And what the map says about places, before and after things have happened there. */
(function(){
var BD=window.BD,M=BD.MAP,W=BD.WHO;
Object.assign(W,{kura:{n:'Toshio Kuramochi',d:''},ushio:{n:'Ushio the Ferryman',d:''},ayane:{n:'Ayane Mori',d:''},rinka:{n:'Rinka',d:''},abe:{n:'Mr Abe',d:''},satake:{n:'Genji Satake',d:''},chiyo:{n:'Chiyo',d:''},uto:{n:'Hayato Uto',d:''}});
BD.pack({
c_kura:{t:'Overtime',col:'Ikebukuro',fear:2,place:'Tokyo Colony No. 1, the 34th floor',bg:'city',b:`
# a @kura
On the 34th floor there’s a light on. A man in a tie is sitting at a desk that isn’t his, and typing. The computer isn’t on. There hasn’t been any electricity here for a week.
“One moment,” says Toshio Kuramochi, forty-four. “I’ve only got to finish this.”
Above his head the thing with the clock shows FIVE. Five points is one sorcerer. He sees you looking at it. “He was shouting,” he says. “I only wanted him to stop shouting.”
> “You can stop working now.” => “No,” he says, quite kindly. “If I stop, I’ve got to think.” And then the desk comes flying at you. -> w / l ; fight:overtime
> Sit down at the next desk, and type as well -> t
# t @kura
You type. It’s strangely calming. After an hour he looks over at your empty screen. “You’ve made a mistake in line four,” he says. You correct it.
It gets dark. He’s stopped. His hands are lying on the keys. “He was called Endō,” he says. “It was on his lanyard. He had a dental appointment on Thursday.”
> “Write that down. Somebody’ll want to know it one day.” => He writes it down, by hand, two pages, with the date. Then he gives you his five points, like somebody handing in his keys. “I’m clocking off,” says Kuramochi. He’s crying in the lift, which isn’t working. -> end ; cp+25 ; control+1 ; keep:kuraok ; log:On the 34th floor a man stopped working. [He’d saved up more points than he’d said.|]
# w @kura
He’s lying between the filing cabinets, and his tie’s come undone for the first time since 1997. “Twenty-five,” he says. “There were others. I only tell people about the first one.” The points are coming across to you. They’re warm.
> Carry him down 34 floors => He excuses himself on every landing. -> end ; cp+25 ; ppl+1 ; keep:kuraok
> Leave him there => From down in the street you can see that the light’s still on. -> end ; cp+25 ; xp+30
# l @kura
“I’m sorry,” says Kuramochi, and he means it. He’s already sitting at his desk again. “Would you shut the door behind you? There’s a draught.”
> Shut the door -> end ; hurt:15`},
c_ushio:{t:'What’s a Bowl of Noodles Now?',col:'Ikebukuro',fear:3,place:'Tokyo Colony No. 1, under the motorway',bg:'city',b:`
# a @ushio
He’s standing under the motorway, in the yellow jacket of a delivery service. But he’s standing like somebody on a boat. “At last,” he says. His Japanese is two hundred years old. “I’m Ushio. I used to row people across the Sumida. Some of them I even rowed all the way.”
He sold himself for a second life, to the one with the stitches. Now he’s got one, and it belongs to a delivery rider. “What does a bowl of noodles cost these days?” he asks.
> “About eight hundred yen.” => “EIGHT HUNDRED,” says Ushio. He needs a moment. Then he raises the oar. -> w / l ; fight:ferry
> “Whose body is that?” -> q
# q @ushio
He looks down at the jacket. In the pocket something’s buzzing. He’s found out which bit you have to press so that it stops. “It does that every evening at seven,” he says. “There’s always the same word written on it.”
He shows you. It says MUM.
> “Answer it.” => He does. He listens for a long time. “No,” he says then, very carefully. “But he didn’t suffer. I was there.” It isn’t true, and it’s the best thing that he’s done in two lives. Afterwards he doesn’t want to fight for a while. -> n ; keep:ushiocall
> “Put it away. Let’s get it over with.” -> w / l ; fight:ferry
# n @ushio
“I’d still like to have one,” says Ushio. “A proper fight. That’s what I came for. Afterwards you can have everything.”
> Give him one -> w / l ; fight:ferry ; goal:fast:12
# w @ushio
He’s lying on his back and laughing up at the motorway. “*That* was it,” he says. “For that I’d have waited another two hundred years.” He’s pressing thirty-five points into your hand, as if it were the fare.
?goal| “You were in a hurry,” he says. “I like that. The current is, too.”
?!goal| “You let it take its time,” he says. “That’s how it ought to be.”
?ushiocall| The phone’s buzzing. It’s seven. He looks at you. He answers it.
> Buy him a bowl of noodles => He says nothing until the bowl’s empty. “Eight hundred,” says Ushio. “Robbery.” He orders a second one. -> end ; cp+35 ; yen-1600 ; xp+40 ; log:You bought a ferryman from 1790 a bowl of noodles.
> Leave him lying there -> end ; cp+35
# l @ushio
He puts you into the recovery position. He’s looked that up in the phone. “You were nearly very good,” says Ushio. “Come back when you’ve slept.”
> Sleep -> end ; hurt:10 ; xp+30`},
c_ayane:{t:'Nineteen Days',col:'Shinjuku',from:24,when:'!ruledays',fear:2,place:'Tokyo Colony No. 2, a clinic on the second floor',bg:'house',b:`
# a @ayane
There’s a list hanging on the door. Nine names, and a number next to each of them: 19, 19, 18, 17. At the bottom somebody’s written: PLEASE DON’T KNOCK, THEY’RE ASLEEP.
“Whoever doesn’t score for nineteen days loses their technique,” says Ayane Mori, a nurse, thirty-one. “And whoever loses it dies. It’s a rule.” She’s got nine people lying in here. None of them wants to hurt anybody. Each of them needs one single point.
Her own number’s down to two.
> ?cp:10| Give her ten of your points => She writes it down, name by name, with the time next to it. It’s ten. She’s forgotten herself on her list. You haven’t. -> g ; cp-10 ; ppl+10
> “I’ll get you some. Who’s got too many?” => She’s looking out of the window. In the courtyard there’s something that’s been handing out numbers for a week. It doesn’t count as a murder if it’s a curse, she says. She’s read it up. -> w / l ; fight:caller ; goal:clean:40
> “I can’t help you.” => “All right,” she says. She’s heard that before. She holds the door open for you, so that it doesn’t bang. -> end ; keep:ayaneno
# g @ayane
In the evening nine people get up and look for their shoes. One of them’s called Mr Endō’s-Brother by everybody, because that’s the only thing that he’s said so far.
“Why ten?” asks Ayane.
> “You’d forgotten somebody.” => She sits down on the floor of the corridor. It’s the first time that she’s sat down since the twelfth of November. -> end ; pts+4 ; control+1 ; keep:ayaneok ; log:Ten points, ten people, in a clinic in Shinjuku.
# w @ayane
It’s falling apart into little slips of paper with numbers on them, and every one of them’s a point for somebody. Ayane’s collecting them in a kidney dish.
?goal| You’ve hardly got a scratch on you. She’s almost disappointed. She’d already got the needle out.
?!goal| “Hold still,” she says. She sews you up as if you were something valuable.
> Give her what she needs, and keep the rest -> end ; cp+15 ; ppl+10 ; heal:30 ; keep:ayaneok ; log:Nobody in the clinic in Shinjuku lost anything.
# l @ayane
When you wake up, there’s a tenth name on the list. It’s yours. Next to it it says: SLEEP.
> Sleep -> end ; heal:20 ; keep:ayaneno`},
c_rinka:{t:'Is Anybody Watching?',col:'Shinjuku',fear:3,place:'Tokyo Colony No. 2, a big screen with no electricity',bg:'city',b:`
# a @rinka
She’s standing on the roof of a taxi, under the biggest screen in Shinjuku, and it’s dark. “Good EVENING, Shinjuku!” shouts Rinka, twenty-two. Her voice comes back from the buildings.
She’s been in three girl groups. All three of them broke up before the first single. Her technique only works when somebody’s looking at her. “And now there’s YOU,” she says, and she’s glowing, really, like a lamp.
> Look at her -> w / l ; fight:idol
> Shut your eyes -> s
# s @rinka
It gets dark behind your eyelids, and then it gets dark out there as well. “Hey,” says the voice on the taxi. It’s got a lot smaller. “Hey, that’s mean.”
> ~ Keep them shut, and ask her to sing something -> g
> Use the moment => She jumps down from the taxi and onto you. Apparently she can hit, too. -> w / l ; fight:idol ; goal:fast:9
# g @rinka
For a while there’s nothing. Then she sings. It isn’t one of the songs from the groups. It’s about a bus stop in Niigata, and it’s got one verse too many, and it’s really good.
When you open your eyes, she isn’t glowing at all. She’s a young woman on a taxi, and she’s cold. “You didn’t even look,” she says.
> “I listened.” => She gives you her points. She’s keeping one of them. “As a souvenir,” says Rinka. “Next time somebody else can listen.” -> end ; cp+30 ; energy+1 ; keep:rinkaok ; log:Somebody sang on a taxi in Shinjuku, and you had your eyes shut.
# w @rinka
She’s sitting on the kerb and has lost an eyelash. “Was it good, at least?” asks Rinka. “The show?”
?goal| It was over before the second verse. She’s a bit offended.
?!goal| You’ve seen all of it, encore included. That’s more than anybody else has.
> “Yes.” => “You’re lying,” she says, and she beams, a little. -> end ; cp+30 ; xp+30
> “The song would’ve been better.” => “Which song?” she asks. Then she starts thinking about it. -> end ; cp+30 ; control+1
# l @rinka
“THANK you, Shinjuku!” shouts Rinka. She’s bowing to you. She’s the only person here who’s had a good evening.
> Clap -> end ; hurt:12`},
c_abe:{t:'Two Hundred Rolls',col:'Sendai',fear:3,place:'Sendai Colony, a bakery',bg:'shop',b:`
# a @abe
In the whole of Sendai it smells of ash, apart from one street. There it smells of bread. Mr Abe’s seventy-one and hasn’t got a technique. He hasn’t got any points either, and he’s never asked what for. He bakes two hundred rolls a day, because he’s always baked two hundred rolls.
?saved| On the wall there’s a drawing of a swimming pool. Every one of the children from back then used to buy their rolls here.
“They all come,” he says. “The ones who do the killing, too. In here they queue.” Today nobody’s queuing. There’s something standing outside that doesn’t eat bread.
> Go outside -> w / l ; fight:nobody
> “Come with me. I’ll get you out.” => “And who’ll put the dough in?” asks Mr Abe. It’s not a joke. You go outside. -> w / l ; fight:nobody
# w @abe
Behind the curtain of the house opposite somebody’s moving. Then behind another one. It was quiet for so long because they’d all been holding their breath.
They’re queuing. There are a hundred and four of them. Two of them have got more points than you, and they’ve got flour on their sleeves, and they’re saying “after you”.
> Help to serve => The ones with the points put something down next to the till, as if it were change. Mr Abe doesn’t know what it is. He gives it to you, together with a roll. -> end ; cp+30 ; heal:40 ; ppl+104 ; keep:abeok ; log:In the middle of Sendai there’s a bakery where even murderers queue.
# l @abe
He’s pulled you inside by your collar. Then he’s let the shutters down and rolled the oven in front of them. “First you eat,” says Mr Abe.
> Eat -> end ; heal:25 ; keep:abeno`},
c_satake:{t:'And That’s the Right Answer',col:'Sendai',fear:3,place:'Sendai Colony, a television studio',bg:'city',b:`
# a @satake
“Player {N}!” He’s got good teeth and a card in his hand. Genji Satake, twenty-seven. He won a quiz show eleven times running, and the twelfth time he was asked about his mother’s birthday. “You’re number nineteen. Statistically, number nineteen lasts four minutes.”
Ninety-five points. He’s the only one that you’ve met who thinks it’s fun. He can tell you every single one of his questions. He can’t tell you any of the names.
“Here’s the first one,” says Satake. “What’s left over when I take one away from you?”
> “Nothing that you’d understand.” -> w / l ; fight:quiz
> “When’s your mother’s birthday?” => The smile stays where it is. Everything behind it’s gone. Afterwards he fights worse, and much harder. -> w / l ; fight:quiz ; goal:fast:11
# w @satake
He’s lying under the scoreboard. He’s thinking about it. You can see it: it’s the twelfth question. “I don’t know,” says Satake at last. “I don’t *know* it.”
?goal| He didn’t get a single question read out to the end. That’s never happened to him before.
?!goal| He’d prepared eleven more questions. They’re lying all round him, face down.
?ruledays| He’s got ninety-five points, and since your rule he couldn’t even lose his life over them. Only the game. That seems to be worse for him.
?!ruledays| He’s got ninety-five points. The rule says: nineteen days without a new one, and his technique goes, and so does he. He’s worked that out faster than you have.
> Take everything => You don’t touch him again. You only take away the thing that he was playing with. He’s shouting numbers after you for a long time. They’re all right. -> end ; cp+95 ; keep:satakezero ; log:You took all of his points off Genji Satake.
> Take ninety-four, and give him a task => “Eighteen people,” you say. “Find out what they were called. All of them.” One point’s still shining above his head. He’s taken out a pencil. You don’t know whether it’s a beginning. -> end ; cp+70 ; pts+3 ; keep:satakenames ; log:Genji Satake’s got to find out eighteen names.
# l @satake
“Wrong,” says Satake. But he isn’t paying attention any more, because somebody’s come into the studio who’s worth more. You crawl out between the cables. It was three minutes and fifty seconds.
> Crawl -> end ; hurt:25 ; xp+40`},
c_chiyo:{t:'Somebody’s Got to Sweep',col:'Sakurajima',from:25,when:'!ruledays',fear:2,place:'Sakurajima Colony, a graveyard on the volcano',bg:'yard',b:`
# a @chiyo
On Sakurajima it rains ash, every day. So every day somebody sweeps the graves. It’s always been Chiyo, and she’s eighty-three. The wall came down right through the middle of the graveyard. She went inside because there were eleven graves left on the other side.
ZERO POINTS, it says above her. DAY SEVENTEEN.
“Oh, that,” says Chiyo. “That’s been buzzing about all the time. I thought it was a horsefly.”
> ?cp:5| Give her five points => “What do I have to do for it?” she asks mistrustfully. Nothing. She thinks about that for a long time. Then she gives you the second broom. -> s ; cp-5
> Take the second broom -> s
> Look what’s sitting up there by the crater -> w / l ; fight:arm
# s @chiyo
You sweep. Nineteen, twenty, twenty-one. She tells you who they were. One of them was a cheat at cards. One’s her husband, and it’s the same one. “When you’ve finished at the back, you can start again at the front,” says Chiyo. “That’s the good thing about it.”
In the evening something comes down from the crater that’s made of brass, and looks for graves that haven’t been swept. It doesn’t find any.
> Go up there and finish it all the same -> w / l ; fight:arm ; goal:clean:50
> Stay with her until the nineteenth day => On the nineteenth day the thing above her head counts the graves. Nobody’s ever seen it do that. “ACCEPTED,” it says, quite quietly. ONE POINT. Nobody can explain it to you. Chiyo doesn’t want it explained. -> end ; cp+15 ; control+2 ; heal:40 ; keep:chiyook ; log:You swept graves on a volcano, for nineteen days. Somebody noticed.
# w
?goal| You’ve still got the broom in your hand. It’s still in one piece. Chiyo’s going to check that.
?!goal| The broom’s in two pieces. You’ll have to tell her.
It was holding the whole mountain by its collar. Now the smoke’s going straight up again, and there isn’t any ash today. For the first time in sixty years Chiyo’s standing in front of clean graves with nothing to do.
> Give her the points that she needs => “Then I can go and have a look at the sea,” says Chiyo. It’s four hundred metres away. She’d never had the time. -> end ; cp+30 ; ppl+1 ; keep:chiyook ; log:There was no ash on Sakurajima for a whole day.
# l @chiyo
She’s swept round you. “You were lying right in front of Mr Uchida,” says Chiyo. “He never liked that.”
> Say sorry to Mr Uchida -> end ; hurt:10 ; xp+30`},
c_uto:{t:'The Ferry Isn’t Coming',col:'Sakurajima',from:25,fear:3,place:'Sakurajima Colony, the ferry terminal',bg:'sea',b:`
# a @uto
The ferry to Kagoshima takes fifteen minutes. It hasn’t come for three weeks, and Hayato Uto, thirty-nine, its captain, is standing on the quay and making sure that nobody gets on.
“There’s nothing out there,” he says. Behind him the sea’s standing upright, as high as a house. That’s him. “I’ve seen it. Whoever goes through that wall gets a clock on their shoulder. So nobody goes, and nobody comes. Not even you.”
In the waiting room there are sixty people. They’ve been there for three weeks. They’re very grateful to him, and they’d like to go home.
> Get past him -> w / l ; fight:captain
> ?rulekids| “There are gates now. One metre thirty high. For children.” => The water’s sinking by a metre. “Who did that?” asks Uto. You did. He’s looking at you as though you’d come by ferry. -> k
> “Who’s missing?” => He doesn’t understand the question. Then he does. “Nobody,” he says. “My daughter. She’s over there. She’s standing on the other quay. She’s been waving since the twelfth.” -> k
# k @uto
“If I let the water go, and something comes over,” says Uto, “then I was the one who let the water go.” His hands are shaking. He’s been holding up the sea for three weeks. He hasn’t slept.
> “Then I’ll stand here. And you’ll drive.” -> d ; test:control|8
> He’s got to be stopped. He’ll drop down dead => He’s so tired that he’s almost glad. -> w / l ; fight:captain ; goal:clean:50
# d @uto
It takes him an hour. Then the sea lies down, like a dog. He’s standing on the bridge with his cap on, and sixty people are going aboard, one behind the other, and nobody’s pushing.
You’re standing on the quay. Nothing’s coming over. Something tries it once, and it looks at you, and it thinks better of it.
> Wave => From the other quay somebody small’s waving back. She’s been practising for three weeks. -> end ; cp+35 ; ppl+60 ; energy+1 ; keep:utook ; log:The ferry to Kagoshima ran again, once, with sixty people on board.
# w @uto
?goal| You only hit him as often as you had to, and each time as gently as you could.
?!goal| It took longer than you’d wanted. He’d have gone on until there was nothing left of him.
He’s asleep before he hits the ground. The sea lies down next to him. In the waiting room somebody’s found his cap, and puts it under his head.
> Take the sixty across yourself => You’ve never steered a ferry. You only hit the quay a little. -> end ; cp+35 ; ppl+60 ; yen-2000 ; keep:utook ; log:You’ve steered a ferry. Only the quay was damaged.
# l @uto
He’s fished you out again himself. “Nobody comes,” says Uto, “and nobody drowns either.” He’s put his jacket round you. It says CREW on it.
> Keep the jacket -> end ; hurt:12 ; xp+30`},
c_rule:{t:'A Hundred Points',col:'Ikebukuro',when:'cp:100',gold:1,place:'Wherever you happen to be standing',bg:'ruin',b:`
# a
“PLAYER {N},” says the thing on your shoulder. “YOU HAVE ONE HUNDRED POINTS. YOU MAY ADD A RULE.” Its tummy clock’s stopped. It’s almost looking forward to it.
There are ten colonies. In every one of them people are sitting who don’t know that somebody’s just thinking about them.
> “From ten at night until six in the morning nobody’s allowed to fight.” => “…ACCEPTED.” At ten o’clock it gets quiet in ten colonies at the same time. People who’d been hunting each other all day are lying in the same street and staring at the ceiling. In the morning some of them have forgotten whose turn it was. -> end ; cp-100 ; keep:rulenight ; ppl+70 ; log:Since November there’s been a night again in the colonies. It’s your rule.
> “The telephones work. Everywhere, in every colony.” => “…ACCEPTED.” For two hours the network breaks down, because everybody’s ringing at the same time. Then you can hear it, from every window. Most of them only say: “It’s me.” -> end ; cp-100 ; keep:rulephone ; ppl+30 ; pts+2 ; log:The telephones work in the colonies. It’s your rule.
> “Nobody loses anything any more, only because they didn’t score for nineteen days.” => It’s silent for a very long time. “THAT MAKES THE GAME SLOWER,” it says. “Yes,” you say. “It doesn’t end it.” “…ACCEPTED.” In ten colonies people put down what they’ve got in their hands, and sit down. -> end ; cp-100 ; keep:ruledays ; ppl+120 ; log:Nobody has to score for nineteen days any more. It’s your rule.
> “None. I’m taking them myself.” => It feels like standing in front of an open fridge in summer. You’re so strong. Nobody’s going to ask how that happened. -> end ; cp-100 ; keep:rulekept ; pts+7 ; xp+150`}
});
/* the fights */
function foe(n,o){return Object.assign({n:n,human:1,art:'itsuki'},o);}
Object.assign(BD.FOES,{
overtime:foe('Toshio Kuramochi',{g:1,face:'kura',hp:640,at:48,plan:'qghqtc',look:'He’s been doing unpaid overtime for twenty-two years. All of it’s in his fists.',bye:'“That’ll do for today,” says Kuramochi.',tech:{n:'Overtime',ans:'strike',d:'He’s adding up all the hours that nobody ever paid him for. Interrupt him.',mul:2},say:{h:'He’s lifting the photocopier.',q:'Stapler. Stapler. Stapler.',t:'“From 18.00 to 23.30,” he says. “Every day.”',g:'He’s barricaded himself in behind folders.',c:'He’s straightening his tie.'}}),
ferry:foe('Ushio the Ferryman',{g:0,face:'ushio',hp:900,at:62,plan:'hqtgqhc',look:'He only ever stands on one leg. He’s waiting for a wave that isn’t there, and then it is there.',bye:'“That was it!” shouts Ushio from down there.',tech:{n:'The Other Bank',ans:'dodge',d:'He rows you across. Don’t be in the boat.',mul:2},say:{h:'The oar’s coming from right at the top.',q:'The oar, one end, then the other.',t:'The road’s turning into a river.',g:'He’s resting the oar on his shoulder.',c:'He’s listening to the current.'}}),
idol:foe('Rinka',{g:1,face:'rinka',hp:760,at:54,plan:'qqthqgc',look:'It isn’t the light. It’s you, looking. As long as somebody’s looking, she doesn’t run out.',bye:'The light goes out. “Encore?” asks Rinka.',tech:{n:'Spotlight',ans:'guard',d:'Everything’s white. Get your arms up, and wait until it’s over.',mul:1.9},say:{h:'She’s swinging the microphone stand.',q:'Choreography. Your shins are part of it.',t:'“This one’s for YOU!”',g:'She’s bowing behind her arms.',c:'She’s breathing in. It’s going to be a high one.'}}),
quiz:foe('Genji Satake',{g:0,face:'satake',hp:1120,at:72,plan:'tqhqgtc',look:'He knows everything that you’re about to do. He doesn’t know why.',bye:'“I pass,” says Satake.',tech:{n:'Final Question',ans:'strike',d:'If he finishes reading it out, you’ve got to answer. Don’t let him finish.',mul:2.1,drain:10},say:{h:'“Double or quits!”',q:'“A, B, C, D.” Four blows.',t:'“And now, for everything…” he begins.',g:'“I’d like to phone a friend.” He’s hiding behind the scoreboard.',c:'He’s shuffling his cards.'}}),
captain:foe('Hayato Uto',{g:1,face:'uto',hp:820,at:56,plan:'hqgthqc',look:'He isn’t holding you back. He’s holding the sea back. You only happen to be standing in between.',bye:'The sea lies down.',tech:{n:'High Tide',ans:'dodge',d:'The whole harbour’s coming in at once.',mul:2},say:{h:'A wave, as high as a house.',q:'Spray, as hard as gravel.',t:'The harbour’s emptying. It’s all standing behind him now.',g:'He’s built a wall of water.',c:'He’s pulling the tide towards him.'}})});
var X={overtime:['grow','It adds up'],ferry:['half','The river’s rising'],idol:['eat','You’re looking again'],quiz:['learn','He’s already had that question'],captain:['plate','A wall of water']};
Object.keys(X).forEach(function(k){BD.FOES[k].rule={k:X[k][0],n:X[k][1],d:BD.RULE[X[k][0]]};});
/* who can still be found in the colonies */
BD.players=function(){var G=BD.G;if(G.child||!G.f.courtdone||G.done.shin1)return [];return Object.keys(BD.SCENES).filter(function(k){var s=BD.SCENES[k];return s.col&&!G.done[k]&&(s.from||0)<=G.week&&BD.is(s.when);}).sort(function(a,b){return (BD.SCENES[b].gold||0)-(BD.SCENES[a].gold||0);});};
BD.CHANGES.push(['rulenight','At night nobody fights in the colonies. It’s your rule'],['rulephone','The telephones work in the colonies. It’s your rule'],['ruledays','Nobody dies in the colonies any more because of nineteen quiet days. It’s your rule'],['abeok','In Sendai there’s still bread'],['utook','The ferry to Kagoshima ran again'],['satakenames','Somebody’s looking for eighteen names']);
/* ---- what the map says about a place. The last line that's true counts ---- */
var T={Shibuya:[['','The crossing. At every green light two thousand people walk towards each other, and hardly anybody ever touches.'],['done:crow','It’s being decorated. Pumpkins, mostly.'],['shibuyadone','There’s a hole here, a hundred and forty metres across. The traffic lights round the edge still go green.'],['shibuyadone&courtdone','There’s a hole here, a hundred and forty metres across. On the fence somebody’s hung up the names, and somebody else brings a new pen every week.']],
Shinjuku:[['','Three and a half million people change trains here every day. At least eleven of them aren’t people.'],['shibuyadone','The station’s open. Nobody gets off.'],['courtdone','Tokyo Colony No. 2. Behind the wall it’s always the same time of day.'],['done:prep','It’s been cleared. Somebody’s swept the whole of Shinjuku, so that it’s tidy for the twenty-fourth.'],['shindone','There isn’t a Shinjuku here at the moment. They’re measuring it up again.']],
Ikebukuro:[['','If you meet at the owl, you find each other. Everybody else doesn’t.'],['courtdone','Tokyo Colony No. 1. In the theatre there’s a bathtub.']],
Sendai:[['','Zunda cakes, zelkova trees, and a school with something in a box.'],['done:sendai','A boy ate something here that he shouldn’t have. They’ve repaired the roof of the school.'],['courtdone','Sendai Colony. It’s very quiet.'],['abeok','Sendai Colony. In one street it smells of bread.']],
Sakurajima:[['','The volcano smokes, and people hang their washing out all the same.'],['courtdone','Sakurajima Colony. The ferry isn’t coming.'],['chiyook','Sakurajima Colony. The graves are very clean.'],['utook','Sakurajima Colony. The ferry came once.']],
Kawasaki:[['','Chimneys, a river, and a cinema that only shows terrible films.'],['done:cinema&junpeisaved','Chimneys, a river, and a cinema. In the seventh row somebody’s sitting who ought not to be able to sit there.'],['done:cinema&!junpeisaved','Chimneys, a river, and a cinema. Seat F7 stays empty.']],
'Nishi-Tōkyō':[['done:detention','The detention centre. Three went in. They’ve put up a fence, and a vending machine in front of it.']],
'Ōmiya':[['done:bridge','Under the bridge somebody’s drawn two chalk figures who are leaning on each other.']],
'Tokyo Station':[['','Platforms up to number 23. There are announcements for a number 24.'],['shibuyadone','No trains. The announcements are still running. They’re very polite.']],
'Chōshi':[['','Here the country stops.'],['done:open','Here the country stops. In November something came up out of the sea, and the beach is still facing the wrong way.']],
'Mount Fuji':[['','It’s always further away than it looks. Then suddenly it’s right behind you.']],
Ichinoseki:[['','If you’re Nobara’s age, you want to get away from here. If you’re older, you want to come back.']],
Ueno:[['','Pandas, pickpockets, and a shop for keys that you only find when you need one.'],['shibuyadone','The pandas have been taken away. Mrs Tokita hasn’t.']],
Umeda:[['','Here everybody stands on the other side of the escalator, and is right.']],Nara:[['','The deer bow. Nobody taught them. It’s probably better not to ask.']],'Kōya':[['','A hundred temples on one mountain, and a graveyard where somebody’s said to have been meditating for twelve hundred years.']],Nagasaki:[['','Rain, steep streets, and a bell.']],Hiroshima:[['','A river with seven arms. People are quiet here, when it gets to quarter past eight.']],Sapporo:[['','Ramen, snow, and no colony. Nobody knows why Hokkaidō’s been left out. They don’t like to ask, either.','courtdone'],['','Ramen, and eight months of snow, and four of looking forward to it.','!courtdone']],'Nikkō':[['','Three monkeys: see nothing, hear nothing, say nothing. In your job you can’t manage any of that.']],Kamakura:[['','The big Buddha’s hollow. You can go in. Something’s gone in before you.']],Aomori:[['','Apples, and a mountain where the living go to talk to the dead. There’s a car park.']]};
M.tale=function(i){var k=M.names[i],L=T[k],r='';if(!L||BD.G.child)return '';L.forEach(function(x){if(BD.is(x[0])&&BD.is(x[2]))r=x[1];});return r;};
/* the walls: round four places that you know */
M.walls=function(){var G=BD.G;return G.child||!G.f.courtdone||G.f.shindone?[]:['Ikebukuro','Shinjuku','Sendai','Sakurajima'].map(function(k){return {k:k,i:M.town(k)};});};
})();
