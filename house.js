// The house book. Each scene follows a stable screenplay cue.
// The left offer pays out now. The right buys a vote in the house.
const book=[
['1.139','First meeting','one03:4',[
'The club treasurer is still here. A bony girl in a green visor is drawing a chalk outline around a perfectly healthy sophomore.',
'PIP|Move your elbow in, dickhead. I’m paying for this by the foot.',
'MADISON|I thought nobody came.',
'PIP|Nobody sober. That’s Duncan. He can turn into anything he can spell. He’s doing a keg for us.',
'Duncan says the letters with considerable care. There’s a small, expensive pop. A single egg rolls down the ramp.',
'Pip catches it in her visor. From inside comes a very thin, very pissed off little knock.',
'PIP|Dunc? Spell man.',
'One knock. A pause. Three increasingly frantic knocks.',
'PIP|Oh Christ. He left his mouth in the car.',
'The egg hatches. A perfectly ordinary chicken wanders out. Duncan’s lanyard goes rusty.',
'Pip opens a little black betting book. The page is still warm.',
'PIP|First stupid death of the academic year. You’re the only witness. How do you want your cut?'],
'Take $80 for the chicken','The cafeteria buyer wants to know if he’s free range. “He got as far as the lift,” Madison says. She buys Sophie dinner with the eighty. They both order fish.',80,
'Take a seat in the book','Pip presses Madison’s thumb into the spine. Somewhere a little bell rings. Madison can suddenly taste the odds of everyone in the building. The guy coming up the ramp tastes like loose change.'],
['2.43','Double major','two01:5',[
'On the grass, the skeleton is trying to get into a lecture. Its former owner is a soft heap of trousers asking for the same thing.',
'PROFESSOR|I’ve got one name here, gentlemen.',
'BONES|I did the reading.',
'TROUSERS|With whose fucking eyes?',
'Pip has a folding stool, a parasol and odds on which half gets the degree. Two leans over her shoulder.',
'TWO|What’s the price on neither?',
'PIP|Eleven to one. Why?',
'TWO|That’s Professor Gant. He takes attendance by pulse.',
'The professor produces a little silver watch. Both halves of the student look at each other. The trousers start laughing first.'],
'Back neither half','Two collects $110. The skeleton appeals, pointing out that Gant hasn’t had a pulse since 1912. Gant marks him down for bringing up his divorce.',110,
'Buy the professor’s signature','Gant takes a cut of the book in exchange for signing death slips. His first official act is to fail both halves for submitting substantially similar work.'],
['2.166','Rush processing','two02:3',[
'Under the desk, the Reaper’s left shoe is holding down a pedal marked COURTESY EXTENSION.',
'In the quad a senior called Dale has been falling out of a portal for nine minutes. His friends keep running up to get in the picture.',
'REAPER|He wished for an endless summer. We gave him August. He asked for the appeal form and wished for an endless fall.',
'PIP|You could take your foot off.',
'REAPER|I could also have married a lovely girl in Prague and spent the last six centuries eating little cakes. What’s he paying?',
'PIP|His mother’s got a box at the stadium.',
'The Reaper takes her foot off. Dale lands in his own graduation photo, instantly killing himself at twenty-two and spoiling a very nice shot of the dog.',
'REAPER|Covered seats?'],
'Sell the last photograph','The dog becomes the face of a new alumni drive. The photographer pays $140 for exclusive rights. Dale is cropped out for the square format.',140,
'Put the Reaper on payroll','The Reaper gets the box. Dale’s mother gets a season pass to visit him. Neither woman is told about the other until the first home game.'],
['2.215','The favor','two02:8',[
'Robbie’s pigeon has a rolled-up note tied to its leg. Pip has finally found a courier with no student debt and therefore no reason to open her mail.',
'MADISON|You’re taking bets on how many friends I make?',
'PIP|On how many people will still be doing what you say at midnight. Friends is a bitch to adjudicate.',
'MADISON|What’s the record?',
'PIP|Six hundred and two. Dean of Music, 1978. He made an entire orchestra hold a rest through Christmas.',
'MADISON|How come I’ve never heard of him?',
'PIP|He went into the pit to show them how to breathe. They’d had a long time to think about what to do with the big drum.',
'Madison pinches the little thread behind Robbie’s ear. Across the lawn every student who’s eaten one of her cookies reaches for a wallet.'],
'Collect a friendship fee','A hundred and ninety dollars in small bills rain into her apron. Robbie asks whether they’re still friends. “Of course. You’re paid through Thursday.”',190,
'Have them appoint her chair','The motion passes while two of the voters are in the dentist’s chair. Both bite down to say aye. One dentist resigns from the faculty senate.'],
['3.11','Dead air','three01:0',[
'Sophie isolates a tiny third sound under the breaths. A pencil scratching. The campus book is taking bets through the emergency broadcast system.',
'BEN|Can you get us off it?',
'SOPHIE|I can get us on it.',
'She takes the syllable before a laugh from Madison’s morning announcement. Loops it. A pink thread unspools from the balance knob and curls around Ben’s thumb.',
'SOPHIE|Give me your keys.',
'He does. They both stare at the keys.',
'BEN|Jesus Christ, Soph.',
'SOPHIE|I know. You still drive the van?',
'BEN|You test that shit on me again, you’re walking to Christmas.',
'She gives him the keys. Keeps the sample. On the other side of the glass the station manager is eating the yogurt Sophie put her name on.'],
'Make him approve back pay','Sophie gets $240 for a shift she never worked. The manager signs with a spoon. She makes him do the little flourish on the end twice.',240,
'Take his proxy vote','The manager gives Sophie the station’s seat on the board. As an afterthought she makes him apologize to the yogurt. Ben locks the door from his side.'],
['3.203','Late fees','g3:8',[
'A boy at the returns desk keeps renewing himself. He found a loophole in the library charter. As long as he’s on loan, nobody can make him graduate and start paying back his grants.',
'LIBRARIAN|Mr. Fiske, you have a hold.',
'FISKE|Tell them to wait.',
'LIBRARIAN|It’s the anatomy department.',
'He tries to run. The little magnetic strip in his spine sings at the door. Somewhere across campus a lecturer opens a parcel and says, “Oh, good. A lefty.”',
'Two watches the librarian slide Fiske’s wallet into the lost property tray.',
'TWO|Does he get his deposit back?',
'LIBRARIAN|In what condition would you say he came back?',
'TWO|Alphabetical.'],
'Claim the wallet','There’s $60, a coupon for a haircut and a second library card in the name of a boy who’s been missing since Easter. Two spends the coupon first.',60,
'Reserve the next borrower','Two puts the betting book on the required reading list. Every freshman who opens it signs the inside cover with a little breath they can’t get back.'],
['4.163','House seats','g4:7',[
'At the sound desk, a senior with the power of perfect duplication has decided to make a little money selling extra versions of his front-row seat.',
'By the time Pip gets there, eighteen identical men are arguing over one folding chair.',
'PIP|Which one of you bought the ticket?',
'ALL EIGHTEEN|I fucking did.',
'PIP|Right. Which of you has a girlfriend called April?',
'Seventeen hands go up. One man looks hopefully at the exits.',
'PIP|Well. There’s your original.',
'Four Aprils climb over the barrier.',
'Later, the coroner will put “trampled by himself” on seventeen forms before discovering the eighteenth man dead under the chair. Somebody’s already listed it online.'],
'Sell the seat to April','April pays $180 in cash. She has a date. The other three Aprils are under strict instructions to call in twenty minutes with a family emergency.',180,
'Seat all four Aprils on the board','They abstain on everything except a motion to fund women’s athletics. They want a bigger hammer for the hammer throw.'],
['5.24','Small claims','g5:3',[
'The little judge leans out of the courthouse window and begs Velvette to put him somewhere level.',
'VELVETTE|You gave me six months for public indecency.',
'JUDGE|You turned the mayor into a bidet.',
'VELVETTE|In a private fucking bathroom.',
'Lux bends down. A green spark jumps from her eye to the judge’s. He sits up very straight.',
'LUX|You’re going to find that every person who signed the university’s waiver owes us one favor.',
'JUDGE|On what grounds?',
'LUX|You’re in my girlfriend’s pocket and she’s about to sit down.',
'The judge bangs his gavel so hard he falls through the bench. A tiny clerk shouts that the motion carries.'],
'Auction a favor','An engineering student pays $300 for the dean to tell his dad that engineering’s been discontinued. The dean gets too into it. Six hundred parents are on hold.',300,
'Call in the judge’s favor','The judge declares the betting book a religious institution. Pip gets a tax exemption, a parking space and the sudden, terrible ability to hear people pray during exams.'],
['6.189','The fine print','g6:12',[
'Yuki watches the wet pages of a rental textbook stick to the rich kids’ shoes. She grins through a split lip.',
'YUKI|Maya. Can you get that drink down to room temperature?',
'MAYA|It’s already room temperature.',
'YUKI|Pick a different room.',
'Maya considers the walk-in freezer behind the dining hall. Up on the terrace four cocktails freeze solid. So do the little paper umbrellas.',
'Yuki hooks one finger. The umbrellas open inside four very expensive jackets, pick up their owners and carry them out over the fountain.',
'APEX BOY|My father owns this fucking building!',
'YUKI|Good. I’m sick of dealing with tenants.',
'She flips the paper inside his breast pocket. It’s a blank check.'],
'Fill in the amount','Yuki writes $900 without moving a muscle above her wrist. Then she remembers the bookstore charges a convenience fee and adds an extremely inconvenient zero.',9000,
'Take the whole terrace','She folds the deed into a hat and puts it on Maya. “Congratulations. You’re a landlord.” Maya immediately raises the rent.'],
['7.25','Extra portions','g7:2',[
'Famine wipes the mustard off her thumb. Behind her, the captain of the Competitive Eating Society is trying to get her attention.',
'CAPTAIN|I bet you can’t make me hungry.',
'FAMINE|How much?',
'CAPTAIN|My meal plan. Unlimited.',
'Famine touches his forehead. He eats a hot dog. Then another. Then the word UNLIMITED off his card.',
'The machine checks his balance. It’s minus one captain.',
'A cheerful beep. His uniform drops in a heap. In the dining hall a little door opens and a single tray slides out.',
'WAR|Did you know it would do that?',
'FAMINE|I thought it’d give me fries.',
'Another beep.',
'FAMINE|There we go.'],
'Resell the meal plan','Pip gets $400 for it from a boy who swears he’s read the terms. The machine asks if he’d like to make that a combo. Famine leans in to hear his answer.',400,
'Buy the dining contract','For the rest of the year every campus meal comes with a free side of somebody else’s appetite. The swimming team eats like a family of six. The family of six files a complaint.'],
['8.72','The carbon copy','g8:5',[
'There’s a second tray under the printer. Kevin finds it while looking for someplace to ash.',
'KEVIN|Hey. Why are we keeping a copy of what everybody wants?',
'REAPER|Because half these little fuckers are going to run for office.',
'The first slip slides out. A student body president wants to go home and be held by the woman he fired for stealing paper towels.',
'REAPER|That one’s worth a garage.',
'KEVIN|You can do that? You can just keep shit?',
'The Reaper opens a drawer. Inside, neatly alphabetized by surname, are the dying words of every tenured professor since 1840.',
'REAPER|This drawer put three nephews through law school. I don’t even like two of them.'],
'Sell the carbon copies','The alumni office pays $760 and a fruit basket. Kevin gets the pineapple. He’s so pleased it takes him an hour to realize he negotiated against himself.',760,
'Keep the archive','The book grows a second spine. Now when somebody lies at a disciplinary hearing a little voice under the table supplies the date, the address and whether they wore socks.'],
['9.304','One careful owner','g9:13',[
'Aaron slips the gold watch on. The second hand starts going backward.',
'AARON|Hey. How much time does this thing buy me?',
'TWO|Depends. Did you read the inscription?',
'Aaron turns it over. TO CHAD. WHEREVER YOU GO, YOU CAN ALWAYS COME HOME.',
'From the other side of the quad comes the soft, unmistakable sound of a granite pillar clearing its throat.',
'AARON|I’m not Chad.',
'TWO|Tell the fucking watch.',
'The watch goes home. The coroner gets most of Aaron back by asking the architecture department for a rubbing.',
'Two goes through the pockets of the abandoned trousers. His fingers close around a familiar brass key.',
'TWO|I’ve been looking for this since fucking March.'],
'Open the cash drawer','Two pockets $615 and a tiny portrait of himself captioned DO NOT ACCEPT CHECKS. He takes the frame too.',615,
'Open the book','Two writes himself in as executor of the estate. The first thing he inherits is a complaint from Aaron’s mother about the condition of the trousers.']
]

function installHouse(){
 const old=rows.slice(),base=files.length,refs=[]
 book.forEach(([key,title,frame,lines,left,a,pay,right,b])=>{
  const pos=rows.findIndex(r=>r.key===key)
  if(pos<0)throw Error(key)
  const common={i:rows[pos].i,frame,house:true},j=files.length
  files.push([title,0,left,a,right,b])
  const scene=lines.map(line=>{
   const [w,t]=line.includes('|')?line.split('|'):['',line]
   return {...common,w,t}
  })
  scene[0].w='HOUSE RULES  /  '+title.toUpperCase()
  const choice={...common,j,choice:true,w:'HOUSE BOOK',t:'Cash out for $'+pay.toLocaleString('en-US')+' or take one vote? Seven votes buy control.'}
  refs.push([scene[0],choice])
  rows.splice(pos+1,0,...scene,choice,{...common,j,result:true,w:'SETTLED'})
 })
 rows.splice(rows.length-2,0,...[0,1,2].map(ledger=>({i:10,ledger,w:['ANNUAL GENERAL MEETING','PIP','MINUTES'][ledger],frame:'one03:4'})))
 for(const list of [starts,branches,points])list.forEach((p,j)=>list[j]=rows.indexOf(old[p]))
 for(const [first,choice] of refs){branches.push(rows.indexOf(first));points.push(rows.indexOf(choice))}
 return {old,base}
}
function balance(){
 let cash=0,votes=0
 book.forEach((entry,n)=>{
  if(s.d[house.base+n]===0)cash+=entry[6]
  if(s.d[house.base+n]===1)votes++
 })
 return {cash,votes,label:'$'+cash.toLocaleString('en-US')+'  ·  '+votes+'/7 votes'}
}
function settlement(n){
 const {cash,votes,label}=balance()
 if(!n)return 'Pip tips the year’s takings onto the pool table. Your syndicate took '+label+'. Duncan lays an egg in the corner pocket. The motion to count it as a proxy carries.'
 if(votes===12)return n===1?'Unanimous. That gives you the university, the land under it and, according to this very old bit of vellum, all twelve months of the year.':'You sell February to a law firm. Every deadline on campus jumps forward four weeks. Six hundred seniors die of old age waiting for the registrar to fix it. The firm bills by the century.'
 if(votes>=7)return n===1?'Congratulations, you own a university. We won it off the bishop in March. He thought a virgin could get through a whole semester here.':'Your first act is to abolish tuition. Your second is to put a coin slot on every exit. By lunch the philosophy department has proved the existence of a back door.'
 if(cash>=9000)return n===1?'Nine grand on a single claim. Yuki, I could kiss you. Actually, itemize that. I can get us both dental.':'Yuki buys the stadium naming rights and calls it My Mother Was Right About You. Her ex has to say it every Saturday on local radio. He does the weather too.'
 if(cash)return n===1?'You got paid. I got the deciding vote. You know what I’ve always wanted to do with a whole university?':'Pip moves the campus six feet to the left. Her flat now qualifies for free delivery. The geology building takes out a small parish in Wales.'
 return n===1?'You missed quorum. The chair abstained and then somebody sat on him.':'Duncan wins by default. Under his administration the university finally gets a crossing. Nobody has the nerve to ask him why.'
}
function houseMenu(){
 pop('House Rules','<p>'+balance().label+' · Seven votes win control. Jumping back resets later choices.</p>'+book.map((b,i)=>btn((s.d[house.base+i]==null?'◇ ':'◆ ')+b[1],'go('+branches[house.base+i]+')')).join(''))
}
