/* Blood Domain: the other moments in which time stands still, from 2006 to New Year 2019.
   Most of them are fields (m: moments): the node "f" is a map of places, each costs one moment and can be gone to once, and "z" is what comes of it,
   with everything you didn't do. What you save or lose comes back in later ones; BD.CHANGES lists it for the player.
   Canon in here: Riko Amanai, the village, the 24th of December 2017, Yūji's first death, the bridge, Yūta's vow, the end of the Zenin, the Culling Game and its colonies,
   Megumi, Yuki and Tengen, Gojō coming back on 19 November, Shinjuku, Kenjaku's end, Nobara's nail. Days the series doesn't name are ours.
   Not canon, and expensive every time: that Mai, Choso, the twins, Junpei or Gojō can live. */
(function(){
var BD=window.BD,W=BD.WHO;
Object.assign(W,{riko:{n:'A girl with a plait',d:''},geto:{n:'Suguru Getō',d:''},twins:{n:'Two little girls',d:''},megumi:{n:'Megumi Fushiguro',d:''},nobara:{n:'Nobara Kugisaki',d:''},maki:{n:'Maki Zenin',d:''},mai:{n:'Mai Zenin',d:''},yuta:{n:'Yūta Okkotsu',d:''},naoya:{n:'Naoya Zenin',d:''},
 choso:{n:'Choso',d:''},higuruma:{n:'Hiromi Higuruma',d:''},hakari:{n:'Kinji Hakari',d:''},panda:{n:'Panda',d:''},angel:{n:'Hana Kurusu',d:''},yuki:{n:'Yuki Tsukumo',d:''},takaba:{n:'Fumihiko Takaba',d:''},shoko:{n:'Shōko Ieiri',d:''},sukuna:{n:'Ryōmen Sukuna',d:''}});
W.yuji.real='Yūji Itadori';W.yuji.known='ringsdone';W.monk.real='Kenjaku';W.monk.known='opendone';

BD.pack({
/* ---- as a child ---- */
riko:{t:'The Girl at the Big Window',age:3,bg:'sea',event:1,m:2,b:`
# a
Okinawa, summer 2006. You’re three. It’s the first aquarium of your life, and in front of the biggest window in the world there’s a whale shark, and it’s got time.
In front of the glass there’s a girl standing. She’s fourteen, she’s got a long plait, and she’s looking at the fish as if she’d got to learn them by heart. Behind her there are two big boys. One’s got white hair and sunglasses. The other one’s got a fringe, and he’s smiling politely at everybody.
Nobody’s moving any more, only you, and the shark.
> Let go of the hand that you’re holding -> f
# f
You’re very small. You’ll only get to two of them before somebody picks you up.
> 🐚 The girl with the plait ~ You’ve got a shell in your pocket -> ri
> 🍡 The polite one ~ He’s holding a stick with dumplings on it -> ge
> 🕶️ The one with the white hair ~ He’s pulling faces at a fish -> go
> 🦈 Look at the shark ~ Let the big ones be big -> z ; free
# ri @riko
“For me?” She bends down to you. It’s a shell with a hole in it, not even a nice one. “I’ll be gone tomorrow, you know,” says the girl. “It’s an honour. Everybody says so.” Then her chin starts to wobble, and she’s laughing at the same time. “I’d like to have come *back* here, though.”
> “Again?” => It’s the word that you’re best at. “Yes,” says the girl. She’s pressing the shell very tight. “Again.” -> f ; keep:rikoshell
> Show her the shark => “I know,” says the girl. “It’s so *big*.” You stand next to each other with your noses on the glass. There are two marks left on it afterwards, one high up and one low down. -> f ; keep:rikoshark
# ge @geto
“Well, hello,” says the one with the fringe. “Have you lost somebody?” He squats down so that he isn’t so tall. You’re looking at his dumplings. “They taste better than what I usually have to swallow,” he says. It’s a joke. It’s only him who gets it.
> Take one => He’s watching you chew, and for a moment he looks quite happy. “That’s what we’re doing it for,” he says to the white-haired one. “For people like this one.” -> f ; keep:getosweet
> Give him your biscuit for it => He’s really eating it, dribble and all. “Fair’s fair,” says the boy. He’ll keep on doing sums like that, until one day one of them doesn’t come out. -> f ; keep:getosweet ; keep:getobiscuit
# go @gojo
He’s pushed the sunglasses up, and there’s sky behind them. “What are you looking at?” he says. “I’m the strongest.” You think about it.
> “No. Him.” => You’re pointing at the shark. The one with the fringe has to sit down for laughing. The white-haired one looks at the shark for a long time. “All right,” he says. “Second.” -> f ; keep:gojoshark
# z
Somebody picks you up. The girl’s waving, you’re waving, and the shark’s turning round.
The two boys had promised her that she could go home, if she’d like to. She’d said yes. That was on the next day, underground, and there was a man there who didn’t care about any of it.
You don’t know that. You only know that the evening news is on, and your mother’s switching over.
?rikoshell| In a box with evidence there’s a shell. Nobody’s ever been able to say what it’s evidence of.
> Fall asleep in the car -> end ; keep:rikodone ; mark:In 2006 you met Riko Amanai at an aquarium. She’d have liked to come back.`},

twins:{t:'Platform for Two',age:4,bg:'station',event:1,b:`
# a @twins
September 2007. The train’s late. On the bench opposite there are two girls, about as old as you are. One’s fair and one’s dark. They’ve got bruises that are all the colours, and they’re holding each other as if somebody’d counted them wrong before.
?getosweet| Next to them there’s the polite one from the aquarium. He’s got blood on his cuff. He looks at you, and he doesn’t recognise you, and then he does. “You’ve got big,” he says. The smile’s the same. Only there’s nobody behind it holding it up.
?!getosweet| Next to them there’s a tall boy with a fringe. He’s smiling politely, and he’s got blood on his cuff.
You’ve got a pancake, with strawberries. You’d been good.
> Give it to the girls => They don’t take it. They look at the tall one first, to see whether that’s allowed. It’s allowed. Then it’s gone in four seconds, and the dark one licks the paper. “That’s called a crêpe,” says the tall one gently. “You can have one every day now.” -> b ; keep:twins
> Eat it, quickly => They’re watching every bite. You’ll never like strawberries as much again. -> b
> “Who did that to you?” => “Nobody any more,” says the fair one. -> b ; keep:twinsasked
# b @geto
“Do you see that, too?” asks the tall one. There’s something sitting on the station clock. You nod. “Then you’re one of us. Remember that,” he says, “when the others explain to you who’s human and who isn’t.”
The train comes in. A hundred and twelve people lived in the village behind the hill. You’ll hear the number in the evening.
> Wave => All three of them wave back. -> end ; keep:twinsdone ; mark:In 2007 you sat opposite Suguru Getō on a platform, a few hours after the village.
> “My mum says that everybody is.” => He stops, with one foot on the step. For a moment you think that he’s going to stay standing there. Then one of the girls pulls at his sleeve. -> end ; keep:getoheard ; keep:twinsdone ; mark:In 2007 you told Suguru Getō that everybody’s human. He nearly missed his train.`},

y14:{t:'A Hundred Demons',bg:'city',event:1,m:3,b:`
# a
It’s the 24th of December 2017. A man in a monk’s robe has declared war on everybody who can’t see curses. A thousand in Shinjuku, a thousand in Kyoto. He’s announced it like a concert.
?!clan:none| All the grown-ups have gone. They’ve put on their good coats, the ones you’re meant to be buried in. “You’re the oldest one here,” your mother said to you. There are six small ones sitting in the big room.
?clan:none| Since this afternoon every crow’s been flying in the same direction, and in your block the electricity’s off. The small ones from the second floor have come up to you, because you’ve got the torch.
?getosweet| You know the face on the poster. He gave you a dumpling once.
Then the snow stops in the air. Something’s scratching at the front door.
> Think, quickly -> f
# f
You’re fourteen, and you can’t be everywhere tonight.
> 🚪 Go out to it ~ Something’s scratching at the front door -> out / outl ; fight:gum
> 🕯️ Put the lights on ~ Every candle, every torch -> li
> 📖 Tell the small ones a story ~ Louder than the scratching -> st
> 🐦 Follow the crows ~ To where it’s really happening. The small ones will be on their own -> cr
> 🎄 Sit down with the small ones ~ Whatever comes, comes -> z ; free
# out
It’s got snow on it, and it’s hardly bigger than a dog. You stay standing outside for a bit, so that the small ones don’t see your hands. “Who was it?” asks the smallest one. “Wrong address,” you say.
> Back in -> f ; body+1 ; keep:pdoor
# outl
You only just get the door shut again, and you’re leaning on it from the inside with your whole back, until morning if it has to be. The smallest one’s leaning next to you. She only comes up to the letterbox. It helps.
> Hold on -> f ; body+1 ; hurt:10 ; keep:pdoor
# li
It’s so bright that the small ones think that this is what Christmas is. They like it best where people are afraid, and nobody is.
> Light one more -> f ; energy+1 ; keep:plight
# st
It’s about a coat that nobody wanted to wear. You don’t know where you’re getting it from. At the end even the scratching’s listening.
> “And then?” ask the small ones -> f ; control+1 ; keep:pstory
# cr
You run until your lungs hurt. There’s a side street behind the school in the mountains, and snow that’s got red in it. A man in a monk’s robe’s sitting against the wall. He’s only got one arm left. In front of him there’s somebody standing with white hair, and he’s got his back to you.
You ought not to see this. Nobody ought to.
> ?getoheard| “He was nice to me once!” => They both turn round. “Oh,” says Suguru Getō. “That’s the one with ‘everybody is’.” He’s laughing, and it hurts him. “I never found the answer to that.” The white-haired one says something to him, very quietly. And Getō’s still laughing about it when it’s over. It’s the real one, the laugh from the aquarium. -> f ; keep:getoend ; energy+1
> ?getosweet&!getoheard| Hold out a dumpling. You’ve still got one, from the stall => He’s looking at it. “Second one,” says Suguru Getō. “I still owe you, then.” The white-haired one takes it from you, and gives it to him, and stays squatting in front of him. You go backwards round the corner. You don’t hear the rest. -> f ; keep:getoend ; energy+1
> Go away, backwards => You hear only one sentence, and somebody laughing about it as though they were sixteen. Then nothing. The white-haired man stays standing there for a very long time. He doesn’t have anybody fetch the body. You think that that’s odd. It’ll turn out to be the most expensive mistake of his life. -> f ; keep:getobody ; control+1
# z
?pdoor/plight/pstory| At half past five it gets light. Six small ones are asleep in a heap, and none of them’s missing. You’ve counted.
?!pdoor&!plight&!pstory| When you come home, the front door’s open. The small ones are sitting in the wardrobe, five of them. The sixth one’s in hospital. She’ll be all right. She asks about you first. You wish she’d shouted.
In the morning the grown-ups come back. Not all of them.
> ?getoend| Keep it to yourself => You were there when Suguru Getō died. You know what his face looks like when he’s dead. Remember that. -> end ; mark:On Christmas Eve you saw a man die, and he was laughing. ; keep:paradedone
> ?!getoend&pdoor| Go to bed -> end ; mark:On Christmas Eve you went outside and shut the door behind you. ; keep:paradedone
> ?!getoend&!pdoor&plight| Blow the candles out -> end ; mark:On Christmas Eve you lit every candle in the house. ; keep:paradedone
> ?!getoend&!pdoor&!plight&pstory| Go to bed, hoarse -> end ; mark:On Christmas Eve you told a story, louder than the scratching. ; keep:paradedone
> ?!getoend&!pdoor&!plight&!pstory| Go to bed. You won’t sleep -> end ; mark:On Christmas Eve you weren’t where you were needed. ; keep:paradedone`},

/* ---- July 2018 ---- */
detention:{t:'Three Went In',friday:5,bg:'yard',event:1,m:3,b:`
# a
Friday, 13 July 2018, in Nishitōkyō. It’s raining on a youth detention centre. Over the roof there’s a thing hanging like an unborn child, and everybody with eyes to see it has gone quiet.
Three first years went in. Three, because nobody else was free. There are five people inside who might still be alive. That’s what it says on the form.
?side:sorcerer| Class B’s been given the fence. “*Hold the fence*,” says Kirishima, in a voice that you could cut tin with. “They’ve sent three children into that, and to us they’ve given a *fence*.”
?side:curse| “We’re only here for the scrap,” says Rei. You’re standing under a bridge with a barrow. Nobody’s collecting scrap.
?kin:yuji| One of the three’s your cousin. He ate a finger three weeks ago, because he’s Yūji, and because somebody’d have died otherwise.
> Look round -> f
# f
Whatever happens in there is happening now. Out here you’ve got a few moments.
> 👩 The woman at the fence ~ She’s holding a wash bag. “Is Tadashi in there?” -> mo
> 🧱 The back wall ~ Somebody’s knocking, from inside, in threes -> ba / bal ; fight:warder
> 🐕 The white dog ~ It’s come out of the building on its own, and it’s limping -> do
> 🌧️ The roof ~ You can see into the yard from there -> ro
> ⏳ Wait at the fence ~ That’s the order -> z ; free
# mo
“He forgets his toothbrush,” says the woman. “I said to them that I’d bring it.” Her name’s Okazaki. She’s got a son in there who drove his car into a little girl, without a licence, and killed her. She knows that. She’s brought the toothbrush all the same.
> Hold the umbrella for her => You don’t say that it’ll be all right. She notices that you aren’t saying it. She takes your arm. Later a boy will come to her door with a name tag, and he’ll say sorry for something that he couldn’t have changed. She’ll let him in, because of the umbrella. -> f ; keep:mother ; control+1
> “You’ve got to go. Please.” => She goes, backwards, with the wash bag. She’s got to be told by letter. But she isn’t standing there when it comes over the wall. -> f ; keep:mothergone ; ppl+1
# ba
The wall’s got a crack in it now, as wide as a grown man who’s breathing in. There are two warders, and a lad with a shaved head. He’s the one who was knocking. “In threes,” he says, “otherwise they think that it’s the pipes.”
> Get them over the fence => The form said five people. It’s got to be corrected now. Nobody’ll ever find out who by. -> f ; ppl+3 ; keep:three
# bal
You couldn’t get it off the wall. But you’ve loosened a stone, and through the gap comes a hand, and you pull. It’s only one of them who gets through.
> “There are two more!” => You know. You heard the knocking. Then you didn’t hear it any more. -> f ; ppl+1 ; hurt:15
# do
It’s white with a sign on its forehead, and it’s the only one of two that’s left. Behind it comes Fushiguro, with a girl under his arm. She’s got nails in her fist, and she’s swearing without opening her eyes.
“Itadori’s still in there,” he says. He’s sixteen kinds of calm. “He told me to give a signal when we’re out.” The dog howls. You’ve never heard anything that lonely.
> Take the girl off him => “Hospital,” says Fushiguro. “Any one.” He’s turning round again. The dog licks your hand first, as if it were writing something down. -> f ; keep:dog ; ppl+1
> Go back to the wall with him, and wait => He doesn’t say a word for ten minutes. Then he says: “I saved him because I felt like it. It wasn’t fair.” You think that it’s the first time he’s told anybody. -> f ; keep:dog ; keep:megumitalk
# ro @yuji
From up here you can see the yard. There’s a boy standing in the rain with somebody else’s smile on his face, and there’s a hole in his chest. He’s holding his own heart in his hand, like something that he’s found.
Then the marks go from his face. He looks about, for the first time in a while. He sees Fushiguro. He sees you, up on the roof.
“Live a long life, all right?” says the boy.
> Climb down, as fast as you can => You’re too slow. Everybody’d have been. He’s lying on his back, and it’s raining on his face, and he’s fifteen. -> f ; keep:sawdie ; energy+1
> Take your cap off -> f ; keep:sawdie
# z
At six minutes past four the thing over the roof comes down like a wet cloth. Then there’s only rain.
Three went in. Two came out. In the evening somebody’ll write that he died, and a line underneath it: vessel destroyed. It’ll sound relieved.
?mother| Mrs Okazaki’s still standing there. “Then that boy’s got a mother somewhere, too,” she says.
?kin:yuji| He hasn’t. He’s only got you. You sign for his shoes.
> ?kin:yuji| Sit down next to the table he’s lying on => It’s cold in there. You tell him about grandfather’s radio. Then he sits up, stark naked, and says: “I’m starving.” Somebody with a blindfold sticks his head round the door. “Ah,” says Satoru Gojō. “That’s a bit awkward. Can you keep a secret for two months?” -> end ; keep:knewalive ; keep:detentiondone ; pts+2 ; xp+70 ; bond:yuji+2 ; log:Yūji died in July, and then he was hungry. You’re one of four people who know.
> ?!kin:yuji| Write his name on the fence, small => Yūji Itadori. Fifteen. *Live a long life*, you write underneath. It’s an odd thing to be asked for. You’ll try. -> end ; keep:detentiondone ; pts+2 ; xp+70 ; log:Three first years went into a detention centre. A boy you didn’t know told you to live a long life.`},

/* ---- October 2018 ---- */
bridge:{t:'Please Hold the Line',friday:18,bg:'bridge',event:1,m:3,b:`
# a
Friday, 12 October 2018. In three weeks four people have died, all of them at home and all of them in front of a glass door that opens by itself. All four had complained to the caretaker about it beforehand: the door kept opening, and there wasn’t anybody there.
All four had been to Yasohachi Bridge at night, years ago, for a dare. If you went under it, you got a number. Now the numbers are being called.
At 21:14 your telephone rings. “Hello,” says a man’s voice. “I’m from the driving school. My door won’t shut any more.”
> “Don’t hang up.” -> f
# f
The bridge is two hours away. The first years are on their way there already. You’ve got a man on the telephone, and a door.
> ☎️ Stay on the line ~ His name’s Mr Sakaki, and he’s talking about roundabouts -> li
> 🚪 His flat ~ Third floor. The lift’s taking its time -> fl / fll ; fight:caller
> 🌉 The bridge ~ To where it’s coming from -> br
> 📇 The numbers before him ~ Four people. Did anybody go in with them? -> nu
> 🌃 Leave it to the first years ~ They’re good -> z ; free
# li
He teaches people how to park. He went under the bridge at seventeen, because of a girl called Yumi. “I didn’t even like her that much,” says Mr Sakaki. “I’ve never told anybody that.” In the background a door’s opening. *Bing-bong.*
> “Tell me how to do a roundabout.” => “You’ve got to look right,” says Mr Sakaki. His voice is getting steadier. “Always right. And nobody ever does.” It doesn’t like it when they’re not afraid. It’s got to wait. -> f ; keep:roundabout ; control+1
> “Go into the bathroom. It’s got a door that’s only got a handle.” => You hear him lock it. *Bing-bong*, it says politely, outside. -> f ; keep:bathroom
# fl
It’s standing in front of the glass door with its number in its hand, like somebody at the baker’s. When it’s gone, the door shuts, for the first time in three weeks. Mr Sakaki’s sitting in the bath in his coat.
> Give him his number back => Eighteen. He tears it up, very small, and puts it in the bin, and then takes the bin outside. -> f ; ppl+1 ; keep:sakaki
# fll
It’s pushed you down half a flight of stairs. But as long as it was pushing you, it wasn’t pushing the bell. You’re lying on the landing and holding on to its foot.
> Don’t let go => It’s got a job to do. So have you. -> f ; hurt:15 ; keep:foothold
# br
You only get there when it’s over. There’s mist, and a stream, and it smells of iron. The girl with the hammer’s sitting on the bank, being sick, and next to her there’s a boy holding her hair.
On the other side there’s something lying in the reeds that used to be somebody. It’s got a back with a face on it, and it’s crying, or it was. A bit further on there’s his brother. They’re holding hands. They’d almost got to each other. They managed the last metre, too.
> Listen. He’s still saying something => “Big brother,” says the smaller one. “Tell big brother that it didn’t hurt much.” You don’t know who that is. You nod. It’s an order now. -> f ; keep:brothers ; energy+1
> Cover them up => You’ve only got one jacket. It’s enough for both of them, they’re lying so close together. -> f ; keep:brothers
> Look after the first years => “They had *names*,” says the girl. “They were called something.” She wipes her mouth. “And I’d do it again. That’s the disgusting part.” -> f ; keep:nobaratalk ; bond:nobara+1
# nu
Four names. A sister’s sitting at the second one’s flat. “She said there was somebody at the door,” she says. “I told her that she ought to get more sleep.”
> “It wasn’t your fault. I can prove it.” => You can’t. You’re lying, well, and for a long time. She sleeps that night. You’ll have to answer for it one day, in front of somebody who’s very exact. -> f ; keep:liedwell
> Tell her the truth => She doesn’t believe a word of it. Then she looks at the door, and it opens. *Bing-bong.* You both jump. It’s only the neighbour. She believes you now. -> f ; keep:toldtruth
# z
At ten to one, two hours away, it’s over. *Bing-bong*, says a door on the third floor. This time it’s a neighbour.
?sakaki/roundabout/bathroom/foothold| Mr Sakaki rings again at one. “It’s shut,” he says. He’s crying. “It’s really shut.” He’s offered you twenty free driving lessons. You’re fifteen.
?!sakaki&!roundabout&!bathroom&!foothold| You ring Mr Sakaki. It rings for a long time. Somebody answers, and it’s a policeman.
?brothers| You’ve got a sentence with you that belongs to somebody else.
> ?sakaki/roundabout/bathroom/foothold| “I’ll look right. Always.” -> end ; keep:bridgedone ; keep:sakakilives ; ppl+1 ; pts+2 ; xp+90 ; log:Mr Sakaki’s door shuts again.
> ?!sakaki&!roundabout&!bathroom&!foothold| Hang up => You’d told him not to. -> end ; keep:bridgedone ; pts+1 ; xp+60 ; log:You told Mr Sakaki not to hang up, and then you did.`},

/* ---- 31 October, one more part: only if you gave them the pancake ---- */
shib45:{t:'Two Girls and a Finger',when:'twins',bg:'station',event:1,clock:'23:17',then:'shib5',b:`
# a @twins
On the lower level two girls run past you, one fair and one dark. You’d know them anywhere. They’ve got new shoes, and their eyes are ten years old.
“You’re the one with the crêpe,” says the dark one. She stops.
“That man’s got his body,” says the fair one. “The monk. He’s walking about in Mr Getō. He’s smiling with his *mouth*.” In her fist there’s something wrapped in paper, and it’s giving you toothache just to look at it. “We’ll wake *him* up. And then we’ll ask him to kill him.”
Round the corner there’s a boy in a red hood, unconscious against a pillar.
> “He doesn’t do anything for anybody. He’ll kill you before you’ve finished asking.” -> tk / go ; test:control|9
> ?getoend| “I was there when he died. He was laughing. He’d want you to eat.” => They look at each other. It’s a very long look. “What did he say?” asks the dark one. You tell her, all of it, word for word, and the train indicator’s flickering, and nobody’s dying for a whole minute. -> tk
> Take the finger off them -> tk / go ; test:body|9
# tk
The fair one puts the finger down on the floor, very carefully, like something that’s asleep. It doesn’t help. Somebody else has got ten more of them, and he’s in a hurry, and he’s got no manners. A minute later *he* wakes up after all.
But there’s nobody kneeling in front of him any more. They’re already on the stairs.
> Push them up in front of you => At the top they’re standing in the light of the advertisements, two girls in school uniform who can’t think of anywhere to go. “There’s a stall at the station in Ebisu,” you say. “With strawberries.” -> end ; keep:twinssaved ; ppl+2 ; pts+2 ; xp+80 ; log:Nanako and Mimiko are alive. They’d wanted to ask somebody for something who’s never given anything to anybody.
# go @sukuna
They’re faster than you are. You get round the corner, and they’re already on their knees.
“You’ve got two minutes,” says somebody with the boy’s mouth. And then: “Did you think I’d let myself be ordered about, for a finger or two?” It isn’t loud. There’s only a sound as if somebody were cutting paper.
He looks at you, and yawns, and goes to do something more interesting.
> Pick up what’s left. A telephone, with a cat on it => There are four thousand pictures on it. There’s a crêpe on nearly every one. -> end ; keep:twinsdead ; pts+1 ; xp+50 ; log:Nanako and Mimiko asked Sukuna for something. He isn’t somebody who you ask.`},

/* ---- November 2018 ---- */
rings:{t:'The Boy With the Ring',friday:22,bg:'ruin',event:1,m:3,b:`
# a @yuta
Thursday, 8 November 2018. There aren’t any people in Tokyo any more. There are ten million curses, and nine wards without light, and a boy in a white jacket with a sword on his back who’s walking down the middle of the motorway.
“Excuse me,” he says. He really says that. “I’m looking for Yūji Itadori. I’ve got to execute him.” On his finger there’s a ring. Behind him there’s something that’s too big for the street.
?kin:yuta| He sees you, and all the air goes out of him. “Oh no,” says Yūta. “Not *you*. You were supposed to be at Mum’s.”
In the underground car park on the other side of the road there are forty people waiting for you to say that they can come out.
> Give yourself a moment -> f
# f
He’s polite, he’s the strongest one still walking about, and he’s meant to kill a boy who’s fetching old people out of cellars two streets away.
> 🗡️ The one with the sword ~ He’s waiting for an answer -> yu
> 🚗 The underground car park ~ Forty people, and one torch -> ca / cal ; fight:swarm
> 🧥 The boy in the red hood ~ Somebody ought to tell him -> yj
> 🍶 The man on the bonnet ~ Dyed hair, good kimono, bad mood -> na
> 🚦 Stay out of it -> z ; free
# yu @yuta
“He killed a lot of people,” says Yūta Okkotsu. “It wasn’t him. But they’re dead.” He’s turning the ring. You’ve learned to look at hands. They’re the hands of somebody who’s made a promise, and it’s got two sides.
> “You’ve *already* promised somebody, haven’t you? Not to.” => It’s quiet. “They wanted a Binding Vow from me,” says Yūta. “I’ve got to kill him. It doesn’t say anywhere for how long.” He puts a finger to his lips. He looks a bit younger when he’s got a secret. -> f ; keep:yutatold ; control+1
> “Then you’ve got to go through me.” => “All right,” says Yūta, sadly. He’s standing behind you. You didn’t see it. “That was very brave,” he says. “Please have a lie-down now.” And something enormous puts you down on a traffic island, as carefully as a doll. -> f ; keep:yutabrave ; hurt:10
# ca
They come out by torchlight, one after the other, holding hands. It’s got used, the city, to that sort of queue. Right at the front there’s the banana. He’s got a hi-vis vest on now.
> Count them => Forty. -> f ; ppl+40 ; keep:carpark
# cal
It’s cockroaches, and there’s one that’s thinking for all of them. You can only hold the ramp for as long as you can hold your breath. Twenty-three of them get by you.
> Go back in for one more => Twenty-four. -> f ; ppl+24 ; hurt:15 ; keep:carpark
# yj @yuji
He’s carrying a grandmother on his back, and she’s telling him off. When he sees you, he takes one step back, so that he isn’t standing too close to you.
?yujijacket| He’s still got your jacket. He’s washed it. There’s a man with two bunches of hair next to him, who’s looking at you as if you’d touched something of his.
?!yujijacket| There’s a man with two bunches of hair next to him, who’s looking at you as if you’d looked at something of his.
?kin:yuji| “You can’t be here,” says Yūji. “When he wakes up again, I don’t want you to be the one who’s standing next to me.” It’s the first time in fifteen years that he’s told you to go home.
> ?brothers| “Are you somebody’s big brother?” you ask the other one => He goes quite still. You tell him the sentence. *That it didn’t hurt much.* You tell him about the reeds, too, and the hands. Choso doesn’t say anything. He sits down on the kerb, and he’s a hundred and fifty years old, and he puts his hands over his face. “They were holding hands,” he says. You sit next to him until the grandmother gets cross. -> f ; keep:chosoknows ; pts+1
> “There’s somebody coming who’s got to kill you.” => “Yes,” says Yūji. “That’d be all right.” You could shake him. The grandmother does it for you. -> f ; keep:warnedyuji
> ?kin:yuji| “I’m staying. Grandfather said: be with people.” => He’s got to put the grandmother down. He wipes his nose on his sleeve, and laughs, and it sounds rusty. “That’s cheating,” says Yūji. -> f ; keep:stayedyuji ; bond:yuji+3
# na @naoya
“A woman who can’t walk three steps behind a man ought to be stabbed in the back,” says the man on the bonnet by way of a greeting. “I’m Naoya. I’ll be the head of the Zenin. I only need Megumi Fushiguro dead for it.”
?kin:naoya| “Oh,” he says then. “It’s *you*. I’d hoped that you’d been in Shibuya.” You’ve grown up with that voice on the other side of a paper wall.
> “He’s at the harbour.” He isn’t => He’s off so fast that the kimono’s only catching up with him afterwards. It’ll cost him half a day. You’ve never enjoyed a lie so much. -> f ; keep:liedwell ; keep:naoyalost
> ?!liedwell| Say nothing, loudly => He’s looking at you for slightly too long. Then somebody calls, and he’s got somebody else to look down on. -> f ; control+1
# z
In the end it all happens within one minute, under a motorway bridge. Yūta puts the sword through Yūji Itadori’s chest, right through the heart, and holds on to him, and the one with the bunches is screaming.
?yutatold| You’re the only one who doesn’t look away. That’s why you see it: the hand on the back of his neck, and the light in it. He’s killing him, and he’s bringing him back, and it’s one single movement. *It doesn’t say anywhere for how long.*
?!yutatold| It’s so quiet that you can hear the ring click against the hilt. You’ve been sick, behind a pillar. You only find out two hours later that he’s sitting up again and asking for something to eat.
?warnedyuji| “You knew that somebody’d come,” says Yūji afterwards. “Thanks for telling me. I could wash my face first.”
> ?yutatold| “How long did you practise that?” => “Never,” says Yūta, and now his hands *are* shaking. You’ve got a friend with a sword. You’ll need one. -> end ; keep:ringsdone ; keep:yutafriend ; pts+2 ; xp+110 ; log:You saw Yūta Okkotsu kill Yūji Itadori, and bring him back, and you were the only one who’d known.
> ?yutatold&!tool:rope| “Can I have that? The black thing round your wrist?” => It’s a piece of rope, from somebody in Africa who nearly wept when he gave it away. “It gets shorter every time,” says Yūta. “Like most things.” He ties it round your wrist. He does a bow. -> end ; keep:ringsdone ; keep:yutafriend ; tool:rope ; pts+1 ; xp+110 ; log:You saw Yūta Okkotsu kill Yūji Itadori, and bring him back. He gave you the Black Rope.
> ?!yutatold| Go and see whether it’s true => It’s true. He’s eating. “Sorry,” says Yūji, with his mouth full. -> end ; keep:ringsdone ; pts+1 ; xp+90 ; log:Yūji Itadori was dead for the second time, for about four minutes.`},

zenin:{t:'The House That Went Quiet',friday:22,bg:'house',event:1,m:3,b:`
# a
Saturday, 10 November 2018. The old man’s dead. In the house of the Zenin they’re reading out a will, and in the armoury a girl with a burned face is looking for a weapon. Everything that’s sharp has been cleared out of it. They were expecting her.
?clan:zenin| It’s your house. You know which floorboard creaks. Today all of them are creaking.
?clan:fushiguro| You’re from the branch that got out. You’ve still got a key. It’s from 1961, and it fits.
?!clan:zenin&!clan:fushiguro| You’ve brought a letter for them, from the school. It isn’t important. You’ll never find out what’s in it.
?kin:maki| Maki’s your sister. You were told to wait in the car. Mai’s sitting next to you, and she’s got her hand on the door handle. “She’ll do something stupid,” she says. “She always does it *first*.” Then the seat next to you is empty.
When the bell stops ringing, nothing’s moving any more.
> Go in -> f
# f
There’s a sword leaving its sheath somewhere. There are fifty swordsmen getting up from their cushions. And there’s the kitchen.
> 🍚 The kitchen ~ Nineteen women, two children and a cook who’s ninety -> ki
> ⚔️ The room under the armoury ~ A father’s down there with his two daughters. This’ll be very hard -> og / ogl ; fight:ogi
> 🌸 The old woman on the veranda ~ She’s sewing. Her hands are shaking -> gm
> 🏯 The wardrobe with the scrolls ~ Four hundred years of who’s worth something -> ar
> 🚪 Go back out, and shut the gate behind you -> z ; free
# ki
“We’ve got to have lunch for sixty on the table at one,” says the cook. She’s been saying that for seventy years. Behind her the women are standing and holding their knives by the wrong end.
> “There won’t be sixty. Take the back way. *Now*.” => It’s the first order in that kitchen that’s ever had a “please” in it. They take their aprons off first, and fold them up. -> f ; ppl+22 ; keep:kitchen
> ?clan:zenin| “You raised me,” you say to the cook. “I’m carrying you.” => She weighs less than the rice used to. “Put me down, {boy},” she says. “I’ll only go through the *front* door.” So the whole kitchen goes through the front door. It’s never done that before. -> f ; ppl+22 ; keep:kitchen ; energy+1
# og @mai
He’s lying there with his mouth open. He’d never have thought it: not of you. You’ve got half of his sword in your shoulder. Behind you there are two girls, exactly the same, one of them with a hole in her stomach and the other one with two.
“You idiot,” says Mai to you. She’s white as paper. “I’d just *decided* something.”
> “Decide it again in fifty years.” => She laughs, and blood comes with it. You carry one of them, and Maki, who can hardly stand up, carries the other one. She’ll never be what she could have been today. They’re both alive. You’ll find out later what that costs. -> f ; keep:maisaved ; hurt:20 ; pts+2
# ogl @mai
You didn’t even see the blade. You’re lying next to them on the stone floor, and Ogi Zenin’s wiping his sword, and he’s sorry only for himself.
“I always hated it, being a sorcerer,” says Mai to her sister. She isn’t speaking to you. She’s got Maki’s head in her lap. Something’s growing under her hand, out of nothing, and it’s taking everything that she’s got. “Promise me that you’ll break all of it.”
> Shut your eyes. It isn’t yours => When you open them, there’s one girl left, and she’s holding a sword, and she’s breathing like somebody who’s never got enough air before. She takes you up the stairs under one arm. -> f ; keep:maiend ; hurt:25
# gm
“It’s for my daughter,” says the woman. She’s the twins’ mother. It’s a girl’s kimono, for a festival that was thirteen years ago. “I always walked three steps behind him. I thought that then he’d leave them alone.”
> “You can still walk in front.” => She looks at the needle in her hand for a long time. Then she stands up. Later they’ll find Naoya Zenin in the corridor, and he’d beaten everybody’s speed in his life, only not that of a woman with a kitchen knife who’d been waiting for twenty years. -> f ; keep:mothertwins ; control+1
> Take her out with you => She’s letting herself be led like a child. At the gate she stops. “I’ve left something on the stove,” she says, and she’s gone back in before you can say anything. -> f
# ar
There’s one scroll for every child. TALENT, it says on them, or it doesn’t say anything.
?clan:zenin| Yours is quite far down. There’s only half a sentence on it. You read it. You wish you hadn’t.
> Burn them => They burn very well. It’s four hundred years, and it takes four minutes. -> f ; keep:scrolls ; energy+1
> ?!tool:dragon| There’s a long case behind them. Take that => They’ve cleared the armoury, but nobody thought of the wardrobe. It’s a sword with a spine. It looks at your hands, and at what’s been done to them, and it seems to be pleased. -> f ; tool:dragon
> Put them in your bag => Somebody’s got to be able to prove what it was like. -> f ; keep:scrollskept
# z @maki
?maisaved| In the yard fifty men are standing in a circle, and in the middle there’s Maki Zenin. She’s got a hole in her stomach, and glasses with a crack in them. She isn’t strong enough for this. She does it all the same, and you do the other half, and it takes until dark. When it’s over, half of them have got away. They’ll remember you.
?!maisaved| She comes up the stairs. It isn’t the same person. There’s no cursed energy left in her at all, not a drop, and everybody in the yard suddenly understands, much too late, what a person like that can do. It takes her four minutes. It’s like somebody clearing a table.
?!maisaved&clan:zenin| At the end she’s standing in front of you. You’ve got the same name as they had. She looks at you for a long time. “You carried the rice,” says Maki. “I remember that.” She walks past you.
?kitchen| At the bottom of the hill there are twenty-two women in the snow, without their aprons, waiting for the bus.
?!kitchen| In the kitchen the rice has boiled over. There’s nobody there any more. You don’t know whether they got out. You’d have had one moment to find out.
> ?maisaved| “What do we do with the house?” => “Nothing,” say both of them at the same time. It’s the first thing in their lives that they’ve agreed on. -> end ; keep:zenindone ; pts+3 ; xp+130 ; log:The house of the Zenin fell, and both of the twins walked out of the gate.
> ?!maisaved| Shut the gate => It’s never been shut from the outside before. -> end ; keep:zenindone ; keep:maidead ; pts+2 ; xp+100 ; log:The house of the Zenin went quiet. Mai stayed there.`},

court:{t:'In the Name of the People',friday:23,bg:'court',event:1,b:`
# a
Monday, 12 November 2018. Everybody with a mark on their forehead’s got to be in a colony by today, or they die. That’s one of eight rules. Somebody’s thought it up as if it were a board game: points for killing, five for a sorcerer, one for everybody else.
You go into Tokyo Colony No. 1. On your shoulder there’s something small sitting now, with a clock for a tummy. “WELCOME, PLAYER,” it says. “YOU HAVE NO POINTS.”
In an empty theatre there’s a man sitting in a bathtub, fully dressed, with his shoes on. He’s got a hundred points. He used to defend people who’d been innocent.
> “Is this seat taken?” -> b
# b @higuruma
“Hiromi Higuruma,” says the man. “I was a lawyer. I’d got my eyes open the whole time, you know. It only makes you tired.” He gets up. The water runs out of his sleeves. He’s holding a little hammer. “I’ll have to try you. It isn’t personal. It never was.”
The theatre turns into a courtroom. High up over it there’s somebody with her eyes sewn shut, and she knows everything about you.
> Stand where the accused stands -> c
# c
“{N},” says the one with the sewn-up eyes.
?miogone/mioforgot| “IS ACCUSED OF HAVING LEFT A TEN-YEAR-OLD GIRL WITHOUT ASKING HER.”
?!miogone&!mioforgot&waited| “IS ACCUSED OF HAVING WAITED FOR TEN MINUTES IN SENDAI, WHILE A CHILD WAS SITTING IN A LOCKER.”
?!miogone&!mioforgot&!waited&letgo| “IS ACCUSED OF HAVING LET A MURDERER GO, ON 28 SEPTEMBER, AND WAVED.”
?!miogone&!mioforgot&!waited&!letgo&liedwell| “IS ACCUSED OF HAVING LIED, WELL, AND FOR A LONG TIME.”
?!miogone&!mioforgot&!waited&!letgo&!liedwell| “IS ACCUSED OF HAVING PUT DOWN A FATHER BEHIND A PRIMARY SCHOOL IN KAWASAKI, IN SEPTEMBER.”
It’s true. In the evidence envelope there’s something that only you can know. Higuruma’s got one like it. He hasn’t opened it yet. He’s looking at you.
> “It’s true. I did it.” -> co
> “It wasn’t like that.” Defend yourself -> dfw / dfl ; test:control|10
> Say nothing. That’s your right -> si
# co @higuruma
It gets quiet. The hammer’s hanging in the air. “You could have denied it,” says Higuruma. “I’d never have been able to prove it.”
“But it’s true,” you say.
He’s sitting down on the judge’s bench. He doesn’t look at you, but at a row in the stalls where nobody’s sitting. “That’s the second one today,” he says. “There was a boy here who confessed to Shibuya. It wasn’t even *him*.” He’s putting the hammer down. “I’d stopped believing that there was anybody like that. I was so sure.”
> “What do you do now?” -> pt ; keep:confessed ; pts+2
# dfw @higuruma
You talk. You leave nothing out, and you don’t make anything prettier, but you say how it was: how much time there was, and who was there. The scales are moving. “NOT GUILTY,” says the one with the sewn-up eyes. Higuruma’s eyebrows go up. “I had eleven years of practice,” he says, “and I hardly ever heard that.”
> Bow -> pt ; keep:acquitted ; control+1
# dfl
“GUILTY,” says the one with the sewn-up eyes. “CONFISCATION.” It’s as if somebody had pulled a plug out. You’re reaching for what you’ve been able to do since the slide, and there’s nothing there. And he’s coming towards you with a hammer that’s as big as he is.
> Then without -> dw ; hurt:20
# dw
You’ve got two hands, and a chair from the stalls. You aren’t winning. You only keep getting up again. After the sixth time he stops. “Why do you keep doing that?” asks Higuruma. He really does want to know. “Because I did it,” you say from down there. “I still don’t want to die, though.”
> Get up a seventh time => He’s put the hammer away. -> pt ; keep:confessed ; body+1
# si @higuruma
“Silence isn’t an admission,” says Higuruma. “But I’ve stood next to a lot of people who kept quiet, and I always heard it.” The hammer comes down once, not even hard. You’re missing a year’s worth of yen, and a tooth.
> “And now?” -> pt ; yen-15000 ; hurt:10
# pt @higuruma
“With a hundred points you can add a rule,” says Higuruma. “I’ll give mine to the boy from Shibuya. He wants people to be able to give points to each other.” He’s pushing something over to you. It’s glowing. “A second hundred belonged to somebody who isn’t alive any more. I don’t want them. What would *you* write down?”
“A NEW RULE,” says the thing on your shoulder. “IT MUST NOT END THE GAME.”
> “Children can go out. Whenever they like, and as often as they like.” => It’s thinking. The clock on its tummy goes round once. “ACCEPTED,” it says, and it sounds as if it were annoyed. In ten colonies gates open that are exactly one metre thirty high. -> z ; keep:rulekids ; ppl+61
> “Everybody who dies gets their name read out. Everywhere. Loud enough for everybody.” => “ACCEPTED.” From now on there’s a voice over the city every evening. On the third day people start taking off their caps. On the fifth day the ones who were only killing for points can’t sleep any more. -> z ; keep:rulenames ; ppl+38
> “I don’t want to write anything down. Give me the points.” => You’re stronger now. It’s a hundred points’ worth. Somebody lived for a hundred points. -> z ; keep:rulenone ; pts+6 ; xp+120
# z
Outside, Higuruma’s sitting on the steps with wet shoes. “I’m going to hand myself in,” he says. “As soon as there’s somewhere again where you can do that.”
?confessed| “Come with us until then,” you say. He’s thinking about it. That’s more than he’s done for weeks.
> Go on. There are nine more colonies -> end ; keep:courtdone ; xp+90 ; log:You stood in front of Hiromi Higuruma’s court.[confessed? You said that it was true.|]`},

colonies:{t:'Two Out of Three',friday:23,bg:'ruin',event:1,m:2,b:`
# a
Tuesday, 13 November 2018. Three calls again. You’re starting to hate the telephone.
In Sendai four monsters have been standing in each other’s way for days, and nobody dares to move. In between them there’s the sports hall with everybody who couldn’t get away. [saved?Haru’s in there. He’s seven, and he’s got his badge.|In there are the children from the swimming club.]
In Tokyo No. 2 two people are fighting on the docks, and one of them can’t die as long as there’s music. Between them there’s a panda, and it’s in pieces.
And in Sakurajima, at the foot of the volcano, a dead man’s come back, and he’s faster than before. He’s looking for Maki.
There’s time for two of them.
> Take the map -> f
# f
You can go to two. The third one happens without you.
> 🏊 Sendai ~ The sports hall between four monsters -> sew / sel ; fight:swarm
> 🎰 Tokyo No. 2 ~ The docks, a panda, and a man with a jackpot -> to
> 🌋 Sakurajima ~ Naoya Zenin’s dead, and he’s furious about it -> sa
# sew @yuta
The cockroaches had already got to the changing rooms. Now they haven’t got as far as that any more. Outside, somebody in a white jacket’s fighting against three at once, and one of them’s bending the sky, and the other one’s shooting it full of holes. In between he looks round for you. “Is the hall all right?” calls Yūta. “Then I can stop holding back now.”
You’d thought that he already had.
> Lie down on top of the children, all of them => They count along, out loud. At four hundred and eleven it’s quiet. -> f ; ppl+130 ; keep:sendai2 ; xp+60
# sel
There are too many. You’re standing in the doorway, and you’re closing it with yourself. Then a white jacket falls out of the sky, and it’s got an expression on its face that you’ll never be able to put together with “excuse me”. The one that’s thinking for all of them stops thinking.
> “You’re late.” => “Sorry,” says Yūta. “I had to queue.” Behind you a hundred and thirty people are breathing. -> f ; ppl+118 ; hurt:20 ; keep:sendai2
# to @hakari
“DON’T TOUCH THE MACHINE!” a man with an open shirt’s shouting at you. He’s Kinji Hakari, he’s been suspended, and behind him there are doors opening, with a train and a love story and three sevens. Then music starts, and for four minutes and eleven seconds he can’t die. He dies about nine times. The other one, with hair like lightning, has been waiting for four hundred years for somebody who holds out for so long. He’s happy.
Between the containers there’s half a panda.
> Get it out of there => “I’m the *third* sibling,” says the panda’s head. “The other two are gone.” You carry it under your jacket. It’s quite light, and it asks whether you’ve got anything to eat. You’ve got a feather and a banana. “I’m not a *normal* panda,” it says, and eats both. -> f ; keep:pandahead ; ppl+1 ; body+1
> Give Hakari the beat, with your fists on a container => He looks round. He grins so widely that you can see the gold one. “*That’s* passion!” roars Hakari. The sevens come round again. He loses an arm and wins the other one over: Kashimo’s coming with you, to Shinjuku. He only wants one single fight. -> f ; keep:hakarifriend ; energy+1
# sa
Nobody could say what it is. It’s got Naoya’s mouth, and it’s got a shell like a train. It breaks the sound barrier, and only then do you hear what it’s calling women.
?maisaved| Maki’s standing there with her cracked glasses, and she’s too slow. She was one step away from being fast enough, three days ago, underneath the armoury. You took that step away from her. You’ve got to make up for it now, both of you together.
?!maisaved| Maki’s standing there with a sword that somebody gave her, and she’s listening to it. Next to her there’s a man who only wants to wrestle, and a very old one with a katana, who’s waited two hundred years for a cut like that. She’s learning. It takes her as long as a round of sumo.
> ?maisaved| Stand next to her -> sav / sal ; fight:naoyac
> ?!maisaved| Watch, and learn what your eyes can hold => One step, then nothing. The thing’s coming at three times the speed of sound, and Maki Zenin’s looking at it as if it were a bus that she’s waiting for. Then there are two halves. “He always did talk too much,” she says. She shows you how to stand. It’s all in the big toe. -> f ; keep:saku ; body+2
# sav @maki
It’s lying there in two halves, one of them each. “Mai says that she’d have hit it at the *first* go,” says Maki, and spits out a tooth. “She’s watching on somebody’s phone.”
> “Tell her that she’s welcome to come next time.” -> f ; keep:saku ; pts+2 ; body+1
# sal @maki
It’s run right through you, or that’s what it feels like. Then there’s a shot, one, from a very long way away. The thing stops, with a hole in its forehead, and it’s so surprised that Maki’s got time.
On the hill there’s somebody lying in the grass with a revolver, and with a bandage round her stomach. She’s only got the one bullet a day.
> Wave to the hill => She isn’t waving back. She’s showing you a finger. It’s a very good day. -> f ; keep:saku ; keep:maishot ; hurt:20
# z
In the evening you ring round.
?!sendai2| In Sendai the hall didn’t hold. Yūta was one street too far away. A hundred and thirty people were in there.[saved? On the list there’s a Haru, seven years old, badge number 24.|]
?!pandahead&!hakarifriend| In Tokyo No. 2 Hakari won, and he won’t say how. The panda’s only a toy now, sitting on a container and looking at the water.
?!saku&maisaved| In Sakurajima Maki held out for two hours. Then Mai came, although nobody’d called her. They’re both in hospital, in one bed, because neither of them wanted to let go. It got away.
?!saku&!maisaved| In Sakurajima Maki cut it in half. You’d have liked to see it.
> ?!sendai2&saved| Read the list through to the end => He’d wanted to become somebody who looks at the water the whole time. -> end ; keep:harulost ; keep:coloniesdone ; pts+1 ; xp+80 ; log:In November there wasn’t anybody in Sendai. Haru was seven.
> ?sendai2/!saved| Sleep. For four hours -> end ; keep:coloniesdone ; pts+2 ; xp+110 ; log:Three colonies called. You got to two of them.`},

bath:{t:'The Wrong Boy Smiles',friday:23,bg:'ruin',event:1,m:2,b:`
# a
Friday, 16 November 2018. For a quarter of an hour everything’s all right. Fushiguro’s got enough points together, and the thing with the clock says “ACCEPTED”, and his sister’s out of the game. She’s standing there on the roof, she’s awake, for the first time in a year and a half, and she’s smiling.
“Thanks, Megumi,” she says. And then she’s got wings, and a different voice, and she’s been dead the whole time.
You see his face. It’s the face of somebody who’s been carrying something for years, and he’s just been told that it was empty.
Behind him Yūji Itadori’s putting a finger into his mouth. It isn’t Yūji.
> You know straight away what’s coming. Nobody else does -> f
# f
You can’t stop it. He’s been waiting for this moment since June. But there are other people here as well.
> 🐕 The dog ~ It’s come out of his shadow, and it doesn’t know who it belongs to -> dg
> 😇 The girl in the air ~ She’s got a halo, and somebody’s about to say something nice to her -> an / anl ; test:body|9
> 📚 Under the school ~ A tall woman’s got a book that somebody’s got to have. It’s starting there right now -> yk
> 🪂 Get everybody off the roof who isn’t in the story ~ Eleven people -> rf
# dg
It’s the black one. It’s standing between the two of them and growling at its own master. Something with marks on its face is looking down at it through Fushiguro’s eyes, and is amused.
?dog| It knows you. It once wrote something down on your hand, in July, in the rain.
> Call it => It comes. It puts its head under your arm, and it’s shaking. As long as it’s with you, it isn’t with *him*. There’s a bit of Megumi Fushiguro that he hasn’t got. -> f ; keep:megumidog
# an @angel
“He was kind to me when I was small,” Hana Kurusu says. “I’d know him anywhere.” And there he’s already standing, with open arms, and he’s saying “Hana” in just the right voice. You get hold of her by the foot. It’s the teeth that you see first. They shut on air.
> Fall, both of you, five floors => There’s a halo that turns out to be good for something. “That wasn’t him,” says the girl. “No.” She’s still got both of her arms. You’ll need them, she says. For a cube. -> f ; keep:angelwhole ; ppl+1 ; hurt:10
# anl @angel
You’re a hand’s breadth too short. He’s bitten off her arm at the shoulder, and thrown her down from the roof, like an apple core. You’re the first one down there.
> Tie it off, and don’t stop talking => “Is it still him?” she asks. “In there, somewhere?” You say yes. You’ll have to be right about that. -> f ; keep:angelhurt ; control+1
# yk @yuki
Under the school there’s a tree as big as a town, and there’s a woman on a motorbike in front of it. “What’s your type?” asks Yuki Tsukumo. She doesn’t wait for the answer. She’s pushing a notebook into your hand, it’s full, right into the margins. “That’s everything I know about souls. How two of them can live in one body. How you get one of them out again.” Behind you somebody in a monk’s robe’s coming down the stairs. He isn’t in a hurry.
?chosoknows| Choso’s sitting on the bottom step. He nods to you, like you nod to somebody who once sat next to you on a kerb.
> “Come with me!” => “I’m a special grade, darling,” says Yuki. “I’m the one who stays.” You run up four hundred steps with the notebook under your shirt. At three hundred and ninety the mountain takes a breath, right into a black dot, and doesn’t let it out again. -> f ; keep:yukibook ; control+1
# rf
There’s always somebody standing there who only happened to be passing. There are eleven of them this time. One of them wants to film it.
> Down the fire escape, everybody. You as well => You hear behind you how a building’s being taken out of the skyline. The one with the camera hasn’t got a camera any more. He’s got both of his hands, though. -> f ; ppl+11
# z @sukuna
And then Megumi Fushiguro’s standing on the roof, and four lines are running down his cheeks. He’s trying out the hands. He likes them.
“I’d been wondering how long that’d take,” says Ryōmen Sukuna. Next to him Yūji’s kneeling with his empty face. It’s his own again, for the first time since June. He’d never wanted it back like this.
?megumidog| In the shadow behind you something’s growling very quietly. The one on the roof tilts his head. He’s counting. There’s one missing.
> “We’ll get him back.” => “Who’s *we*?” asks the one with the lines, politely. And then he’s gone, and there’s frost where he was standing. Yūji hasn’t moved. Somebody’s got to help him up. That’s you. -> end ; keep:bathdone ; pts+2 ; xp+110 ; log:Sukuna’s taken Megumi Fushiguro. For the first time Yūji Itadori’s alone in his own head.`},

open:{t:'He’s Back',friday:24,bg:'sea',event:1,m:2,b:`
# a
Monday, 19 November 2018, half past eleven in the morning. They’ve dropped the cube into the deepest place in the sea, eight thousand metres. It was supposed to be the end of it.
[angelwhole?Hana Kurusu’s holding both of her hands out in front of her.|Hana Kurusu’s holding out the one hand that she’s got.] “That which is written will be wiped away,” she says, with a voice that’s a thousand years older than she is.
You know what it feels like, not having a ceiling. You’ve got used to walking about without one.
Somewhere, a very long way out, the sea’s jumping in the air.
And there it is again. You look up without wanting to. Everybody in the country’s doing it.
?kin:gojo| Your knees give way. You’d told everybody that you were *fine*.
> Run outside -> f
# f
Three minutes later he’s everywhere at once. He shakes the earth a bit, by way of saying hello. You’ve got a few moments before he’s off again.
> 🍬 Satoru Gojō ~ He’s standing in the yard, and he’s got seaweed in his hair -> gj
> 🧠 Go with him ~ Somebody’s waiting for him who’s wearing his best friend -> kj
> 🛏️ The infirmary ~ He’ll go there later, when he thinks that nobody’s looking -> sh
> 📅 Let him be. Everybody wants something from him -> z ; free
# gj @gojo
“How long was I gone?” he asks. “Nineteen days,” you say. “Hm,” says Satoru Gojō. “It was only boring for a moment. There were skeletons.” He’s smiling. He’s got the blindfold in his hand, and he’s looking at everybody in the yard, one after the other. He’s counting. You recognise that. You do it, too.
?nanamisaved| “Nanami’s in Malaysia,” you say. He takes the longest time to answer that anybody’s ever seen him take. “Malaysia,” he says. “That *idiot*.” Then he’s got to look at the sky.
?!nanamisaved| “Nanami?” he asks. You shake your head. He nods, as if he’d only wanted to know the time.
?gojoshark| “Second,” you say. He stares at you. “*You’re* the one with the *shark*!”
> “Aren’t you scared?” => “Of him?” He thinks about it, properly. “I’d be *delighted* if somebody gave me everything they’d got, for once. That’s not the same as not being scared.” He’s never told a student that. He pulls your cap down over your face, and it’s over. -> f ; keep:gojotalk ; energy+1
> “You aren’t on your own, you know.” => “I’m the strongest,” says Satoru Gojō. “Those two go together.” But he doesn’t say it as fast as he usually does. -> f ; keep:gojotalk ; control+1
# kj @monk
He’s simply taken you with him, by the hood. It’s a wood. On a rock there’s a man in a monk’s robe with stitches on his forehead. Sukuna’s leaning on a tree behind him, in Fushiguro’s body, and he’s eating a pear.
“Satoru,” says the one in the robe, with a dead man’s voice.
> ?getoend| “He was laughing when he died,” you say. “*You’re* doing it wrong.” => It’s quiet in the wood. For a moment, for half a finger’s breadth, the right hand of the dead man closes round its own throat. The one inside has to use the other hand to pull it away. “That’s happened to me before,” he says. He’s not smiling any more. “I ought to write that down.” Gojō hasn’t taken his eyes off you. “Thank you,” he says. -> f ; keep:getohand ; pts+2
> ?kin:geto| “Give him back.” => He looks at you, and there’s something in his eyes that’s only interested. “You’ve got the same fringe,” says Kenjaku. “How nice. He’s thought about you quite a lot, by the way. It’s all still in here.” He taps his stitches. You’ve never hated anybody so quietly. -> f ; keep:getohand ; energy+2
> Count the stitches => Nine. He notices it. “You’re an attentive child,” says Kenjaku. You know now what he looks like when he’s watching somebody who isn’t looking. That’s useful. Somebody ought to know that. -> f ; keep:stitches
# sh @shoko
“Is he back?” asks Shōko Ieiri. She’s got rings under her eyes down to her chin. On the bed next to her there’s a girl with a bandage over half of her face and a hammer on the bedside table. “She’s alive. In the way that a clock’s alive that’s stopped,” says Shōko. “Somebody ought to talk to her. I’ve run out of topics.”
> Talk to Nobara => You tell her everything that’s happened, in the right order. At the part with the shark her finger moves. Shōko says that it’s a reflex. She’s written it down, though. -> f ; keep:nobarabed ; bond:nobara+2
> Make coffee, for two => She’s holding the cup and not drinking. “We were three,” she says. “I always fetched the cigarettes.” You stay until it’s cold. -> f ; keep:shokotalk
# z @gojo
“The 24th of December,” he tells everybody. “That’s when I’ll fight him. I’ve moved it to Christmas. Suguru would have liked it.” He looks round at you all: at the ones who’re missing an arm, or an eye, or a brother.
“You’ve got a month. Get good,” says Satoru Gojō.
> “And if you lose?” => It gets so quiet that you can hear the seaweed dripping. Then he’s laughing, right from the bottom. “Nah,” he says. “I’d win.” -> end ; keep:opendone ; pts+2 ; xp+90 ; heal:50 ; log:On 19 November Satoru Gojō came back. He’s fighting on Christmas Eve.`},

/* ---- the month in between ---- */
prep:{t:'A Month',week:26,bg:'school',b:`
# a
Everybody who’s still got two legs is running round the yard. The ones with one leg are timing them.
You’ve got a month, and that’s far too little for everything. So what’s it going to be?
> Swap bodies with Kusakabe for a day, and learn how he stands => It’s disgusting. He’s got a bad back, and a sweet tooth. But now you know what it feels like not to be hit. -> end ; body+3 ; keep:prepbody
> ?yukibook| Go through the notebook with Yūji, page by page => There are two of you, and you understand about a third of it each. They’re different thirds. In the third week he’s hitting a sandbag, and it’s the *stuffing* that’s screaming. “Again,” says Yūji. He’s not smiling, but he’s nearly there. -> end ; control+2 ; keep:prepsoul
> Train with Maki. She’ll lend you something => “That’s Playful Cloud,” says Maki. “There’s no trick to it. If you’re weak, it’s a stick.” She puts you on your back with it eleven times. At the twelfth you’re still standing, and she’s so pleased that she does it again. -> end ; tool:cloud ; body+2 ; keep:prepcloud ; log:Maki lent you Playful Cloud. She wants it back.
> Go round everybody, and ask them what they still want to do => They’re small things. Eat eel. Ring somebody. See the sea. You’ve borrowed a bus, and you’re driving everybody to the sea in December, and nobody’s allowed to say a single sensible sentence. It’s minus two. It’s the best day of the year. -> end ; energy+2 ; keep:prepsea ; heal:100 ; log:In December you all drove to the sea. It was minus two.`},

shin1:{t:'The 24th of December',friday:29,bg:'ruin',event:1,m:2,then:'shin2',clock:'11:00',b:`
# a
Monday, 24 December 2018, Shinjuku. There’s nobody there any more to look, apart from one screen, and all of you in front of it. A year ago today somebody died here in a side street.
On a skyscraper there’s Satoru Gojō, stretching like before a PE lesson. Everybody’s patted him on the back once, that’s how he’d wanted it. You as well.
Then he’s breaking a street with one man, and the man’s breaking it back.
There’s a domain, and another one inside it. There are five of them, one after the other. You’ve stopped breathing. Somebody’s holding your hand, and you don’t know who.
> Look closely -> f
# f
He’s winning. Everybody’s saying it. You’ve learned not to look at faces but at hands.
> 🐕 Listen to the dog ~ It’s been whining for a minute, always in the same direction -> d1
> 📓 Look it up in the notebook ~ There’s something in there about the wheel over his head -> n1
> 🍬 Think about what he told you ~ In the yard, with the seaweed -> g1
> 📺 Go on watching -> z ; free
# d1
?megumidog| It’s his dog. It knows what its brothers are doing. It’s sitting down, it’s getting up. It’s showing you with its whole body: he isn’t looking for an opening any more. *He’s watching how somebody else is cutting, and he’s learning it.*
?!megumidog| It’s only a stray. It’s cold. You put your jacket round it. That’s something, too.
> Remember that -> f ; keep:dogsaw
# n1
?yukibook| Page 61, in the margin: THE WHEEL DOESN’T ADAPT IN ORDER TO WIN. IT’S A TEACHER. Underlined three times. So it isn’t the wheel that’s dangerous. It’s the pupil.
?!yukibook| You haven’t got a notebook. There’s one lying under four thousand tonnes of school. You’d have known where.
> Shut your eyes for a moment -> f ; keep:booksaw
# g1
?gojotalk| *I’d be delighted if somebody gave me everything they’d got.* He’s happy. You can see it even on that tiny screen. Somebody who’s that happy doesn’t look behind him.
?!gojotalk| You’d never asked him anything. You’d thought that there’d be time.
> Stand up -> f ; keep:joysaw
# z
Purple light. It takes out half of the horizon. Then there’s the one with the four lines standing there, burned, with one hand missing, and everybody round you’s shouting and jumping up. HE’S WON. HE’S *WON*.
You haven’t jumped up.
> ?megumidog&dogsaw&yukibook&booksaw| Run. Out there, now => It’s eleven seconds. You counted them in June. You know exactly how long that is. -> run
> ?gojotalk&joysaw&megumidog| “He’s learned it. HE’S LEARNED IT!” Run => It’s eleven seconds. You counted them in June. You know exactly how long that is. -> run
> Something’s wrong. You don’t know what -> dead
# run @sukuna
You’re standing in the middle of what used to be a crossing. In front of you there’s Satoru Gojō with his back to you, in the best mood of his life. Behind him there’s somebody lifting two fingers.
It isn’t aimed at him. It’s aimed at the whole world, with him in it.
“*You* again,” says Ryōmen Sukuna. He never forgets anybody who’s annoyed him.
> Get in between. For one single second -> gs / dead ; fight:sukuna
# gs @gojo
It’s gone past. It’s cut a line through the city that you’ll still be able to see from the moon in a hundred years. It ought to have gone through his middle. It went through his left arm, and through his eyes.
He’s sitting on the ground. There’s blood running out from under his hands. “Oh,” says Satoru Gojō. “It’s dark.” He’s turning his face to you. There isn’t any sky in it any more. “Is that what it’s like for you lot? All the time?”
“Yes,” you say.
“How do you *stand* it?”
> “We hold hands.” => He thinks about it. Then he’s holding his out, the one he’s still got. He’ll never be the strongest again. He weighs quite a lot. -> end ; keep:gojosaved ; pts+3 ; xp+150 ; hurt:25 ; log:Satoru Gojō lives. He’s lost his eyes, and an arm, and for the first time he had to be led home.
# dead @gojo
It isn’t even loud. A line’s running through the picture. Everything to the left of it is where it was. Everything to the right of it as well. Only he isn’t in one piece any more.
It takes a while until somebody understands it. You can tell by the hand that’s holding yours. It’s letting go.
Where he is now it’s an airport, you hope, and somebody’s sitting there with a fringe, and everybody’s seventeen.
?kin:gojo| Somebody says that you’ve got to sit down. You *are* sitting. You’d patted him on the back. Not very hard. You’d thought: *later*.
> Get up. It’s everybody’s turn now -> end ; keep:gojodead ; xp+80 ; energy+1 ; log:Satoru Gojō died on 24 December 2018. A year to the day after his friend.`},

shin2:{t:'Everybody’s Turn',bg:'ruin',event:1,m:3,then:'shin3',clock:'13:20',b:`
# a
Nobody says “now”. They simply go, one after the other, as you do when there’s washing-up to be done.
[hakarifriend?Hajime Kashimo goes first, he’s waited for four hundred years. He doesn’t last long. He’s the only one today who’s completely happy with it.|A man with hair like lightning goes first. Nobody knows him properly. He’s waited for four hundred years, and it’s over in four minutes.] Then Higuruma, and Yūji, and Choso. Kusakabe, with a lolly in his mouth. Ino, with Nanami’s knife. Maki.
[maisaved?Maki’s slower than she might have been. She’s cursing the whole time. On a roof a kilometre away somebody’s got one bullet.|Maki’s coming like the weather.]
The one with the four lines is eating them up like peanuts. But he’s missing a hand, and he’s breathing with his mouth open. He never used to breathe.
> Where are you needed? -> f
# f
You can’t beat him. You can only see to it that the ones who’re trying don’t die while they’re at it.
> ⚖️ Higuruma ~ He’s lying in the rubble. He thinks that it’s only fair -> hi
> 🩸 Choso ~ It’s getting hot. He’s looking at Yūji, and you know that look -> ch
> 🎤 A lake, four hundred kilometres away ~ The monk’s laughing, for the first time in a thousand years. Yūta needs somebody to distract him -> ke
> 🔨 The infirmary ~ There’s a hammer on the bedside table -> no
> 🧱 The wall of people at the edge ~ Somebody’s got to carry the ones who are still breathing -> wa
> ⚔️ Stay close to Yūji -> z ; free
# hi @higuruma
“Leave me here,” says Higuruma. His arm’s lying a metre away. “I killed two people. I’d like this to be the verdict.”
> ?confessed| “You put your hammer down for me. Now it’s your turn to get up a seventh time.” => He’s looking at the sky, and at you, and at his arm. Then all of a sudden it’s growing back, and nobody’s more surprised than he is. “I *object*,” says Hiromi Higuruma. -> f ; keep:higulives ; ppl+1
> “Then hand yourself in. That’s what you wanted. You can’t do that dead.” => That’s logical. He can’t do anything against logic. He’s holding out his other hand to you. -> f ; keep:higulives ; ppl+1
# ch @choso
“FURNACE. OPEN,” says somebody. It isn’t a shout. It’s how you’d say it to a kitchen. Everything turns orange, and there’s a man with two bunches standing in front of his little brother with his arms spread.
> ?chosoknows| “THEY WERE HOLDING HANDS, CHOSO! NOT IN FRONT OF. *NEXT TO*!” -> cs / cd ; test:energy|8
> Pull Yūji out from behind him -> cd
# cs @choso
He’s hearing it. You can see how it’s going in. He isn’t standing in front of him any more, but next to him, and he’s taken hold of his hand, and all of the blood that he’s got stands up round the two of them like a wall, and round you as well.
When it stops burning, he’s grey, and he’s got white hair, and he’s breathing. “That’s what brothers do,” says Choso, amazed.
> Pour your water over his head -> f ; keep:chososaved ; pts+2
# cd @yuji
It’s only his outline that’s left standing. “Thank you for having been my little brother,” it says.
Yūji’s got ash on his face. He isn’t crying. He’s making a fist, and it’s lasting so long that you’re afraid that he’ll never open it again.
> Put your hand round it => After a while there’s room for a breath in it. -> f ; keep:chosodead
# ke @takaba
On a lake there’s a comedian having the best performance of his life. It’s only got one spectator. Kenjaku, a thousand years old, is sitting in a boat that doesn’t exist, in a wig, and he’s *laughing*. He’d forgotten that it was possible. They’re doing the sketch with the operating theatre.
In the reeds there’s Yūta with his sword, and he can’t find the moment.
> ?getohand| Call out, in the pause: “SUGURU!” => It isn’t Kenjaku who turns his head. It’s the neck. It turns round all by itself, to the right, and holds still, and offers itself. There’s a sound like a page being turned over. “Thanks,” says a mouth without any sound. It’s got the laugh from the aquarium. -> f ; keep:getofree ; pts+3
> ?stitches/kin:geto| “When he blinks twice, he isn’t looking,” you whisper => Nine stitches. Two blinks. Yūta’s already back when the head falls into the reeds. “I’d so have liked to see how it goes on,” it says. It’s smiling. He’s the only one. -> f ; keep:kenjakuend ; pts+2
> Step on a twig => They all look at you: the comedian, the thousand-year-old, and a duck. “Oh, you’ve got *volunteers*?” says Kenjaku, delighted. It’s his last sentence. Yūta’s apologising while he’s doing it. -> f ; keep:kenjakuend
# no @nobara
She’s lying there as she’s been lying for two months. Shōko’s in Shinjuku. In the kitchen a tap’s dripping. In a box on the table there’s the last finger, and nobody’d quite known what to do with it.
?nobarabed| You know by now what she likes to hear. “Everybody’s saying that you’re sleeping through it,” you say. “Itadori’s crying. Fushiguro’s got the *ugliest* tattoos on his face.”
> Put the hammer in her hand => Nothing. The tap’s dripping. And then: “…*who’s* got tattoos?” It’s hoarse. The one eye’s open, and it’s furious. “How *long* have I been… Don’t tell me. Where’s my skirt? And give me that finger.” -> f ; keep:nobarawake ; pts+2 ; bond:nobara+3
# wa
There’s a whole chain of people. There’s a banana in it, and a driving instructor[sakakilives?. He’s looking right, always right.|’s jacket, that somebody’s wearing.] You carry and carry. You’ve stopped looking at who it is. You only look to see whether they’re warm.
> One more => It’s twenty-six in the end, and none of them’s been counted twice. -> f ; ppl+26 ; body+1
# z @yuji
In the middle there’s Yūji Itadori. He’s hitting. Not hard, not fast, but always the same spot: exactly where one soul stops and the other one starts. Black lightning’s coming out of his fist, again and again, and every time the one with the four lines looks a bit less like himself.
?!nobarawake| Then a nail goes into something, somewhere far away. You hadn’t thought of her. Nobody had. She’s woken up on her own, and she’s in a very bad mood.
> Keep going, everybody -> end ; keep:shin2done ; xp+100`},

shin3:{t:'Nine Notes and One Nail',bg:'snow',event:1,clock:'16:42',b:`
# a
It’s started to snow. It’s going very slowly.
Yūji’s opened his domain. It doesn’t look like one. It’s a small station in the country, with a stream and dragonflies, and he’s walking next to somebody who’s got four arms, and he’s showing him where he caught a crayfish once. “I don’t get it,” says Sukuna. “What are you showing me that for?”
“So that you know what it is that you’re stepping on,” says Yūji.
You’re standing at the edge. Nobody’s asked you in. There’s room for one sentence, though, down there in the dark, where Megumi Fushiguro’s sitting with his knees up, and doesn’t want to come out any more.
> ?megumidog| Send the dog in => It doesn’t need a sentence. It runs. You can hear it, down there, how it’s finding him, how it’s knocking him over, how it’s licking his whole face. “…Stop it,” says somebody, very quietly, and isn’t doing anything against it. -> b ; keep:megback ; keep:dogback
> ?kin:megumi| “Megumi. Tsumiki’s jacket’s still hanging at ours. Nobody’s washed it.” => It’s quiet down there. Then somebody’s breathing in, as you do when you smell something. “Don’t wash it,” says Megumi. -> b ; keep:megback
> ?prepsea| “You weren’t there when we went to the sea. We’ve got to go again.” => “…In *winter*?” says somebody down there. He sounds disgusted. It’s the best thing that you’ve heard all year. -> b ; keep:megback
> “You don’t have to want to live. You’ve only got to come out. The rest comes later.” => For a long time there’s nothing. “That’s the stupidest thing anybody’s said to me today,” says somebody. He’s standing up, though. -> b ; keep:megback
# b @nobara
In a cellar in the mountains a girl with one eye’s holding a nail between her fingers. In front of her there’s the last finger of the King of Curses. “*Resonance*,” says Nobara Kugisaki, and she’s putting everything into it that anybody’s ever done to her hair.
Four hundred things in the one with the four lines stop at once. He looks at his hand. It isn’t his any more.
The last blow’s black. It’s Yūji’s. It’s quite short.
> Catch the one who’s falling out of it -> c
# c
It’s Megumi Fushiguro. He weighs hardly anything, and he’s got a face like a slept-in bed. “I’ve done terrible things,” he says. “Yes,” says Yūji. “Come on. You’re cold.”
On the ground there’s something small and black left over. It looks like something that somebody’s spat out. Yūji’s picking it up with both hands. “If you like,” he says, “you can still live with me. Again.” He really means it. You’d have stamped on it.
“Don’t make fun of me,” says what’s left. “I’m a *curse*.” It falls to snow.
And then there isn’t any sound any more. Not a single one. There’s only snow, and people, and nobody knows how you stop.
> Count -> d
# d
With your finger, and out loud. It’s got a bit of a tradition by now.
Since June you’ve brought out {Q} people. {Q}.
?gojosaved| “What does it look like?” asks Satoru Gojō. He’s sitting on a kerb with a bandage round his head. You describe it to him: the snow, the hole, the two boys who’re leaning on each other. “Rubbish,” he says. “I’d have made it *bigger*.” He’s crying from somewhere underneath the bandage.
?gojodead| Up on the skyscraper there’s a blindfold hanging on the railing. Nobody’s taking it down. The wind’s been polite all day.
Somebody’s starting to hum. It’s nine notes. You’ve got no idea where they know it from. Then you notice that it’s you.
> Go home. On foot, all of you -> end ; keep:shindone ; pts+5 ; xp+250 ; grade:5 ; heal:60 ; log:Shinjuku. Sukuna’s gone, and Megumi Fushiguro’s back. You brought out {Q} people in 2018.`},

newyear:{t:'The Last Page of the Year',week:30,when:'shindone',bg:'house',b:`
# a
It’s the 31st of December 2018. The bells are ringing a hundred and eight times, once for every stupid thing that a person can want. There are noodles.
You look round the table. This is what’s come of it.
?gojosaved| Satoru Gojō’s put his chopsticks in the wrong bowl for the third time. It’s your bowl. You’re starting to doubt that it’s because of the eyes.
?gojodead| At the end there’s a chair with a bag of sweets on it. Megumi puts a second one there. “He’ll only moan otherwise,” he says.
?nanamisaved| From Malaysia there’s a parcel with a book in it. *It’s got better from page 90 on. K. N.*
?maisaved| Maki and Mai are arguing about who was hit first. They’re both showing their scars. Somebody asks them to do that after the meal.
?maidead| Maki’s sitting with her back to the wall. She’s laid a second pair of chopsticks next to hers. They’re exactly alike.
?chososaved| Choso’s cutting up Yūji’s noodles for him. Yūji’s fifteen. He’s letting him.
?chosodead| Yūji’s sitting next to an empty cushion. He keeps holding out things to it, and then eating them himself.
?twinssaved| In the kitchen two girls are making crêpes for thirty people. They won’t let anybody help. They’ve put a photo above the cooker. He’s laughing in it.
?junpeisaved| Junpei’s brought the fourth part. The worm’s got children now.
?pandahead| Panda’s head’s being passed round so that it can say what it thinks of everything.
?higulives| Higuruma’s handed himself in. He’s been given leave for tonight. He’s complained that that’s against the rules.
?harulost| On the wall there’s a badge, number 24. You put it there. You’ve looked at it a lot.
?saved&!harulost| Haru’s sitting next to you. He’s fallen asleep with his mouth open and his hand in your pocket.
?gorodead| Somebody’s hung up a timetable. It’s got a minute’s silence in it, at 8.04.
?mother| There’s a card from a Mrs Okazaki. *Thank you for the umbrella.*
?rulekids| In the hall sixty-one pairs of children’s shoes are standing in rows. You’ll have to think of something.
> “What are we going to do tomorrow?” => Everybody looks at you. Nobody’s asked that for a year. “Sleep in,” says Nobara. It’s passed unanimously. -> end ; keep:yeardone ; heal:100 ; pts+2 ; log:The year 2018 came to an end, and you were at the table.
> Say nothing. Eat => It’s the best thing that you’ve ever eaten, and it’s only noodles. -> end ; keep:yeardone ; heal:100 ; pts+2 ; log:The year 2018 came to an end, and there were noodles.`}
});

/* what's different because of you: shown on your own page, and at the end */
BD.CHANGES=[['getoend','You were there when Suguru Getō died'],['mother','Mrs Okazaki didn’t have to stand in the rain on her own'],['junpeisaved','Junpei Yoshino’s alive'],['junpeidead','Junpei died, and you were with him'],['sakakilives','Mr Sakaki’s door shuts again'],['brothers','You’ve carried a last sentence to a big brother','chosoknows'],['nanamisaved','Kento Nanami’s in Malaysia'],['nanamidead','Kento Nanami died in Shibuya'],['twinssaved','Nanako and Mimiko are alive'],['twinsdead','Nanako and Mimiko died in Shibuya'],['mentorsaved','Your teacher’s alive'],['mentordead','Your teacher stayed in Shibuya'],['gorodead','Gorō went down once too often'],['kitchen','Twenty-two women left the house of the Zenin by the door'],['maisaved','Mai’s alive, and Maki’s weaker for it'],['maidead','Mai gave her sister a sword'],['rulekids','Children may leave the Culling Game'],['rulenames','In the Culling Game the names are read out'],['harulost','Haru was in Sendai, and you weren’t'],['angelwhole','Hana Kurusu’s still got both arms'],['getofree','Suguru Getō’s got his body back'],['chososaved','Choso stood next to his brother, not in front of him'],['chosodead','Choso died for Yūji'],['higulives','Higuruma got up a seventh time'],['nobarawake','You woke Nobara up'],['gojosaved','Satoru Gojō lives, and isn’t the strongest any more'],['gojodead','Satoru Gojō died in Shinjuku']];
BD.changes=function(){return BD.CHANGES.filter(function(c){return BD.is(c[2]||c[0]);}).map(function(c){return c[1];});};

Object.assign(BD.FOES,{
warder:{n:'The Warder Who Counts',g:2,hp:190,at:19,art:'warder',plan:'hqtgqch',tech:{n:'Lights Out',ans:'guard',d:'It gets dark, and it goes round. Whoever’s standing there gets counted.',mul:1.8,pin:1},say:{h:'It’s swinging the whole bunch of keys.',q:'Keys, like fingers, left and right.',t:'“LIGHTS OUT,” it says. The lamps obey.',g:'It’s pulled its bars shut.',c:'It’s counting. Whenever it comes to five, it starts again.'}},
caller:{n:'Whoever’s Next, Please',g:2,hp:470,at:41,art:'caller',plan:'qthqgct',tech:{n:'Your Number’s Up',ans:'strike',d:'It’s calling out your number. Interrupt it before it’s finished.',mul:1.8,drain:12},say:{h:'It’s pushing its way to the front.',q:'It’s pressing the bell, again and again, on you.',t:'“NUMBER,” it says, and looks at its slip of paper.',g:'It’s queuing. It’s got time.',c:'The door’s opening and shutting faster and faster.'}},
swarm:{n:'The One That Thinks for All of Them',g:1,hp:1080,at:76,art:'swarm',plan:'qthqcgq',tech:{n:'Festering Life',ans:'dodge',d:'The floor’s getting up. Don’t be standing on it.',mul:1.8,drain:14},say:{h:'It’s bringing a sword down that’s chewing.',q:'Thousands of little legs.',t:'Everything black in the room’s running in one direction.',g:'It’s crawled in behind its own.',c:'It’s eating. It’s getting more.'}},
ogi:{n:'Ogi Zenin',g:0,human:1,face:'ogi',hp:1400,at:98,art:'itsuki',plan:'qthqcqt',look:'His sword’s broken. He’s drawing it all the same. You ought to be worried by that.',bye:'He’s looking at you as if you’d got the wrong room.',tech:{n:'Blazing Courage',ans:'guard',d:'The missing half of the blade is made of fire. It’s longer than you think.',mul:1.9},say:{h:'He’s lifting the sword over his head, full of self-pity.',q:'Three cuts, each of them exactly like in the book.',t:'He’s putting the broken sword back in its sheath, and bending forward.',g:'He’s waiting. He thinks that you aren’t worth the first step.',c:'“It’s my children’s fault,” he’s saying. He’s getting hotter from it.'}},
naoyac:{n:'What’s Left of Naoya',g:0,special:1,hp:1500,at:106,art:'naoyac',plan:'qqthqct',tech:{n:'Mach Three',ans:'guard',d:'You won’t see it coming, only hear it, afterwards. Get your arms up beforehand.',mul:2},say:{h:'It’s braking, and swinging its whole tail round.',q:'It’s been here. It’s been here again.',t:'It’s going a very long way back, as you do for a run-up.',g:'It’s pulled its head into its shell. You can still hear it talking.',c:'It’s getting faster. The windows are bursting.'}},
sukuna:{n:'Ryōmen Sukuna',g:0,special:1,face:'sukuna',hp:1850,at:110,art:'mahito',plan:'qthqtcq',look:'There isn’t any gap. There’s only one second, and it belongs to you, if you can hold it.',bye:'“Hm,” says Sukuna. He’s looking at a scratch. It’s the first time that he’s looked at you.',tech:{n:'Dismantle',ans:'dodge',d:'You can’t see the cuts. Only his fingers. Be somewhere else.',mul:1.9},say:{h:'He’s hitting. Only with his hand. That’s enough.',q:'He’s flicking his finger, as though you were a crumb.',t:'Two fingers are going up.',g:'He’s yawning. It’s still a guard.',c:'“Come on, then,” says Sukuna. He’s letting you try. He’s getting his breath back.'}}});
})();
