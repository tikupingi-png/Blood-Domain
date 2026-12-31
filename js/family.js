/* Blood Domain: family. BD.KIN is who you can be related to; a spin for it costs one roll (BD.rollKin in core.js).
   w: how likely, clan: comes with it, st: stats at birth, fx: like a clan's. Every relative has one scene in your childhood (age) and one in 2018 (kt in BD.WHO),
   and the events know about it through the condition kin:. Nobody in here can ever be romanced. The relationships are ours, not the series'. */
(function(){
var BD=window.BD,W=BD.WHO;
BD.KIN={
nobody:{n:'Nobody famous',r:'',k:'無',w:100,d:'One of your uncles was in the local paper once, because of a pumpkin. That’s it. You’ll have to become famous yourself.'},
yuji:{n:'Yūji Itadori',r:'Your cousin',k:'虎',w:14,clan:'none',st:{body:1},fx:{hp:5},d:'You’ve got the same grandfather, and he’s got one rule. Yūji can throw a shot put through a goalpost, and doesn’t think that it’s anything special.',perk:'Stronger body. In 2018 it’s your own cousin who swallows the finger.'},
junpei:{n:'Junpei Yoshino',r:'Your cousin',k:'映',w:14,clan:'none',st:{control:1},d:'He’s got a shelf of films that nobody else likes, and the nicest mum in the family.',perk:'Better control. You’re the only one who can still warn him.'},
geto:{n:'Suguru Getō',r:'Your uncle',k:'傑',w:9,clan:'none',st:{energy:2},d:'There’s a photo at home that’s been turned to the wall. Your mother’s little brother’s on it, and he was so polite.',perk:'More cursed energy. A dead man’s going to walk past you with his face on.'},
nanami:{n:'Kento Nanami',r:'Your uncle',k:'七',w:12,clan:'none',st:{control:1},fx:{read:0},d:'On your birthday he sends a card with your name, the date and his kind regards. He’s never forgotten one.',perk:'Better control. He leaves work at six, except when it’s about you.'},
nobara:{n:'Nobara Kugisaki',r:'Your cousin',k:'釘',w:12,clan:'kugisaki',st:{body:1},d:'She’s been planning her escape from the village since she was five, and you were always supposed to carry the bags.',perk:'Stronger body, and you belong to the Kugisaki.'},
inumaki:{n:'Toge Inumaki',r:'Your brother',k:'狗',w:11,clan:'inumaki',st:{control:1},d:'He speaks only in rice balls, and you’ve understood every word since you could sit up.',perk:'Better control, and you belong to the Inumaki.'},
megumi:{n:'Megumi Fushiguro',r:'Your cousin',k:'恵',w:9,clan:'fushiguro',st:{energy:1},fx:{dodge:.04},d:'Your fathers didn’t like each other. You and Megumi don’t talk much either, but you do it in the same room.',perk:'More cursed energy, a better dodge, and you belong to the Fushiguro.'},
noritoshi:{n:'Noritoshi Kamo',r:'Your half-brother',k:'加',w:9,clan:'kamo',st:{control:1,energy:1},d:'You’ve got the same father. He was allowed to stay at the big table, and you were allowed to clear it.',perk:'Better control, more cursed energy, and you belong to the Kamo.'},
maki:{n:'Maki and Mai Zenin',r:'Your big sisters',k:'真',w:8,clan:'zenin',st:{body:2},d:'There are two of them, and they’ve been fighting about whose turn it is to look after you since the day you were born.',perk:'A much stronger body, and you belong to the Zenin. Their father’s yours, too.'},
naoya:{n:'Naoya Zenin',r:'Your big brother',k:'直',w:6,clan:'zenin',st:{body:1,control:1},d:'He’s explained to you that you’re the youngest, and that this is the nicest thing that can be said about you.',perk:'Stronger body, better control, and you belong to the Zenin.'},
yuta:{n:'Yūta Okkotsu',r:'Your big brother',k:'憂',w:5,clan:'okkotsu',st:{energy:3},d:'He apologises to doors. Something’s always standing behind him that likes nobody except him, and you.',perk:'Much more cursed energy, and you belong to the Okkotsu.'},
gojo:{n:'Satoru Gojō',r:'Your big brother',k:'悟',w:2,clan:'gojo',st:{energy:2,control:2},d:'He was thirteen when you were born. He looked at you for a long time with those eyes, and said: “It’s crying. Can it do anything else?”',perk:'More cursed energy, better control, and you belong to the Gojō. You’ll be compared with him every day of your life.'}};
Object.assign(W,{inumaki:{n:'Toge Inumaki',d:''},noritoshi:{n:'Noritoshi Kamo',d:''}});
var F={yuji:['Your cousin. He swallowed a finger. Of course he did.','done:sendai&!shibuyadone/ringsdone'],junpei:['Your cousin. He’s always got a film for it.','!junpeidead&!cinemadone/junpeisaved'],nanami:['Your uncle. Goes home at six.','!nanamidead'],nobara:['Your cousin. She’s got more bags than days.','!shibuyadone/nobarawake'],inumaki:['Your brother. “Salmon.”',''],
 megumi:['Your cousin. He’s said nothing, so he’s pleased.','!bathdone/shindone'],noritoshi:['Your half-brother. He’s learning how you laugh.',''],maki:['Your sister. She’s the one with the glasses.',''],naoya:['Your brother. Sadly.','!zenindone'],yuta:['Your brother. He’s abroad, and he rings at the wrong time.','!yeardone'],gojo:['Your brother. The strongest one there is.','!shibuyadone/opendone&!gojodead'],geto:['Your uncle. You visit his grave. It’s empty.','']};
Object.keys(F).forEach(function(k){W[k].d=F[k][0];W[k].when=F[k][1]||undefined;W[k].kt='k_'+k;});

BD.pack({
/* ---- as children ---- */
c_yuji:{t:'Grandfather’s Radio',age:9,when:'kin:yuji',bg:'house',b:`
# a @yuji
You’re spending the summer in Sendai. Grandfather’s sitting in front of the radio and hating the baseball. Yūji’s mending the fence. He pulled it out of the ground by accident.
“You two,” says grandfather without looking round. “You’re strong. So help people. It doesn’t have to be a big thing.” Then he turns the radio up, because he’s embarrassed.
> “And who helps you?” => “Cheek,” says grandfather. Yūji’s laughing so hard that the fence falls over again. -> end ; bond:yuji+2 ; control+1 ; mark:Your grandfather told you and Yūji to help people.
> Hold the fence => You hold, and Yūji hammers, with his fist. It holds until 2018. -> end ; bond:yuji+2 ; body+1 ; mark:You mended a fence with Yūji. He used his fist.`},
c_junpei:{t:'Popcorn at Nagi’s',age:9,when:'kin:junpei',bg:'house',b:`
# a @junpei
Aunt Nagi’s got a night off, and so there’s popcorn for dinner. Junpei’s allowed to choose. He’s chosen the one with the worm.
“You’ve got to look at the *string*,” he whispers. “If you know where the string is, you’re not scared any more.”
> Look for the string => You find it before he does. He’s so proud of you that he spills everything. -> end ; bond:junpei+2 ; control+1 ; mark:Junpei showed you where the string is.
> Hide behind Aunt Nagi => She’s hiding, too. “He gets it from his father,” she says. All three of you sleep on the sofa. -> end ; bond:junpei+2 ; energy+1 ; mark:You hid from a worm behind Aunt Nagi.`},
c_geto:{t:'The Photo That’s Facing the Wall',age:8,when:'kin:geto',bg:'house',b:`
# a
Grandma and grandpa haven’t been alive since you were four. Nobody ever says what of. In the hall there’s a photo facing the wall.
Today there’s a man in a monk’s robe standing at the garden gate, with two girls. He’s got your mother’s ears.
“You can see them,” says the man. “Then I’ve come for you. Your mother can’t. She’ll never understand you. She’s only…” He’s stopping himself, as if there were a word there that he’d rather not use in front of a child.
> “She makes me toast every morning.” => Uncle Suguru looks up at the kitchen window. Somebody’s humming in there. He could do it, you can see it in his hand. Then he puts the hand in his sleeve. “With the crusts off?” he asks. “She always used to do that.” He never comes again. -> end ; energy+1 ; keep:getotoast ; mark:Your uncle stood at the garden gate, and went away again because of the toast.
> Take a step towards him => He holds out his hand. Then your mother’s standing in the door with a ladle. She can’t see curses. She’s going at him all the same. “*Suguru*,” she says. It’s the only time that you ever see him run. -> end ; body+1 ; bond:geto+1 ; keep:getotoast ; mark:Your mother went at the worst curse user in the country with a ladle.`},
c_nanami:{t:'Uncle Kento Resigns',age:11,when:'kin:nanami',bg:'shop',b:`
# a @nanami
Uncle Kento works at a bank, or something like it. He’s got rings under his eyes, and he’s taking you to the baker’s, because it’s in his diary.
There’s something sitting on the shoulder of the woman who’s selling the bread. It’s only a small one. You’re both looking at it. Then you’re looking at each other.
“Ah,” says Uncle Kento. “You, too. I’m sorry.”
> “Can you make it go away?” => He does it with two fingers, in passing, like picking off a bit of fluff. The woman’s straightening up. “*Thank you!*” she calls after him, for the bread. He’s standing outside with the bag for quite a while. The next day he hands in his notice. -> end ; bond:nanami+3 ; control+1 ; mark:Uncle Kento handed in his notice because of a baker.
> “It’s work, isn’t it?” => “All work’s rubbish,” says Uncle Kento. “But that one’s at least *for* somebody.” He’s surprised at himself. The next day he hands in his notice. -> end ; bond:nanami+3 ; energy+1 ; mark:Uncle Kento told you that all work’s rubbish, and then he changed his.`},
c_nobara:{t:'Escape Plan No. 9',age:10,when:'kin:nobara',bg:'mountain',b:`
# a @nobara
Nobara’s packed. She’s got a hammer, two rice balls and a magazine from Tokyo that’s three years old. “The bus goes at six,” she says. “You’re carrying the suitcase.”
At the bus stop she’s suddenly very quiet. Three years ago there was a big girl in the village called Saori who had cake. The village got her to leave.
> “We’ll find her.” => “*Obviously*,” says Nobara. She’s wiping her nose with the magazine. The bus doesn’t go on Sundays. You’ve known that all along. You carried the suitcase anyway. -> end ; bond:nobara+3 ; control+1 ; mark:You carried Nobara’s suitcase to a bus that doesn’t go on Sundays.
> “Do I have to call you Miss from Tokyo now?” => She’s hitting you with the magazine all the way home. By the time you’re back, both of you are laughing. -> end ; bond:nobara+2 ; body+1 ; mark:Nobara hit you with a magazine for three kilometres.`},
c_inumaki:{t:'Salmon',age:8,when:'kin:inumaki',bg:'house',b:`
# a @inumaki
Toge’s sitting under the table with his hands over his mouth. This morning he told the neighbour’s boy to get lost. They found him in the evening, eleven kilometres away. He was still walking.
Since then Toge’s not said a single word. Your mother’s crying in the kitchen. There are rice balls on the table.
> Hold one out to him. “What’s in it?” => He sniffs at it. For a long time nothing. “…Salmon,” says Toge. Nothing happens. Nobody’s fallen over. He’s looking at you with enormous eyes. “*Salmon!*” he says again. It means yes. It means thank you. From now on it means everything. -> end ; bond:inumaki+3 ; control+1 ; mark:You and Toge invented a language, and it’s about rice balls.
> Crawl under the table with him, and don’t say anything either => You’re good at that. In the evening he falls asleep on your shoulder. The next day he says “Salmon” to you, and nothing happens. -> end ; bond:inumaki+3 ; energy+1 ; mark:You sat under a table with Toge and said nothing for a whole day.`},
c_megumi:{t:'The Two Dogs',age:8,when:'kin:megumi',bg:'house',b:`
# a @megumi
You’re allowed to play at the Fushiguros’. That means: Tsumiki’s cooking, Megumi’s reading, and you’re looking at a wall.
Then there are two dogs in the room, one white and one black. Megumi’s gone red. “You didn’t see that,” he says.
> “What are they called?” => “They’re shikigami. They aren’t *called* anything.” The black one puts its head on your knee. “…That one likes you,” says Megumi, as though you’d stolen something from him. -> end ; bond:megumi+3 ; energy+1 ; mark:Megumi’s black dog put its head on your knee.
> Throw a slipper => They both run. So does Megumi, because it’s his slipper. Tsumiki’s laughing so hard that the rice burns. You’ll remember that laugh later. -> end ; bond:megumi+3 ; body+1 ; mark:You threw a slipper at the Fushiguros’, and Tsumiki laughed.`},
c_noritoshi:{t:'The Second Chair',age:9,when:'kin:noritoshi',bg:'house',b:`
# a @noritoshi
Noritoshi’s your father’s son and is going to be the head of the family. You’re your father’s child, too. That’s in the other book.
He’s twelve and sits like a grown-up. At night you find him in the corridor in front of the gate. His mother was sent away through it. “I’m not crying,” says Noritoshi. “I’m practising how to keep my eyes shut.”
> Practise with him => You’re both sitting there with your eyes shut, until the watchman trips over you. -> end ; bond:noritoshi+3 ; control+1 ; mark:You and Noritoshi practised keeping your eyes shut.
> “I know which house she lives in now.” => You only read it on an envelope. He goes there every new moon and stands on the other side of the street. He’s never told anybody that it was from you. -> end ; bond:noritoshi+3 ; energy+1 ; mark:You told Noritoshi where his mother lives.`},
c_maki:{t:'Three Bowls',age:9,when:'kin:maki',bg:'house',b:`
# a @maki
In the house of the Zenin the twins eat last, and you eat with them. Today there are only two bowls for three people. Somebody thinks that it’s funny.
Maki pushes hers over to you. Mai pushes hers over to Maki. Then they start to argue.
> Tip everything into *one* bowl => It’s disgusting. You eat from three sides at once. “One day I’ll be the head of this place,” says Maki with her mouth full. “I’d rather just have a bowl,” says Mai. -> end ; bond:maki+3 ; body+1 ; mark:The three of you ate out of one bowl.
> Steal one from the good table => You’re caught. Father doesn’t even ask your name. Maki stands in front of you, and Mai stands in front of Maki. You’ve never forgotten the order. -> end ; bond:maki+3 ; energy+1 ; mark:Your sisters stood in front of you, one behind the other.`},
c_naoya:{t:'Three Steps',age:10,when:'kin:naoya',bg:'house',b:`
# a @naoya
“You walk *behind* me,” says Naoya. He’s twenty-two. “Three steps. A bit more, you’ve got short legs.”
When he was small he once saw somebody in this house who had no cursed energy at all, and who was stronger than everybody. He’s never told anybody about it. He’s telling you, because you don’t count.
> “So you want to be like him?” => It’s very quiet for a moment. “On *his* side,” says Naoya. “Up there. Where the real ones are.” For three seconds he’s got a face like a boy. Then he trips you up. -> end ; bond:naoya+1 ; control+1 ; mark:For three seconds Naoya was nice to you.
> Walk four steps in front => He’s so baffled that he lets you, right up to the gate. Then you’re very quickly lying in the pond. It was worth it. -> end ; bond:naoya-1 ; body+1 ; mark:You walked in front of Naoya for a whole corridor.`},
c_yuta:{t:'The Ring',age:9,when:'kin:yuta',bg:'city',b:`
# a @yuta
Yūta’s been wearing a ring round his neck for years. It’s from a girl called Rika. She was run over, and she hasn’t left.
This afternoon you fell off the climbing frame. The big boy who’d pushed you’s sitting in a bin now, quite carefully folded. Yūta’s white as chalk. “I didn’t do that,” he says. “I’m sorry. I’m so sorry.”
> Say thank you to whoever’s standing behind him => It’s cold for a moment. Then something enormous is stroking your hair, with one finger. “*Lit… tle… one*,” it says. Yūta’s crying. It’s the first time that anybody’s said thank you to her. -> end ; bond:yuta+3 ; energy+1 ; keep:rika ; mark:You said thank you to Rika.
> Hold Yūta’s hand => He tries to pull it away. He’s afraid for you. You’re just not letting go. All the way home there are three shadows walking along beside you. -> end ; bond:yuta+3 ; control+1 ; mark:You held Yūta’s hand, although he was afraid.`},
c_gojo:{t:'Second Best',age:8,when:'kin:gojo',bg:'house',b:`
# a @gojo
He comes twice a year. All sixty-one people line up, and he walks past them and sits down on the floor in front of you. He’s brought sweets from a place that isn’t open for anybody else.
“What did you learn?” asks Satoru. “Tying my shoes,” you say.
> “Can you do that?” => He’s thinking. “I just *don’t touch the ground*,” says the strongest man in the world. You’re showing him how. It takes him four goes. He’s wearing laces for the whole of the next year. -> end ; bond:gojo+3 ; control+1 ; mark:You taught Satoru how to tie his shoes.
> “They say that I’ll never be like you.” => “I *hope* not,” he says, and for once he isn’t smiling. “There’s nobody to talk to up here.” Then he steals your sweets. -> end ; bond:gojo+3 ; energy+1 ; mark:Satoru said that he hopes you’ll never be like him.`},

/* ---- 2018 ---- */
k_yuji:{t:'Two Visitors',when:'kin:yuji',bg:'house',b:`
# a @yuji
[detentiondone&!goodwilldone?He’s officially dead. He’s sitting in a cellar with a cuddly toy that hits him when he gets scared, and he’s watching films.|Grandfather died on the same day on which it happened. There’s only you two at the grave. The radio’s standing next to it.]
“He said that I should die surrounded by people,” says Yūji. “I don’t know if I can manage that now.” He’s rubbing his cheek. There’s an eye under it that isn’t his.
> “Then I’ll sit down next to you. That’s one.” => “That’s cheating,” says Yūji. He’s grinning for the first time in weeks. On his cheek a mouth’s opening and says something horrid. You both hit it at the same time. -> end ; bond:yuji+3 ; pts+2 ; heal:40 ; log:You told Yūji that he won’t be on his own.
> “Does it hurt?” => “No,” he says. “It *laughs*.” You stay until it’s light. -> end ; bond:yuji+3 ; pts+2 ; energy+1 ; log:You stayed with Yūji until it was light.`},
k_junpei:{t:'A Finger in the Kitchen',when:'kin:junpei&!cinemadone',bg:'house',b:`
# a @junpei
Junpei isn’t at school. He’s got a new friend. “He’s called Mahito,” he says. “He says that there’s no such thing as a heart. It’s a *relief*, actually.” He’s talking much too fast.
In the kitchen Aunt Nagi’s smoking out of the window. On the shelf behind the plates there’s something wrapped in paper. All the hairs on your arms stand up. Somebody put that there.
> “Nagi. Come and stay with us for a week. Please. *Tonight*.” => She’s laughing at first. Then she sees your face, and stubs out the cigarette. You’re throwing the thing into the river, with tongs. That night something comes to the flat in the third row, and finds nobody there. -> b ; keep:nagi
> “Junpei, who *is* that?” => He shuts the door. He doesn’t slam it. You’ll be thinking of that sound for a long time. -> end ; bond:junpei-1 ; pts+1 ; log:Junpei’s got a new friend. You didn’t like the sound of it.
# b @junpei
“You’ve thrown out something that was *his*,” says Junpei. He’s standing in the door, and he doesn’t know who he’s angry with.
> “If something goes wrong, you shout for me. Not for him.” => He doesn’t say yes. He’s nodding with half a fringe. It’s got to be enough. -> end ; bond:junpei+3 ; pts+2 ; log:You got Aunt Nagi out of the flat, just in time. Junpei doesn’t know what from.`},
k_geto:{t:'An Empty Grave',when:'kin:geto',bg:'mountain',b:`
# a
There’s a stone with his name on it. Your mother comes once a year and scolds it. This time you’re the one who’s come.
You put your hand on the ground. You’ve been able to tell for a while now whether somebody’s in there.
> There isn’t => You’re standing there for a long time with the toast in your hand. Somewhere your uncle’s walking about, and it isn’t him. You don’t tell your mother. -> end ; keep:emptygrave ; energy+1 ; pts+2 ; log:Suguru Getō’s grave is empty.
> Put the toast down. With the crusts off => A crow gets it. You think that he’d have found that funny. -> end ; heal:40 ; pts+2 ; log:You took your uncle some toast.`},
k_nanami:{t:'Until Six O’Clock',when:'kin:nanami&!nanamidead',bg:'shop',b:`
# a @nanami
Uncle Kento’s invited you for a sandwich. It’s the good sort, with the crust that hurts. He’s got forty-one minutes.
“I’ve looked at your reports,” he says. “You’re taking on too much. I’m not asking as your superior.” He’s wiping his glasses, although they’re clean. “There’s a house in Malaysia. I look at it on the internet, in the evenings. It’s got two rooms.”
> “Who’s the second one for?” => “For whoever survives this job,” says Uncle Kento. He’s looking at his sandwich. “I’d *prefer* it if that were you.” -> end ; bond:nanami+4 ; keep:nanami ; pts+2 ; log:Uncle Kento’s looking at a house in Malaysia. It’s got two rooms.
> “Then go. Now. Please.” => “After October,” says Uncle Kento. It’s in his diary. -> end ; bond:nanami+3 ; keep:nanami ; pts+2 ; control+1 ; log:Uncle Kento wants to go to Malaysia after October.`},
k_nobara:{t:'Saturday, Two O’Clock',when:'kin:nobara&!shibuyadone',bg:'city',b:`
# a @nobara
“You’re carrying the bags,” says Nobara. Some things don’t change. She’s in Tokyo now, she’s got the shoes, and at every corner she’s looking at people of about twenty with cake.
“I’ve only got a few chairs in my life,” she says suddenly. “In here. Whoever’s sitting on one, I can’t do anything about it. Some people just barge in and bring their own.” She’s not looking at you while she says it.
> “Which one’s mine?” => “The *folding* one,” says Nobara. “By the door. You’ve been sitting there for so long that it’s got a dent in it.” She’s buying you a cap. You’ve got to carry it yourself. -> end ; bond:nobara+4 ; pts+2 ; heal:40 ; log:You’ve got a folding chair at Nobara’s, by the door.
> Point: “Isn’t that Saori?” => It isn’t. But she’s grabbed your arm so tightly that you’ve got a mark there for a week. “*Next* Saturday,” she says. -> end ; bond:nobara+3 ; pts+2 ; body+1 ; log:You’re looking for Saori, on Saturdays.`},
k_inumaki:{t:'Tuna, Mayo',when:'kin:inumaki',bg:'school',b:`
# a @inumaki
Toge’s sitting on the wall behind the school and has got a sore throat. [shibuyadone?His left sleeve’s empty. It was in Shibuya, when *he* opened his domain. “Bonito flakes,” says Toge about it. That means: it’s all right. It isn’t.|He told a whole department store to run yesterday. It ran.]
You’ve brought cough syrup, and a rice ball.
> “What’s in it?” => He bites, and chews, and thinks. “Tuna, mayo,” says Toge. It’s the longest compliment that you’ve ever got from him. You both look at the sun going down, and neither of you says anything, and it’s an extremely good conversation. -> end ; bond:inumaki+4 ; pts+2 ; heal:40 ; log:You had an extremely good conversation with Toge.
> Tell him what you’re afraid of => He listens to the end. Then he pulls his collar down. He only does that when it’s serious. “*Come back*,” says Toge. You feel it settling into your bones. It’s an order now. -> end ; bond:inumaki+4 ; pts+2 ; energy+1 ; log:Toge’s ordered you to come back. It’s in your bones now.`},
k_megumi:{t:'Visiting Time',when:'kin:megumi&!bathdone',bg:'school',b:`
# a @megumi
Tsumiki’s been lying there for a year and a half with a mark on her forehead. She’s breathing. Nobody knows why, and nobody knows why not.
Megumi’s reading to her. It’s a non-fiction book about frogs. When you come in, he goes on without looking up. That’s practically a hug.
> Take over the next chapter => You’re doing the voices of the frogs. “They haven’t *got* voices,” says Megumi. “It’s a *reference book*.” You could swear that Tsumiki’s breathing differently. He’s noticed it, too. Neither of you says so. -> end ; bond:megumi+4 ; pts+2 ; heal:40 ; log:You read to Tsumiki about frogs, with voices.
> “What are you going to do when she wakes up?” => “Apologise,” says Megumi. It takes him two pages. “I called her a goody-goody.” -> end ; bond:megumi+3 ; pts+2 ; energy+1 ; log:Megumi wants to apologise to Tsumiki.`},
k_noritoshi:{t:'The Other Side of the Street',when:'kin:noritoshi',bg:'city',b:`
# a @noritoshi
“I’ve never gone over,” says Noritoshi. You’re standing in front of a launderette. In there a woman’s folding sheets. She’s got a new family, and the same way of keeping her eyes nearly shut.
“She told me to become somebody who’s needed. Then I could fetch her.” He’s got a splendid robe on, and is holding a bag of oranges like a bomb.
> Push him => He stumbles over the threshold with the oranges. You see through the glass how she’s looking up. The sheet’s falling on the floor. You wait outside. It takes two hours. When he comes out, he’s folding a tea towel, and he doesn’t know what you do with your face when you’re happy. -> end ; bond:noritoshi+4 ; pts+2 ; log:You pushed Noritoshi into a launderette.
> “I’ll go in first and say that you’re nice.” => “Am I?” he asks, really worried. You’ve got to think about it for a bit too long. Then you’re both laughing. -> end ; bond:noritoshi+4 ; pts+2 ; control+1 ; log:Noritoshi asked you whether he’s nice.`},
k_maki:{t:'The Glasses',when:'kin:maki',bg:'school',b:`
# a @maki
Maki’s training. She’s always training. [zenindone?Since that day in November she’s been sleeping with the light on.|She’s been grade 4 for a year. The Zenin block every promotion. “They’re *scared*,” she says, and hits the post until it’s crooked.]
[maisaved?Mai’s sitting in the grass and commenting on it.|][maidead?There’s a sword leaning on the wall that she won’t let anybody touch. She talks to it. You heard your name.|]
“Come here,” she says to you. “You’re standing like father.”
> “Show me how *you* stand.” => It takes all evening. At the end you’re both lying on your backs, and she’s put her glasses on your nose. “So?” asks Maki. You can see everything that’s sitting on the roof. “And without those you go out there *every day*?” -> end ; bond:maki+4 ; pts+2 ; body+2 ; log:Maki let you put her glasses on.
> Bring out three bowls => She looks at them for a long time. “One’s enough,” says Maki. -> end ; bond:maki+4 ; pts+2 ; heal:50 ; log:You ate out of one bowl again.`},
k_naoya:{t:'Dinner With Naoya',when:'kin:naoya&!zenindone',bg:'house',b:`
# a @naoya
“I hear that you’re at that school,” says Naoya. “With the *cripple* in the class behind the boilers. It suits you.” He’s ordered the most expensive thing for himself, and tea for you.
> “She’d put you on your back with one arm.” => His eyelid’s twitching. “Would she?” he asks. A week later Kirishima’s got a black eye and the best mood in years. “I’ve had a visitor,” she says. “He’s got a *very* pretty nose. Had.” -> end ; bond:naoya-2 ; bond:kiri+2 ; pts+2 ; log:Naoya paid Kirishima a visit. He’s had better ideas.
> “Who was it, back then? The one who was stronger than everybody?” => He puts the chopsticks down. “Tōji,” says Naoya. He says it like other people say a prayer. “There are only four on that side. I’ll be the fifth.” Then he makes you pay. -> end ; bond:naoya+1 ; yen-2000 ; pts+2 ; control+1 ; log:Naoya told you about the only person he’s ever admired.`},
k_yuta:{t:'A Call from Somewhere',when:'kin:yuta',bg:'house',b:`
# a @yuta
It’s ten past three at night. “Sorry,” says Yūta. “Is it late there? It’s hot here. I’ve eaten something, and I think that it was a pet.” [ringsdone?He’s standing two streets away. He’s ringing all the same. He says that he can talk better on the telephone.|He’s in Africa, with a man in a hat. He’s learning how to say no.]
“Are you eating properly?” he asks. He always asks that. It’s how he says the other thing.
> “I’m eating. Are *you* sleeping?” => It crackles. “Since you’ve been asking, yes,” says Yūta. And then, very quietly, from a long way behind him: “*Lit…tle one*.” It might only have been the line. -> end ; bond:yuta+4 ; pts+2 ; heal:50 ; log:Yūta rang at ten past three. He wanted to know whether you’re eating.
> “Teach me something. Over the telephone.” => He’s thinking. “Hold your energy as if it were somebody’s hand,” he says. “Not tighter.” It works at once. You’re a bit angry about that. -> end ; bond:yuta+3 ; pts+2 ; energy+2 ; log:Yūta taught you something over the telephone.`},
k_gojo:{t:'The Strongest One and the Other One',when:'kin:gojo&!gojodead',bg:'city',b:`
# a @gojo
He’s standing in your room. The door’s locked. “I was in the area,” says Satoru. He’d been in Hokkaido.
He’s lying down on your bed with his shoes on. The laces are tied. [opendone?“If I lose,” he says to the ceiling, “which I won’t.” He’s never started a sentence like that before.|“Everybody asks me what they ought to do,” he says to the ceiling. “Ask me something else for once.”]
> “What’s your favourite colour?” => For a very long time he’s saying nothing. “Nobody’s ever asked me that,” says Satoru Gojō. He’s got the bluest eyes in the world, and he’s thinking hard. “Yellow,” he says finally, amazed. -> end ; bond:gojo+4 ; keep:gojotalk ; pts+2 ; heal:50 ; log:Satoru’s favourite colour is yellow. Nobody else knows that.
> “Are you lonely?” => “I’ve got *you*,” he says immediately, as if it were a joke. Then he’s asleep, in the middle of your bed, with his mouth open. You’re sitting on the floor and keeping watch over the strongest man in the world. -> end ; bond:gojo+4 ; keep:gojotalk ; pts+2 ; energy+1 ; log:Satoru fell asleep at your place. You kept watch.`}
});
})();
