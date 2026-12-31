/* Blood Domain: July to October 2018. The exam, the film, the cinema, the Goodwill Event.
   Canon in here: Junpei and Mahito in Kawasaki, the black curtain over the event, the stolen objects, the baseball on the second day. You're always somewhere next to it. */
(function(){
var BD=window.BD;
BD.WHO.itsuki={n:'Itsuki Mibu',side:'sorcerer',when:'itsuki',talk:['itsuki1'],d:'Class B of the other school. Can’t lie, and it shows.'};
BD.WHO.junpei={n:'Junpei Yoshino',d:''};BD.WHO.mahito={n:'Mahito',d:''};BD.WHO.nanami={n:'Kento Nanami',d:''};
BD.WHO.suzu.talk.push('suzu3');BD.WHO.goro.talk.push('goro3');BD.WHO.kiri.talk.push('kiri2');BD.WHO.rei.talk.push('rei3');BD.WHO.nakano.talk.push('nakano2');

BD.pack({
haru1:{t:'Twenty-Five Metres',week:8,when:'saved',bg:'pool',b:`
# a @haru
There’s a postcard, written in felt tip: I’M GOING TO DO THE BADGE. YOU’VE GOT TO COME. IT’S AT TEN. HARU. Underneath there’s a drawing of you. You’ve got very big hands in it.
It’s a perfectly ordinary swimming pool, with children, chips and a lifeguard, who’s looking at the water the whole time. You’ve checked.
Haru’s standing on the edge in his trunks. “It’s only water,” he says to himself. His sister’s sitting next to you. She’s nineteen, she’s got cat hair on her jacket, and she isn’t breathing.
> Hold her hand => She squeezes so hard that something cracks. Twenty-five metres. He looks like a frog that’s being chased by the police. He gets there. -> b
> Get in at the other end, and wait for him there => He’s got his eyes shut. He swims until he bumps into you. “Is this the end?” he asks. “This is the end,” you say. -> b ; keep:otherend
# b @haru
He’s holding the badge up to your face. It’s got a small seahorse on it.
“You can sew it on for me,” says Haru. “Then you’ve helped.”
?whistle| You’ve got the whistle on you. You’ve had it on you all the time since June. He sees it and doesn’t say anything, and he looks two centimetres taller.
> Sew it on, badly => It’s upside down. He won’t have it changed. “It’s diving,” says Haru. -> end ; heal:40 ; pts+1 ; keep:badge ; log:Haru swam twenty-five metres.`},

exam:{t:'Form 27-B',week:10,bg:'school',b:`
# a
?side:sorcerer| “Somebody’s recommended you,” says Kirishima. She’s holding a form as if it were something that the cat had brought in. “Two of us have got to do it. I’m one of them. The other one’s asked to remain anonymous.” Outside on the railing there’s a crow, and it’s looking very innocent.
?side:sorcerer| It’s for semi-grade 2. There’s an oral part, a written part, and a part that nobody’s allowed to describe to you, because somebody once died of it.
?side:curse| “There aren’t any grades for people like us,” says Uncle Nakano. “There’s only what you’re worth.” He pushes a form over the counter all the same. He’s written it himself, by hand, from memory. The line for the grade’s got a very thick number in it. “I’d like to see somebody fill one of these in *properly*,” he says. “Just once.”
> Read the form, every line => On page three it says, very small, that the archive’s got to be locked behind you FOR ORGANISATIONAL REASONS. You put a piece of rubber in your pocket for the door. -> b ; keep:readform ; control+1
> Sign => It’ll be all right. People have signed worse things. -> b
# b
They take you to the archive. It’s one hundred and forty years of forms. All the applications that were turned down, all the letters that began WE REGRET, every signature that came one day too late.
?!readform| Behind you the door falls shut. Somebody turns the key. That was in the small print.
?readform| Behind you the door falls shut, but not quite. There’s a piece of rubber in it. It’s a good feeling.
Then the shelves breathe in.
> ?form| “Your grade’s wrong,” you say to it. => You’ve looked at the label. GRADE 3, it says, in a very thin hand. You take out a pencil and correct it. It’s so surprised at being taken seriously that it misses its first blow. -> won / lost ; fight:form ; pts+1
> Begin -> won / lost ; fight:form
# won
It’s raining paper. A single sheet’s floating down, and it lands on your shoe.
?side:sorcerer| APPROVED, it says. It’s your own form. It’s already been stamped. The date on it’s from *last week*. “I told them that there wasn’t any point in waiting for the result,” says Kirishima.
?side:curse| Uncle Nakano checks every line with his finger. Then he checks the number again. Then he takes off his glasses and cleans them for a long time. “That’s right,” he says. “That’s all completely right.”
> Frame it => It’s hanging above the radiator now. It’s hanging crooked. -> end ; grade:2 ; pts+2 ; xp+50 ; yen+8000 ; log:You passed the exam.
> Make a paper aeroplane out of it => It flies exactly as far as the tomato plant, or the liquorice, depending on whom you ask. -> end ; grade:2 ; pts+2 ; xp+50 ; yen+8000 ; keep:plane ; log:You passed the exam and made a paper aeroplane out of it.
# lost
It buries you in WE REGRET. You’re lying under a century and a half of no.
And then you notice something: every one of these people applied again. It says so on the back. SECOND ATTEMPT. THIRD ATTEMPT. There’s one with nineteen.
> Get up, second attempt -> won / lost2 ; fight:form
# lost2
You lie there until they unlock the door. “In spring it’s the next one,” somebody says, not unkindly.
> “Give me the form for the spring.” => They’ve got it on them already. There’s even a pencil with it. -> end ; pts+1 ; xp+25 ; body+1 ; log:You failed the exam and took the form for the next one with you.`},

film1:{t:'The Worst Film in the World',week:13,when:'!kin:junpei',bg:'city',b:`
# a
It’s raining, and you’ve got two hours until your train. The cinema’s so small that the popcorn’s sold by the projectionist. There’s one single person in there. He’s about your age, he’s got a fringe down over half of his face, and it’s a school day.
On the screen a man’s turning into an earthworm. It takes twenty minutes. You can see the string.
“The third one’s worse,” says the boy without turning round. “In the third one the worm’s got a *lawyer*.”
> Sit down next to him => He moves his bag. It’s been lying there as if it had bought a ticket. -> b
> Sit down one row behind him => “That’s the best seat,” he says. “You can put your feet up.” It’s his seat. He’s giving it to you. -> b
# b @junpei
He tells you everything about it. When he’s talking about films he’s got a completely different voice. Once he pushes his fringe out of his face because he’s forgotten himself. There are small round scars on his forehead, a lot of them, and somebody put them there. He sees that you’ve seen it. The fringe falls down again.
“Junpei,” he says at the end, when the lights come on. “I’m always here on Thursdays. If you, I mean. The third one’s on next week.”
> “Next Thursday, then.” => He nods much too often. You see him through the glass door, how he’s standing in front of the poster and grinning. Next Thursday you’re sent to the other end of the country. You’ve got no number to ring. -> end ; keep:film ; keep:thursday ; control+1 ; log:In a small cinema you met a boy called Junpei.
> “Who did that to your forehead?” => For a while he says nothing at all. “People,” says Junpei. Then: “You’re the first one who’s asked. The teachers only ever ask why I don’t cut my hair.” -> end ; keep:film ; keep:askedjunpei ; energy+1 ; log:In a small cinema you met a boy called Junpei.`},

cinema:{t:'Seat F7',bg:'city',event:1,friday:14,b:`
# a
Friday, 14 September 2018, in Kawasaki.
?film| It’s the cinema. Your cinema. There’s a policeman standing in front of the poster with the worm.
?!film| It’s a small cinema, the sort where the popcorn’s sold by the projectionist. There’s a policeman standing in front of the poster.
“Three pupils, on Tuesday,” he says. “Their heads were… I’ve been doing this for thirty years.” He doesn’t finish it. Somebody’s been on the roof, and there are residues all over it. They’ve sent a grade 1 and somebody young for that.
?side:sorcerer| For you there’s the rest: at the box office they’ve counted the tickets. Four were sold. “The fourth one’s from seat F7,” says Gorō. “He went out by the back. Since then he’s been to the bus stop, to the baker’s and to a primary school. He isn’t doing anything. He’s only looking.”
?side:curse| “Four tickets,” says Rei. She’s counted the stubs, naturally. “Three pupils. F7’s missing. His wife came to the shop, she hasn’t got the money for a proper sorcerer.” She doesn’t look at you. “I told her that it was free this week.”
> Go after him -> b
# b
You find him behind the primary school, among the bicycles. He’s as tall as the shed. Somebody’s pulled him into a different shape, the way you do with clay when you’re bored. He’s still got his tie on.
“Ex. Cuse. Me,” he says. Every word’s coming out of a different place. “I’ve. Got. To. Pick. Up. My. Dau. Ghter.”
On the wall there’s a man leaning, in a light suit and with odd glasses. He’s loosening his tie. “I’m needed at another school,” he says. “I’m Nanami. I’ll say it only once, because I don’t like saying it. There’s no way back for them. I’ve tried it. It isn’t a curse. It’s a person.” He looks at his watch. “You don’t have to do this. That’s an adult’s job. I’ll be back in forty minutes.”
> “In forty minutes the bell goes, and all of the children come out.” => He knows that. He’d hoped that you wouldn’t work it out. “Then I’m sorry,” says Nanami, and he bows, quite low, as you do to a colleague. -> c ; keep:nanami
> “Isn’t there *anything*?” => “There’s how,” says Nanami. “Not whether. But how you do it, that’s always up to you.” -> c ; keep:how
> ?kin:junpei&nagi| “Which other school?” => He says the name. It’s Junpei’s. Nagi’s safe at yours, with a cup of tea. *He* went back, because he’d left something there. “Go,” says Nanami, and loosens his tie. “I’ll do this one. That’s my job.” -> jrun ; keep:nanami
# c
“Dau. Ghter,” says F7. He doesn’t want to hurt you. His arms do.
> Get between him and the school -> d / down ; fight:f7
> “What’s she called?” -> name / d ; test:control|7
# jrun @junpei
You run through half of Kawasaki. There’s a boy in a red hood standing on the stairs of the school, with his arms round your cousin, and there’s somebody with long grey hair coming down behind them, and he’s stretching out a hand.
You know what that hand does. You’ve just been standing in front of it, among the bicycles.
> “JUNPEI! THE WORM’S GOT A LAWYER!” -> junw / junl ; test:body|8
> Throw yourself between the hand and him -> junw / junl ; fight:mahito
# junw @junpei
He turns his head. It’s the stupidest sentence that anybody’s ever shouted in that school. It’s only because of that that the hand reaches past him, by the breadth of a finger, and gets hold of a banister. The banister screams.
The boy in the red hood’s already between you. “Run,” he says. “*Please*.” You’ve got Junpei by the sleeve, and you run, and you don’t stop until there’s a sea in front of you.
> “In the third one,” says Junpei after an hour, “there’s a trial.” => He’s laughing, and crying, and he hasn’t got any shoes on. Somewhere behind you there’s a man between the bicycles whom you didn’t go to. Nanami’s done it. He’ll never tell you how. -> end ; keep:junpeisaved ; keep:cinemadone ; pts+3 ; xp+110 ; log:You got Junpei out of Kawasaki. Everywhere else he’d have died that day.
# junl @junpei
He turns his head. He’s seen you. He’s even smiling a bit, the way that he does when the string’s showing.
Then the hand’s there.
> Stay with him => He hasn’t got the right shape any more, and he still knows you. “Is Mum all right?” he asks. You say yes. It’s true. It’s the only thing about this day that you’d do again in exactly the same way. -> end ; keep:junpeidead ; keep:cinemadone ; hurt:15 ; pts+2 ; xp+90 ; log:You got there in time to see it. Junpei asked whether his mum was all right, and she was.
# name
All of the mouths stop. It’s the first question that anybody’s asked him today.
“Hana,” they say, all of them together, for the first time. And he sits down between the bicycles, as big as he is, and puts his hands under himself, so that they can’t do anything.
> Sit down next to him -> d ; keep:hana ; pts+1
# down
You’re lying among the bicycles, and there’s blood in your eye. He’s bending over you. Then he takes off his tie, with a lot of fingers, very carefully, and presses it to your forehead. “All. Better,” says F7.
> Hold on to the tie -> d ; keep:tie
# d
He’s got very little left. He knows it. Somewhere inside there somebody’s still sitting who bought a ticket for a bad film, because he’d got off work an hour early for once.
In the schoolhouse they’re singing. It’s a song about a snail.
> “I’ll pick her up. I promise.” => He thinks about it. It’s taking him a while. “Yel. Low. Hat,” he says. And then you do it, quickly, and as well as anybody can do a thing like that. -> e ; keep:promise
> ?hana| Sing along until it’s over => “Hana. Sings. Loud,” he says proudly. You can hear her. One of them’s singing much too loud and much too fast. He goes in the middle of the second verse. You didn’t have to do anything any more. -> e ; keep:promise ; keep:gentle
> Close his eyes, all of them => It takes a while. You count along, because somebody’s got to know it. Eleven. -> e ; keep:eleven
# e
The bell goes. A little girl in a yellow hat’s standing at the gate and looking left and right. Her mother’s there. Somebody’s phoned her. She’s being so brave that you can’t look.
?film| And then you hear it over the radio. At another school, in the same town. A pupil. Yoshino. First name Junpei. “He’s been, we couldn’t,” says somebody. And then for a long time only crackling.
?film| It’s Friday. Yesterday was Thursday.
?kin:junpei| Then it comes over the radio. The other school. A pupil. Yoshino. First name Junpei. Somebody’s asking whether there are any relatives. You’re holding the radio, and you can’t find the button.
?!film&!kin:junpei| Over the radio you hear that it’s over at the other school, too. There was a boy. He didn’t make it. They don’t say his name, and you ask for it. Junpei Yoshino. Now there are two people who know it.
On the way to the station somebody’s coming towards you, whistling. He’s got long grey hair and stitches all over his face, and he’s as cheerful as a child on holiday. He tilts his head to one side and looks at you, not at your face, but a bit further in.
> Don’t move => “Ooh,” he says. “That’s a nice shape.” Then he’s round the corner. It’s a long time before you breathe. -> f ; keep:still
> “Was that you?” => He beams. “Which one?” asks Mahito. He really does want to know. He doesn’t touch you. You’ve no idea why. You’ll be thinking about it for years. -> f ; keep:askedhim ; energy+1
# f
The next Thursday you’re sitting in the small cinema. You’ve got the best seat, the one where you can put your feet up.
?film| Next to you there’s a bag on the seat, as if it had bought a ticket. The third one’s on. The worm’s got a lawyer. It really is much, much worse.
?!film| You bought two tickets, you couldn’t say why. A man’s turning into a worm. You can see the string.
> Stay until the lights come on -> end ; pts+3 ; xp+90 ; keep:cinemadone ; log:Seat F7. You met somebody in Kawasaki whom nobody could save, and you stayed.`},

goodwill:{t:'The Black Curtain',bg:'mountain',event:1,friday:16,b:`
# a
Friday, 28 September 2018. The Goodwill Event.
?side:sorcerer| Tokyo against Kyoto, once a year. Class A’s got new uniforms. The boy who ate the finger was dead for two months, it turns out, and he’s come out of a *box*. Nobody laughed. You’d have laughed.
?side:sorcerer| Class B’s got the lunch boxes. You’re sitting at the lower gate with forty-one of them, next to the storehouse, and opposite there’s the Class B of the other school. They’ve got the drinks.
?side:curse| The card with nothing on it’s got something on it since this morning. A time, and a place: the school in the mountains. “They’re going in there with special grades,” says Rei. “They’re looking for people for the edge of it. For the noise.” She’s put the card in the freezer, as if that would help.
?side:curse| Uncle Nakano’s put four badges on the counter. He’s polished them. “There’s a stone in there,” he says. “Behind the storehouse. With the names on. I’ve never been able to… They’ll all be looking the other way today.”
> ?side:sorcerer| Go over and say hello -> its
> ?side:curse| “Give them to me.” => Three of them he gives you at once. The fourth one he goes on holding for a while. -> cin ; bond:nakano+3 ; keep:badges
> ?side:curse| “They were your friends. Come with me.” => He gets his coat. It’s a school coat. It doesn’t do up any more. “I’ll wait at the wall,” he says. “It’s further than I’ve got in thirty years.” -> cin ; bond:nakano+4 ; keep:badges ; keep:hecame
# its @itsuki
“You smell of fish,” says a boy with a sword. He’s got a very straight parting. “That’s not an insult. It’s the lunch boxes. I’m Itsuki Mibu. My technique’s called Honest Blade. It only gets sharp when I’m telling the truth.” He thinks. “I haven’t got any friends.”
There’s a soft *shing*.
> “Prove it.” -> itw / itl ; fight:itsuki
> “You can have mine. The fish one.” => He eats. “It’s dreadful,” says Itsuki, deeply moved. *Shing.* -> cur ; bond:itsuki+2 ; keep:itsuki
# itw
He’s sitting on the grass and looking at his sword. “You’re better than I am,” says Itsuki. The blade’s suddenly so sharp that a dandelion’s falling over next to it.
> Help him up -> cur ; bond:itsuki+2 ; keep:itsuki ; xp+20
# itl
“That was close,” says Itsuki. It’s completely quiet. He looks at his sword. It’s blunt. “All right,” he says. “It wasn’t close.” *Shing.*
> Laugh -> cur ; bond:itsuki+3 ; keep:itsuki
# cin
You climb over the wall at the back, where the moss is. Rei’s got a list with her: IN. STONE. OUT. She’s underlined OUT.
From the woods you can hear pupils shouting, and somebody clapping his hands. It almost sounds like fun.
> Go on -> cur
# cur
Then it gets dark. It isn’t a cloud. A black curtain’s running down the sky, like ink down the inside of a glass, and it shuts at the bottom.
And time stops once more: the leaves, the shouting, a rice ball in the air.
Up at the top, outside, the strongest of them all’s standing there with one hand on the curtain, and he can’t get in. It was made only for him. Everybody else can come and go. That’s the first thing that you understand. The second is that somebody must have told them how.
Something’s coming down the slope towards the storehouse. First flowers, a whole carpet of them. Then roots.
> ?side:sorcerer| “Forty-one lunch boxes,” says Gorō. “I’ll count the people.” -> roots
> ?side:curse| “OUT,” says Rei, and she points at it on the list. There are two first-years standing down there with a crate of tea. -> roots
# roots
The flowers are so beautiful that you put your hands down, for a moment. That’s what they’re for.
> Get everybody behind you -> pat / jar ; fight:roots
# jar
There are too many of them. They’ve got you by the ankles, by the wrists, by the throat. It’s even quite comfortable.
?side:sorcerer| “I’m sorry, Gran,” says Suzu somewhere. It’s jar 114. She’s had it on her the whole time. She takes the lid off.
?side:sorcerer| “*Suzu*,” says an old woman’s voice, across the whole slope, so kindly that even the roots turn round to it. Then it’s gone. It’s gone for ever. But they’ve let go.
?side:curse| Then there’s somebody standing next to you with a watering can. She’s only got one arm. She pours it over the roots as though it were a Sunday, and they shrivel up like hair in a candle. “Weeds,” says the woman. “I hate weeds.” She looks at you, and at your clothes, and says nothing about them.
> Get up -> pat ; keep:jar114
# pat
The storehouse door’s open. It wasn’t open just now.
Somebody comes out. He’s got long grey hair and stitches all over his face, and he’s carrying something wrapped in cloth, like shopping. In the grass behind him two guards are lying, and they haven’t got the right shape any more.
“Oh, it’s you!” says Mahito. He’s really pleased. “The one with the nice shape.”
> Let him go. He’d kill everybody here => It’s the hardest thing you’ve done this year. He waves. Behind you somebody’s sobbing, alive. -> st ; keep:letgo ; control+1
> Hit him -> tou ; keep:hithim
> ?promise| “She was wearing a yellow hat.” => He stops. “Who?” he asks. He thinks hard. He really does. “No,” says Mahito. “I don’t remember.” And that’s when you know what you’ll be doing with the rest of your life. -> st ; keep:sworn ; energy+1 ; log:You told Mahito about the yellow hat. He didn’t remember.
# tou
You hit him. It’s a good blow, perhaps your best one. He looks at the place where his cheek was, and it grows back.
Then he lays two fingers on your shoulder, quite lightly. “I could,” says Mahito. You feel it, right at the bottom, where there’s only you. Something in there turns round, like a sleeper. “But you’ve only just started being interesting.”
> Breathe => There’s a mark on your shoulder afterwards, two fingers wide. It never goes away. When it rains, it’s cold. -> st ; hurt:30 ; keep:touched ; body+1 ; log:Mahito touched your shoulder. The mark’s still there.
# st
Then there’s light. The curtain’s tearing from top to bottom, and he’s in. Something purple goes through the woods, from one end to the other, and where it was there aren’t any woods any more.
?side:sorcerer| “Well,” says Itsuki after a while. “I was very frightened.” *Shing.*
?side:sorcerer| Kirishima comes running down the slope. She’s counting you. She counts you twice. Then she sits down on a crate of tea and starts to eat a lunch box, and her hand’s shaking so much that Gorō has to hold it for her.
?side:curse| Behind the storehouse there’s the stone. There are a great many names on it. At the very bottom there are five next to each other, all with the same date.
?side:curse| “One of them’s still alive,” says somebody behind you. It’s the woman with the one arm. “He sells sweets. I’ve known it for years. I was in the year below him.” She’s watering the grass. “I haven’t seen you. My eyes are dreadful.”
> ?side:sorcerer| “How many lunch boxes were left over?” => “None,” says Gorō. He’s counted. Forty-one boxes, forty-one people. It’s the best number that you’ve ever heard. Up at the storehouse somebody’s counting as well. There it isn’t right. -> sun ; keep:fortyone
> ?side:curse| Put down the badges => One, two, three. The fourth one you keep in your hand. That one goes back. He can still use it. -> sun ; keep:stone ; bond:nakano+2
> ?side:curse&hecame| Go and get him from the wall => It takes him a quarter of an hour for a hundred metres. The woman with the one arm holds his elbow. He puts them down himself. “I got the grade wrong,” he tells them. “No,” says the woman. “*They* did.” -> sun ; keep:stone ; bond:nakano+4
# sun
On the second day they don’t fight. Somebody’s drawn the lots, and it says BASEBALL.
?side:sorcerer| Class B isn’t on the list. But in the seventh innings Class A’s out of balls. They’ve hit all of them into the mountains. “Class B?” somebody calls. It’s the first time that anybody’s called that.
?side:sorcerer| You run. You find eleven. Gorō finds one from 1987.
?side:curse| You hear about it from the radio in the shop. “Baseball,” says Uncle Nakano. He’s got a badge pinned to his cardigan. “We always wanted to play baseball.” Rei goes to the shed. She comes back with a broom handle and a roll of socks.
> Play until it gets dark => You lose. You can’t remember when you last laughed like that. -> end ; pts+4 ; xp+120 ; grade:3 ; heal:60 ; keep:goodwilldone ; log:The black curtain. Everybody who was standing behind you is still alive.`},

/* ---- people after Sendai ---- */
suzu3:{t:'The Shelf',when:'goodwilldone',bg:'school',b:`
# a @suzu
?jar114| The shelf’s got a gap in it, between 113 and 115. Suzu’s put a flower there, in a jam jar. “I’d been saving it for the worst day of my life,” she says. “And then it was the worst day. And it *worked*. I hadn’t reckoned with that.”
?!jar114| Number 114’s still standing on the shelf. “I had my hand on the lid already,” says Suzu. “On the slope. Then I didn’t need it, because of you.”
She holds an empty jar out to you.
> “{S}. Class B. All of us, shut up for a minute.” => You hear the radiator, Gorō chewing, Kirishima putting down the can. It’s a very full sort of quiet. EVERYBODY, writes Suzu on the lid. She puts it next to the bed. -> end ; bond:suzu+3 ; keep:everybody ; pts+1
> ?jar114| Say her name into it, the way her gran did => You don’t do it well. You do it four times, until the jar’s steamed up. She screws it shut quickly and can’t say anything. -> end ; bond:suzu+4 ; pts+1 ; keep:newjar ; log:There’s something in jar 114 again.`},
goro3:{t:'The Smallest Certificate',when:'bond:goro:5&goodwilldone',bg:'school',b:`
# a @goro
Gorō’s failed the exam. He’s got no cursed energy, so the form can’t be filled in. The machine always goes back to line 1.
“It doesn’t matter,” he says. He’s been polishing the same window for an hour.
> Write him a certificate => GORŌ HACHISUKA, GRADE: THERE. That’s all it says. All of Class B have signed, and the tomato’s got a leaf print. He reads it. He folds it up very small, and puts it in the rucksack, with the blanket and the shoes. -> end ; bond:goro+4 ; pts+1 ; log:Gorō Hachisuka’s got a grade now. It’s called: there.
> Go with him to line 1 => You stand there together in front of the counter for three hours. At the end the clerk’s so worn out that she stamps his hand. He doesn’t wash it for a week. -> end ; bond:goro+3 ; body+1`},
kiri2:{t:'One Tomato',when:'goodwilldone',bg:'school',b:`
# a @kiri
It’s ripe. It’s the size of a table tennis ball. It’s October, it’s the only one, and it’s taken eleven years.
Kirishima’s laid out a cloth and a knife. “In four,” she says. “I can’t hold and cut at the same time.”
> Hold it for her => She cuts. You all get a quarter. It’s sour, and there’s hardly any taste to it. Nobody says a word for a long time. “Next year,” says Kirishima, “we’ll put it in the *sun*.” -> end ; bond:kiri+3 ; heal:50 ; keep:tomato ; log:You ate a quarter of a tomato.
> “Shouldn’t you keep it?” => “I’ve been keeping things for eleven years,” says Kirishima. She looks at the three of you. “I’d like to eat something for once.” -> end ; bond:kiri+3 ; pts+1 ; keep:tomato ; log:You ate a quarter of a tomato.`},
rei3:{t:'Paid in Full',when:'bond:rei:5',bg:'shop',b:`
# a @rei
On the list by the door, FOOD’s been crossed out, and RENT. Behind SOMEWHERE ELSE it says: 100%. It’s been saying that since August. She hasn’t mentioned it to anybody.
“I’ve worked it out again,” says Rei. “I’d got the wrong amount. It costs twice as much.” She’s a dreadful liar, for a criminal.
> “Why twice?” => “Because it’s two people,” says Rei to the freezer. She’s written it on the back of a receipt. You keep it with the first one. -> end ; bond:rei+3 ; pts+1 ; keep:two ; log:Somewhere else costs twice as much now, because it’s two people.
> Put your half in the tin, without a word => She hears the coins and counts along under her breath. She gets it wrong. She never gets it wrong. -> end ; bond:rei+4 ; yen-3000 ; keep:two ; log:Rei miscounted, for the first time.`},
nakano2:{t:'Closing Time',when:'stone',bg:'shop',b:`
# a @nakano
Somebody’s come into the shop. She’s only got one arm, and she’s got a tomato with her, in a paper bag. She buys liquorice. She eats a piece. She doesn’t pull a face, and you can see what it’s costing her.
“That’s really quite horrible, Nakano,” says Kirishima.
“It always was,” says Uncle Nakano. “You ate it all the same.”
> Go outside with Rei, and leave them to it => You’re sitting on the kerb. Inside, two people who’re much too old for it are laughing at something from thirty years ago. “Is that allowed?” asks Rei. “They’re on different sides.” -> end ; bond:nakano+3 ; bond:rei+1 ; heal:40 ; log:Kirishima came into the shop and bought liquorice.
> Make tea => There are only three cups. You drink yours out of the measuring jug. Nobody says a word about curse users or sorcerers the whole evening. -> end ; bond:nakano+3 ; pts+1 ; heal:20 ; log:Kirishima came into the shop and bought liquorice.`},
itsuki1:{t:'Honest Blade',when:'itsuki',bg:'mountain',b:`
# a @itsuki
Itsuki’s come by train, four hours, to give you back a lunch box. He’s washed it.
“I could have sent it by post,” he says. “I didn’t want to.” *Shing.* The other people on the platform move away a bit.
> “Tell me something that’s true, and that hurts.” => He draws his sword, so as to have both hands on something. “My father says that they put me in Class B because of what I say. He’s right. I told him that he was unhappy.” You’ve never heard a blade ring for so long. -> b ; bond:itsuki+2
> “Another round?” -> w / l ; fight:itsuki
# b @itsuki
“Now you,” says Itsuki.
> ?tunegone| “I can’t hear my mother humming any more.” => He doesn’t say that he’s sorry. He says: “That’s terrible.” It’s a relief. Nobody’s ever simply said that. -> end ; bond:itsuki+3 ; pts+1 ; heal:30
> ?mioforgot| “Somebody writes my name on her hand and doesn’t know who I am.” => “Then she’s got a good hand,” says Itsuki. *Shing.* -> end ; bond:itsuki+3 ; pts+1 ; heal:30
> “I’m frightened of October.” => “So am I,” says Itsuki. The sword’s so sharp that he can’t get it back into its scabbard. You take the next train together, because he doesn’t dare to sit down. -> end ; bond:itsuki+3 ; pts+1 ; heal:30
# w
“You’ve got better,” says Itsuki from the ground. “I’ve been training for this for two weeks. I even had a drawing of you.”
> “A drawing?” => It’s got very big hands. Everybody draws you like that. -> end ; bond:itsuki+2 ; xp+40
# l
“That,” says Itsuki, out of breath, “was the best moment of my year.” It’s so true that the blade cuts through the platform clock.
> Run => You both run. -> end ; bond:itsuki+3 ; xp+25`}
});

/* ---- jobs for semi-grade 2 and up ---- */
BD.pack({
j_wash:{t:'The Long Wash',job:3,fear:1,place:'A launderette, open all night',bg:'shop',b:`
# a
Machine number 8’s been running since Tuesday. Whoever sits in front of it and watches forgets what they wanted to go home for. There are nine of them sitting there. They look very peaceful.
> Pull out the plug -> w / l ; fight:wash
# w
Click. The door springs open. There’s only one thing in it: an apron, wrung out so often that there’s no colour left in it.
> Hang it up => One of the nine puts on her shoes. “I’ve got to turn the oven off,” she says. She’s crying a bit. She’d been meaning to do it since Tuesday. -> end ; yen+9000 ; pts+1 ; heal:15
# l
You sit there until the morning, and you’ve never been so calm. Rather a pity that you’re bleeding.
> Get up -> end ; hurt:12 ; yen+1500`},
j_lift:{t:'Between the Floors',job:3,fear:2,place:'An office tower, the lift',bg:'city',b:`
# a
There’s no fourth floor. In a lot of buildings there isn’t one, because four sounds like death. In this one somebody pressed the button in spite of that.
> Press the button in spite of that -> w / l ; fight:lift
# w
On the fourth floor there’s an office, all ready, with a desk, a plant and a sign on the door: K. OGATA. He retired in 1989, and nobody noticed that he’d never been given a room.
> Water the plant => It’s made of plastic. You do it all the same. When you come down again there’s a 4 on the panel, and it’s shining. -> end ; yen+10000 ; pts+1
# l
It lets you out on the seventh floor. From the outside.
> Hold on to the letter O of the neon sign -> end ; hurt:15 ; yen+2000`},
j_song:{t:'Room Twelve',job:3,fear:2,place:'A karaoke bar',bg:'shop',b:`
# a
In room twelve somebody’s been singing the same song for three days. Everybody who opens the door has to join in with the chorus. By now there are thirty of them.
> Open the door, with cotton wool in your ears -> w / l ; fight:song
# w
Thirty hoarse people are lying on the sofas. On the screen it says: YOUR SCORE: 41. WOULD YOU LIKE TO TRY AGAIN?
> Press NO => A tiny voice says “Oh.” Then you do sing it once more, all thirty-one of you, very quietly, so that it can go. -> end ; yen+9500 ; pts+1 ; heal:15
# l
You’re the alto for two days.
> Drink tea with honey -> end ; hurt:10 ; yen+2000`},
j_exam:{t:'Please Turn Over the Page',job:3,fear:3,place:'An exam centre',bg:'school',b:`
# a
Eight hundred people are sitting in one hall, and all of them are thinking the same thing at the same time. Something’s standing at the front next to the clock. It’s got the clock in it.
> Put your hand up -> w / l ; fight:form
# w
“Yes?” it asks, quite taken aback. Nobody’s ever put their hand up. That was all the time that you needed.
> “Can I open a window?” => Eight hundred people breathe in. In March you find out that it was the best year they’ve ever had there. -> end ; yen+13000 ; pts+2
# l
You wake up at a desk. There’s a paper in front of you. You’ve got a D.
> Take it home with you -> end ; hurt:15 ; yen+2500`},
j_ring:{t:'Withheld Number',job:3,fear:3,side:'curse',place:'A telephone helpline, at night',bg:'city',b:`
# a
They’re volunteers. They listen to the worst things there are, all night long, and then they go home and say that it was fine. Under the switchboard something’s been growing for eleven years.
“No charge,” says Rei, before you can even ask.
> Crawl under the switchboard -> w / l ; fight:lost
# w
It was made of everything that they’d never told anybody. At the end a phone rings. You pick it up. “Is somebody there?” asks a voice.
> “Yes.” => It’s all that she wanted to know. You stay on the line until it gets light. -> end ; pts+3 ; heal:20 ; bond:rei+1 ; log:You sat at the telephone until it got light.
# l
All the lines ring at once, and all of them are for you.
> Take the receiver off -> end ; hurt:12 ; bond:rei+1`},
j_school2:{t:'The Oldest Pupil',job:3,fear:2,side:'sorcerer',place:'A school that’s closing down',bg:'school',b:`
# a
In the spring there were four pupils. Now there’s one, and she’s nine. She says that there are still twenty-six of them in the class, and that they’re very quiet, and that they don’t want her to go to the other school.
> Take the register -> w / l ; fight:locker
# w
You read out twenty-six names. At every one of them a chair creaks. When you’ve finished, there’s only one single one left who puts up her hand.
> “Class dismissed.” => She takes the bell home with her. She’s allowed to. You’ve signed for it. -> end ; yen+9000 ; pts+1 ; log:You took the register at a school that was closing down.
# l
You’ve got to stand in the corner. It’s a very old corner.
> Stand there -> end ; hurt:12 ; yen+1500`}
});
BD.SCENES.kiri2.when='goodwilldone';
Object.assign(BD.FOES,{
form:{n:'We Regret to Inform You',g:2,hp:235,at:22,art:'form',plan:'qthcgq',tech:{n:'Application Denied',ans:'strike',d:'It’s reading out your name. If it gets to the end, whatever you’re planning is turned down.',mul:1.9,drain:12},say:{h:'It’s pulling out the bottom drawer. The whole bottom drawer.',q:'Paper cuts. A few hundred.',t:'“After careful consideration…” it begins.',g:'It’s closed for lunch.',c:'It’s fetching a bigger stamp.'}},
f7:{n:'The Man from Seat F7',g:0,human:1,bye:'He’s got no strength left.',look:'You’re looking at him. Not at the arms. At him.',hp:290,at:27,art:'f7',plan:'hqgthq',tech:{n:'Pick Up',ans:'guard',d:'He wants to pick you up. He thinks that you’re late for school.',mul:2,pin:1},say:{h:'His arm’s coming over the bicycles. “Sor. Ry,” he says beforehand.',q:'He’s waving somebody away, much too hard.',t:'He opens his arms.',g:'He’s looking at the school clock.',c:'He’s adjusting his tie.'}},
roots:{n:'The Roots Under the Flowers',g:1,hp:490,at:34,art:'roots',plan:'tqhcqth',tech:{n:'A Field of Flowers',ans:'strike',d:'It’s only so beautiful so that you’ll put your hands down.',mul:1.7,drain:14,pin:1},say:{h:'A root as thick as a train’s rearing up.',q:'They’re coming out of the ground, left, right, left.',t:'Everything’s in bloom. You’d like to sit down.',g:'They’re plaiting themselves into a wall.',c:'They’re drinking. The trees all round are turning grey.'}},
itsuki:{n:'Itsuki Mibu',g:0,human:1,bye:'“I’ve lost,” says Itsuki. Shing.',look:'He looks to where he’s going to strike. He can’t help it, he’s honest.',hp:270,at:25,art:'itsuki',plan:'qhgtqc',tech:{n:'Honest Blade',ans:'dodge',d:'He says something true, and then everything in front of him’s in two pieces.',mul:1.9},say:{h:'He’s raising the sword right over his head.',q:'“I’m quick,” says Itsuki. Unfortunately that’s true.',t:'“I wanted you to like me,” he says. Shing.',g:'He’s standing perfectly correctly.',c:'He’s thinking about something true.'}},
wash:{n:'Machine Number 8',g:2,hp:195,at:21,art:'wash',plan:'qcthqg',tech:{n:'Delicates',ans:'dodge',d:'It wants you to sit down and watch. Round and round.',mul:1.6,pin:1},say:{h:'It’s hopping towards you. It weighs ninety kilos.',q:'Wet sleeves, from everywhere.',t:'It’s turning quite slowly now.',g:'The door’s locked. The programme’s running.',c:'Spin cycle.'}},
lift:{n:'The Fourth Floor',g:2,hp:210,at:21,art:'lift',plan:'hqtghc',tech:{n:'Going Down',ans:'guard',d:'It lets the floor drop away under you. Hold on tight.',mul:2.1},say:{h:'The doors are opening, as wide as a gate.',q:'The buttons are shooting out of the panel.',t:'A gong. The arrow’s pointing downwards.',g:'DOORS CLOSING.',c:'There’s music playing. It’s getting faster.'}},
song:{n:'Everybody Now',g:2,hp:200,at:22,art:'song',plan:'qtqhcg',tech:{n:'Chorus',ans:'strike',d:'As soon as the chorus comes, you’ve got to join in.',mul:1.7,drain:12},say:{h:'It’s swinging the microphone by its cable.',q:'High note. Higher note.',t:'You know what’s coming. Everybody knows it.',g:'Instrumental.',c:'It’s taking a very deep breath.'}}});
BD.FOES.spar.look='You’re watching her feet.';BD.FOES.spar.bye='She holds up both hands.';
})();
