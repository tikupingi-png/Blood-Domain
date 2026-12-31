/* Blood Domain: October 2018 up to the morning after Shibuya. One night in six parts, each with its own clock; "then" leads from one to the next.
   Canon in here: the curtain at seven, everybody shouting for Satoru Gojō, how he's sealed on the lowest platform, Nanami's burns, Mahito, Sukuna's domain, the end that isn't one.
   Not canon: that Nanami can be saved. It takes: having spoken to him in Kawasaki, a reason for Mahito to stop (his mark on you, or the yellow hat), and a fight that's hardly winnable. */
(function(){
var BD=window.BD;
BD.WHO.yuji={n:'A boy in a red hood',d:''};BD.WHO.monk={n:'The man in the monk’s robe',d:''};
BD.WHO.goro.when='!gorodead';BD.WHO.kiri.when='!mentordead';BD.WHO.nakano.when='!mentordead';

BD.pack({
costume:{t:'What Are You Going As?',week:18,bg:'school',b:`
# a
?side:sorcerer| Everybody’s going to Shibuya on Halloween. You as well, only on duty: nobody notices a curse on an evening when everybody’s got three eyes. Class B’s allowed to dress up. It’s in the orders, and Kirishima’s underlined it.
?side:sorcerer| Suzu’s going as a radio. Gorō’s going as a train conductor. He’s wearing what he always wears. Kirishima’s got an eye patch and a plastic parrot, and she’s looking at each of you in turn, to see who’s going to say something about the arm.
?side:curse| “A million people,” says Rei. “All of them hungry, none of them right in the head.” She’s bought a barrow. Uncle Nakano’s cutting liquorice into WITCHES’ FINGERS, 300 YEN. He’s in his best mood for thirty years. He’s going as a sweet shop owner.
> Go as a ghost, with a sheet => You’ve cut the holes in the wrong place. You can see your shoes. -> end ; keep:sheet ; heal:20
> Go as Haru’s lifeguard => It’s quiet for a moment. Then somebody nods. It’s a good costume. This time he’s looking at the water. -> end ; keep:guardcostume ; energy+1
> “I’m going as myself.” => “That’s the scariest one,” somebody says. You laugh. You’re still laughing about it an hour later. It’s the last time for a good while. -> end ; control+1`},

crow:{t:'What Mei Mei Knows',week:20,when:'mei/nomei',bg:'city',b:`
# a @mei
“I’ll give you some advice, and it’s free,” says Mei Mei. You sit down, because now you’re worried.
“Somebody’s been buying up information for a month. Timetables, floor plans, who’s on duty at the end of October. They pay well, and they pay *early*. People who pay early don’t reckon with being asked for it afterwards.” A crow’s rearranging its feathers. “On Halloween you’d better have your money somewhere else.”
> “And where will you be?” => “Where they pay me to be,” says Mei Mei. She thinks. “And at half past ten at the airport.” -> end ; keep:warned ; pts+1
> “What do you want for the floor plan?” => She looks at you for a long time. Then she pushes it over to you. SHIBUYA STATION, B1 TO B5. There’s an amount on the back. It’s fair. That’s what frightens you most. -> end ; keep:floorplan ; pts+1 ; yen-5000`},

shibuya:{t:'Shibuya',bg:'city',event:1,friday:21,clock:'19:00',then:'shib2',b:`
# a
Wednesday, 31 October 2018.
There are vampires standing at the crossing, and nurses, bananas, and a man who’s come as a tax return. It smells of beer and fake blood. Somebody’s handing out glow sticks. For an hour it’s the best evening of the year.
Then the sky runs down the buildings.
You know it already. It’s black, and it’s closing at the bottom, four hundred metres in every direction. Only that this time there aren’t forty-one people under it.
?side:sorcerer| You’re outside. All of Class B is. You can go in, and you can come out again. You try it out with your hand. The people inside can’t.
?side:curse| You’d only gone to get change. Rei and Uncle Nakano are in there, with the barrow. You can put your hand through the black, and pull it out again. Nobody in there can.
> Go in -> b
# b
They’re standing at the edge, thousands of them, and beating on the air with their fists. You can see that they’re screaming before you can hear it. The ones at the back are pushing. The ones at the front haven’t got any room left to breathe in.
“SATORU GOJŌ!” somebody’s shouting. Then they’re all shouting it. They’ve been told to. They don’t know who that is.
On the traffic lights there’s something squatting that nobody’s dressed up as. It’s got all of their masks on, one on top of the other, and it’s having a wonderful time.
> ?whistle| Blow Haru’s whistle => It’s a long one, for *everybody out of the water*. Four thousand people stop, because at some time or other each of them was a child at a swimming pool. “ONE STEP BACK!” you shout. They take one step back. At the front somebody breathes in. -> c ; ppl+60 ; keep:whistled
> ?guardcostume&!whistle| “NO PUSHING!” You’re wearing the right costume => It’s ridiculous. It works. People do what somebody with a whistle and red shorts tells them. -> c ; ppl+45
> ?side:sorcerer&bond:suzu:5| “Suzu! The motorway!” => She opens the jar. A forty-tonner comes thundering through the crowd, and there isn’t any forty-tonner. Everybody jumps aside. In the gap there are eleven people lying on the ground. Alive. -> c ; ppl+50
> Climb up on the lamp post and talk to them -> talk / c ; ppl+15 ; test:control|9
# talk
You don’t say anything clever. You say: “Sit down.” You go on saying it until the first one sits down. It’s a banana. Then a nurse. In the end four thousand people are sitting on the biggest crossing in the world, and nobody’s being crushed.
> Now for the thing on the traffic lights -> d / d2 ; ppl+30 ; fight:mask
# c
Now it’s noticed you. It’s pulling off one mask after another, and it’s looking for yours.
> Get it down from there -> d / d2 ; fight:mask
# d2
It’s sitting on your chest and trying on your face. It doesn’t fit. It gets bored, there are so many others here. You’ve still got it. Your face. You feel for it, to be on the safe side.
> Get up -> d ; hurt:10
# d
It’s fallen off the traffic lights like an old coat. The light turns green. Nobody’s walking.
> Look for the others -> end ; xp+40`},

shib2:{t:'The Strongest',bg:'city',event:1,clock:'20:31',then:'shib3',b:`
# a @gojo
Somebody’s walking over their heads. He’s simply putting one foot in front of the other, on nothing, with his hands in his pockets, and underneath him it’s getting quiet.
?clan:gojo/six| “Oh, *you’re* here,” says Satoru Gojō, and stops above you. “Good. Then I don’t need to worry about up here.” He pushes up the blindfold a bit. He’s looking at you as if he wanted to remember something. “When I’m back, we’ll have something sweet.”
?!clan:gojo&!six| “Nice costume,” says Satoru Gojō to you in passing. He’s looking down through the ground, five floors deep. He whistles. “They’ve made such an effort,” he says.
Then he goes down. You’ve never seen anybody go to anything like that with so little fear.
> Wait -> b
# b
It’s twenty past nine. Down there he opens his domain, for a fifth of a second. No longer than that, because of the people.
You feel it through the soles of your shoes: everything, all at once. For a fifth of a second you know how many hairs there are on the head of every person in Shibuya. Then it’s gone, and you’re crying, and you couldn’t say what about.
And then time stops. Not because somebody’s doing it. It’s because it’s missing something.
> Listen -> c
# c
You’ve known it all your life without noticing: a sort of ceiling. Somebody was there. Whatever happened, at the very top there was somebody there.
Now there’s only sky.
A crow lands on the lamp post. “Satoru Gojō has been sealed,” it says in Mei Mei’s voice. For the first time it sounds as though she’d got no price for something. “Pass it on. Then run. I’m serious. This is the second free thing.”
?kin:gojo| That’s your brother. They’re all looking at you, and then they’re all looking somewhere else.
?side:sorcerer| Kirishima’s taken off the eye patch. The parrot’s still sitting there. “Right,” she says. “Then it’s us.”
?side:curse| “That’s the tall one with the white hair,” says Uncle Nakano. You’ve found them, behind the overturned barrow, in the middle of the witches’ fingers. He’s got tears in his eyes. “I’ve been running away from him for thirty years. And now I’d give the shop if he’d come round that corner.”
> “Then it’s us.” => Everything in Shibuya that’s been holding its breath out of respect for him breathes out. -> end ; keep:sealed ; energy+1
> Say his name once more, quietly => Nothing answers. You’d hoped for it for a moment. Everybody here did. -> end ; keep:sealed ; control+1`},

shib3:{t:'Three Calls',bg:'city',event:1,clock:'22:10',then:'shib4',b:`
# a
Three calls come in at the same time. You’re one person.
On platform three there’s a train with its doors open. It’s full of passengers who aren’t passengers any more, and in front of them there are people who can’t get up the stairs. [side:sorcerer?Gorō’s down there on his own.|Uncle Nakano’s down there on his own. He went before you could hold on to him.]
On the sixth floor of the toy shop there are nineteen children in costumes. It was supposed to be a party. [side:sorcerer?Suzu’s with them.|Rei’s with them. She was only going to sell them liquorice.] Something soft’s coming up the stairs.
And in the underpass there are thirty-one people without anybody. [itsuki?Itsuki’s on his way to them, but he’s got to come the whole way from the other side.|Nobody’s on the way to them. It’s simply been noted down.]
> To platform three -> t1
> To the toy shop -> t2
> To the underpass -> t3
# t1
There’s an announcement on platform three. PLEASE LET PASSENGERS GET OFF FIRST. They’re getting off. They’re still holding on to their bags.
?side:sorcerer| Gorō’s standing at the foot of the stairs in his conductor’s cap. He can’t see what it is. He’s only looking at where people don’t stand. “Mind the gap,” he’s saying, to each one of them, and he carries them up, one on every arm.
?side:curse| Uncle Nakano’s standing at the foot of the stairs, in his school coat that doesn’t do up. “GRADE ONE!” he shouts at you, beside himself. “I’VE CHECKED! IT’S A ONE!” He’s holding a sweet jar like a shield.
> Get between them and the train -> t1w / t1l ; fight:train ; keep:went1
# t1w
The doors shut. The last train’s leaving, empty, and there’s nobody driving it. On the stairs people are sitting and holding strangers by the hand.
> Count them => Fifty-four. [side:sorcerer?Gorō’s got fifty-four as well. You nod to each other. It’s right.|Uncle Nakano sits down on the last step. “That’s one more than thirty years ago,” he says. “That’s fifty-four more.”] -> r ; ppl+54
# t1l
You can’t keep the doors shut. You only just manage to keep the stairs clear, with your back, and everybody who gets by you gets by you.
> Hold on, until nobody else comes => It’s twenty-six. You’d heard more than that. -> r ; ppl+26 ; hurt:15
# t2
On the sixth floor there are nineteen children lying under a table. They’re being very good at lying under a table. There’s a pumpkin, there are four witches, and there’s a boy who’s come as a dishwasher.
?side:sorcerer| Suzu’s sitting in front of them with her last six jars. Her ear’s bleeding. “I told them it’s hide-and-seek,” she says. “And that we’re *really* good.”
?side:curse| Rei’s sitting in front of them with a cricket bat, price tag and all. “We don’t take jobs with children in them,” she says through her teeth. “I told them that. They wouldn’t *listen*.”
Then it comes round the corner of the shelves. It’s very big and very soft, and it’s got a button for an eye. It only wants to hug somebody.
> “Eyes shut, everybody. Count to a hundred.” -> t2w / t2l ; fight:toy ; keep:went2
# t2w
“Ninety-eight,” say nineteen children. “Ninety-nine.” You stuff the last bit of cotton wool behind the shelf. “A hundred!”
> “Found you.” => They laugh. They really do laugh, here, on this night. You carry the dishwasher down six floors, because his costume doesn’t bend. -> r ; ppl+19 ; keep:kids ; pts+1
# t2l
It’s hugging you. You can hear your ribs. But as long as it’s hugging you, it isn’t hugging anybody else, and behind you there are nineteen pairs of feet going down the fire escape, quite quietly, the way that they do in hide-and-seek.
> Hug it back until the last one’s gone -> r ; ppl+19 ; keep:kids ; hurt:20
# t3
Thirty-one people, who don’t know each other, are standing in the dark with their telephones held up. It’s the light from the telephones that it doesn’t like. The batteries are running down. Fourteen per cent. Nine.
“Is somebody coming?” a woman calls. “We rang. They said that somebody was coming.”
> “Yes. Me.” -> t3w / t3l ; fight:nobody ; keep:went3
# t3w
Thirty-one people breathe out at once. The woman’s holding on to your sleeve. “They said that somebody was coming,” she keeps saying, to everybody, as if she’d won a bet.
> Lead them out, hand in hand => It’s the longest queue that you’ve ever seen. At the very end there’s somebody dressed as a snail. -> r ; ppl+31 ; pts+1
# t3l
It gets dark. You keep on talking, so that they know where the front is. You tell them about a coat, and a slide, and a boy with a seahorse. They hold on to each other and walk after your voice.
> Go on talking until you can see the sky => There are twenty-two of them. You ask the woman whether anybody’s missing. She looks round for a long time. -> r ; ppl+22 ; hurt:15
# r
You’ve been to one place. The others have been without you. Now you’re finding out about it, and you’re walking more and more slowly.
> ?side:sorcerer&!went1&bond:goro:7| Look for Gorō => He’s sitting on the stairs of platform three. His cap’s gone, and his left arm’s hanging down in a funny way. Around him there are thirty-eight people sitting, and they won’t leave until he does. “I stood where nobody was standing,” says Gorō. “It was quite full there.” -> r2 ; ppl+38 ; bond:goro+2 ; keep:goroarm
> ?side:sorcerer&!went1&!bond:goro:7| Look for Gorō => On the stairs there are twenty people. They’re sitting round a conductor’s cap. “He carried us,” says one of them. “He kept going down again. He said there was somebody else there.” In the small rucksack there’s a blanket, and a child’s shoe, and there isn’t a banana any more. He’d given it to somebody. -> r2 ; ppl+20 ; keep:gorodead ; log:Gorō Hachisuka carried twenty people up the stairs of platform three. Then he went down again.
> ?side:curse&!went1| Look for Uncle Nakano => He’s coming towards you, step by step, and there’s a queue behind him, all of them with a liquorice in their hand. “It keeps them awake,” he says. “It’s so horrible.” There are twenty-four of them. His coat’s torn down the back, from top to bottom. -> r2 ; ppl+24 ; bond:nakano+2
> ?went1| Look for the ones from the toy shop -> r2 ; keep:looked
# r2
The toy shop’s got all of its lights on. In the window there’s a train set going round and round.
> ?!went2&side:sorcerer&bond:suzu:6| “Suzu!” => She’s coming down the fire escape with nineteen children. She’s stopped up her ears with cotton wool. In her hand there’s one single jar left. EVERYBODY, it says, or RADIATOR, you can’t read it for the soot. “I’ve only got the one now,” says Suzu. “It’s the right one.” -> r3 ; ppl+19 ; bond:suzu+2 ; keep:kids
> ?!went2&side:sorcerer&!bond:suzu:6| “Suzu!” => She’s sitting on the kerb with nineteen children, and she doesn’t turn round. You’re standing right behind her. You touch her shoulder, and she jumps. “I opened them all,” she says, much too loudly. “All at once. It worked.” She points to her ears, and shakes her head. She’s smiling. That’s the worst part. -> r3 ; ppl+19 ; keep:suzudeaf ; keep:kids ; log:Suzu opened all of her jars at once. Nineteen children are alive. She can’t hear it.
> ?!went2&side:curse| “Rei!” => She’s sitting on the kerb with eighteen children, and she’s writing something down. “Nineteen,” says Rei. “There were nineteen. I counted at the top, and I counted at the bottom. I never get it wrong.” Then something moves behind the dishwasher costume. It’s a very small ghost. “Nineteen,” says Rei, and only now does she start to shake. -> r3 ; ppl+19 ; bond:rei+2 ; keep:kids
> ?went2| Look for the ones from the underpass -> r3
# r3
?!went3&itsuki| From the underpass Itsuki’s coming, with thirty people in front of him. He’s got only half of his sword left. “I told them that we were probably going to die,” he says. “It was very sharp then.” One’s missing. He says the name of the one who’s missing. He asked for it beforehand. He asked all of them.
?!went3&!itsuki| Nobody’s coming out of the underpass. There are thirty-one telephones lying there in the dark. One of them’s still ringing. You stand there for as long as it rings.
?went3| The snail’s giving you its feelers. “As a thank-you,” it says. You put them in your pocket. You’ll find them again in spring.
> ?!went3&itsuki| Write the name down => It’s on your hand now. -> end ; ppl+30 ; bond:itsuki+2
> ?!went3&!itsuki| Pick up the telephone => “Is somebody there?” asks a voice. You’ve got to say it. You say it. -> end ; keep:thirtyone ; log:In the underpass there were thirty-one people. You were somewhere else.
> ?went3| Go on -> end`},

shib4:{t:'Somebody Who Was on His Way Home',bg:'station',event:1,clock:'23:06',then:'shib45',b:`
# a @nanami
[floorplan?It says so on the floor plan: there’s a service staircase to B4.|There’s a service staircase that goes down to B4. You find it because it’s warm there.] Something’s burned down here, so hot that the tiles have run.
There’s a man walking through the hall. You recognise him by his tie. Half of him’s burned. He’s walking quite calmly, and in front of him there are the changed ones, forty, fifty of them, and he’s doing his work: seven to three, seven to three. He’s long since stopped looking.
“Malaysia,” says Nanami to nobody. “Kuantan. A house by the sea. I’ve got so many books that I haven’t read.”
> “Mr Nanami!” -> b
# b @mahito
He turns round. He sees you, and something in his face is sorry that you’re here.
And then there’s a hand lying on his chest, from behind, quite lightly. It’s a hand with stitches.
“I’ve been here for a while,” says Mahito. “Do you want to talk? We’ve met a few times now.” And time stands still. You can see the hand. You can see the finger’s breadth between it and everything that’s this man.
> ?nanami&touched| Pull on the cold in your shoulder. It’s his => It’s two fingers wide. It’s been cold since September. You’d thought that it was *his* mark on *you*. It’s a thread, and it’s got two ends. You take hold of it and pull. “Ow?” says Mahito. The hand’s gone from the chest. For the first time he isn’t cheerful. -> saved / notsaved ; fight:mahito
> ?kin:nanami| “YOU SAID THERE WERE TWO ROOMS!” => He turns his head, although he knows better. It’s the first time that you’ve ever shouted at Uncle Kento. “…So I did,” he says. And he takes one single step forward, away from the hand. It’s the step that you needed. -> saved / notsaved ; fight:mahito
> ?nanami&sworn| [hana?“Her name’s Hana. She sings too loud.”|“She was wearing a yellow hat. She waited for him.”] => He turns his head. It’s only for a moment. “You *again*,” he says, “with your hat.” He’s curious. It’s the only weakness that he’s got. A moment’s long enough to get between them. -> saved / notsaved ; fight:mahito
> ?!nanami/!touched&!sworn| You’re too far away. It’s twenty metres -> gone
# saved @nanami
He’s got a hole in him, right through, and it isn’t closing. “You’ve hurt my *soul*,” says Mahito, quite surprised, and looks at it from all sides. Down the hall somebody’s come running, a boy in a red hood, and he’s shouting a name. Mahito looks from one to the other. He beams. “He’s more fun,” he says, and he’s gone.
You’ve got a grown man over your shoulder, and he’s burned, and he weighs nothing at all.
“You ought to have run,” says Nanami.
> “In forty minutes the bell goes.” => It’s a very small noise. It’s only on the stairs that you understand that he was laughing. -> end ; keep:nanamisaved ; ppl+1 ; pts+3 ; xp+120 ; log:You brought Kento Nanami up from B4. Nobody else would have been standing there.
# notsaved @nanami
You were so close. You’re lying on the tiles, and you’ve got a piece of his tie in your hand.
A boy in a red hood’s come running, and he’s standing there with his arms hanging down. Nanami’s looking past him, at somebody who isn’t there. And then he looks at the boy after all, and says something to him. It isn’t meant for you. You look away.
> Keep the piece of the tie => You’d been told that it was an adult’s job. He’d done it, right to the end of his shift. -> end ; keep:nanamitie ; keep:nanamidead ; xp+60 ; hurt:10 ; log:Kento Nanami died in Shibuya. You were nearly there.
# gone @nanami
Twenty metres. You run. It’s the longest hall in the world.
A boy in a red hood’s come running from the other side. He’s further away than you are, and he’s screaming, and Nanami’s looking past him, at somebody who isn’t there. And then he looks at the boy after all, and says something to him.
Then there’s only a tie.
> Get the people out who’re still alive back there => There are seven of them, behind a drinks machine. He’d been standing in front of it the whole time. -> end ; keep:nanamidead ; ppl+7 ; xp+60 ; log:Kento Nanami died in Shibuya, in front of a drinks machine with seven people behind it.`},

shib5:{t:'A Hundred and Forty Metres',bg:'city',event:1,clock:'23:28',then:'shib6',b:`
# a
You know it straight away. You’ve got it in your knees. It’s June, it’s raining in Sendai, and every curse in the city’s kneeling. *He’s* awake. This time nobody’s politely asking him to stop.
Fire’s fallen out of the sky, and something’s fought with it, over the roofs, and has won, and was bored. Now it’s got something new to play with, white and huge and with a wheel over its head. You can see it as far as here.
[side:sorcerer?“That isn’t a fight,” says Kirishima. “That’s weather.”|“That isn’t a fight,” says Uncle Nakano. “That’s weather.”] The two of you are standing in front of an office building, and you’ve got nearly everybody out. You’ve got two minutes, perhaps.
Then you hear it. Somebody’s knocking. Third floor, behind a fire door. It’s two of them, and they’re small.
> “Wait here,” [side:sorcerer?she|he] says -> b
# b
?side:sorcerer| On the radio a voice says: ALL UNITS WAIT FOR REINFORCEMENTS. Kirishima looks at the radio. She looks at the place where her arm used to be. Then she laughs, puts the radio down on the kerb very carefully, and gives you the plastic parrot to hold.
?side:curse| Uncle Nakano takes off the badge and looks at it. “We were five,” he says. “I was the one who said: let’s wait until they’ve checked the form.” He pins it back on. It’s straight. He gives you the key to the shop.
“If I’m not down in two minutes, then you start running. That’s an order. You’ve always been good at not hearing orders. Hear *this* one.”
> Hear it, and get everybody away from here -> stay
> “I can’t hear you properly.” -> go
# stay
You run, and you push and pull, and you carry two of them. Behind you a window opens on the third floor. Two small ones come sliding down a fire hose, tied on with a very good knot. It’s a knot that you can do with one hand.
[side:sorcerer?She’s standing at the window. She waves. It’s the arm that she’d waited with.|He’s standing at the window. He bows, quite correctly, the way that you’re taught to in your first year.]
And then somebody a thousand years old opens his domain, without any walls, for a hundred and forty metres in every direction. There’s only a sound as if a page were being turned over. And then there isn’t any building there any more. There isn’t anything there.
> Hold on to the two small ones => They’re called Aoi and Sōta. You ask them, because somebody’s got to know it. -> end ; ppl+34 ; keep:mentordead ; xp+80 ; log:[side:sorcerer?Kirishima|Uncle Nakano] went back for two children behind a door. This time without waiting.
# go
The staircase is full of it: everything that’s ever stood in front of a door, and had an order. It’s as wide as the corridor, and it’s got no handle.
“You stupid, disobedient child,” [side:sorcerer?says Kirishima|says Uncle Nakano]. You’ve never been told anything so nice.
> Together -> both / push ; fight:door
# push
It’s got you by the leg. You’ve got the two small ones in your arms, and one minute’s gone, and then there’s a hand on your back. It’s a hard push, and a very exact one.
You’re flying out of a window on the third floor, with two children. Beneath you there’s a rubbish container with cardboard in it. [side:sorcerer?She’d looked at that on the way in. Of course she had.|He’d looked at that on the way in. He always checks.]
There’s a sound as if a page were being turned over.
> Lie there => “She gave me this,” says one of the small ones after a while.[side:sorcerer? It’s a bit of string.| It’s a badge, and it was a he.] -> end ; ppl+36 ; keep:mentordead ; hurt:15 ; xp+80 ; log:[side:sorcerer?Kirishima|Uncle Nakano] pushed you out of a window, with two children in your arms.
# both
The door’s got a handle after all. It was on the inside. Two small ones are sitting there, in the same dinosaur costume, one at the front and one at the back.
You run. You fall. You run. Then somebody a thousand years old opens his domain, for a hundred and forty metres in every direction, and there’s a sound as if a page were being turned over.
You’re lying on the asphalt. A hand’s breadth behind your shoes there’s an edge, as straight as if it had been drawn with a ruler. Behind the edge there isn’t anything any more.
> “How far was that?” => [side:sorcerer?“A hundred and forty metres,” says Kirishima. She’s lying next to you with the parrot in her face. “And ten centimetres.” Then she cries, for the first time in eleven years, and the dinosaur pats her on the head with its front half.|“A hundred and forty metres,” says Uncle Nakano. “And ten centimetres. I’d like to have that *in writing*.” Then he cries, for the first time in thirty years, and the dinosaur pats him on the head with its front half.] -> end ; ppl+36 ; keep:mentorsaved ; pts+2 ; xp+120 ; log:A hundred and forty metres and ten centimetres.`},

shib6:{t:'The Morning Doesn’t Come',bg:'crater',event:1,clock:'00:47',b:`
# a @yuji
Where the middle of the city was, there’s a hole. At the edge of it a boy’s kneeling, in a red hood. He’s about your age. You’ve only ever seen him from a distance: in June, over the roofs, and out of a box.
He’s been sick. He’s looking at his hands as though they were somebody else’s, and that’s how it was.
There’s nobody with him.
> Put your jacket round his shoulders => He doesn’t look up. “You don’t know what I am,” he says. “No,” you say. “It’s cold, though.” It’s only when you’ve almost gone that he says thank you. He says it like somebody who doesn’t think that he’s allowed to. -> b ; keep:yujijacket ; heal:20
> Sit down next to him => You don’t say anything. You’ve learned that it can be the right thing. After a while he gets up. He’s got a face on now that you put on to go to work. “I’ve still got something to do,” he says. -> b ; keep:yujisat ; control+1
> ?nanamisaved| “He’s alive. Nanami. He’s up at the ambulances, and he’s complaining about the overtime.” => He stares at you. Then he puts both hands in front of his face, and his whole back’s shaking. When he gets up, he’s another person from the one who was kneeling there. You couldn’t say how. You did that. -> b ; keep:yujiknows ; pts+2
# b @monk
On the other side of the hole there’s a man standing in a monk’s robe. He’s got stitches across his forehead and a friendly smile. In June he gave somebody a card with nothing on it.
He’s swallowed something small and black, like a sweet. Now he’s putting one hand on the ground, quite casually, as you do when you’re feeling whether the grass is dry.
All over the country people sit up in bed. They’ve got a mark on their forehead, and somewhere or other there’s something in them that’s just opened its eyes. You know how that is.
Then ten million curses go up over Tokyo, like birds.
> Count the people who’re standing behind you -> c
# c
You do it the way that [side:sorcerer?Gorō|Rei] does it. With your finger, and out loud.
It’s {P}. {P} people who’d be lying there now if you’d stayed at home.
[gorodead?There ought to be one more, with a conductor’s cap on. You count him, too.|][mentordead? You leave out a gap in the row, and nobody stands in it.|]
“What do we do now?” asks somebody. It’s the banana. He’s looking at *you*.
> “Now we go home. All of us. On foot.” => It’s eleven kilometres. Nobody lets go of anybody else’s hand. The sun doesn’t come up, there’s too much in the sky for that. But somewhere at the front somebody’s started to hum, and somebody else joins in. -> end ; pts+5 ; xp+200 ; grade:4 ; heal:40 ; keep:shibuyadone ; log:Shibuya. You brought {P} people out.`},

after:{t:'Who’s Sitting at the Table',week:22,when:'shibuyadone',bg:'house',b:`
# a
Tokyo’s been evacuated. On the television there’s a map with a black hole in it. Satoru Gojō’s been declared an accomplice, and whoever tries to free him’s committing a crime. You had to read that twice.
?side:sorcerer&mentordead| The boiler room’s cold. Somebody’s got to water the tomato plant. You all do it, one after the other, because nobody’s told the others. It’s nearly drowned.
?side:sorcerer&!mentordead| Kirishima’s watering the tomato plant. She’s talking to it. She’s telling it everything, from the beginning, and she isn’t leaving anything out.
?side:curse&mentordead| The shop’s shut. Rei’s hung up a sign: BACK IN FIVE MINUTES. It was in his drawer. It’s so old that it’s in his good handwriting. She’s sitting behind the till, and she’s eating liquorice, one after another, with tears running down her face. “It’s so *horrible*,” she says.
?side:curse&!mentordead| The shop’s open. It’s full. People are sleeping between the shelves, forty-one of them, and Uncle Nakano’s going round with a blanket over his arm. “Nobody pays,” he’s telling everybody sternly. “I’ve checked.”
?gorodead| On Gorō’s chair there’s the small rucksack. In there you’ve put a banana, a torch, and one single shoe. At 8.04 you all stand up. The train’s on time. You write to the railway about it.
?goroarm| Gorō’s got his arm in plaster. Thirty-eight people have signed it. There wasn’t enough room, so they’ve gone on down his trouser leg.
?suzudeaf| Suzu’s learning to sign. She’s bad at it, and you’re worse. Yesterday you told her by mistake that you were a potato. She laughed so much that she had to hold on to the radiator. Then she left her hand there. It hums, if you’re touching it.
> ?nanamisaved| There’s a postcard on the mat => It’s from Kuantan. There’s a beach on it. *The doctors advised a warm climate. I’m reading a book. It isn’t particularly good. It’s wonderful.* There’s no signature, only the time: 17.00. -> end ; pts+2 ; heal:60 ; keep:postcard ; log:A postcard came from Malaysia.
> ?nanamitie| Put the piece of tie in the drawer => It’s yellow with dark spots. Next to it there’s a whistle, or a sock. The drawer’s getting full. That’s what it’s for. -> end ; heal:40 ; pts+1
> ?!nanamisaved| Lay the table => You’ve put out too many plates. You leave them there. In the evening somebody knocks. It’s the banana. He hadn’t known where else to go. -> end ; heal:40 ; pts+1 ; keep:banana2 ; log:You put out too many plates, and then they were needed.
> ?nanamisaved| Lay the table => You’ve put out too many plates. You leave them there. In the evening somebody knocks. It’s the banana. He hadn’t known where else to go. -> end ; heal:40 ; pts+1 ; keep:banana2 ; log:You put out too many plates, and then they were needed.`}
});
Object.assign(BD.FOES,{
mask:{n:'Everybody’s Face',g:2,hp:480,at:39,art:'mask',plan:'qhtqcg',tech:{n:'Trick or Treat',ans:'guard',d:'It’s swapping your face for another one. Hold on tight to yours.',mul:1.8,drain:10},say:{h:'It’s throwing itself off the traffic lights, with all of its masks on.',q:'A vampire bites, a nurse scratches, a banana kicks.',t:'It’s holding out its hand. There’s a face lying in it.',g:'It’s pretending to be somebody else.',c:'The crowd’s screaming. It’s drinking that.'}},
train:{n:'The Last Train',g:1,hp:760,at:52,art:'train',plan:'hqtqgch',tech:{n:'Doors Closing',ans:'dodge',d:'If you’re standing between the doors, you’re coming with it.',mul:1.8,pin:1},say:{h:'It’s braking. The whole platform’s sliding.',q:'Hands, out of all the windows.',t:'The warning signal, three notes. The doors open.',g:'Its shutters are down. NOT IN SERVICE.',c:'It’s letting even more of them get on.'}},
toy:{n:'Only One Hug',g:1,hp:720,at:52,art:'toy',plan:'qhtcqgh',tech:{n:'Hold Me',ans:'dodge',d:'It never got hugged, and now it’s making up for it. All at once.',mul:1.9,pin:1},say:{h:'It’s letting itself fall, all three hundred kilos of it.',q:'Cotton wool paws. There’s wire in them.',t:'It opens its arms, as wide as the shelves.',g:'It’s hiding behind its paws. Peekaboo.',c:'Somebody’s pressing its tummy. It’s singing.'}},
nobody:{n:'Nobody’s Coming',g:1,hp:740,at:52,art:'nobody',plan:'tqhcqtg',tech:{n:'Nine Per Cent',ans:'strike',d:'It’s waiting until the last light goes out. Don’t give it the time.',mul:1.6,drain:14},say:{h:'The whole underpass is coming down a bit.',q:'Something’s brushing past your neck, left, right.',t:'The telephones are going out, one after the other.',g:'You can’t find it. It’s only dark.',c:'“They’re not coming,” it’s whispering. It’s getting bigger from it.'}},
door:{n:'The Door With the Order',g:1,hp:780,at:55,art:'door',plan:'gqhtqch',tech:{n:'Wait for Reinforcements',ans:'strike',d:'It’s giving you an order. Anybody who obeys is standing here for ever.',mul:1.8,pin:1},say:{h:'It’s falling out of its frame, towards you.',q:'The letterbox is snapping.',t:'“PLEASE WAIT,” it says in a calm voice.',g:'It’s locked, bolted, and there’s a chair under the handle.',c:'The building’s shaking. It’s holding on to that.'}},
mahito:{n:'Mahito',g:0,special:1,look:'He’s letting you look. He’s proud of it. Somewhere in there there’s something that doesn’t change shape.',bye:'“Hm,” says Mahito. “That *hurt*.”',hp:1220,at:85,art:'mahito',plan:'qthqcthg',tech:{n:'Idle Transfiguration',ans:'dodge',d:'He only needs to touch you once with his hand. Don’t let him.',mul:2,pin:1},say:{h:'His arm’s a mace now, and now it’s two.',q:'Blades, out of his knees. He’s giggling.',t:'He’s stretching out his hand. Quite an ordinary hand.',g:'He’s turned into something with a lot of shell.',c:'He’s humming, and thinking up something new.'}}});
})();
