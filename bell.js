// Each branch is a complete alternate scene, indexed by a previous decision.
const heist=[
['The last orders bell',2,[
'At Blackwood, when the chapel bell rings for a death, the student gets one last request. In 1894 a boy used his to ask for a bit more gravy. The western counties are still on sandbags.',
'Tonight the bell is missing. Nix Bell, no relation according to a court order, knows where it is.',
'NIX|My old backing singers have opened a casino under the chapel. They’re selling last requests.',
'FLOSS|Oh, well done them. Did you send flowers?',
'NIX|They sent me a wreath. It’s got tomorrow’s date on it.',
'@0|Enter Valentine Vice, Sirenix second soprano. Her glasses have two settings. One makes you intensely suggestible. The other lets her see the board in seminars.',
'VAL|Nicola! You still doing that lovely little thing in the leisure centre?',
'NIX|You stole my choir.',
'VAL|I said “follow your dreams” and walked backwards. I’m very light on my feet.',
'@1|Beside her, Kit Chance is ironing a betting slip against a man’s back. He blows on the ink. The man thanks him.',
'KIT CHANCE|That’s a twenty on you dying by midnight, Nix. Excellent value. I’m also taking bets on the cause.',
'NIX|Cash, get your little friend away from me.',
'CASH|We had one night together. He took all the luck out of my left leg. I’ve been walking round this fucking building for an hour.',
'@7|Madison’s face appears on a slot machine. Three pink eyes line up. The machine pays out a note in her handwriting.',
'MADISON|Get me that bell. I’ve got a dead girl I want to ask a question.'
],'How do you get inside?',
['Let Val hypnotize security','Val takes off her glasses. “You’re at home in bed.” Six men curl up on the carpet. Two immediately start fighting over who’s on whose side.'],
['Let Kit arrange a coincidence','Kit drops a penny. Every guard bends to pick it up just as a tour group of very short bishops comes through. Nix gets in on her knees.']],
['The coat check',3,[
{from:0,paths:[[
'The head of security, asleep on his feet, tenderly hands Nix a hot-water bottle. Inside it something goes tick tick tick.',
'VAL|That’s his heart. Look after it. We’ve got a thing.',
'NIX|You’re dating a security guard?',
'VAL|Christ, no. I’m his recurring nightmare. He gets a premium on nights and I get to use his car.',
'A guard starts talking in his sleep. He recites the combination to the safe, his PIN and a surprisingly accomplished little sonnet about Val.',
'For half a second she forgets to look bored. Then she puts his heart in the glove compartment.'
],[
'The bishop in front of Nix is walking very slowly. Kit kneels beside him, whispers an apology and borrows forty years of good health.',
'KIT CHANCE|Oh, this is weird. It’s all knees. Forty years of absolutely sensational knees.',
'The bishop overtakes them on his hands. Behind him a line of gamblers is already forming.',
'CASH|Did you just invent a sport so you could fix it?',
'KIT CHANCE|No, sweetheart. I invented two. Look up.',
'On the ceiling, twelve tiny mitres race neck and neck for the vestry. Cash has a tenner on the purple one before he can stop himself.'
]]},
'@3|A procession of identical blond rowers carries a coffin past the cloakroom. The last one is quietly making engine noises.',
'FLOSS|Why are they all called Hugo?',
'VAL|I had nine independently wealthy men and six minutes. I taught them to answer to the same name.',
'HUGO|We’re here to collect our friend Hugo.',
'From inside the coffin, very faintly, somebody goes vroom.'
],'Whose ticket do you pinch?',
['Check in as Hugo','All nine Hugos turn. Floss points to a mirror. They spend the next ten minutes trying to let each other through first.'],
['Check in as the deceased','The cloakroom attendant gives Nix a little brass disc. “Hang on to that. We’ve had a dreadful time matching people up with their bottoms.”']],
['One more little favour',6,[
'Val climbs onto the baccarat table. She undoes one cuff button. Every man in the front row does the same. A statue of Saint Jude drops a hand.',
'VAL|This is for my ex. He said I couldn’t keep asking people to do things for me.',
'She points to a man carrying a piano up the stairs.',
'VAL|Bring that a bit closer, love.',
'~0|While You’re Up',
'VAL ♪|While you’re up, get my coat. While you’re up, buy the boat. There’s a chap at the marina with a figure on a note.',
'VAL ♪|While you’re there, take his pen. Sign my maiden name again. If the coastguard starts to argue, tell him how you lost the men.',
'@3|HUGOS ♪|We were only getting ice! We were only getting ice!',
'@6|VAL ♪|And you’ve done it very nicely. Would you bring it round twice?',
'VAL ♪|While you’re up, change the locks. While you’re up, move the clocks. Put the little bits of evidence in different little socks.',
'Her ex reaches the landing. Val peers over the edge.',
'VAL|Oh, babe. I meant the white one.',
'@4|A woman in purple is sitting at the white piano. She plays a chord with her elbow and the black piano politely walks itself back downstairs.',
'JUNE GRAVES|I’m June. I play anything dead. Ivory. Old trees. The room after your last joke.'
],'Which instrument does June tune?',
['Tune the coffin','June gives the lid a tap. “B flat. Young. Ate a lot of cheese.” Inside, Hugo starts harmonizing.'],
['Tune the casino','June rests her cheek on a pillar. “This place died financially in October.” She plays the building like a wineglass. Coins pour from the gargoyles.']],
['The undergraduate body',4,[
{from:1,paths:[[
'Nine Hugos follow Floss into the gents. The mirror has got them thinking there are eighteen. They vote to amalgamate.',
'FLOSS|Boys, you don’t have to physically—',
'There’s a noise like a deck of cards being shuffled. One enormous Hugo emerges wearing nine belts and a look of sublime relief.',
'HUGO|Oh, thank God. I’ve got enough credits.',
'The relief lasts until his nine separate hangovers find one another. June catches a final little hiccup on middle C.',
'JUNE|First time I’ve had a whole rugby chord off the rowing team.'
],[
'The cloakroom attendant feeds Nix’s brass disc into a slot. A naked skeleton on a hanger comes whizzing round the corner.',
'SKELETON|I’m a medium.',
'NIX|I didn’t ask.',
'SKELETON|Your nan says you look tired.',
'Behind him a student tries to claim two bodies on one ticket by insisting he’s beside himself. The machine takes him at his word.',
'June strikes the two matching skulls. “Lovely stereo. One for the car and one for the house.”'
]]},
'@5|At the wheel, a statistics student called Bernie has bet his entire life on red. He’s brought a bucket of paint.',
'BERNIE|There are no rules against painting the wheel.',
'KIT CHANCE|There are also no rules against being a little smug cunt about it. Good night for you, Bernie.',
'Bernie paints every pocket red. He paints the ball red. He blows on it. He spins.',
'The wheel stops. The dealer lifts the ball. Underneath, a tiny wet circle of green.',
'BERNIE|Oh, that is actually quite inter—',
'June plays a short, inquisitive trill.'
],'Who gets Bernie’s unspent luck?',
['Pour it into Cash’s bad leg','Cash walks straight for the first time all evening. Straight through a locked door marked STAFF, straight into the arms of his other boyfriend.'],
['Bank it in Nix’s gold tooth','Nix bites down on a canapé and finds a diamond. A woman three tables away looks at the end of her fiancé’s finger and starts screaming.']],
['The odds are good',1,[
'Cash catches Kit slipping a losing ticket into the lining of Nix’s coat. For the first time tonight he calls him by his full name.',
'CASH|Christopher Margaret Chance.',
'KIT CHANCE|You promised.',
'CASH|You put an expiry date on my friend.',
'KIT CHANCE|I put an expiry date on your employer. Read your contract. The second she dies you get the house.',
'CASH|Give us a look at that ticket.',
'~1|The Odds Are Good',
'KIT ♪|The odds are good, the goods are odd. I got a lovely price on God. The fellow up in heaven knows I backed him by a nose.',
'CASH ♪|You sold my aunt a winning streak. She won a cruise, she won a week, she won a pool attendant in a raffle down in Crewe.',
'KIT ♪|Was he nice?',
'CASH ♪|He was you.',
'@5|Kit dances on the wheel. With each step, somebody at the bar narrowly avoids a falling light.',
'BOTH ♪|Put a pound upon a stranger, put a pony on a friend. Put your mother down for twenty if you’re with her at the end.',
'KIT ♪|When the undertaker knocks, when the doctor checks the clocks—',
'CASH ♪|Keep the receipt, keep the box!',
'BOTH ♪|If the bastard rallies, we accept returns in socks!',
'@1|Cash kisses Kit on the forehead. Kit checks for his wallet. Cash checks for his eyebrows.'
],'Fix the bet on Nix.',
['Change the cause to applause','Kit writes it in tiny capitals. Nix can now survive anything except a standing ovation. Floss immediately books her a gig at the campus poetry society.'],
['Change the name to Bell','Kit rubs out the first name. The chapel bell develops a nasty little cough. So does a visiting lecturer from Belfast called Graham Bell.']],
['The C sharp in the drawer',4,[
{from:2,paths:[[
'June plays the coffin again. The lid opens. Hugo sits bolt upright with a mouthful of gold rope.',
'HUGO|I was trying to nick the clapper. I swallowed the pull by mistake.',
'JUNE|How long have you been dead?',
'HUGO|Since the first verse. Do I get my request?',
'He wishes for the strength of ten men. The coffin, rated for one, goes straight through the stage. Below it, the missing bell gives a delighted bong.',
'FLOSS|There. Follow the smell of expensive shampoo.'
],[
'June hits the casino’s lowest note. An entire wall of safety deposit boxes falls open like a mouth.',
'In drawer C sharp a man in a tiny suit is having his dinner. He puts his fork down.',
'MAN|It is half past fucking nine.',
'JUNE|We’re looking for a bell.',
'MAN|Of course you are. Nobody ever comes to see the little man who puts the ball in the wrong pocket.',
'He kicks the back wall out with one slipper. Behind it the bell is hanging upside down, full of champagne.'
]]},
'@8|A young man in a debating blazer is already straddling the rim. He announces that his last request is to be immortal.',
'FLOSS|You have to be dead to put in a request.',
'DEBATER|Exactly. And if I’m immortal I can’t be dead. So the universe will have to start again.',
'He winks, pulls the rope and disappears. The universe takes a moment to consider this and starts him again as a single cell.',
'JUNE|Oh, he’s dividing. That’s nice. He’s found somebody to talk to.'
],'Who takes the clapper?',
['June slips it up her sleeve','June flexes her wrist. Every dead composer in the music department sits up. “Right, gentlemen. We’re going to learn to take notes from a woman.”'],
['Floss puts it on mic three','Every mother in Britain hears the bell. Within seconds the chapel gets eight thousand texts asking if it needs anything from the shops.']],
['A perfectly awful audience',2,[
{from:3,paths:[[
'Cash’s other boyfriend is the chapel organist. He’s furious. He has been at work since half five, he has missed dinner and both of Cash’s knees are wearing his good trousers.',
'CASH|Alistair. Darling. I can explain.',
'ALISTAIR|You can turn pages. Sit.',
'For the next twelve bars Cash has no hands free to cheat with. Kit looks almost tenderly at him. Then he steals his remaining good leg.'
],[
'Nix smiles. The diamond in her tooth catches Val’s spiral and reflects it back at her.',
'NIX|While you’re up, darling, tell me the truth.',
'VAL|I kept your dressing gown. I sleep in it sometimes. I told everyone I was the one who left.',
'The room goes still. Nix leans in. “I meant about the bet.” Val puts her glasses back on upside down.'
]]},
{from:4,paths:[[
'@6|Val puts both hands up. The audience rises. Nix watches six hundred palms draw apart.',
'VAL|Any last words?',
'NIX|Yes. This next piece is an original poem about my gap year.',
'Six hundred hands go straight into pockets. One man actually leaves his shoes behind getting to the door.'
],[
'@0|Graham Bell from Belfast has arrived at a dead run. He rips the name tag off his lapel and sticks it to the chapel bell.',
'GRAHAM|I have been married to a woman called Pavlova for thirty years. Today I take her name.',
'The bell cracks. A final request falls out on a strip of warm paper.',
'NIX|It wants us to tell the big clock it was always five minutes fast.'
]]},
'@7|Madison grins down from the fruit machine. A wet pink tongue of paper unrolls between the cherries.',
'MADISON|My turn. I want one minute with every person who ever said they’d call me back.',
'FLOSS|At once?',
'MADISON|I’m busy.'
],'Which part of the wish gets edited?',
['Cross out “one minute”','An eternal conference call opens. Somebody’s already breathing into the mic like a pug in a hot car.'],
['Cross out “me”','Every unreturned call on campus goes to the person responsible. The dean answers his mobile and hears the year 1987 ask where the fuck he’s been.']],
['The house always rings',8,[
{from:5,paths:[[
'June raises her wrist and conducts. Every dead musician plays the hold music in a different key. Mozart asks for a solo. June makes him do the triangle.',
'JUNE|He knows what he did.'
],[
'Floss holds mic three against the bell. Eight thousand mothers say “I’ll let you go” and continue talking for another forty minutes.',
'FLOSS|You’re welcome. I’ve bought us till breakfast.'
]]},
'@2|Val offers Nix her hand. Nix takes it, kisses the knuckles and slips the casino keys off her little finger with her tongue.',
'VAL|I did miss that.',
'NIX|You changed the locks.',
'VAL|You noticed.',
'@7|Madison has found the mute button. For the first time all night nobody can hear anybody else. She starts an auction in the group chat.',
'MADISON|One voice gets to come back on. Highest bid wins. Friends and family get absolutely shafted.'
],'Whose bid does Madison take?',
['Sell the mic to Sirenix','Nix and Val sing the same note half a beat apart. The vibrations shake every loose coin in the chapel into their waiting shoes.'],
['Sell the mic to the bookies','Cash and Kit both yell “Double or nothing!” The bell obliges. Somewhere in the dark, a second bell answers.']]
]
function installBell(album='bell'){
 const radio=album==='air',court=album==='court',claim=album==='claim',vows=album==='vows',suite=album==='suite',act=claim||vows||suite?10:court?9:7
 const script=suite?honeymoon:vows?reception:claim?claims:court?hearing:radio?broadcast:heist
 const old=rows.slice(),base=files.length,seq=[],refs=[];
 script.forEach(([title,k,lines,prompt,a,b],n)=>{
  const j=files.length
  files.push([title,0,a[0],a[1],b[0],b[1]])
  const art=k=>suite&&k>=9?'mirror:'+(k-9):album+':'+k
  let frame=art(k),song=suite?(n<4?'office':n<9?'storm':'threads'):undefined
  const push=(w,t,props={})=>seq.push({i:act,frame,song,w,t,[album]:n,...props})
  push((suite?'HONEYMOON  /  ':vows?'BLACK TIE  /  ':claim?'CLAIM CHECK  /  0':court?'CONTEMPT  /  0':radio?'DEAD AIR  /  0':'LAST ORDERS  /  0')+(n+1),title)
  const first=seq.at(-1)
  function compile(block,gate){
   for(let line of block){
    if(typeof line!=='string'){
     const start=frame
     line.paths.forEach((path,value)=>{frame=start;compile(path,[line.from<0?line.from:base+line.from,value])})
     frame=start
     continue
    }
    if(line[0]==='@'){frame=art(/[A-I]/.test(line[1])?line.charCodeAt(1)-56:+line[1]);line=line.slice(3)}
    if(line[0]==='~'){song=album+line[1];push('♫  MUSICAL NUMBER',line.slice(3));continue}
    const [w,t]=line.includes('|')?line.split('|'):['',line]
    push(w,t,{gate})
   }
  }
  compile(lines)
  push(suite||vows?(n%2?'VELVETTE':'LUX'):claim?'YOUR CHOICE':court?'THE BENCH':radio?'ON AIR':'PLACE YOUR BET',prompt,{j,choice:true})
  refs.push([first,seq.at(-1)])
  push(suite?'THE GRAND BLACKWOOD':vows?'FOUNDERS’ BALL':claim?'THURSDAY':court?'ON RECORD':radio?'LIVE':'PAYOUT','',{j,result:true})
 })
 if(suite)for(let k=0;k<2;k++)seq.push({i:10,suite:11,frame:k?'suite:7':'mirror:5',escortLine:k})
 seq.push(suite?{i:10,suite:11,frame:'mirror:8',w:'THE FIRST PHOTOGRAPH',suiteEnd:true}:vows?{i:10,vows:9,frame:'vows:8',w:'JUST MARRIED',vowEnd:true}:claim?{i:10,claim:7,frame:'claim:8',w:'THE CLAIM',claimEnd:true}:court?{i:9,court:7,frame:'court:8',w:'VERDICT',verdict:true}:radio?{i:7,air:7,frame:"air:8",w:"OFF AIR",offAir:true}:{i:7,bell:7,frame:'bell:8',w:'LAST CALL',lastCall:true})
 rows.splice(claim||vows||suite?rows.length:rows.findIndex(r=>r.key===(court?'9.157':'7.35')),0,...seq)
 for(const list of [starts,points,branches])list.forEach((p,j)=>list[j]=rows.indexOf(old[p]))
 refs.forEach(([first,choice])=>{branches.push(rows.indexOf(first));points.push(rows.indexOf(choice))})
 return {old,base}
}
function wrongBranch(r,d=s.d){return r.gate&&(r.gate[0]===-5?weddingResult(d):r.gate[0]===-4?claimResult(d):r.gate[0]===-3?sourceReveal(d):r.gate[0]===-2?radioResult(d):r.gate[0]===-1?casinoResult(d):(d[r.gate[0]]??0))!==r.gate[1]}
function lastCall(){
 const d=n=>s.d[casino.base+n]||0
 return [
 'The call is still going at Christmas. Val and Nix take turns hypnotizing each other into thinking they’ve hung up. Every Sunday the security guard reads them a new sonnet.',
 'The two bells start a second conference call. Cash bets Kit a tenner he can merge them. The resulting noise is briefly visible from Belgium. Kit collects in person, limping.',
 'Nix gets a call from the girl who stole her dressing gown. They agree to meet for a drink. Both bring a solicitor. The solicitors hit it off immediately.',
 'Cash gets a call from his own left leg. It’s in a civil partnership with Kit’s right arm. The wedding was small. Just the immediate extremities.'
 ][2*d(6)+d(7)]
}
function casinoMenu(){
 pop('Sirenix · Last Orders','<p>Eight bets. Six scenes change with your choices. Starting a scene replaces your autosave. Skipped bets default to the first option.</p>'+btn('Play Last Orders','go('+branches[casino.base]+',4)','primary')+heist.map(([title],n)=>btn((s.d[casino.base+n]==null?'◇ ':'◆ ')+title,'go('+branches[casino.base+n]+',4)')).join(''))
}
