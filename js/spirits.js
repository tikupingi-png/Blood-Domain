/* Blood Domain: Cursed Spirit Manipulation, and the ritual of the Ten Shadows. No screen in here.
   Nothing's given to you: a curse has to be beaten first, by you, and then you can swallow it. G.zoo=[{id, lv 1 to 3, u: wins it's helped with}].
   How many you can keep, and how big they may be, depends on your level. In a fight every one of them is a move of its own: 'z:'+id. */
(function(){
var BD=window.BD;
/* m: what you can tell it to do. at: where it's found if you can't simply go and look for it */
BD.PET={
tunnel:{m:'Shut them in',c:5,p:9,fx:{pin:.6},d:'It closes round them, the way it closed round Mio.',at:'Your first one. From the concrete tunnel'},
puddle:{m:'Slip',c:4,p:7,fx:{dodge:.7},d:'They slip. You’re standing somewhere else by then.'},
echo:{m:'Say it back',c:5,p:7,fx:{mark:.5},d:'It repeats where it hurt. Your next blow’s worth half as much again.'},
shoe:{m:'Trip them up',c:5,p:8,fx:{ally:3},d:'It runs round their feet for three rounds, and it bites.'},
gum:{m:'Stick them down',c:7,p:8,fx:{pin:.8},d:'They’re stuck to the floor.'},
lost:{m:'Keep what it finds',c:4,p:11,fx:{drain:14},d:'It takes their cursed energy, and hands it to you.'},
number:{m:'“Not your turn”',c:8,p:9,fx:{lock:3},d:'They’ve got to wait. Their technique and their rule are off for two rounds.'},
cold:{m:'Fall on them',c:10,p:30,fx:{},d:'Four hundred kilos. That’s all.'},
green:{m:'Red light',c:10,p:15,fx:{pin:.75},d:'They stand still, and something’s coming down the road.'},
rent:{m:'Nine per cent',c:9,p:13,fx:{bleed:9},d:'They pay every round until it’s over.'},
locker:{m:'Get inside',c:9,p:0,fx:{shield:32},d:'You sit in the dark for a moment, and it takes the blows.'},
guard:{m:'Rescue',c:13,p:26,fx:{heal:.8},d:'It hurts them, and it pulls you out. It can’t do it any other way round.',at:'The pool, 22 June'},
guard2:{m:'The whole pool',c:18,p:46,fx:{heal:.5,pin:.4},d:'It stands up, with all of its water.',at:'The pool, 22 June, if it wakes up'},
form:{m:'Application denied',c:13,p:22,fx:{lock:4},d:'No technique and no rule for three rounds. Their reasons aren’t given.'},
wash:{m:'Spin cycle',c:12,p:38,fx:{},d:'Round and round.'},
lift:{m:'Between two floors',c:14,p:20,fx:{pin:.9},d:'The doors shut. It doesn’t stop anywhere.'},
song:{m:'Everybody now',c:12,p:16,fx:{ally:5},d:'It sings for five rounds, and every note’s got teeth.'},
warder:{m:'Lights out',c:12,p:20,fx:{dodge:.9},d:'They can’t see you. It can.'},
caller:{m:'“Next, please”',c:14,p:28,fx:{mark:.6},d:'Whoever’s called up gets the next blow right in the face.'},
roots:{m:'A field of flowers',c:16,p:32,fx:{bleed:15},d:'It grows in them.',at:'The Goodwill Event, in September'},
mask:{m:'Somebody else’s face',c:13,p:26,fx:{dodge:1},d:'They hit somebody who only looked like you.',at:'Shibuya, and everywhere after that'},
train:{m:'The last train',c:19,p:64,fx:{brk:1},d:'It doesn’t stop for a guard.',at:'Shibuya, and everywhere after that'},
toy:{m:'Only one hug',c:17,p:34,fx:{pin:1},d:'They can’t get out of it.',at:'Shibuya, and everywhere after that'},
nobody:{m:'“Nobody’s coming”',c:15,p:24,fx:{mark:1},d:'They believe it for a moment. The next blow does twice as much.',at:'Shibuya, and everywhere after that'},
door:{m:'By order',c:16,p:18,fx:{shield:75},d:'It stands in front of you. It’s got a piece of paper for that.',at:'Shibuya, and everywhere after that'},
swarm:{m:'There are always more',c:18,p:34,fx:{ally:5,bleed:8},d:'You stop counting after the first thousand.',at:'The Culling Game, in November'}};
/* the level at which a curse of this grade goes down your throat, and stays there */
BD.BIG={4:1,3:3,2:8,1:15,0:25};
BD.tamer=function(){return BD.G.tech==='spirit'&&!BD.G.asleep;};
BD.slots=function(lv){var G=BD.G;return Math.min(10,2+Math.floor((lv||G.lv)/3))+(BD.sum('room')||0)+(G.extra||0);};
BD.nextSlot=function(){var G=BD.G;return 2+Math.floor(G.lv/3)>=10?0:(Math.floor(G.lv/3)+1)*3;};
BD.inZoo=function(id){return (BD.G.zoo||[]).filter(function(z){return z.id===id;})[0]||null;};
/* '' if it can be swallowed */
BD.tooBig=function(id){var l=BD.BIG[BD.FOES[id].g];return BD.G.lv<l?'It’s too big for you. From level '+l+' on you could swallow it.':'';};
BD.catchable=function(id){return BD.tamer()&&!!BD.PET[id]&&id!=='guest';};
/* out: the one you let go for it, if there's no room */
BD.swallow=function(id,out){var G=BD.G,z=BD.inZoo(id),Z=G.zoo=G.zoo||[];if(!BD.catchable(id)||BD.tooBig(id))return null;
  if(z){if(z.lv>=3)return null;z.lv++;BD.save();return 'up';}
  if(Z.length>=BD.slots()){var o=BD.inZoo(out);if(!o)return null;Z.splice(Z.indexOf(o),1);}
  Z.push({id:id,lv:1,u:0});G.seen=G.seen||{};G.seen[id]=1;BD.save();return 'new';};
BD.release=function(id){var G=BD.G,z=BD.inZoo(id);if(!z)return false;G.zoo.splice(G.zoo.indexOf(z),1);BD.save();return true;};
BD.pet=function(id){var x=BD.PET[id],z=BD.inZoo(id),l=z?z.lv:1;return {id:'z:'+id,pet:id,lv:l,n:x.m,c:x.c,p:Math.round(x.p*(1+.22*(l-1))),fx:x.fx,cd:3,d:x.d};};
BD.zooPower=function(){return (BD.G.zoo||[]).reduce(function(a,z){return a+(5-BD.FOES[z.id].g)*(1+.2*(z.lv-1));},0);};
/* wins it's helped with make it stronger: after three, and after eight */
BD.petWin=function(id){var z=BD.inZoo(id);if(!z)return 0;z.u++;if(z.lv<3&&(z.u===3||z.u===8)){z.lv++;return z.lv;}return 0;};
/* going out to look for a particular one: takes time, and nobody pays you for it */
BD.hunts=function(){var G=BD.G;return Object.keys(BD.PET).filter(function(id){return !BD.inZoo(id);}).map(function(id){var at=BD.PET[id].at,late=/^Shibuya/.test(at||'');return {id:id,at:at||'',no:at&&!(late&&G.f.shibuyadone)?at:BD.tooBig(id)?'From level '+BD.BIG[BD.FOES[id].g]:''};});};
/* an old save: you had been collecting all along, the game just hadn't written it down */
BD.oldZoo=function(){var G=BD.G,L=['tunnel','gum','lost','cold','rent','green','wash','song'],n;if(G.tech!=='spirit'||G.asleep||G.zoo)return;G.zoo=[];n=Math.min(BD.slots(),1+Math.floor(G.wins/3),L.length);L.forEach(function(id){if(G.zoo.length<n&&!BD.tooBig(id))G.zoo.push({id:id,lv:1,u:0});});};
/* ---- Ten Shadows: the two dogs are there from the start. All the others want to be beaten first, by you alone ---- */
BD.RITE={t_b:'nue',t_c:'toad',t_m:'elephant'};
BD.rite=function(n){var G=BD.G,r=BD.RITE[n];return G.tech==='shadows'&&r&&!(G.rite&&G.rite[r])&&!G.nodes[n]?r:null;};
BD.riteWon=function(n){var G=BD.G;(G.rite=G.rite||{})[BD.RITE[n]]=1;BD.save();};
Object.assign(BD.FOES,{
 tunnel:{n:'What Was in the Tunnel',g:4,hp:60,at:9,art:'tunnel',plan:'qgthq',tech:{n:'There Wasn’t a Wall Here',ans:'strike',d:'It wants to shut behind you.',pin:1},say:{h:'The concrete’s moving.',q:'It snaps. Twice.',t:'It’s getting warm.',g:'There’s a wall there.',c:'It’s breathing in.'}},
 puddle:{n:'The Puddle That’s Always There',g:4,hp:34,at:5,art:'puddle',plan:'qghqt',tech:{n:'Deeper Than It Looks',ans:'dodge',d:'It wants you to step in.',pin:1},say:{h:'It’s making a wave. A small one, for its size a big one.',q:'It splashes, twice.',t:'It’s quite still. You can see the sky in it, and a hand.',g:'It’s drawn itself together.',c:'It’s raining, only on the puddle.'}},
 echo:{n:'Whoever Says It Back',g:4,hp:38,at:6,art:'echo',plan:'qhtgq',tech:{n:'Your Own Voice',ans:'strike',d:'It’s saying something that you once said when you were angry.'},say:{h:'It’s taking a breath.',q:'“Hello? Hello?”',t:'It’s clearing its throat. It sounds like you.',g:'It isn’t saying anything.',c:'It’s collecting every word in the stairwell.'}},
 shoe:{n:'The Left Shoe',g:4,hp:44,at:6,art:'shoe',plan:'hqgtq',tech:{n:'Laces',ans:'dodge',d:'The laces are looking for your ankles.',pin:1},say:{h:'It jumps.',q:'It treads on your foot. On both.',t:'The laces are coming undone.',g:'It’s pulled in its tongue.',c:'It’s running up and down on the spot.'}},
 nue:{n:'Nue',g:3,hp:150,at:17,art:'nue',plan:'qthqgc',tech:{n:'Lightning in the Wings',ans:'guard',d:'It strikes along everything you’ve got stretched out. Make yourself small.',mul:1.9},say:{h:'It’s folding its wings. It’s falling.',q:'It’s past you, and past you again.',t:'The feathers are standing on end.',g:'It’s sitting on the lamp post, with its mask to you.',c:'It’s climbing. It’s getting very small.'},bye:'It lands in front of you, and bows its mask. It’ll come when you call.'},
 toad:{n:'The Toad and All the Rabbits',g:2,hp:270,at:26,art:'toad',plan:'qqhtqcg',tech:{n:'Tongue',ans:'dodge',d:'It’s eleven metres long, and it’s quicker than you are.',mul:1.9,pin:1},say:{h:'It jumps. The whole yard goes dark.',q:'Rabbits. Forty of them, all at once.',t:'The toad’s opening its mouth, just a crack.',g:'You can’t see it for rabbits.',c:'It’s blowing itself up.'},bye:'The rabbits stop in the middle of a hop. Then they all sit down, in rows.'},
 elephant:{n:'Max Elephant',g:1,hp:520,at:42,art:'elephant',plan:'hqtghcq',tech:{n:'All the Water',ans:'guard',d:'It’s going to be a river for a moment. Hold on to something.',mul:2,drain:8},say:{h:'It’s rearing up. It’s as high as a house.',q:'The trunk. There and back.',t:'It’s drinking. It doesn’t stop.',g:'It’s standing there. That’s quite enough.',c:'It’s taking a run-up. It needs the whole road.'},bye:'It kneels down. The road’s got a dent in it there to this day.'}});
var X={puddle:['plate','Nobody knows how deep'],echo:['learn','It says it back'],nue:['twice','There and back'],toad:['eat','There are always more rabbits'],elephant:['plate','A very thick skin']};
Object.keys(X).forEach(function(k){BD.FOES[k].rule={k:X[k][0],n:X[k][1],d:BD.RULE[X[k][0]]};});
})();
