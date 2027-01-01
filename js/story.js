/* Blood Domain: the texts. Script: see BD.pack in core.js. Everybody in here who isn't in the series is invented. */
(function(){
var BD=window.BD;
BD.WHO={
 suzu:{n:'Suzu Amamiya',side:'sorcerer',talk:['suzu1','suzu2'],d:'In your class. Collects sounds in jars.'},
 goro:{n:'Gorō Hachisuka',side:'sorcerer',talk:['goro1','goro2'],d:'In your class. No technique, but every timetable in Japan.'},
 kiri:{n:'Kirishima',side:'sorcerer',talk:['kiri1'],d:'Your teacher. Grade 1, one arm, one tomato plant.'},
 mei:{n:'Mei Mei',side:'both',d:'Grade 1. Works for money, and says so.'},
 gojo:{n:'Satoru Gojō',d:''},naobito:{n:'Naobito Zenin',d:''},
 rei:{n:'Rei Aoba',side:'curse',talk:['rei1','rei2'],d:'Works with you. Keeps all the receipts.'},
 nakano:{n:'Uncle Nakano',side:'curse',talk:['nakano1'],d:'Sells sweets, and other things.'},
 haru:{n:'Haru',d:''},monk:{n:'The man in the monk’s robe',d:''},gran:{n:'Your grandmother',d:''},elder:{n:'The elder',d:''}};

/* ======== your own beginning ======== */
BD.pack({
o_gojo:{t:'The Quiet House',bg:'house',b:`
# a
There are sixty-one people living in the house of the Gojō, and at dinner all of them look at the same empty chair. He hasn’t sat on it for nine years. Every evening somebody dusts it.
?six| You’ve got blue eyes, and nobody in the house can look into them for long. There’s only ever one pair of them in the world. There’s already one pair of them in the world.
?!six| You’ve got ordinary eyes. Nobody’s ever said that it’s a pity. They’ve said it by not saying it, for fifteen years.
Today he’s come. He’s sitting on the kitchen table and eating the sweets that were meant for the ancestors.
> “Those are for the dead.” => “They won’t mind,” says Satoru Gojō with his mouth full. “I asked.” -> b
> Take one as well => He pushes the plate over to you. An aunt faints, quite elegantly. -> b ; keep:cheeky
# b @gojo
He lifts the blindfold a finger’s breadth.
?six| Then he doesn’t say anything, for the first time in living memory. “Huh,” says the strongest sorcerer of the present day. “That’s not possible.” He looks delighted.
?!six| “{T},” he says. “In *this* house? They must be furious.” He looks delighted.
“Show me. There’s something in the storehouse. I’ve been letting it grow since breakfast.”
> Go into the storehouse -> won / lost ; fight:lost
# won
You come out with an umbrella stuck to your sleeve. He’s been leaning on the door the whole time, and he’s eaten the rest of the sweets.
“You start on Monday,” says Gojō. “Tokyo. Don’t bring the good suitcase, bring the ugly one. It’s less sad when it breaks.”
> Pack the ugly one => At the gate all sixty-one of them are standing there. Nobody waves. Then the cook does. -> end ; school:tokyo ; xp+10 ; log:Satoru Gojō fetched you out of the quiet house himself.
# lost
When you can see again, the storehouse has got a new door, in a place where there wasn’t one. “You looked away,” says Gojō. “Everybody does the first time. That’s what schools are for.”
> “Is it always like that?” => “No,” he says cheerfully. “It gets much worse. Monday, then.” -> end ; school:tokyo ; log:Satoru Gojō fetched you out of the quiet house himself.`},
o_zenin:{t:'The Yard',bg:'house',b:`
# a @naobito
They test you in the yard, in front of everybody. It’s cold, and the old man on the veranda’s got a bottle and a cartoon on. He doesn’t turn the sound down.
?tech:none| “So there’s nothing in {him} at all,” says an uncle. He doesn’t even lower his voice. You’ve been carrying his rice in for years. “Then {he} can go into the kitchen.”
?tech:shadows| You put your hands together, and two dogs come out of your shadow. They’ve known since that evening at the slide. It still gets so quiet that you can hear the cartoon. Ten Shadows. You can see them all working out who’s going to hate you, and in what order.
?!tech:none&!tech:shadows| “{T},” somebody writes down. The brush stops for a moment, and then goes on. It’s good enough. It’s the nicest thing that’s said all day.
“Well, put something in the ring,” says Naobito Zenin, and drinks.
> Bow, and step into the ring -> won / lost ; fight:gum
> Don’t bow, and step into the ring => A sort of breath goes round the yard. -> won / lost ; fight:gum ; keep:proud
# won
It’s lying there in pieces. Nobody claps. In this family you clap at funerals.
“Kyoto,” says Naobito. “They’ve still got manners there.” Then he looks at you for the length of one advertisement. “Or Tokyo, if you want to annoy me.”
> “Kyoto.” => “Sensible,” says the old man. It isn’t a compliment. -> end ; school:kyoto ; body+1 ; log:You passed the test in the yard of the Zenin.
> “Tokyo.” => He laughs until he coughs. An uncle goes white. It’s the best day of your life so far. -> end ; school:tokyo ; control+1 ; keep:runaway ; log:You passed the test in the yard of the Zenin and annoyed the old man.
# lost
You’re lying on the stones. Somebody steps over you to get to his lunch.
“Send {him} to a school,” says Naobito. “Any school. They get paid for it.”
> Get up without help => It takes three goes. One of the kitchen girls is counting along under her breath. On the third she smiles. -> end ; school:kyoto ; body+1 ; log:You failed the test in the yard of the Zenin and got up again.`},
o_kamo:{t:'The Book of Amounts',bg:'house',b:`
# a @elder
The Kamo keep a book. There’s a line in it for every child, and behind it there’s a number: how much of the right blood. Yours has been corrected twice.
?tech:blood| “Blood Manipulation,” says the elder. He underlines it. You’re fifteen, and it’s the first time that he’s ever looked at you for longer than at the page.
?!tech:blood| “{T},” says the elder. He turns the page to see whether something better comes up on the back. It doesn’t.
“The family will send you to Kyoto. You’ll be asked who you are there. Say the name first and yourself afterwards.”
> “And if they ask what I want?” => The elder looks for the column. There isn’t one. -> b
> Look at your own line in the book => Behind the number, very small, somebody’s written: laughs a lot. It’s your mother’s handwriting. -> b ; keep:mothersline ; heal:0
# b
On the last evening something’s sitting in the archive, between the years 1868 and 1912. It’s eating the pages that nobody’s supposed to talk about.
> Drive it out -> won / lost ; fight:number
> Let it finish the page first => One name’s gone. You’ve read it, though. NORITOSHI, it said, and behind it no number at all. -> won / lost ; fight:number ; keep:meiji
# won
The elder counts the pages. “You could’ve been faster,” he says. Then he shuts the book, and forgets to write down that you were faster than he was at your age.
> Off to Kyoto => In your suitcase there’s a packet of rice balls that you didn’t pack. -> end ; school:kyoto ; control+1 ; log:The Kamo sent you to Kyoto, with a number behind your name.
# lost
They find you under a shelf. The elder’s more worried about the shelf.
> Off to Kyoto => In your suitcase there’s a packet of rice balls that you didn’t pack. And a plaster. -> end ; school:kyoto ; energy+1 ; log:The Kamo sent you to Kyoto, with a number behind your name.`},
o_inumaki:{t:'Notes at the Table',bg:'house',b:`
# a
At home nobody talks at meals. There’s a pad of paper next to the soy sauce. PASS THE RICE, it says there, in four different handwritings, on hundreds of sheets.
?tech:speech| When you were small you told the neighbour’s dog to sit. It sat for two days. Since then your mother’s sewn a high collar onto everything you own.
?!tech:speech| You haven’t got the technique. When they found out, your father said something out loud, for the first time in years. “Thank goodness,” he said. The glasses broke.
Today there’s a new note under your bowl. THERE IS SOMETHING IN THE SCHOOL. NOBODY ELSE CAN SEE IT. PLEASE DO NOT BE BRAVE.
> Write: I’LL ONLY LOOK. => Your mother reads it. She underlines ONLY. -> b
> Hug her => It’s the longest sentence you know. -> b ; heal:0 ; keep:hug
# b
It’s sitting under the desk in the back row, and it’s been fed for thirty years by everybody who’s ever been bored there.
> Be brave -> won / lost ; fight:gum
# won
In the corridor there’s a woman with one arm and a watering can. “I was sent for that,” she says. “Well. Then I’ll take you instead.” She gives you a card: Jujutsu High.
> Show it to them at home => They write on the pad all night. In the morning there’s one word on it. GO. -> end ; school:tokyo ; control+1 ; log:At home they wrote GO on the pad. You went.
# lost
A woman with one arm and a watering can pulls you out from between the desks. “That was brave,” she says. “Don’t do it again. Learn it first.” She gives you a card: Jujutsu High.
> Show it to them at home => They write on the pad all night. In the morning there’s one word on it. GO. -> end ; school:tokyo ; energy+1 ; log:At home they wrote GO on the pad. You went.`},
o_fushiguro:{t:'No Forwarding Address',bg:'city',b:`
# a
Your grandfather left the Zenin with one suitcase and never told them where to. In the flat there’s a drawer full of letters from them. RETURN TO SENDER, it says on every one, in three generations of handwriting.
?tech:none| You can’t see any curses without the old glasses from the drawer. But you once stopped a rolling delivery van. You put it back afterwards.
?tech:shadows| Since the evening when your shadow got up and barked, there’s been a packed suitcase standing next to the front door.
?!tech:none&!tech:shadows| For years you’ve been able to do something that you can’t tell anybody at school about. {T}, it’s called. You know that from one of the letters.
Tonight one of the letters is lying outside the door. This one’s been delivered by hand, and whatever delivered it is still in the stairwell.
> Open the door -> won / lost ; fight:rent
> Read the letter first => COME HOME, it says. It’s addressed to your grandfather. He’s been dead for eleven years. They haven’t noticed. -> won / lost ; fight:rent ; keep:letter
# won
You sit on the stairs among bits of door. A boy in a dark uniform’s standing on the landing below. He’s about your age, his hair goes in every direction, and he looks like somebody who’s had a long day since birth.
“I was sent,” says Megumi Fushiguro. He reads the name next to the bell. He reads it again. “Oh no,” he says.
> “Are we related?” => “Let’s not find out,” he says. But he waits until you’ve packed. -> end ; school:tokyo ; body+1 ; keep:megumi ; log:Megumi Fushiguro stood in your stairwell and read the name on the bell twice.
# lost
Two dogs, one white and one black, pull it off you and take it apart on the stairs. Behind them there’s a boy with hair that goes in every direction. He reads the name next to the bell. “Oh no,” he says.
> “Are we related?” => “Let’s not find out,” says Megumi Fushiguro. But he carries your suitcase. -> end ; school:tokyo ; energy+1 ; keep:megumi ; log:Megumi Fushiguro stood in your stairwell and read the name on the bell twice.`},
o_kugisaki:{t:'One Bus a Day',bg:'mountain',b:`
# a @gran
The bus leaves at ten past seven. If you miss it, you live here for another day. You’ve lived here for fifteen years.
A cousin of yours got out this spring. She’s in Tokyo now. She sent a postcard with a shop on it, and on the back it only says: HA.
?tech:straw| “You’ll need this,” says your grandmother, and puts a hammer on the table. It’s wrapped in the wrapping paper from last New Year.
?!tech:straw| “You haven’t got it with the nails,” says your grandmother. “You’ve got it with something else. {T}. I looked it up.” She puts a hammer on the table anyway. “For the principle of it.”
> “I’ve got to be at the bus at ten past.” => “It’s sitting in the bus shelter,” she says. “Has been since the spring. Why d’you think nobody’s come back?” -> b
> Eat another helping => She doesn’t say anything, but she gives you the piece from the edge. -> b ; keep:edge ; body+1
# b
It really is sitting there. It’s got forty umbrellas and a school cap that used to belong to somebody you know.
> You’ve got nine minutes -> won / lost ; fight:lost
# won
The bus comes. The driver looks at the shelter, which isn’t there any more, and then at you. “One to Tokyo?” he asks.
> “One way.” => Your grandmother’s standing at the bend. She isn’t waving. She’s holding up the lunch that you forgot. The driver stops. He’s from here, too. -> end ; school:tokyo ; control+1 ; log:You took the only bus.
# lost
You miss the bus. Your grandmother finishes the thing off with the frying pan and doesn’t talk about it.
> Take the next day’s bus => This time she walks you there. “Straight back,” she says. “And if it hurts, then it’s working.” -> end ; school:tokyo ; energy+1 ; log:You took the only bus, a day late.`},
o_kurogane:{t:'The Smithy',bg:'mountain',b:`
# a @elder
In your family you get a hammer at five, an anvil at ten, and at fifteen they put your arm in the fire. If it comes out black and whole, you’re one of them.
?tech:iron| Yours came out black up to the shoulder. After that evening at the slide nobody was surprised. Your uncle cried all the same, and said that it was the smoke.
?!tech:iron| Yours came out red. It hurt a lot, and that was it. “{T},” said your uncle after a while, as if he were reading out what’s on at the cinema in another town.
There’s one last piece of work. In the oldest blade in the house there’s somebody inside, and he’s woken up.
> Pick up the blade -> won / lost ; fight:cold
> “What’s his name?” => Nobody’s ever asked that. They look it up. Heisuke, a customer, 1741. He’d paid in advance. -> won / lost ; fight:cold ; keep:heisuke
# won
It’s only a blade now. Your uncle holds it up to the light. “There are people in the city who’ll pay for somebody like you,” he says, “and there are people who’ll teach you. Go to the ones who’ll teach you.”
> “Which ones are they?” => “The ones with the worse coffee,” says your uncle. He’s been to both. -> end ; school:kyoto ; body+1 ; log:You left the smithy of the Kurogane with a black apron and an address.
# lost
Your aunt puts it back in the scabbard with a tea towel over her hand. “School,” she says. It isn’t a suggestion.
> Take the apron with you => It smells of iron and of plums. You can’t explain the plums. -> end ; school:kyoto ; energy+1 ; log:You left the smithy of the Kurogane with a black apron and an address.`},
o_mizuchi:{t:'The Lake That Isn’t on the Map',bg:'mountain',b:`
# a @elder
Your village is the second one of that name. The first one’s at the bottom of the lake, with its streets and its lamps. In dry summers you can see the roofs, and then nobody goes to work.
?tech:water| You’ve always heard the bell down there. You thought that everybody did.
?!tech:water| Everybody in the family hears the bell down there. You don’t. You hear something else. {T}, says the elder, and he says it like the name of a foreign country.
This year the water’s very low. At night something’s been walking up out of it and ringing at the doors, politely, one after the other. Tonight it’s your turn.
> Open the door -> won / lost ; fight:number
> Ask through the door what it wants => “We had numbers,” says a wet voice. “Before the water came. They were going to call us.” -> won / lost ; fight:number ; keep:numbers
# won
In the morning there’s a slip of paper on the step, dry as a bone. NUMBER 1, it says. The elder reads it and has to sit down.
“Somebody ought to teach you how to do that properly,” he says. “Before you’re the only one who can.”
> Take the boat => You look over the side the whole way. There’s a light on in one of the houses. -> end ; school:kyoto ; control+1 ; log:You went to school from a village that isn’t on the map.
# lost
Your family closes the door together. It takes nine of them. Afterwards nobody makes a joke, and that’s how you know.
> Take the boat => You look over the side the whole way. There’s a light on in one of the houses. -> end ; school:kyoto ; energy+1 ; log:You went to school from a village that isn’t on the map.`},
o_okkotsu:{t:'A Distant Relative',bg:'city',b:`
# a
There’s one photograph. A wedding, thirty people, and at the very edge there’s a thin boy who’s looking at something that isn’t in the picture. “That’s Yūta,” says your mother. “We don’t know where he is now. Abroad, they say.”
You’ve got the same thing he has: too much of it. Light bulbs die when you’re sad. On the day that your father left, the whole street went dark.
And since this spring you’ve had a word for what it does: {T}.
> Phone the number on the back of the photograph => It rings for a long time. “Yūta’s in Africa,” says somebody at last. “Who’s this? And why can I *feel* you on the phone?” -> b
> Go out for a walk, so that the lights stay on => Behind you the street lamps are going out, one after the other. It isn’t you this time. -> b ; keep:dark
# b
It’s standing at the crossing. It’s supposed to be a little green man. It’s supposed to be very much smaller.
> Cross the road -> won / lost ; fight:green
# won
All the lights in the street come on at once, much too bright. Somebody’s clapping. A panda’s sitting on the bonnet of a parked car.
“We were told to look for something big,” says the panda. “You’re shorter than I thought.”
> “You’re a panda.” => “Everybody starts with that,” says Panda, and holds the car door open for you. -> end ; school:tokyo ; energy+1 ; keep:panda ; log:A panda drove you to school.
# lost
You wake up on something warm and black and white. “Don’t move,” says the panda. “You blew the fuses of a whole ward. We were told to look for something big.”
> “You’re a panda.” => “Everybody starts with that,” says Panda. -> end ; school:tokyo ; body+1 ; keep:panda ; log:A panda drove you to school.`},
o_found:{t:'Somebody at the Vending Machine',bg:'city',b:`
# a
If anybody asks you how it started, you tell it differently every time: at the swimming lesson, or on the bus. Never the thing with the slide. The end’s always the same: afterwards nobody sat next to you any more[miostays?, apart from Mio|].
{T}. You don’t know that it’s called that. You call it “the thing”, and you do it only when nobody’s looking.
Tonight somebody’s looking. At the end of the street, next to a vending machine, there’s a very tall man with white hair and a bandage over his eyes. He can’t possibly see you. He’s waving.
> Run => You run for four streets. He’s leaning on the next vending machine. “Peach or grape?” he asks. -> b ; keep:peach
> “What d’you want?” => “Something with peach,” he says. “But it’s eaten my money.” -> b
# b @gojo
“I’m Satoru Gojō. I’m the best one there is,” he says. It doesn’t sound like boasting. It sounds like his shoe size. “And you’re doing something that you oughtn’t to be able to do, without anybody ever having shown you how. That’s very bad. I’m thrilled.”
Behind him the vending machine’s begun to breathe.
“It’s yours,” says Gojō, and takes three steps back.
> Do the thing -> won / lost ; fight:cold
# won
A can of peach rolls up to his shoe. He opens it, drinks, and thinks about it.
“There are two possibilities,” says Gojō. “One: some very old people decide that you’re dangerous. Two: you go to my school, and I decide it.”
> “Which one’s got the better food?” => “Two,” says Gojō at once. “By a very, very long way.” -> end ; school:tokyo ; control+1 ; log:Satoru Gojō found you next to a vending machine.
> “And if I’d rather go home?” => He’s quiet for a moment. “I asked that once, too,” he says. Then he buys you a drink. -> end ; school:tokyo ; energy+1 ; keep:askedgojo ; log:Satoru Gojō found you next to a vending machine.
# lost
He flicks it with one finger. There’s a hole in the wall, and in the wall behind it, and in the one behind that.
“That was terrible,” says Gojō happily. “You did absolutely everything wrong, and you’re still alive. D’you know how rare that is?”
> “Can you teach me that?” => “The finger, no,” he says. “The rest, yes.” -> end ; school:tokyo ; body+1 ; log:Satoru Gojō found you next to a vending machine.`},
o_alone:{t:'Nobody Else Can See It',bg:'city',b:`
# a
[map?It’s number forty-one on your map: since|Since] you were eleven you’ve known that there’s something sitting in the lost property office at the station. You’ve told four grown-ups about it. The fourth one gave you a leaflet.
So you did it yourself. The first one took you a whole night. By now you’re at number nine. You write them down in an exercise book from maths, with the date and what hurts.
You call what you can do by a name that you made up when you were twelve. It’s embarrassing. The right name, you’ll hear later, is {T}.
> Tonight: the station => You’ve got a torch, plasters and a return ticket. You always buy a return ticket. It’s for luck. -> won / lost ; fight:lost
> Read through your notes first => “Number four: goes for whatever you’re holding.” You leave your bag at home. -> won / lost ; fight:lost ; control+1 ; keep:notes
# won
Number ten. You sit down among the umbrellas and write the date.
“Your sevens look like ones,” says somebody. In the door there’s a woman with one arm and a watering can. She’s been standing there for some time. “How long have you been doing this on your own?”
> “Four years.” => She doesn’t say anything to that. She sits down next to you on the floor, in her good coat. It’s a long time before she says: “You can stop doing it on your own.” -> end ; school:tokyo ; body+1 ; keep:exercisebook ; log:Kirishima found you among the umbrellas. You’d been doing it on your own for four years.
> “Who wants to know?” => “A school with bad coffee,” she says. “And one free desk.” -> end ; school:tokyo ; control+1 ; log:Kirishima found you among the umbrellas.
# lost
It’s got you by the scarf. Then there’s a sound like a wet cloth, and it hasn’t got you any more. A woman with one arm’s putting down a watering can.
She picks up your exercise book and reads it. All of it. “Nine,” she says. “With *plasters*.”
> “Ten, nearly.” => “Ten,” she says, and writes it in. -> end ; school:tokyo ; energy+1 ; keep:exercisebook ; log:Kirishima found you among the umbrellas and wrote number ten into your book.`},
o_hired:{t:'Paid by the Piece',bg:'shop',b:`
# a @nakano
?!clan:none| You’ve got a name that opens doors, and you’ve left it lying on the kitchen table, next to the key. {C}. Nobody’s come looking. You wouldn’t have opened the door, but you’d have liked to hear the bell.
?clan:none| Nobody ever came and fetched you. No tall man, no woman with a card. You waited for quite a while. Then you got hungry.
Uncle Nakano’s got a sweet shop. In the front there’s liquorice, and in the back there’s work. “{T},” he says, and looks at you over his glasses. “And you’re really on your own? No school, no family, nobody who’ll be cross with me?”
> “Nobody.” => He puts a bag of liquorice in front of you before he says anything else. It’s possible that he’s a kind man. It’s possible that that’s how he does it. -> b
> “What does it pay?” => “That’s what I like to hear,” says Uncle Nakano. “Children always ask what for.” -> b ; yen+1000
# b @rei
“That’s Rei,” he says. There’s a girl sitting on the freezer, seventeen or so, and she’s sticking receipts into a book. “She does the ones I can’t do any more. Tonight she’s got somebody with her.”
“I haven’t,” says Rei.
“You have,” says Uncle Nakano.
The job: an empty block of flats. The owner wants to sell it. The previous landlord’s still collecting the rent, and he died in 1998.
> Go in first -> won / lost ; fight:rent
> Let her explain it first => “It does sums before it hits,” says Rei. “Hit it while it’s doing sums. That’ll be two hundred yen.” She means it. -> won / lost ; fight:rent ; yen-200 ; bond:rei+1
# won
Rei counts the money on the stairs and gives you exactly half. Then she tears a receipt off for you.
“What am I supposed to do with that?” you ask.
“You keep it,” says Rei. “So that there’s something that says you were here.”
> Put it in your pocket => You’ve still got it when you go to sleep. -> end ; yen+4000 ; bond:rei+1 ; log:Your first job. Rei gave you a receipt.
# lost
Rei drags you out by the hood and slams the door. “You owe me a sleeve,” she says, and shows you the sleeve. Then she sits down next to you. “It’s all right. I screamed, the first time.”
> “Did you really?” => “No,” says Rei. -> end ; yen+1000 ; bond:rei+1 ; log:Your first job. You owe Rei a sleeve.`}
});

/* ======== the first day ======== */
BD.pack({
arrive:{t:'Class B',bg:'school',b:`
# a @kiri
?school:tokyo| Tokyo Jujutsu High’s in the mountains and pretends to be a temple. The first years are being talked about everywhere: Fushiguro this, Fushiguro that. That’s Class A. It’s got one pupil.
?school:kyoto| Kyoto Jujutsu High’s got four hundred years of moss and nine rules about shoes. Everybody’s talking about Tōdō, who asked a visitor about his taste in women and then threw him through a wall. That’s the third years.
You’re in Class B. It’s behind the boiler room. On the door there’s a sign that says STORAGE.
?clan:gojo| You’re the heir of the Gojō. Sixty-one people stood at the gate when you left. In the corridor the second years bowed to you. And now you’re standing between four brooms and a boiler.
?clan:zenin| At the Zenin there’s a room only for swords. You’d been told that they’d give you one here. They’ve given you a mop.
?clan:kamo| Your clan sent a letter ahead, four pages long, about your blood. Somebody’s put it under the short leg of the table.
?!clan:gojo| “That’s an oversight,” says Kirishima. She’s your teacher. She’s got one arm, a grade 1, and a tomato plant that she’s introducing to you first. “It’s been one for eleven years.”
?clan:gojo| “That’s not an oversight,” says Kirishima. She’s your teacher. She’s got one arm, a grade 1, and a tomato plant that she’s introducing to you first. “For everybody else it is. For you it isn’t.”
> ?clan:gojo| “I’m the heir of the Gojō clan. Why am I in Class B?” -> h
> “Who else is in Class B?” -> b
> Greet the tomato plant => “{N},” you tell it. Kirishima writes something down. You’ve got the feeling that it was a test. -> b ; bond:kiri+1
# h @kiri
“Look at the sign,” says Kirishima. “Whose handwriting’s that?” You know it. He signs birthday cards like that, three weeks late. Satoru Gojō wrote STORAGE on that door himself, on Sunday night, with his tongue between his teeth.
“The old men upstairs can’t touch him,” she says. “So they’ve been waiting fifteen years for somebody they *can* touch, with the same name. Class A goes where they send it. And they’ve got a talent for sending children to places where there’s something much too big.”
She taps on the list on the wall. BROOMS, 4. BUCKETS, 2. HEIR, 1. “Nobody upstairs has ever read a storage list.”
> “So I’m hidden. With the buckets.” => “You’re the most expensive thing in this building,” says Kirishima. “You’ll be behaving like a bucket until you’re strong enough not to have to.” -> b ; keep:whyb ; control+1 ; pts+1 ; bond:kiri+1
> “I don’t need to hide from anybody.” => “He said that you’d say that,” says Kirishima. She gives you an envelope. Inside there’s a drawing of you with a crown on and a very small cape. Under it: PROVE IT. THEN I’LL TAKE THE SIGN DOWN. S.G. -> b ; keep:whyb ; body+1 ; pts+1 ; bond:kiri+1
# b @suzu
“Shh,” says a girl under the table. She’s holding an empty jam jar up to the radiator, and screws the lid on. Then she holds it to your ear. It’s the radiator. It’s exactly the radiator.
“Suzu Amamiya,” she says. “I can keep sounds. It’s not as good as it sounds.” She waits. “You can laugh there.”
> Laugh => She holds up a jar at lightning speed. Too late. “Next time,” says Suzu. -> c ; bond:suzu+1
> “That’s actually brilliant.” => She doesn’t know what to do with that. She writes the date on the jar. -> c ; bond:suzu+2
# c @goro
In the doorway there’s a very large boy with a very small rucksack. “You came on the 7.52,” he says, “and changed at the wrong station. The 8.04’s got the better connection.” It’s Gorō Hachisuka. He’s got no technique at all. He’s here because he once carried a curse out of a train, thinking that it was somebody who was ill.
“That’s us,” says Kirishima. “They send Class A when it matters. They send us when nobody’s noticed yet that it matters.”
> “Good.” => “No,” says Kirishima. “But it’s Monday.” -> end ; bond:goro+1 ; keep:met ; log:You’re in Class B, behind the boiler room.
> Sit down at the free desk => Somebody’s carved something into it. SORRY ABOUT THE DRAWER. The drawer’s stuck. -> end ; bond:goro+1 ; keep:met ; keep:drawer ; log:You’re in Class B, behind the boiler room.`},
whyb:{t:'Brooms, Four. Heir, One.',bg:'school',week:1,when:'met&side:sorcerer&clan:gojo&!whyb&!shibuyadone',b:`
# a @kiri
You’ve been the heir of the Gojō for fifteen years, and for a while now you’ve been sitting between four brooms and a boiler. Nobody’s said a word about it. This morning you’ve had enough.
> “I’m the heir of the Gojō clan. Why am I in Class B?” -> h
# h @kiri
“Look at the sign,” says Kirishima. “Whose handwriting’s that?” You know it. He signs birthday cards like that, three weeks late. Satoru Gojō wrote STORAGE on that door himself, on Sunday night, with his tongue between his teeth.
“The old men upstairs can’t touch him,” she says. “So they’ve been waiting fifteen years for somebody they *can* touch, with the same name. Class A goes where they send it. And they’ve got a talent for sending children to places where there’s something much too big.”
She taps on the list on the wall. BROOMS, 4. BUCKETS, 2. HEIR, 1. “Nobody upstairs has ever read a storage list.”
> “So I’m hidden. With the buckets.” => “You’re the most expensive thing in this building,” says Kirishima. “You’ll be behaving like a bucket until you’re strong enough not to have to.” -> end ; keep:whyb ; control+1 ; pts+1 ; bond:kiri+1
> “I don’t need to hide from anybody.” => “He said that you’d say that,” says Kirishima. She gives you an envelope. Inside there’s a drawing of you with a crown on and a very small cape. Under it: PROVE IT. THEN I’LL TAKE THE SIGN DOWN. S.G. -> end ; keep:whyb ; body+1 ; pts+1 ; bond:kiri+1`},
whysign:{t:'The Sign Comes Down',bg:'school',week:4,when:'whyb&side:sorcerer&clan:gojo&grade:3&!shibuyadone',b:`
# a @gojo
At seven in the morning somebody’s standing on your desk with a screwdriver, and he’s two metres tall. “Grade 2,” says Satoru Gojō. “I read it in the minutes. The old men read it, too. One of them had to lie down.”
He’s got the sign under his arm. Behind it, on the door, there’s a paler patch, and in it somebody’s written in pencil, eleven years ago: CLASS B. It had been there the whole time.
“So now they know that I’ve got an heir,” he says. “And now they’ve also read what happened to the last three things that wanted to eat you. That’s better than a cupboard.” He gives you the sign. “You can move over to Class A on Monday. There’s a window there.”
> “I’m staying in Class B.” => He looks at Suzu’s jars, and at Gorō’s timetables, and at the tomato. Then he takes his blindfold off on one side, only for a second, as if he wanted to see it properly. “Yeah,” he says. “I would, too.” -> b ; bond:suzu+2 ; bond:goro+2 ; bond:kiri+2
> “They should’ve been afraid of me from the beginning.” => He’s grinning so widely that you can see it from behind. “There it is,” he says. “Sixty-one people have been waiting fifteen years for that sentence. I’ll ring up the cook.” -> b ; body+1 ; energy+1
# b @kiri
“He’s left the screws,” says Kirishima. She’s counting them. “There were four. He’s only left three.” She screws CLASS B onto the door herself, with one hand, and it’s perfectly straight.
STORAGE is standing on the windowsill now, behind the tomato plant. It keeps the draught out.
> Water the tomato -> end ; pts+2 ; keep:signdown ; log:Satoru Gojō took the sign off the door himself. The higher-ups know who you are now.`},
arrivec:{t:'The Room Above the Shop',bg:'shop',b:`
# a @rei
There’s a room above the sweet shop with two mattresses, a hotplate, and a window that you can only open if you know it personally. “The left side’s mine,” says Rei. “The hotplate’s everybody’s. The bucket’s for the rain.”
On the wall there’s a list. FOOD. RENT. SOMEWHERE ELSE. Behind the last one there’s an amount, and it’s got a lot of noughts.
> “Where’s somewhere else?” => “I haven’t decided,” says Rei. “I’m saving up first.” -> b ; bond:rei+1
> Put your first thousand in the tin => She looks at the note. She looks at you. She writes a second name on the list, in pencil. -> b ; yen-1000 ; bond:rei+3 ; keep:tin
# b @nakano
“Three rules,” calls Uncle Nakano from downstairs. “We don’t take jobs with children in them. We don’t ask what’s in the box. And if you ever see a tall man with white hair, you drop everything, and you run, and you don’t stop to be clever.”
“Has anybody ever got away from him?” you ask.
There’s a rather long pause downstairs.
“He was in a good mood that day,” says Uncle Nakano.
> “Good night, Uncle Nakano.” => The light goes out. Rei’s sorting coins in the dark. She can do it by feel. -> end ; keep:met ; bond:nakano+1 ; log:You live above a sweet shop now, on the right-hand side.`}
});

/* ======== people ======== */
BD.pack({
suzu1:{t:'Jar 114',bg:'school',b:`
# a @suzu
Suzu’s got two hundred and nine jars. They’re on the shelf where the cleaning things are supposed to be. RADIATOR. GORŌ SNEEZING. SNOW, ALMOST. Number 114 hasn’t got a label.
“You can listen to any of them,” she says. “Not that one.”
> “What’s in it?” => “My gran, saying my name,” says Suzu. “It’s only got one go in it. If I open it, it’s gone.” -> b ; bond:suzu+1
> Pick another one => You take SNOW, ALMOST. It’s so quiet that you hold your breath. “You’re the first one who’s got that,” says Suzu. -> b ; bond:suzu+2
# b @suzu
“In a fight I can open them, too,” she says. “A lorry. An alarm clock. Once a whole school choir. The curse was so surprised that it forgot me.”
> “Shall we practise?” -> win / lose ; fight:spar
> “Can you do me?” => You don’t know what to say into the jar. So you say that. She writes: {N}, NOT KNOWING WHAT TO SAY. -> end ; bond:suzu+1 ; keep:jar
# win
She’s lying on the mat and laughing. “You look at my feet,” she says. “Nobody ever looks at my feet.”
> Help her up => She’s stolen the sound of you being out of breath. It’s jar 210. -> end ; bond:suzu+1 ; xp+15
# lose
You’re lying on the mat, and your ears are ringing. “Lorry,” says Suzu. “Sorry. The motorway. It’s the big one.”
> “Again.” => “Tomorrow,” she says. “I’ve only got two lorries.” -> end ; bond:suzu+2 ; xp+10`},
suzu2:{t:'What’s Missing',when:'bond:suzu:3',bg:'school',b:`
# a @suzu
It’s the middle of the night. Suzu’s sitting in front of the shelf with a torch. One of the jars is empty. The lid was loose.
“It was my brother,” she says. “Laughing. He was six. I only had it the once.” She isn’t crying. She’s screwing the lid on and off, on and off, as if it could still be in there somewhere.
> Sit down next to her and don’t say anything => After an hour she puts her head on her knees. “You’re good at that,” she says. “Most people open their mouths.” -> end ; bond:suzu+3 ; keep:sat
> “What did it sound like?” => She thinks. Then she tries to do it: a sort of hiccup, and then a squeak at the end. It’s awful. You both have to laugh. She stops. “Like that,” says Suzu. “Exactly like that.” She’s got the jar in her hand. She’s closed it just in time. -> end ; bond:suzu+4 ; keep:brotherjar ; log:You laughed, and Suzu got back something that she’d thought was gone.`},
goro1:{t:'The 8.04',bg:'city',b:`
# a @goro
Gorō’s taking you to the station. He’d like to show you something. It’s a train. It’s an ordinary train.
“It’s always been on time,” he says. “Since 1987. Nobody’s ever noticed. I wrote to them once. They sent me a pen.”
> “Can I see the pen?” => He’s got it on him. Of course he’s got it on him. -> b ; bond:goro+2
> “Why did you become a sorcerer, Gorō?” => “I’m not one,” says Gorō. “I just carry things.” -> b ; bond:goro+1
# b @goro
“People think it’s frightening that I can’t see them,” he says. “The curses. But I can see everybody else. I look at where people don’t stand on the platform. And then I put myself there.”
> “That’s the bravest thing I’ve ever heard.” => He looks at the clock. “It’s only standing,” he says. The tips of his ears are red. -> end ; bond:goro+2 ; body+1
> Go and stand next to him => It’s cold in that spot. With two of you it’s less cold. -> end ; bond:goro+3 ; keep:stood`},
goro2:{t:'A Small Rucksack',when:'bond:goro:4',bg:'school',b:`
# a @goro
You’ve been wondering for weeks what’s in the small rucksack. Today it falls off the chair. There’s a blanket in it, a banana, a pair of children’s shoes and a list of hospitals, with the bus lines.
“For whoever’s there,” says Gorō. “There’s nearly always somebody there. And they’ve nearly always lost a shoe.”
> “I’ll carry something, too.” => He gives you the banana. It’s a great honour. After that you’ve always got one on you. -> end ; bond:goro+2 ; keep:banana ; log:Gorō showed you what’s in the small rucksack.
> Put a torch in it => “That’s good,” says Gorō. He writes it on the list. TORCH ({N}). -> end ; bond:goro+2 ; keep:torch ; log:Gorō showed you what’s in the small rucksack.`},
kiri1:{t:'About the Arm',bg:'school',b:`
# a @kiri
Everybody’s got a theory about Kirishima’s arm. A special grade. A lover. A lift. You find her in the evening behind the boiler room, tying up the tomato plant with her teeth.
“Ask,” she says through the string.
> “What happened to your arm?” => “I was told to wait for reinforcements,” says Kirishima. “I waited. There were two children in there.” She ties a knot. “I’ve still got the arm that I waited with. I gave away the other one afterwards, when I’d stopped waiting.” -> b
> “Why tomatoes?” => “Because you can’t save them by hitting something,” she says. -> b ; bond:kiri+2
# b @kiri
“You’ll be given orders,” she says. “Most of them are good. I’ll never tell you which ones aren’t. But if you’re ever standing in front of a door, and you can hear somebody behind it,” and she hands you the string, “then you haven’t heard anything from me on the radio.”
> Hold the string => It’s a good knot. She shows you how to do it with one hand. -> end ; control+1 ; bond:kiri+2 ; keep:radio ; log:Kirishima told you about the arm.`},
rei1:{t:'Receipts',bg:'shop',b:`
# a @rei
Rei’s got four books full of receipts. Noodles. Plasters. ONE EXORCISM, PEDIATRIC WARD, NO CHARGE.
“Why no charge?” you ask.
“Printing error,” says Rei. She takes the book away from you.
> “You wrote it by hand.” => She goes red, and then she goes to the shop to rearrange the liquorice. It takes her two hours. -> end ; bond:rei+2 ; keep:nocharge
> “They happen.” => “Exactly,” says Rei, relieved. She lets you stick the next one in. -> end ; bond:rei+3`},
rei2:{t:'Somewhere Else',when:'bond:rei:3',bg:'city',b:`
# a @rei
You’re sitting on the roof of the block of flats that you emptied. Rei’s brought two cans and a map of the world that somebody’s used as wrapping paper.
“Close your eyes and point,” she says. “I do it every month.”
> Point => You’ve hit the middle of the sea. “I always get that,” says Rei. “We could buy a boat.” She said *we*. She’s noticed it, too. -> end ; bond:rei+2 ; keep:boat ; log:Rei said “we”.
> Point with your eyes open, at here => She looks at your finger for a long time. “That isn’t somewhere else,” says Rei. She folds the map up smaller than it needs to be. -> end ; bond:rei+3 ; keep:here`},
nakano1:{t:'Liquorice',bg:'shop',b:`
# a @nakano
Uncle Nakano’s fallen asleep over the till. In the open drawer there’s a school badge. Jujutsu High. It’s old, and the pin’s been bent straight again.
> Close the drawer quietly => “I was good,” he says without opening his eyes. “Grade 2. Then I was sent somewhere with four others, and somebody had written the wrong grade on the form. A one’s a very thin number.” -> b ; bond:nakano+2
> “You went there?” => “Everybody comes from somewhere,” says Uncle Nakano. “I came from there with four badges in my pocket. One of them’s mine.” -> b ; bond:nakano+1
# b @nakano
“They apologised,” he says. “In writing. There was a spelling mistake in it.” He gives you a bag of liquorice, and he fills it right up to the top. “Check the form. Always check the form yourself.”
> Eat one => It’s really quite horrible. You take another. -> end ; control+1 ; keep:form ; bond:nakano+1 ; log:Uncle Nakano used to be a sorcerer. He told you to check the form yourself.`},
mei1:{t:'Your Price',week:4,bg:'city',b:`
# a @mei
A woman with a long braid over her face is sitting on the railing. There are crows on both sides of her, and they’re all looking at you. “{N},” says Mei Mei. “I’ve had you valued.”
She shows you a slip of paper. It’s got a number on it. It’s lower than you’d hoped, and more exact.
“That’s what somebody’d pay to have you out of the way. It’ll go up. I’d like to be there when it does.”
> “And what do you want?” -> b
> “You’ve forgotten a nought.” => For half a second she seems to be amused. “No,” she says. “I never forget noughts.” -> b ; keep:nought
# b @mei
“I get more work than I’ve got time for. You take the small ones, and I take thirty per cent. For that you get jobs that aren’t on any board, and a crow that tells me where you’re lying if you don’t come back.”
> “Twenty.” -> twenty / thirty ; test:control|5
> “Thirty’s fine.” => “You ought to have haggled,” says Mei Mei. “But I like people who are polite and expensive for themselves.” -> end ; keep:mei ; yen+1500 ; log:Mei Mei gives you work now. She takes thirty per cent.
> “No, thank you.” => “That’s an answer as well,” she says. “It costs nothing. Unfortunately.” The crows leave first. -> end ; keep:nomei
# twenty
She looks at you in silence for so long that a crow yawns. “Twenty-five,” says Mei Mei, “and we’ll never speak of it again.”
> Shake on it => She counts your fingers afterwards. Or perhaps it only looks like that. -> end ; keep:mei ; yen+2500 ; control+1 ; log:Mei Mei gives you work now. You got her down to twenty-five.
# thirty
“Thirty,” says Mei Mei. “And now you know what it feels like. That was a free lesson. The next one costs something.”
> Shake on it -> end ; keep:mei ; yen+1500 ; log:Mei Mei gives you work now. She takes thirty per cent.`}
});

/* ======== jobs: job = grade from 1 (small) upwards, fear 0 to 3: the more people are scared there, the stronger it is ======== */
BD.pack({
j_desk:{t:'Room 3C',job:1,fear:0,place:'A primary school in the holidays',bg:'school',b:`
# a
There’s something under a desk in Room 3C. It’s made of chewing gum and of forty years of Tuesday afternoons.
> Look under the desk -> w / l ; fight:gum
# w
Under the desk somebody’s carved HELP and, below it in another handwriting, SAME. You leave it there.
> Hand in the key => “Did you find anything?” asks the caretaker. “Gum,” you say. He nods, as if he’d always known. -> end ; yen+3000
# l
You’re stuck to the floor until the caretaker comes. He’s got a spatula for it. It seems to happen quite often.
> Say thank you -> end ; hurt:5 ; yen+500`},
j_station:{t:'Platform 9, Lost Property',job:1,fear:1,place:'A station at night',bg:'city',b:`
# a
Every evening the last train’s got one passenger fewer than tickets. They’re all found again in the morning, in the lost property office, sitting neatly on the shelf, and they can’t remember who they belong to.
> Ask for your umbrella -> w / l ; fight:lost
# w
Eleven people wake up on the shelves. One of them hands you a glove. “I think I’m yours,” he says, still half asleep.
> Bring them all to the taxis => It takes until four. The last one tips you a sandwich. -> end ; yen+4500 ; pts+1
# l
You wake up on the shelf. There’s a label round your wrist: ONE {boy}, SLIGHTLY DAMAGED.
> Cut off the label -> end ; hurt:5 ; yen+800`},
j_office:{t:'Counter 6',job:1,fear:1,place:'The ward office',bg:'city',b:`
# a
At counter 6 people have been waiting since Thursday. They don’t complain. That’s how somebody noticed that something was wrong.
> Take a number -> w / l ; fight:number
# w
Everybody stands up at once and doesn’t know what they came for. An old lady gets her form stamped by you, because you happen to be standing there.
> Stamp it => It was a marriage certificate. You only find that out later. They send you cake. -> end ; yen+4000 ; heal:10
# l
You’re number 4,117. They fetch you out two days later.
> Never set foot in there again -> end ; hurt:5 ; yen+500`},
j_vending:{t:'Hot and Cold',job:2,fear:1,place:'A dark side street',bg:'city',b:`
# a
Six people have put a coin into it, and none of them have got a drink out of it. None of them have come home, either.
> Put a coin in -> w / l ; fight:cold
# w
It coughs. Then it brings everything back: six people, eleven coins, a tooth, and a bicycle bell.
> Ring the bell => One of the six bursts into tears. It’s his. -> end ; yen+7000 ; pts+1
# l
It spits you out again. You’re evidently not a coin.
> Go and get some ice -> end ; hurt:8 ; yen+1000`},
j_cross:{t:'Long Red Light',job:2,fear:2,place:'The crossing outside a kindergarten',bg:'city',b:`
# a
There’ve been three accidents here since April. The parents have started to carry their children across. The little green man’s been getting bigger ever since. He lives on that.
> Wait until it’s green -> w / l ; fight:green
# w
It’s an ordinary traffic light. The first one to try it is a girl with a duck rucksack. She looks left, right, left, and then up at the light for a long time. “He’s small again,” she says.
> Walk across with her => She holds your hand the whole way. It’s eleven steps. -> end ; yen+6500 ; pts+1 ; heal:10
# l
A lorry stops a hand’s breadth from your nose. The driver’s shaking more than you are.
> Sit down on the kerb with him -> end ; hurt:10 ; yen+1000`},
j_flat:{t:'The Rent for 1998',job:2,fear:2,side:'sorcerer',place:'A block of flats',bg:'city',b:`
# a
On the fourth floor somebody’s been sliding notes under the doors. RENT DUE. The amount’s always exactly what’s in your purse.
> Ring the bell on the fourth floor -> w / l ; fight:rent
# w
In his flat you find a tin with the deposits of all of his tenants, down to the last yen, and their names on little envelopes. He’d only wanted to give them back.
> Take the envelopes round => It takes the whole evening. One of them’s for somebody who’s died. You put it in the letterbox all the same. -> end ; yen+6000 ; pts+1 ; log:You took round the deposits of a dead landlord.
# l
You’re standing on the street with your shoes in your hand. You’ve been given notice.
> Put your shoes on -> end ; hurt:8 ; yen+800`},
j_ward:{t:'Visiting Hours',job:2,fear:3,place:'A hospital, third floor',bg:'house',b:`
# a
A hospital’s the worst. Everybody in there’s scared, and they’re all being quiet about it. It’s taken the shape of a locker, because that’s where they put their clothes when they don’t know whether they’ll need them again.
> Go in as a visitor -> w / l ; fight:locker
# w
In the last locker there’s a coat with a shopping list in it: MILK, STAMPS, CALL MIKA. The nurse knows whose it is. “She’s in 304,” she says. “She’s been asking for it.”
> Take it up to 304 => “Oh good,” says the woman in the bed. “I’d forgotten the stamps.” -> end ; yen+9000 ; pts+2 ; heal:10
# l
It shuts you in for an hour. You can hear the trolley with the tea, there and back.
> Bang on the door until somebody comes -> end ; hurt:12 ; yen+1500`}
});

/* ======== the first time-frozen event ======== */
BD.pack({
sendai:{t:'The Night in Sendai',friday:2,bg:'pool',event:1,b:`
# a
Friday, 22 June 2018, twenty to nine in the evening.
?side:sorcerer| Something’s been stolen at Sugisawa Third High School, or found, or lost. The telephone in the boiler room isn’t very clear about it. A special grade object. A finger. They’ve sent Fushiguro for the finger.
?side:sorcerer| They’ve sent Class B for whatever it’s woken up.
?side:curse| “A finger,” says Uncle Nakano. “In a box, at a school, in Sendai. Somebody’s paying more than I’ve ever seen written down.” He doesn’t look happy about it. “I’ve checked the form three times. There’s nothing wrong with the form. I don’t like that.”
From now on time stands still, except when you move.
> Get off the train at Sendai => It’s raining. It smells of the sea, and of something else. -> b
# b
?side:sorcerer| It’s two kilometres from the school: an old swimming pool. It was shut in 1996. “A boy goes in there every evening,” says Gorō. He’s been asking the bus drivers. “He’s about seven. Tonight he hasn’t come out.”
?side:sorcerer| Kirishima’s voice is crackling on the radio. “Wait for reinforcements,” it says. “That’s an order from the top.” There’s a pause. “I’m only reading it out.”
?side:curse| You’re too late. There’s already light on the roof of the school. Somebody’s fighting up there, two boys, and one of them hasn’t got any idea what he’s doing. Rei pulls you into the bushes. “Not ours,” she whispers. “We’ll go round by the old swimming pool.”
?side:curse| It was shut in 1996. There’s a small pair of shoes standing at the entrance. They’re wet.
> ?side:sorcerer&radio| Switch off the radio => “I can’t hear you properly,” you say into it. “Good,” says Kirishima. -> in ; keep:off ; bond:kiri+2
> ?side:sorcerer&!radio| “What was that? I can’t hear you.” => It crackles for a while. You could swear that it’s a pleased sort of crackling. -> in ; keep:off
> ?side:sorcerer| Wait for ten minutes, as ordered => They’re very long ones. In the eighth you hear a splash. -> in ; keep:waited
> ?side:curse| “We don’t take jobs with children in them.” => “This isn’t a job,” says Rei. She’s already got the door open. -> in ; bond:rei+2 ; keep:off
> ?side:curse| Take the finger all the same. You’ve still got time => You get as far as the fence. Then you hear a splash behind you. You’ve never hated a sound so much. You turn round. -> in ; keep:waited
# in
In the changing room there are forty lockers. Thirty-nine of them are open. In number twenty-four somebody’s breathing.
“Go away,” says a small voice. “It’ll hear you.”
The other lockers start to close, one after the other, from the back.
> Get between them and number twenty-four -> haru / hurt1 ; fight:locker
# hurt1
You come to with your back against number twenty-four. You haven’t moved away from it. Everything hurts, and all the doors are hanging off their hinges. Apparently it had enough of you in the end.
> Knock on number twenty-four -> haru
# haru @haru
There’s a boy sitting in there with his knees up to his chin and one sock on. “I’m Haru,” he says. “I come every night. My sister learned to swim here. She was really good.” He’s looking past you. “It thinks she’s still in the water.”
?banana| You give him the banana. He holds it as if it were a telephone.
> “What thinks that?” => “The lifeguard,” says Haru. “He only looked at his watch. It was only for a second.” -> plan
> Give him your jacket => The sleeves reach down to the floor. He sniffs at it. “You’re scared, too,” says Haru. It seems to calm him down. -> plan ; keep:jacket
# plan
Outside, on the high chair, somebody’s sitting. He’s got a whistle, and a watch that’s been showing the same time for twenty-two years. The pool’s been empty since 1996. It’s full tonight.
There’s only one way out, and it leads along the edge.
> ?side:sorcerer&bond:suzu:3| “Suzu. Have you got something for me?” => She’s got a jar in her hand already. SPLASH, it says. “I took it on the way in,” says Suzu. She opens it at the other end of the pool. He turns his head. That’s three seconds. You only needed three. -> pool ; keep:head
> ?side:sorcerer&bond:goro:3| “Gorō, take him. Nobody carries like you.” => Gorō takes off his jacket, and wraps the boy in it, and looks at the spot where nobody would stand. Then he goes and stands there. -> pool ; keep:head
> ?side:curse&bond:rei:3| “Rei, you take the boy. I’ll take him.” => “That’ll be two hundred yen,” says Rei. Her voice is shaking. She’s already got Haru by the hand. -> pool ; keep:head
> Go out alone, and make some noise => You whistle. He turns round. You’ve never been looked at so anxiously. -> pool
# pool
“NO RUNNING,” says the Lifeguard.
He climbs down. He stretches out both of his arms to you. They’re very long, and very gentle, and he means it well. That’s the worst part of it.
> Stand your ground -> eleven / under ; fight:guard
# under
He’s holding you under. It’s quiet down there, and green. He’s counting. He’s got the kindest face.
Then, all of a sudden, he lets go.
> Come up -> eleven ; hurt:10 ; keep:wasunder
# eleven
Sixteen minutes past eleven.
It isn’t a sound. It’s as if somebody had taken hold of the whole city by the scruff of the neck.
Two kilometres from here, on the roof of a school, a boy whom you’ve never met has swallowed something that nobody ought to swallow. And somebody’s woken up in him who’s been dead for a thousand years, and he’s laughing.
?kin:yuji| You know that there’s only one person at that school who’d do something as stupid as that for somebody else. You’ve got the same grandfather.
Every curse in Sendai goes down on its knees. So does the Lifeguard. The water’s standing still in the air, drop by drop.
You’ve got eleven seconds. You don’t know that. You only know that nothing’s moving except you.
> Get the boy out of here => You run along the edge with him, through the drops. They’re cold, and they’re hanging there like beads. He tries to catch one. -> out ; keep:boyout
> Take off the Lifeguard’s watch => It’s 15:42. It’s always 15:42. You turn the hand on by one minute. It’s stiff. -> out ; keep:watch
> Look over at the school => You see it only for a moment, over the roofs: two eyes too many. You’ll dream of it. You’ll also never be so afraid of anything else again. -> out ; keep:saw ; control+1
# out
Then it’s over. The drops fall. The laughing’s stopped, as if somebody had politely asked it to.
?boyout| Haru’s standing in the rain on the other side of the fence. He’s holding a drop in his fist, he says.
?!boyout| Haru’s standing in the doorway of the changing room. He hasn’t run away. He’s looking at the lifeguard.
But something of it has got into the water. The Lifeguard’s getting up again, and he isn’t finished getting up. The whole pool gets up with him.
> ?watch| “It’s 15:43,” you tell him. => He looks at his wrist. All four of his arms sink. “Is it?” asks the Lifeguard. -> talk
> ?!boyout| “Haru, tell him how well she could swim.” -> talk / last ; test:control|5
> “One more time, then.” -> last
# last
There’s no more gentleness in him now, only the counting.
> Fight to the end -> after / drown ; fight:guard2
# drown
You can’t do it. He’s too big, and there’s too much of him.
Somebody’s standing next to you. She’s small, and she’s got one sock on her hand like a puppet, no, it’s the boy, it’s Haru, and he’s screaming at the Lifeguard with everything he’s got: “SHE GOT OUT! SHE GOT OUT BY HERSELF! SHE’S NINETEEN NOW, AND SHE’S GOT A CAT!”
?side:sorcerer| You didn’t know that. Nobody’d told you that. Nobody had ever told *him*.
?side:curse| You didn’t know that. Nobody had. Nobody had ever told *him*.
> Hold on to the boy -> talk ; hurt:10 ; keep:shout
# talk
“She was at the bottom,” says the Lifeguard. He doesn’t sound like a curse at all. “I looked at my watch, and she was at the bottom.”
“She coughed for three days,” says Haru. “And then she wanted to go swimming. Mum wouldn’t let her. You’d gone by then. You never came back, so nobody could tell you.”
It’s raining into the empty pool. It’s been empty the whole time.
> “You can blow the whistle now.” => He puts it to his mouth. It’s a very long one, the one for the end of the day: everybody out of the water. Then there’s only a whistle lying on the tiles. Haru picks it up. -> end2 ; keep:saved ; keep:peace
> Exorcise him, quickly, so that it doesn’t hurt => It doesn’t hurt. He says thank you. You’d rather he hadn’t. -> end2 ; keep:saved
# after
He’s lying at the bottom of the empty pool, and he’s getting smaller. In the end he’s just a man in shorts who’s looking for something on his wrist.
> “She got out. The boy says so.” => He looks up at Haru. Haru nods so hard that his whole body nods along. That’s the last thing he sees. -> end2 ; keep:saved ; keep:peace ; pts+1
> Don’t say anything, and stay until it’s over => It takes a minute. You count along for him. -> end2 ; keep:saved
# end2
?side:sorcerer&off| In the night the boiler room telephone rings. “Who gave the order?” somebody asks from the top. “There was interference on the line,” says Kirishima, and hangs up, and waters the tomato.
?side:sorcerer&!off| “You waited,” says Kirishima on the way home. It isn’t a reproach. She’s looking at the place where her arm used to be. “Next time you’ll know what ten minutes are.”
?side:sorcerer| Class A’s got a new pupil, people are saying. He’s eaten the finger. He’s supposed to be very nice.
?side:curse| On the way to the station a man’s coming towards you, in a monk’s robe, with stitches across his forehead. He’s got a friendly smile. “You were after the finger as well?” he asks. “What a pity. But I like the way you came back for the child. It’s so inefficient.” He gives you a card. There’s nothing on it. “When you’re tired of sweets.”
?side:curse| Rei doesn’t say anything until you’re on the train. “We’re not phoning that number,” she says. There isn’t any number on it. That’s what she means.
Haru’s given you something. It’s wet, and it’s wrapped in a sock.
> ?peace| Unwrap it => It’s the whistle. “So that somebody hears you, if you’re ever at the bottom,” he’s written on a bus ticket. It’s the last ticket for the 23:50. Somebody’s corrected the spelling. -> end ; pts+3 ; xp+60 ; grade:1 ; keep:whistle ; log:The night in Sendai. You brought Haru home, and the Lifeguard blew his whistle for the last time.
> ?!peace| Unwrap it => It’s his other sock. “So you’ve got two,” he’s written on a bus ticket. It doesn’t make any sense at all. You keep it for the rest of your life. -> end ; pts+3 ; xp+60 ; grade:1 ; keep:sock ; log:The night in Sendai. You brought Haru home.`}
});
})();
