/* Blood Domain: from birth to fifteen, a year at a time. y0 to y14 are the years, "wake" comes in one of the years four to seven,
   then the technique is shown, then w_<technique>, then "world". What runs through it: a tune, Mio from next door, and somebody at the foot of the bed. */
(function(){
var BD=window.BD;
BD.WHO.mio={n:'Mio',d:'From next door.'};
BD.WHO.foot={n:'Somebody at the foot of the bed',d:''};
BD.pack({
y0:{t:'The First Night',bg:'house',b:`
# a
At the beginning of March 2003 it’s snowing, much too late in the year, and you’re born.
?clan:gojo| In the corridor there are sixty people waiting. There’s always been one question in this house, and they’re asking it before they ask whether you’re healthy.
?clan:zenin| “A {boy},” somebody says in the corridor. Somebody else asks: “And? Is there anything in {him}?” That’s your welcome in the house of the Zenin.
?clan:kamo| An hour after you there’s a line about you in the book. Name, time, and a number that’s being talked about for longer than the name was.
?clan:inumaki| Nobody says anything. Then your father writes HELLO on a pad and holds it up to you, very close, because he’s read that babies can’t see far.
?clan:fushiguro| On the door of the room there’s a false name. Your grandfather’s sitting in front of it with a newspaper, and he’s got two holes in it to look through.
?clan:kugisaki| The midwife came on the bus, so she’s got to wait until tomorrow. Your grandmother’s playing cards with her. The midwife’s losing.
?clan:kurogane| Down in the smithy they’ve stopped hammering, for the first time since the war. When you scream, they start again.
?clan:mizuchi| Outside, on the ice, there’s a knock from below. Your grandfather opens the window and calls down: “A {boy}!” Then it’s quiet.
?clan:okkotsu| In the hospital every lamp on the third floor goes out when you scream. When you stop, they come on again. The nurse looks at you, and then at the switch.
?clan:none| It’s an ordinary hospital, and you’re an ordinary baby. There’s a crow on the window sill. It’s the only one who finds that odd.
?six| You open your eyes, and they’re blue. Not baby blue. The midwife puts you down again, very carefully, and goes to fetch somebody.
Your mother’s tired, and she’s humming. It isn’t a real song. It’s got nine notes, and she’s only just thought of it.
> Fall asleep => Nine notes. You don’t know anything yet, but you know those. -> end ; mark:You were born, in the snow, and somebody hummed.
> Scream until she starts again from the beginning => She does it eleven times. -> end ; keep:loudbaby ; mark:You were born, in the snow, and made her hum eleven times.`},
y1:{t:'Three Things on a Cloth',bg:'house',b:`
# a
For your first birthday they put three things on a cloth in front of you. Whatever a child picks up is what it’ll turn into, people say. Everybody’s holding their breath, and pretending that it’s only for fun.
> The wooden mallet => You hit the cake with it. The cake’s the first thing in your life that you defeat. -> end ; body+1 ; mark:You picked the mallet.
> The bowl of water => You look into it. The water looks back for a moment longer than it should. -> end ; energy+1 ; mark:You picked the bowl of water.
> The brush => You draw a line on your father, from his ear down to his collar. He doesn’t wash it off until Thursday. -> end ; control+1 ; mark:You picked the brush.
> None of them. The cloth => You pull at it with all your strength. Everything falls down, and you’re sitting there with the cloth on your head, very pleased. -> end ; body+1 ; keep:cloth ; mark:You picked the cloth.`},
y2:{t:'Somebody at the Foot of the Bed',bg:'house',b:`
# a @foot
At night there’s somebody standing at the foot of your bed. He’s thin and rather crooked, like a coat that’s been hung up by a child. He hasn’t got a face. He’s holding your left sock.
Your mother comes in, looks straight through him, tucks you in and hums. He’s tapping along with one finger.
> Laugh at him => He flinches. Nobody’s ever done that. He puts the sock down, and takes it with him after all. -> end ; energy+1 ; keep:laughed ; mark:Somebody stood at the foot of the bed, and you laughed.
> Give him the other sock => He takes it with two fingers. For a long time he doesn’t know what to do with a present. -> end ; control+1 ; keep:sockgift ; mark:Somebody stood at the foot of the bed. You gave him the other sock.
> Hide under the blanket => He’s still there in the morning. So are you. -> end ; body+1 ; mark:Somebody stood at the foot of the bed until the morning.`},
y3:{t:'Mio From Next Door',bg:'school',b:`
# a @mio
?!clan:none| The grown-ups are whispering this year. About a very strong boy in Tokyo, who died, and then got up again, and about how he’s been laughing since. When you come in, they talk about the weather.
At the nursery there’s a girl with one red glove. She’s Mio, and she lives next door. She’s lost the other one, but she says that it’s the other one who’s lost *her*.
“What are you drawing?” she asks. You’re drawing him. The one at the foot of the bed.
> “He’s real. Nobody can see him, only me.” => Mio looks at the picture for a long time. She doesn’t laugh. “Then draw him a face,” she says, “so that he isn’t so sad.” That night she can’t sleep. You don’t know that yet. -> end ; bond:mio+2 ; keep:told ; keep:mio ; mark:Mio believed you.
> “That’s a coat.” => “It’s got feet,” says Mio. She doesn’t believe a word of it, but she shares her biscuit with you. -> end ; bond:mio+1 ; keep:mio ; mark:You told Mio that it was a coat.
> Hum your mother’s nine notes => “Again,” says Mio. By lunchtime she can do it. By the evening the whole nursery can do it, and the nursery teacher’s got a headache. -> end ; bond:mio+2 ; keep:mio ; mark:You taught Mio the nine notes.`},
y4:{t:'The Good Table',bg:'house',b:`
# a
?!clan:none| It’s a big dinner, and you’re allowed to sit at the good table, because somebody’s missing. A friend of the strong one, people say. He was such a polite boy. He’s left, and there’s a village where nobody lives any more. Then somebody notices that you’re listening.
?clan:none| It’s on the news: a small village in the mountains, a hundred and twelve people. They don’t say what happened, only that it’s being looked into. Your mother turns the television off, a second too late.
?awake| Since that night you’ve been getting the biggest piece of everything. It makes you nervous.
You’ve got a carrot on your plate that nobody’s ever going to eat.
> Eat it, and look everybody in the eye => A great-aunt bows her head to you by accident. -> end ; control+1 ; mark:You ate the carrot.
> Put it in your neighbour’s sleeve => He finds it in the spring. -> end ; body+1 ; keep:cheeky ; mark:You hid the carrot in a sleeve.
> “What’s happened to the village?” => It gets very quiet. Your mother takes you to bed. She hums, but she keeps stopping. -> end ; energy+1 ; keep:asked ; mark:You asked about the village, and nobody answered.`},
y5:{t:'Under the Bridge',bg:'mountain',b:`
# a @mio
Mio’s lost her red glove, the other one, the last one. It’s down by the water, under the bridge. There’s something else down there, too. It’s small, it’s round, and it’s sitting on the glove as if it were an egg.
Mio can’t see it. She’s already on her way down.
> “I’ll get it!” -> got / wet ; test:body|2
> Talk to it => “She’s only got the one,” you explain. It thinks. It really does think. Then it rolls to one side by exactly the width of a glove. -> end ; control+1 ; bond:mio+1 ; mark:You talked something into giving back a glove.
> Hold Mio by the hood => She’s furious with you for four days. On the fifth she comes with a biscuit. “It was a stupid glove anyway,” says Mio. It wasn’t. -> end ; energy+1 ; mark:You held on to Mio by her hood.
# got
You grab it and run. Something’s rolling along behind you, quite fast, and it only stops at the road.
> Give her the glove => “It’s cold,” says Mio. She puts it on you, because your hand’s shaking. -> end ; body+1 ; bond:mio+2 ; mark:You got the red glove back.
# wet
You slip. You’re sitting up to your chest in the water, and the thing’s so frightened of the splash that it’s dropped the glove and gone.
> “I meant to do that.” => Mio laughs so much that she falls in, too. You’re both ill for a week, and wave to each other through the window. -> end ; body+1 ; bond:mio+2 ; mark:You both fell into the water because of a glove.`},
y6:{t:'The First Day of School',bg:'school',b:`
# a
Everybody’s got a big square satchel. Yours is so big that from behind you look like a satchel with legs.
?awake| Your mother’s kneeling in front of you, doing up a button that’s done up already. “Not at school,” she says. “Whatever happens. Promise me.”
?!awake| Your mother’s doing up a button that’s done up already. “If anything’s ever *different*,” she says, “then you’ll come and tell me first.” She’s been waiting for something for years. You can tell.
In your classroom there’s a boy whom nobody wants to sit next to. There’s something on his shoulder, the size of a cat. He looks so tired.
> Sit down next to him => His name’s Kōta. You look at the thing, and go on looking, until it gets embarrassed and climbs out of the window. He sleeps for the whole of the first lesson. The teacher lets him. -> end ; control+1 ; keep:kota ; mark:You sat down next to the boy whom nobody wanted to sit next to.
> Pull it off him at break => It bites. You bite back. You’ve got to stand in the corridor for that, because all that anybody saw was you biting the air. -> end ; body+1 ; keep:kota ; mark:On your first day you bit something that nobody else could see.
> Look away => It’s the first time that you’ve looked away. He moves house in the summer. You think about it more often than you’d like. -> end ; energy+1 ; keep:lookedaway ; mark:You looked away once.`},
y7:{t:'The Tooth',bg:'house',b:`
# a @foot
A front tooth’s come out. In the night he’s there again at the foot of the bed. He’s grown with you. He’s holding both of your baby socks in one hand, very neatly, and he’s looking at the tooth.
?awake| He keeps more of a distance since that night. He’s a bit afraid of you now. You’re almost sorry.
> Let him have it => He puts it in a sock. In the morning there’s a button on your pillow. It’s the only thing he had. -> end ; control+1 ; keep:button ; mark:You swapped a tooth for a button.
> “Go away. For good.” => He goes as far as the door. He stops there and doesn’t know where that is, for good. -> end ; energy+1 ; keep:sentaway ; mark:You told him to go away.
> Throw it on the roof, the way you’re supposed to => It bounces off a roof tile, and hits him on the head. You both look at the tooth. It’s the closest you’ve ever come to laughing together. -> end ; body+1 ; mark:You threw a tooth on the roof.`},

/* ---- the big moment ---- */
wake:{t:'The Evening at the Slide',bg:'city',event:1,b:`
# a @mio
It’s an evening like any other. There’s a slide, a swing, and a concrete tunnel that you can crawl through. Mio’s crawled into it. She wanted to come out at the other end.
She hasn’t come out at the other end.
“{N}?” says her voice in there. “There’s a wall here. There wasn’t a wall here before.” And then, quite quietly: “It’s warm.”
Something’s lying curled up inside the tunnel. It’s been waiting there for a very long time for a child who’s brave enough.
> Run -> b ; keep:ran
> Call for your mother => No sound comes out. -> b ; keep:called
> You can’t move -> b ; keep:stood0
# b
Then the swing stops, right at the top.
There’s a leaf in front of your nose, and it isn’t falling any more. A dog down the road’s got its mouth open, and there’s no barking coming out. A car’s standing in the middle of the bend with its wheels in the air.
Nothing’s moving in the whole world except for something in you. It’s been asleep since that night in the snow, and it’s just opened its eyes.
> Let it -> end`},
world:{t:'What the World Did',bg:'city',event:1,b:`
# a
The leaf goes on falling.
?!six&!tech:none&!tech:limitless&!tech:shadows&!tech:spirit| In your street the lamps go out, one after the other, and then all the way down to the station. For a moment you can see the stars, and people come out to their doors.
?tech:limitless&!six| In the whole town the lamps go out. In a house far away the sweets fall off a table, and a tall boy in dark glasses looks up in the middle of a sentence. “Huh,” he says. “Who was *that*?”
?tech:shadows| In the whole town the lamps go out, and all of the shadows turn round to you. In the house of the Zenin an old man puts down his bottle. He hasn’t done that since his wedding.
?tech:spirit| In the whole town the lamps go out. In the dark, on every roof, there’s something sitting, and all of it’s looking your way. It isn’t angry. It’s asking whether you’re hiring.
?six| Everywhere the lamps go out, in the next town as well, and in the one after that. Every curse in the country turns its head. And in Tokyo a tall boy takes off his dark glasses and looks through eleven walls and two hundred kilometres, straight at you. He’s never been looked back at before.
?tech:none| Nothing happens. All the lamps stay on. No curse turns its head, and nobody looks up. You’ve just done something impossible, and the world hasn’t noticed. It’s going to regret that.
Your mother’s standing at the edge of the playground in her slippers. She ran the whole way. She looks at the tunnel, and at you, and you can see her counting something that she’s been counting for years, and arriving at the end.
> “Mum? What am I?” => She kneels down in the wet grass. “Mine,” she says. She says it very quickly, as if somebody might get in before her. -> b
> “Is Mio all right?” => “Yes,” says your mother. And then you’re allowed to cry. -> b ; bond:mio+1
# b @mio
Mio’s sitting on the end of the slide with a blanket round her. She’s holding your hand, and she’s looking at it from all sides.
“You’ve always had that,” she says in the end. She’s decided it. For her the matter’s settled. For everybody else it’s only beginning.
> Go home => Your mother hums the whole way. It’s the nine notes. She’s holding on to you a bit too tightly. -> end ; keep:awake ; mark:The big moment. It woke up.`},

w_limitless:{t:'As Far as You Like',bg:'city',event:1,b:`
# a
It strikes at you out of the tunnel. You put up your hand, the way that you do when the sun’s in your eyes.
It gets slower. It’s a metre away, and then half of that, and then half of *that*. It’s been on its way to you for quite a while now, and it’s beginning to understand that there’s no end to it.
> Push the far away away => The concrete bends as if it were bowing. The thing flies back into the furthest corner there is, and goes on flying. It might still be at it. -> end
> Take one step towards it => It’s the only one here who’s frightened. You’ve got all the room in the world, and it’s got none left. -> end`},
w_shadows:{t:'Something Barks',bg:'city',event:1,b:`
# a
You put your hands together, because you’re frightened. The shadow of them on the ground’s got ears.
Then the shadow gets up. It shakes itself. It’s a dog, it’s white, and it’s a good deal bigger than you are. Next to it there’s a second one, a black one. They look at you as though you were late.
> “Fetch Mio!” => They’re back before you’ve finished saying it. The black one’s carrying her by the hood, and he’s holding his head high so that her feet don’t get wet. -> end
> “Good dog?” => His tail knocks over the swing. Then he goes into the tunnel, and you hear exactly one bite. -> end`},
w_projection:{t:'Twenty-Four Pictures',bg:'city',event:1,b:`
# a
You see it as a flick book. Twenty-four pictures for one second, and you’re in every one of them. In the first you’re standing here. In the last you’re standing over there, and Mio’s with you.
You only have to do what it says there.
> Turn the pages => When the leaf’s fallen a finger’s breadth further, you’ve been into the tunnel and out again twice. The second time was because of the glove. -> end
> Turn one page too many => You’re there. You’re also through the hedge, through the fence and in the neighbour’s pond. But you’ve got her. -> end ; keep:pond`},
w_blood:{t:'The Knee',bg:'city',event:1,b:`
# a
You’ve fallen, and your knee’s open. It’s only a drop. It’s hanging in the air with the leaf, and it’s waiting for you to tell it something.
Every drop in you is listening. You can hear them all, like children when the teacher comes in.
> “That way.” => It’s a line, as thin as a thread and perfectly straight. It goes into the tunnel at one end, and out at the other, and what was in there falls into two halves. -> end
> Make a string out of it for Mio => She feels something warm round her wrist in the dark, and holds on to it. You pull. She never asked what it was. She knows. -> end ; bond:mio+1`},
w_speech:{t:'One Word',bg:'city',event:1,b:`
# a
You’ve got a mark on your tongue. It’s burning. There’s a word in your mouth, and it’s much too big for you.
> “LET GO.” => Everything lets go. The thing lets go of Mio. Also the swing lets go of its chain, the roof tiles of the roof, and three streets away a man lets go of a wedding cake. You can’t speak for a week. -> end
> “Mio. Come here.” => She comes. She comes through the wall of it as though it were a curtain, and her eyes are wide open. It’s only much later that you understand that she couldn’t have done anything else. -> end ; keep:swore`},
w_straw:{t:'A Doll in the Grass',bg:'city',event:1,b:`
# a
Somebody’s left a doll made of straw in the grass. You’re quite sure that it wasn’t there before. There’s a hair of the thing on your sleeve, long and grey, and next to the swing there’s a loose nail.
You’re a child. You know what goes together.
> Bang the nail in with a stone => It screams, inside the tunnel, although you’re standing out here. You bang once more. You don’t enjoy it. You’re just thorough. -> end
> Say sorry to the doll first => “It’ll only hurt for a moment,” you tell it. That’s a lie, but it’s kindly meant. -> end ; control+1`},
w_spirit:{t:'It Tastes Terrible',bg:'city',event:1,b:`
# a
You hold out your hand to it, the way you’d do with a strange cat. It comes out of the tunnel. All of it. And it gets smaller and smaller, until it’s a black ball, lying in your palm, as big as a sweet.
You know what you’ve got to do with it. You wish that you didn’t.
> Swallow it => It’s the worst thing you’ve ever had in your mouth, and it’s never going to get any better. Mio gives you her last biscuit for the taste. She’ll do that every time from now on. -> end ; bond:mio+1
> Put it in your pocket until after supper => It’s beating like a small heart. You’re the only child in the country who eats up everything that evening, only to put off dessert. -> end`},
w_boogie:{t:'Clap',bg:'city',event:1,b:`
# a
You clap your hands. You don’t know why. It’s what you do when you’re small and you want everything to stop.
Mio’s standing where you were. You’re sitting in the tunnel. It’s dark, and it’s warm, and something says in surprise: “You’re not her.”
> Clap again => Now a dustbin’s sitting in the tunnel. It bites into it. You can hear from the sound that it’s going to regret it for a long time. -> end
> “No,” you say. “I’m not.” Then clap => It’s the first good line of your life. Nobody heard it. You’ll tell people about it for ever. -> end ; keep:line`},
w_ratio:{t:'Seven and Three',bg:'city',event:1,b:`
# a
There’s a line on the tunnel. It’s always been there, only you’ve never been able to see it. On the one side there are seven parts, and on the other there are three. There’s a line like that on the swing. There’s one on the moon.
> Hit it there, with your small fist => It’s the lightest of blows. The concrete splits as cleanly as a bar of chocolate. The thing splits with it, at exactly the same place. -> end
> Count again, to be on the safe side => Seven, three. You hit it. You’ll be somebody who always counts twice, and who’s right. -> end ; control+1`},
w_iron:{t:'Clang',bg:'city',event:1,b:`
# a
It bites you in the arm. There’s a noise like a church bell.
It takes a step back and feels its teeth. Your arm’s black, up to the elbow. It’s smooth and cold, and there’s not a scratch on it.
> Hit it back => Clang. In the whole street people look at their clocks. -> end
> Knock on yourself => It sounds good. You do it a second time. The thing in the tunnel decides that it’s had enough of this evening. You help it with the decision. -> end`},
w_water:{t:'The Bell',bg:'city',event:1,b:`
# a
You can hear a bell. It’s ringing deep down, under the grass, under the pipes, under everything. And every puddle on the playground’s trembling at the edges.
> Ring back => You don’t know how you did it. All the puddles get up. They go into the tunnel, one after the other, very well behaved, and what comes out at the other end is Mio, soaked and coughing, and a lot of clean water. -> end
> Ask it to be careful => The water carries her out as if she were made of paper. The other one it doesn’t carry. -> end ; control+1`},
w_none:{t:'Nothing at All',bg:'city',event:1,b:`
# a
You wait. The whole world’s holding its breath, and you look for it inside you, the big thing, the light, whatever it is that comes now.
There’s nothing there. It’s quite empty. It’s so empty that your body’s got all of the room to itself.
> Then do it with your hands => You pick up the tunnel. It’s made of concrete, it weighs as much as a car, and you shake it until everything’s fallen out that doesn’t belong in there. Then you put it down again, in the right place. -> end ; body+1
> Go in and fetch her => It can’t see you. It’s looking straight at you, and for it there’s nobody there. You take Mio by the hand and walk out past its nose. On the way you tread on its foot, on purpose. It’s broken. -> end ; body+1`}
});
BD.pack({
y8:{t:'What You’re Worth',bg:'house',b:`
# a
?tech:none&!clan:none| They tested you for a whole day, with talismans, with needles and with an old man who smelled of camphor. “Nothing,” he said in the end, and crossed you off. From the next day on you’ve been eating in the kitchen. The food’s better there.
?!tech:none&!clan:none| Since that evening you’ve had a teacher. He comes before school and after school, and he’s got a stick for when you’re tired. “It isn’t yours,” he says about your technique. “You’re only looking after it for the family.”
?clan:none| Your parents have been to see three doctors and one priest. The priest gave them their money back. Now they’ve stopped talking about it, and that’s worse. You practise in the wardrobe.
> Work harder than anybody asks you to => At night you fall asleep in your shoes. Somebody takes them off for you. You never find out who it was. -> end ; body+1 ; mark:You trained until you fell asleep in your shoes.
> Find out in secret what else it can do => It can do more than they’ve told you. You keep that to yourself. It’s the first thing that really belongs to you. -> end ; control+1 ; keep:secret ; mark:You found out more than they’d told you.
> Go out and play with Mio => She’s built a house out of umbrellas. There are rules, and one of them is that in here you aren’t anything special. You stay until it gets dark. -> end ; energy+1 ; bond:mio+2 ; mark:You sat in a house made of umbrellas, and weren’t anything special.`},
y9:{t:'Parents’ Evening',bg:'school',b:`
# a
You’ve had to write an essay: WHAT MY FAMILY DOES. You wrote the truth. It was four pages long. Now the teacher’s asked for a talk.
“{He} has a great deal of imagination,” she says. On her shoulder there’s something sitting that’s made of red ink and of worry, and it’s correcting your essay.
> “I made it all up.” => Under the table your mother squeezes your hand. It’s the first time that you’ve lied for them. You got a B for it. -> end ; control+1 ; mark:You wrote the truth, and said that you’d made it up.
> Brush the thing off her shoulder as you go past => She stops in the middle of a word. Then she stands up straight. She hadn’t been able to do that since the autumn. She crosses out the B and writes an A. She couldn’t tell you why. -> end ; energy+1 ; mark:You brushed something off your teacher’s shoulder.
> “Can you see the crows, too?” => She can’t. But she opens the window, and looks out with you for a while, until everybody else has gone home. -> end ; body+1 ; mark:Your teacher looked for the crows with you.`},
y10:{t:'He Followed Her Home',bg:'house',b:`
# a @mio
Mio hasn’t been to school for a week. When she opens the door to you, she’s got grey rings under her eyes.
“He’s standing at the end of *my* bed now,” she says. “The one you drew.”
?told| You were three, and you told her about him. She was frightened that night, and a bit on every night since. That’s all they need. You didn’t know that then. You do now.
?!told| You’d only drawn him, when you were three. But she’d seen that he had feet. She was frightened that night, and a bit on every night since. That’s all they need.
# b @foot
He’s standing there. He’s as tall as the ceiling now, and he isn’t crooked any more. Around his wrist he’s got your socks[sockgift?, both of them, the way that you gave them to him|]. For the first time he’s got a mouth.
“I’m always at the end,” he says. “I’d like to have somebody’s beginning.” He means her name. He means everything that’s hanging on it.
> Fight him -> won / lost ; test:energy|3
> “Take something from me instead.” -> vow
> Tell Mio everything, and that she’s got to get away from here -> gone`},
y11:{t:'Quiet Year',bg:'mountain',b:`
# a
Nothing happens this year. That’s what you’ll say if anybody ever asks you.
?tunegone| At night your mother moves her lips when she tucks you in. You can see that she’s humming. You don’t hear anything. You haven’t told her.
?mioforgot| On the way to school Mio walks on the other side of the road. She says good morning, as you do to somebody from the neighbourhood.
?miogone| Next door somebody else has moved in. They’ve got a dog, and it barks at you, and only at you.
You’re walking a lot. You’re looking at where the bad places are: the underpass, the hospital, the station. You’re drawing a map.
> Draw it exactly => You’ve got forty-one places by the winter. Next to some of them there’s a small tick. -> end ; control+1 ; keep:map ; mark:You drew a map of the bad places.
> Go to one of them every Sunday => You stand there until it doesn’t frighten you any more. For some of them you need three Sundays. -> end ; body+1 ; mark:You stood in the bad places until they didn’t frighten you.
> Throw the map away, and learn to ride a bicycle => Without holding on, down the whole hill. For eleven seconds you’re just twelve years old, nearly. -> end ; energy+1 ; mark:You learned to ride a bicycle without holding on.`},
y12:{t:'The First One That Counts',bg:'city',b:`
# a
In the underpass somebody’s crying. A big boy from the school’s sitting on the ground, one of the ones who take other people’s bags away. On his back there’s something as heavy as a piano. All the people who’ve ever been afraid of him made it together.
“Go away,” he says to you. “Don’t look.”
> Take it off his back => It takes you an hour, and a tooth. Afterwards he gives you your bag back. He gives you four other bags as well, and doesn’t know whose they are. You spend the weekend finding out. -> end ; body+1 ; keep:tookit ; mark:You took a piano off a big boy’s back.
> “Say sorry to them. Then it’ll get lighter.” => He laughs at you. On Monday he goes up to the first one, bright red in the face. On Friday he’s walking upright. You hadn’t known that it could work like that, too. -> end ; control+1 ; keep:talkit ; mark:You found out that sorry weighs something.
> Leave him sitting there => You go on. After a hundred metres you turn back. He’s not there any more. You read his name in the paper, he’s in hospital, he’s going to be all right. You cut it out all the same. -> end ; energy+1 ; keep:cutout ; mark:You went on for a hundred metres too many.`},
y13:{t:'Something in the Post',bg:'house',b:`
# a
?miogone| There’s a letter from Mio, without a sender’s address. There’s only a picture in it: a coat, with a face. Somebody’s given it a smile. ON SUNDAYS I SLEEP NOW, it says underneath.
?mioforgot| Mio’s mother’s been clearing out. She’s put a box outside your door. BELONGS TO YOU?, it says on it. It’s full of drawings. On every one of them there are two children, and one of them’s you.
?tunegone| Mio’s learned the recorder. She’s dreadful. She stands under your window every evening and practises something with nine notes. “Do you know it?” she calls up. “No,” you say. She plays it again, louder.
You’re thirteen. You’ve got too long arms, and a voice that does as it likes, and you can do something that nobody at school may know about.
> Write back, whatever it is you’ve got to say => You throw away nine versions. The tenth’s got one sentence in it: I’m still here. -> end ; control+1 ; bond:mio+1 ; mark:You wrote: I’m still here.
> Put it under your pillow, and train => You get up at five. At half past six the sun rises, and you’ve already won against somebody: you. -> end ; body+1 ; mark:You got up at five for a whole year.
> Go up on the roof and shout => All over the town the dogs answer you. Then a crow. Then, from very far away, something that isn’t either. You climb down rather fast. -> end ; energy+1 ; mark:You shouted from the roof, and something answered.`},
y14:{t:'Christmas Eve',bg:'city',b:`
# a
It’s the 24th of December 2017. A man in a monk’s robe has declared war on everybody who can’t see curses. A thousand in Shinjuku, a thousand in Kyoto, he’s announced it like a concert.
?!clan:none| All the grown-ups have gone. They’ve put on their good coats, the ones you’re meant to be buried in. “You’re the oldest one here,” your mother said to you. There are six small ones sitting in the big room, and the television isn’t working.
?clan:none| You don’t know anything about that. You only know that since this afternoon every crow’s been flying in the same direction, and that there’s something standing in every window that’s dark. In your block the electricity’s off. The small ones from the second floor have come up to you, because you’ve got the torch.
Something’s scratching at the front door. It isn’t a big one. It only got lost on its way to the big ones.
> Go out to it, and shut the door behind you -> out ; body+1
> Put the lights on: every candle, every torch => It’s so bright that the small ones think that this is what Christmas is. The scratching gets less, and then it stops. They like it best where people are afraid, and nobody is. -> end ; energy+1 ; mark:On Christmas Eve you lit every candle in the house.
> Tell the small ones a story, louder than the scratching => It’s about a coat that nobody wanted to wear. You don’t know where you’re getting it from. At the end even the scratching’s listening. -> end ; control+1 ; mark:On Christmas Eve you told a story, louder than the scratching.
# out
It’s got snow on it, and it’s hardly bigger than a dog. It’s over quickly. You stay standing outside for a bit, so that the small ones don’t see your hands.
> Go back in => “Who was it?” asks the smallest one. “Wrong address,” you say. In the morning the grown-ups come home. Not all of them. -> end ; mark:On Christmas Eve you went outside and shut the door behind you.`},

/* ---- 2018: what became of Mio ---- */
mio1:{t:'Nine Notes',week:6,when:'mio',bg:'city',b:`
# a
It’s July. You’ve been told to change trains, and the platform’s so hot that the air’s bending. Somebody’s sitting on the bench with one red glove on. In July.
?mioforgot| It’s Mio. She looks at you, very politely. “Excuse me,” she says, “is this the right platform for the sea?” She doesn’t know who you are. Of course she doesn’t. He took it all with him.
?miogone| It’s Mio. She’s cut her hair. She’s looking at every face that comes up the stairs, one after the other, as if she’d been doing it for years. Then she’s looking at yours.
?tunegone| It’s Mio, and she’s got your lunch with her. “Your mother sent me,” she says. “You left it at home. You left it at home on *Monday*. It’s been a whole thing.”
> ?mioforgot| “Yes. Platform four. I’ll wait with you.” -> f
> ?miogone| “I’m sorry. For all of it.” -> g
> ?tunegone| Sit down next to her -> t
# f @mio
On the back of her hand there’s something written in biro. She sees you looking. “I write that on every morning,” says Mio. “I don’t know why. I get up, and my hand does it.” She holds it out to you.
It says {N}.
> “It’s a nice name.” => “Yes,” says Mio. She thinks about it. “I think he must’ve been somebody who’s good at waiting.” Her train comes. She waves out of the window, for a very long time, for somebody whom she doesn’t know. -> end ; pts+2 ; bond:mio+1 ; heal:30 ; log:Mio doesn’t know who you are. She writes your name on her hand every morning.
> Hum the nine notes => She laughs. Then all of a sudden she’s crying, and she’s still laughing. “What’s that?” she asks. “Where do I *know* that from?” Not all of it was hanging on the name. -> end ; pts+2 ; bond:mio+3 ; keep:miohope ; heal:30 ; log:Mio doesn’t know who you are. But she knows the nine notes.
# g @mio
“I was angry with you for two years,” says Mio. “Then I noticed that I was sleeping. That was you, wasn’t it? You sent me away so that I’d be able to sleep.”
She’s taking something out of her bag. It’s the other glove, the very first one, the one that lost her. “It was in the removal van,” she says. “The whole time.”
> Put it on => It’s made for a three-year-old. It fits on two fingers. You keep it on until your train comes. -> end ; pts+2 ; bond:mio+3 ; keep:glove ; heal:30 ; log:You met Mio on a platform. She’s able to sleep.
> “Is he still there? At the end of the bed?” => “No,” says Mio. “I think he’s looking for you.” She says it as though it were nothing bad. -> end ; pts+2 ; bond:mio+2 ; keep:hunted ; heal:30 ; log:You met Mio on a platform. She says that somebody’s looking for you.
# t @mio
You’re eating. She’s humming something. She’s moving her head to it, and tapping on the bench. You see that, and you don’t hear anything. It’s been like that for five years, and you’ve never told anybody.
“You can’t hear it, can you?” says Mio. She’s quite calm. “I’ve been testing it for years. I’ve played it under your window four hundred times. I thought, if I only play it badly enough, then you’ll *have* to say something.”
> “I gave it away. For you.” => She doesn’t say anything for one whole train. Then she takes your hand and taps it out on your palm, nine times, long and short. “There,” says Mio. “He didn’t take *that*.” -> end ; pts+2 ; bond:mio+4 ; keep:tapped ; heal:30 ; log:Mio tapped the nine notes into your hand.
> “What’s it like?” => “Like coming home when somebody’s already got the light on,” says Mio. You nod. You remember that. You only don’t remember the sound of it. -> end ; pts+2 ; bond:mio+3 ; heal:30 ; log:Mio told you what the nine notes are like.`}
});
/* the way the year ten ends: whatever you choose, something's gone for good */
(function(){var N=BD.SCENES.y10.nodes;
 var X=BD.parse(`
# won @mio
You’ve got no idea what you’re doing, but you do it with everything you’ve got. When it’s over there’s only a coat lying on the floor, a very old one. You’ve won.
Mio’s looking at you. She’s never seen you like that. Nobody has. There’s something of him in your face, and it takes a moment too long to go away.
“I think you’d better go home,” says Mio.
> Go => In the spring they move away. She puts a note through your door, with no address on it: IT ISN’T YOUR FAULT. You know what it means when people write that. -> end ; body+1 ; keep:miogone ; mark:You won, and Mio moved away.
# lost @mio
You’re not strong enough. You’re ten. He bends down to her and says something in her ear, almost gently, and then he’s got a beginning and she hasn’t.
In the morning Mio opens the door. She’s slept wonderfully. “Hello,” she says kindly. “Do you live here, too?”
> “Yes. Next door.” => “That’s nice,” says Mio. You make it as far as the garden gate. -> end ; energy+1 ; keep:mioforgot ; mark:Mio forgot who you are.
# vow @foot
He thinks about it. He’s got all the time in the world. “It’s got to be something that you’ll miss,” he says. “Otherwise it doesn’t count.”
You know straight away what it is. You’d hoped that he wouldn’t.
> “Nine notes,” you say. “My mother’s.” => He holds out his hand. It doesn’t hurt. Mio falls asleep, for the first time in weeks. In the evening your mother’s sitting on the edge of your bed, she’s opening her mouth, and it’s quiet. It’ll always be quiet now. -> end ; control+1 ; bond:mio+3 ; keep:tunegone ; keep:miostays ; mark:You gave away the nine notes, so that Mio could keep her name.
# gone @mio
You tell her everything. What he is, and that it’s because of you, and that they feed on it when somebody’s frightened. “Then you’re the reason,” says Mio slowly. She isn’t being nasty. She’s only putting it in order.
A week later there’s a removal van next door. She’s sitting on the back seat. She isn’t looking out. Then, just before the bend, she is.
> Wave => You wave until long after the bend. He’s standing next to you, at the end of the road. He hasn’t got anybody now either. -> end ; control+1 ; keep:miogone ; mark:You sent Mio away, so that she’d be safe.`,'y10');
 Object.keys(X).forEach(function(k){if(k!=='_')N[k]=X[k];});N.a.c=[{'if':null,t:'“Let me stay here tonight.”',r:'',to:'b',lose:null,fx:[]}];})();
})();
