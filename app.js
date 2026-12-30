const core=files.length
paths.forEach(([p,title,...args])=>files.push([title,0,...args]))
const $=id=>document.getElementById(id),btn=(label,fn,c='')=>'<button class="'+c+'" onclick="'+fn+'">'+label+'</button>',esc=t=>t.replaceAll('&','&amp;').replaceAll('<','&lt;')
let rows=[],starts=[],points=[],branches=[],s={p:0,d:{}},timer,auto=false,last=-1
function write(i,j,t,img){
 let m=t.match(/^([A-Z ]+): (.*)/)
 rows.push({i,j,w:m?m[1]:'',t:m?m[2]:t,img})
}
acts.forEach(([name,a],i)=>{
 starts.push(rows.length)
 let cuts=i===0?[9,a.findIndex((r,k)=>k>50&&r[1].includes('PLAYGROUND'))]:[.28,.74].map(f=>a.findIndex((r,k)=>k>a.length*f&&r[0]=='◆'&&!r[1].startsWith('SONG')))
 cuts=cuts.map((v,k)=>v<0?Math.floor(a.length*(k?.82:.34)):v)
 if(i===1)cuts[0]=a.findIndex(r=>r[1].includes('HAWTHORNE HALL'))+3
 if(cuts[1]<=cuts[0])cuts[1]=a.length-2
 a.forEach(([w,t,img],k)=>{
 if(cuts.includes(k)){
 let j=i*2+cuts.indexOf(k),f=files[j]
 branches[j]=rows.length
 rows.push({i,j,w:'SWITCHBOARD  /  '+String(j+1).padStart(2,'0'),t:f[0],img:+f[1]})
 f.slice(2,-4).forEach(x=>write(i,j,x,+f[1]))
 points[j]=rows.length
 rows.push({i,j,w:'◆  YOUR CHOICE',t:f.at(-5),img:+f[1],choice:true})
 rows.splice(rows.length-2,1);points[j]--
 rows.push({i,j,w:'',result:true,img:+f[1]})
 }
 if(i===0&&k===263)t=t.replace(' BLACKWOOD UNIVERSITY ONE CUPCAKE','')
 if(i===2&&k===0)t+=' HOMECOMING / 7:56 A.M.'
 if(i===2&&k===1)t=t.replace("HOMECOMING / 7:56 A.M. ","")
 if(i===9&&k===0)t+=' 2:16 A.M.'
 if(i===9&&k===1)t=t.replace('2:16 A.M. ','')
 rows.push({i,w,t,img,key:i+'.'+k,frame:inserts[i+'.'+k]||scene(i,k)})
 let q=paths.findIndex(x=>x[0]===i+' '+k)
 if(q>=0){
 let j=q+core
 branches[j]=points[j]=rows.length
 rows.push({i,j,w:'◆  DECISION',t:files[j][0],img,choice:true,frame:inserts[i+'.'+k]||scene(i,k)})
 rows.push({i,j,w:'',result:true,img,frame:inserts[i+'.'+k]||scene(i,k)})
 }
 })
})
function ending(){
 let d=s.d,bee=d[13]===0||d[8]===0,kit=d[16]===0||d[19]===0&&d[2]===0,open=d[21]===0
 return [
 ['BEE  /  THE STAGE',bee?(d[13]===1?'Three seconds before the concrete sets, a pink thread tightens around Bee’s waist. The net she made with Madison hauls her out, shoeless, furious and alive.':'Bee lives. She testifies before the safety board with a sock puppet in each hand because the university’s lawyers told her she couldn’t name names.'):'They find Bee’s headset embedded in the concrete. Every time someone stands on the yellow footprints, her voice comes up through the soles of their shoes. Move. Please. Move.',8],
 ['GLEN  /  PARKING',d[14]===0?'At his wedding Glen cites his husband for reckless affection. A horse in the back row cries into its hat.':'Glen’s fiancé keeps a little jar of quarters on the mantelpiece. Once a year he spends one at the meter. Fifteen minutes is just enough for their first dance.',3],
 ['CHRISTOPHER  /  LINE SIX',kit?'Kit steps out into daylight. Thirty-nine Christmas stockings spill out behind him. Nell is halfway up the stairs before she realizes he’s older than the boy she’s been picturing. He still ducks his head exactly the same way when she kisses him.':'The lift doors open on the other third floor. Kit has put a second chair beside his own. On the wall a yellow phone rings every night at eight. For the first time in his life he gets to be the one who says hang on, Mum, I’ve got another call.',6],
 [open?(kit?'ENDING I  /  OFFICE HOURS':'ENDING II  /  THE NIGHT SHIFT'):(kit?'ENDING III  /  HOME FOR CHRISTMAS':'ENDING IV  /  PLEASE HOLD'),open?(kit?'Kit and Nell open the exchange to walk-ins. For a fiver you can speak to the dead. For twenty, Nell will stand behind your dead father making him say he was proud of you. There’s a queue round the block.':'Every freshman gets a headset and a mandatory shift on the exchange. Kit sells recordings of last words to the English department. So far the most common dying metaphor is “No, the other fucking left.”'):(kit?'Nell locks the office for Christmas. Kit brings home the tape of next Saturday’s racing results. By Boxing Day his mother owns a horse and the horse owns a better horse.':'Nell and Kit watch television thirty-nine years apart. Each Friday she rings him with the name of a business about to fold. On Monday she finds another branch of Kit’s Sandwiches where it used to be.'),open?3:6],
 ['MADISON  /  SEVEN SECONDS',d[0]===0?'A letter arrives addressed to Adison. Inside, in a child’s handwriting, are the words I SAVED YOU HALF. There’s a crescent of icing where a stamp ought to be.':'A message arrives for Anybody. Seven seconds long. Two girls laughing so hard under a slide that neither can get the words out. When it ends, the little red light stays on.',1]]
}
const echoes=[
[0,2,'The word tomorrow comes back through the plastic. This time it sounds like a voice she knows.','The laugh on the machine has changed. There are two girls laughing now.'],
[2,6,'Sophie bows to the little frog. “Mr. Mayor.” Madison hasn’t heard anybody call him that in years.','“Spud,” Madison says without thinking. Sophie draws a little suitcase beside the frog.'],
[12,18,'Sophie puts the isolated hum on the monitor. The whole crowd has found its pitch.','The cough comes back. Then a third. Sophie opens the channel wide.'],
[15,32,'Two pulls out the photograph of the folded finger. “This is how they say it when they can’t say it.”','Yuki recognizes the watch at once. There is still a little piece of tape stuck to its back.'],
[23,24,'Reiko’s name shines through the first crease like a watermark.','The woman with three chairs is still waiting on the other side. Now there’s a fourth.'],
[36,41,'Inside the bag, beside the croissant, Simon finds a single folded square of paper. He hands it to Maya.','The joke about the gown comes back to him. “She always got there before I did,” he tells Maya.']]
for(let [a,b,x,y] of echoes)rows[points[b+core]].echo=[a+core,x,y]
for(let e=0;e<5;e++)rows.push({i:10,e})
function read(n){try{let q=JSON.parse(localStorage.getItem('bw3'+n));if(q&&Number.isInteger(q.p)&&!q.version)q.p=rows.indexOf(house.old[q.p]);else if(q?.version===8)q.p=rows.indexOf(mainArc.old[q.p]);else if(q?.version===7)q.p=rows.indexOf(tribunal.old[q.p]);else if(q?.version===6)q.p=rows.indexOf(studio.old[q.p]);else if(q?.version===5)q.p=rows.indexOf(casino.old[q.p]);else if(q?.version===4)q.p=rows.indexOf(siren.old[q.p]);else if(q?.version===3)q.p=rows.indexOf(gala.old[q.p]);else if(q?.version===2)q.p=rows.indexOf(election.old[q.p]);return q}catch{return null}}
function save(n){try{localStorage.setItem('bw3'+n,JSON.stringify({...s,version:9}))}catch{$('who').textContent='Storage unavailable'}}
const postscripts=[
 [4,'THE CALENDAR','The tiny drawing on the calendar has survived six moves. It goes into the file under proof of attendance.','On April first the little hole in the page opens like an eye. The calendar sees her this time.', 'one01:3'],
 [5,'LOST PROPERTY','The custodian finds the description. Cheap is crossed out so many times the paper has gone soft. He wraps the bead in it anyway.','There are two copies of the ticket. Kelly takes one. In a coat across town, the other starts to hum.', 'g13:9'],
 [8,'ACCESS','Maya has the route paved again. That particular donor gets a spot right under the bus stop.','Rust gets a new map. On it a student has drawn a door where there was a wall. Next morning the door is there.', 'two01:1'],
 [21,'THE HOUSE','The first time Madison sits through somebody else’s silence she counts how many breaths she can hear. She gets to eleven.','In a dark screen her reflection continues smiling for one beat too long. This time she lets it wait.', 'one02:4'],
 [26,'THE UMBRELLA','The first megaphone battery turns up in a drawer labeled minor acts of god. The second is still at large.','The university charges admission to the crater. War collects a royalty in loose change.', 'g7:2'],
 [35,'AT THE THRESHOLD','Sophie makes it all the way home before she notices that nobody has asked her to smile.','On a difficult afternoon Madison opens her hands again. The pressure of the other girl’s fingers has finally faded.', 'g8:15'],
 [40,'THE TICKET','Ben does talk through the trailers. Sophie talks through the credits. Both claim the other one started it.','The stranger keeps the stub. Years later she will remember the woman who handed her an evening she had not expected.', 'g13:15'],
 [43,'THE NEXT MESSAGE','Kelly finds a pool with a pay phone outside. She checks the depth of the water before dialing.','The custodian keeps sitting there. When the little girl finally gets to the end of the sentence he answers. Hello.', 'g12:13']
]
rows.splice(rows.length-2,0,...postscripts.map(post=>({i:10,post,frame:post[4]})))
const house=installHouse()
const election=installBallot()
const gala=installEncore()
const siren=installEncore(true)
const casino=installBell()
const studio=installBell('air')
const tribunal=installBell('court')
const mainArc=installMainArc()
const archive=installBell('claim')
const wedding=installBell('vows')
const resort=installBell('suite')
function get(p){let r=rows[p];if(r.escortLine!=null){const [w,a,b]=escorts[escort()];return {...r,w:r.escortLine?"THE GETAWAY":"THE WEDDING PARTY",t:r.escortLine?b:a}}if(r.suiteEnd)return {...r,t:suiteEnding()};if(r.vowEnd)return {...r,t:vowEnding()};if(r.claimEnd)return {...r,t:claimEnding()};if(r.reveal)return {...r,t:sideEnding()};if(r.verdict)return {...r,t:verdict()};if(r.offAir)return {...r,t:airEnding()};if(r.lastCall)return {...r,t:lastCall()};if(r.ripple!=null||r.dry)return {...r,t:tideText(r)};if(r.bit!=null||r.curtain)return {...r,t:curtainCall(r)};if(r.recall!=null||r.winner||r.end!=null)return {...r,t:ballotText(r)};if(r.ledger!=null)return {...r,t:settlement(r.ledger)};if(r.post){let [n,w,x,y,frame]=r.post;return {...r,w,t:s.d[core+n]===0?x:s.d[core+n]===1?y:'No entry was made in this file.',frame}}if(r.e!=null){let [w,t,img]=ending()[r.e];return {...r,w,t,img}}
if(r.echo&&s.d[r.echo[0]]!=null)return {...r,t:r.echo[1+s.d[r.echo[0]]]+' '+r.t};if(r.result)return {...r,t:files[r.j].at(s.d[r.j]?-1:-3)}
return r}
function bg(n){
 if(n===last)return;last=n
 let [name,idx]=n.split(':'),z=name.startsWith('g')?4:3,k=+idx
 let a=$('art'),w=Math.max(a.clientWidth,a.clientHeight*16/9)*1.046,h=w*9/16
 a.innerHTML='<img alt="" src="art/'+name+'.webp" style="width:'+w*z+'px;height:'+h*z+'px;left:'+((a.clientWidth-w)/2-w*(k%z))+'px;top:'+((a.clientHeight-h)/2-h*Math.floor(k/z))+'px">'
 $('rain').hidden=!['pr02','pr03','pr04','g6','g7','g8','one02','one03'].includes(name)
}
function frame(r){return r.frame||side[r.j]||fallback[r.img]}
window.onresize=()=>{last=-1;if(!$('game').hidden)bg(frame(get(s.p)))}
function stop(){clearTimeout(timer);auto=false;$('autoBtn').textContent='Auto'}
function show(){
 $('modal').close();$('home').hidden=true;$('game').hidden=false
 let r=get(s.p);bg(frame(r));sound(r)
 $('chapter').textContent=acts[r.i][0].split(' /')[0]+(r.j!=null&&r.j<core?'  •  SWITCHBOARD':'')
 $('who').textContent=r.w==='◆'?'◆  '+acts[r.i][0].split('/ ')[1]:r.w||'✦'
 if(r.suite!=null)$('chapter').textContent='HONEYMOON  •  '+(r.suite+1)+' / 12'
 if(r.vows!=null)$('chapter').textContent='BLACK TIE  •  '+(r.vows+1)+' / 10'
 if(r.claim!=null)$('chapter').textContent='CLAIM CHECK  •  '+(r.claim+1)+' / 8'
 if(r.duet!=null)$('chapter').textContent='SIDE B  •  '+duet[r.duet][2]
 if(r.court!=null)$('chapter').textContent='SIRENIX '+jury().join(' · ' )+' UNI'
 if(r.air!=null)$('chapter').textContent='DEAD AIR  •  '+(r.air+1)+' / 8'
 if(r.bell!=null)$('chapter').textContent='LAST ORDERS  •  '+(r.bell+1)+' / 8'
 if(r.tide!=null)$('chapter').textContent='SIRENIX  •  '+(r.tide+1)+' / 8'
 if(r.gala!=null)$('chapter').textContent='BEST IN SHOW  •  '+(r.gala+1)+' / 6'
 if(r.poll!=null)$('chapter').textContent='THE DIRTY BALLOT  •  '+(r.poll+1)+' / 12'
 if(r.house)$('chapter').textContent=balance().label
 $('line').textContent=r.t;$('line').scrollTop=0
 $('choices').innerHTML=r.choice?[0,1].map(x=>btn(files[r.j].at(x?-2:-4),'choose('+x+')')).join(''):''
 $('meter').style.width=100*(s.p+1)/rows.length+'%'
 save(0);clearTimeout(timer)
 if(r.choice)stop()
 if(auto)timer=setTimeout(next,Math.max(1800+r.t.length*48,voiceTime+450))
}
function toggle(){if(auto)return stop();auto=true;$('autoBtn').textContent='Pause';show()}
function choose(x){s.d[get(s.p).j]=x;s.p=jumpStory(1);show()}
function next(){if(get(s.p).choice)return;if(s.only===6&&get(s.p).verdict)return pop('Contempt',btn('Try another case','courtMenu()')+btn('Continue full pilot','go('+(s.p+1)+')')+btn('Return to title','homePage()'));if(s.only===5&&get(s.p).offAir)return pop('Dead Air',btn('Continue to Contempt','go(branches[tribunal.base],6)','primary')+btn('Try another caller','radioMenu()')+btn('Continue full pilot','go('+(s.p+1)+')')+btn('Return to title','homePage()'));if(s.only===4&&get(s.p).lastCall)return pop('Last Orders',btn('Continue to Dead Air','go(branches[studio.base],5)','primary')+btn('Play again','casinoMenu()')+btn('Continue full pilot','go('+(s.p+1)+')')+btn('Return to title','homePage()'));if(s.only===3&&get(s.p).dry)return pop('Sirenix',btn('Play again','sirenMenu()')+btn('Continue full pilot','go('+(s.p+1)+')')+btn('Return to title','homePage()'));if(s.only===2&&get(s.p).curtain)return pop('Best in Show',btn('Play again','galaMenu()')+btn('Continue full pilot','go('+(s.p+1)+')')+btn('Return to title','homePage()'));if(s.only===true&&get(s.p).end===2)return pop('The Dirty Ballot',btn('Replay election','ballotMenu()')+btn('Continue full pilot','go('+(s.p+1)+')')+btn('Return to title','homePage()'));if(s.p===archive.old.length-1)return pop('End of pilot',btn('Continue to Claim Check','go(branches[archive.base],8)','primary')+btn('Return to title','homePage()'));if(s.p===rows.length-1)return pop('End of Honeymoon Suite',btn('Try another opening','suiteMenu()')+btn('Revisit choices','route()')+btn('Return to title','homePage()'));if(get(s.p).vowEnd)return pop('Black Tie · Curtain call',btn('Continue to Honeymoon Suite','go(branches[resort.base],10)','primary')+btn('Play another opening','vowsMenu()')+btn('Revisit choices','route()')+btn('Return to title','homePage()'));if(get(s.p).claimEnd)return pop('End of Claim Check',btn('Continue to Black Tie','go(branches[wedding.base],9)','primary')+btn('Try another reveal','claimMenu()')+btn('Revisit choices','route()')+btn('Return to title','homePage()'));s.p=jumpStory(1);show()}
function go(p,only=false){stop();s.only=only;s.p=p;points.forEach((a,j)=>{if(a>=p)delete s.d[j]});show()}
function back(){go(jumpStory(-1),s.only)}
function pop(t,h){stop();silence();$('modal').innerHTML='<button style="float:right;width:auto" onclick="$(\'modal\').close()">✕</button><h3>'+t+'</h3>'+h;$('modal').showModal();$('modal').scrollTop=0}
function route(){pop('Decision archive','<p>Replaying a decision resets later choices.</p>'+[...branches.keys()].sort((a,b)=>branches[a]-branches[b]).map(j=>{let f=files[j];return btn((s.d[j]==null?'◇ ':'◆ ')+f[0]+(s.d[j]!=null?'<br><small>'+f.at(s.d[j]?-2:-4)+'</small>':''),'go('+branches[j]+','+(s.only===7&&!offPilot(rows[branches[j]])?7:false)+')')}).join(''))}
function musicals(){pop('Musicals',btn('Contempt','courtMenu()')+btn('Dead Air','radioMenu()')+btn('Last Orders','casinoMenu()')+btn('Sirenix','sirenMenu()')+btn('Best in Show','galaMenu()')+btn('The Dirty Ballot','ballotMenu()'))}
function chapters(){pop('Episode 01',btn('After Black Tie · Honeymoon Suite','suiteMenu()')+btn('After Claim Check · Black Tie','vowsMenu()')+btn('After the pilot · Claim Check','claimMenu()')+btn('Main story · Side B','pilotMenu()')+btn('Contempt · Play separately','courtMenu()')+btn('Dead Air · Play separately','radioMenu()')+btn('Last Orders · Play separately','casinoMenu()')+btn('Sirenix · Play separately','sirenMenu()')+btn('Best in Show · Play separately','galaMenu()')+btn('The Dirty Ballot · Play separately','ballotMenu()')+btn('House Rules · 12 bets','houseMenu()')+acts.map(([t],i)=>btn(t,'go('+starts[i]+','+(s.only===7?7:false)+')')).join('')+btn('Switchboard • All branches','route()'))}
function historyBox(){
 const lines=[]
 for(let p=s.p;p>=0&&lines.length<50;p--){
  const r=get(p)
  if(wrongBranch(r)||s.only===10&&r.suite==null||s.only===9&&r.vows==null||s.only===8&&r.claim==null||s.only===7&&offPilot(r)||s.only===6&&r.court==null||s.only===5&&r.air==null||s.only===4&&r.bell==null||s.only===3&&r.tide==null||s.only===2&&r.gala==null||s.only===true&&r.poll==null||r.post&&s.d[core+r.post[0]]==null)continue
  lines.push(btn('<small>'+esc(r.w)+'</small><br>'+esc(r.t),'go('+p+',s.only)'))
 }
 pop('Recent dialogue',lines.join(''))
}
function loadSlot(n){s=read(n);show()}
function exportProgress(){
 const blob=new Blob([JSON.stringify({edition:'switchboard-9',only:s.only,p:s.p,d:s.d})],{type:'application/json'})
 const link=document.createElement('a')
 link.href=URL.createObjectURL(blob)
 link.download='Blackwood-'+s.p+'.json'
 link.click()
 setTimeout(()=>URL.revokeObjectURL(link.href),5000)
}
async function importProgress(file){
 if(!file)return
 try{
  if(file.size>32000)throw Error()
  let {edition,p,d,only}=JSON.parse(await file.text())
  if(edition==='switchboard-1')p=rows.indexOf(house.old[p]);if(edition==='switchboard-2')p=rows.indexOf(election.old[p]);if(edition==='switchboard-3')p=rows.indexOf(gala.old[p]);if(edition==='switchboard-4')p=rows.indexOf(siren.old[p]);if(edition==='switchboard-5')p=rows.indexOf(casino.old[p]);if(edition==='switchboard-6')p=rows.indexOf(studio.old[p]);if(edition==='switchboard-7')p=rows.indexOf(tribunal.old[p]);if(edition==='switchboard-8')p=rows.indexOf(mainArc.old[p]);if(!['switchboard-1','switchboard-2','switchboard-3','switchboard-4','switchboard-5','switchboard-6','switchboard-7','switchboard-8','switchboard-9'].includes(edition)||!Number.isInteger(p)||!rows[p]||!d||Array.isArray(d)||typeof d!=='object')throw Error()
  for(const [k,v] of Object.entries(d)){
   if(!/^(0|[1-9][0-9]{0,2})$/.test(k)||+k>=files.length||points[k]>=p||![0,1].includes(v))throw Error()
  }
  if(wrongBranch(rows[p],d)||rows[p].result&&d[rows[p].j]==null)throw Error()
  if(read(0)&&!confirm('Replace your autosave with this file? Manual saves will stay intact.'))return
  s={p,d,only:only===10&&rows[p].suite!=null?10:only===9&&rows[p].vows!=null?9:only===8&&rows[p].claim!=null?8:only===7&&!offPilot(rows[p])?7:only===6&&rows[p].court!=null?6:only===5&&rows[p].air!=null?5:only===4&&rows[p].bell!=null?4:only===3&&rows[p].tide!=null?3:only===2&&rows[p].gala!=null?2:only===true&&rows[p].poll!=null};show()
 }catch{$('fileError').textContent='Choose a Blackwood save exported from this edition.'}
}
function slots(){pop('Local saves',($('game').hidden?'':btn('Download current progress','exportProgress()'))+'<label style="display:block;padding:14px 18px;cursor:pointer">Import save file<input type=file accept=".json" hidden onchange="importProgress(this.files[0]);this.value=null"></label><small id=fileError role=alert></small>'+[1,2,3,4].map(n=>{let q=read(n);return '<p>Slot 0'+n+'</p>'+(q?btn('Load · '+acts[get(q.p).i][0]+' · '+q.p,'loadSlot('+n+')'):'')+($('game').hidden?'':btn(q?'Overwrite':'Save here','save('+n+');slots()'))}).join(''))}
function homePage(){stop();silence();music.pause();$('modal').close();$('home').hidden=false;$('game').hidden=true;last=-1
$('menu').innerHTML=(read(0)?btn('Continue <b>→</b>','loadSlot(0)','primary'):'')+btn('Full episode <b>✦</b>','warn()',read(0)?'':'primary')+btn('Main story · Side B','pilotMenu()')+btn('Honeymoon Suite · New','suiteMenu()')+btn('Black Tie · Lux & Velvette','vowsMenu()')+btn('Claim Check · After the pilot','claimMenu()')+btn('More musicals ♫','musicals()')+btn('Chapter select','chapters()')+btn('Art gallery','gallery()')+btn('Load save','slots()')}
function warn(){pop('Before you play','<p>Adult language, graphic violence, coercion, self-harm, suicide and bereavement.</p><p>Tap the story or press Space to advance. 138 pilot decisions shape individual scenes and the Switchboard epilogue. Includes music and selected voiced lines. Progress saves on this device.</p>'+btn('Start · Replace autosave','go(0)','primary'))}
document.onkeydown=e=>{if($('modal').open||$('game').hidden)return;if([' ','ArrowRight'].includes(e.key)){e.preventDefault();next()}if(e.key==='ArrowLeft')back();if(e.key==='Escape')chapters()}
const music=new Audio(),speech=new Audio()
music.loop=true
let tune='',voiceTime=0,cut,level=read('level')||{music:35,speech:95,fx:1}
function silence(){speech.pause();clearTimeout(cut);speech.onplaying=null;music.volume=level.music/100}
function sound(r){effects();
 silence();voiceTime=0
 let song=r.song|| (r.j!=null&&r.j<core?'office':r.e!=null?'home':r.i===0&&r.img===6?'office':score[r.i])
 if(r.reveal||r.i===10&&+r.key?.split('.')[1]>=420){music.pause()}
 else{
 if(song!==tune){music.src='music/'+song+'.mp3';tune=song}
 if(music.paused&&level.music)music.play().catch(()=>{})
 }
 let cue=cues[r.key]
 if(!cue||!level.speech)return
 let [file,from,to]=cue
 voiceTime=(to-from)*1000
 if(!speech.src.endsWith('/'+file+'.mp3'))speech.src='speech/'+file+'.mp3'
 speech.currentTime=from;speech.volume=level.speech/100
 speech.onplaying=()=>{music.volume=level.music/185;clearTimeout(cut);cut=setTimeout(silence,Math.max(0,(to-speech.currentTime)*1000))}
 speech.play().catch(()=>{})
}
function settings(){if(!$('game').hidden)effects();document.body.classList.toggle('still',!level.fx);music.volume=level.music/100;try{localStorage.setItem('bw3level',JSON.stringify(level))}catch{}}
function mix(){pop('Sound & motion',['music','speech'].map(k=>'<p>'+ (k==='music'?'Original score':'Recorded dialogue')+'<input type=range min=0 max=100 value="'+level[k]+'" oninput="level.'+k+'=+this.value;settings()"></p>').join('')+'<p><label><input type=checkbox '+(level.fx?'checked':'')+' onchange="level.fx=this.checked;settings()"> Animated effects</label></p>'+btn('Replay current line','show()')+btn('Browse illustrations','gallery()'))}
const albums=['cast','pr01','pr02','pr03','pr04','one01','one02','one03','two01','two02','g12','three01','g3','g4','g5','g6','g7','g8','g9','g10','g11','g13','g14','g15','ballot','encore','tide','bell','air','court','sideb','claim','vows','suite','mirror']
const names=['The company','Seven seconds','The slide','The week','Keep my half','The right ones','First photo','Eleven seconds','Orientation','Mortality Services','South gate','Table for two','Study break','Friendship Festival','The things we keep','The scrapbook','Four uninvited guests','The following minute','The following day','Leave a message','Switchboard','Personal effects','Expressions','Blackwood after hours','The Dirty Ballot','Best in Show','Sirenix','Last Orders','Dead Air','Contempt','Side B','Claim Check','Black Tie','Honeymoon Suite','The mirror vault']
function gallery(i=0){i=(i+albums.length)%albums.length;let name=albums[i],z=name.startsWith('g')?4:3
 pop('Illustrations　'+(i+1)+' / '+albums.length,'<div class="spread"><button onclick="gallery('+(i-1)+')">‹</button><strong>'+names[i]+'</strong><button onclick="gallery('+(i+1)+')">›</button></div><div class="tiles" style="--z:'+z+'">'+Array.from({length:z*z},(_,k)=>'<button aria-label="Illustration '+(k+1)+'" onclick="detail('+i+','+k+')" style="background-image:url(art/'+name+'.webp);background-position:'+100*(k%z)/(z-1)+'% '+100*Math.floor(k/z)/(z-1)+'%"></button>').join('')+'</div>'+btn('Close gallery','modal.close()'))}
function detail(i,k){let a=albums[i],z=a.startsWith('g')?4:3,p=rows.findIndex(r=>!wrongBranch(r)&&frame(r)===a+':'+k)
 pop(names[i],'<div class="detail" style="background-image:url(art/'+a+'.webp);background-size:'+100*z+'%;background-position:'+100*(k%z)/(z-1)+'% '+100*Math.floor(k/z)/(z-1)+'%"></div>'+btn('Back to grid','gallery('+i+')')+(p>=0?btn('Start from this scene','go('+p+')'):''))}
settings()
const spell=document.createElement('canvas')
spell.style.cssText='position:absolute;inset:0;pointer-events:none;width:100%;height:100%'
$('game').insertBefore(spell,$('meter'))
let fx=spell.getContext('2d'),frameId
function playFX(ms){
 if($('game').hidden||!level.fx||document.hidden||matchMedia('(prefers-reduced-motion: reduce)').matches){frameId=null;return}
 let r=get(s.p),w=spell.clientWidth,h=$('art').clientHeight,t=ms*.001
 if(spell.width!==w||spell.height!==spell.clientHeight){spell.width=w;spell.height=spell.clientHeight}
 fx.clearRect(0,0,w,spell.height)
 let magic=r.i>=2&&r.i<=8&&!r.j&&/MADISON|YUKI|LUX|CROWD|VELVETTE/.test(r.w),color=/LUX/.test(r.w)?'255,201,110':magic?'255,89,219':'255,221,186'
 if((r.claim!=null||r.court!=null||r.air!=null||r.bell!=null||r.tide!=null||r.poll!=null||r.gala!=null)&&/TOMBSTONE|KELLY|PIPER|MILES|PEACH|LIONEL|VAL|KIT CHANCE|JUNE|NIX|FLOSS|CASH|VERA|DOT|PERRY|BASIL/.test(r.w)){
 fx.save();fx.translate(w*.5,h*.42);fx.rotate(t*.65)
 fx.strokeStyle=/VERA|DOT/.test(r.w)?'#ffcf6a80':'#72ffc785'
 for(let k=0;k<3;k++){
 fx.rotate(2*Math.PI/3);fx.beginPath()
 for(let j=0;j<190;j++){let a=j/15,R=h*(.07+.0016*j);fx.lineTo(R*Math.cos(a),R*Math.sin(a))}
 fx.stroke()}
 fx.restore()
 }
 if((r.vows!=null||r.suite!=null) && /LUX|VELVETTE|ARMOURY|GUESTS/.test(r.w)){
 const gold=/LUX|GUESTS/.test(r.w)
 fx.save()
 fx.globalCompositeOperation='lighter'
 fx.shadowBlur=8
 fx.shadowColor=gold?'#ffd259':'#ff092b'
 for(let k=0;k<22;k++){
  const v=(k*.618+t*(gold?.085:.36))%1,x=w*((k*.419)%1),y=h*(1-v)
  fx.strokeStyle='rgba('+(gold?'255,211,93':'255,54,60')+','+(.65*Math.sin(Math.PI*v))+')'
  fx.beginPath()
  if(gold)fx.arc(x+Math.sin(t+k)*17,y,2+k%5,0,Math.PI*2)
  else{fx.moveTo(x+v*100,y);fx.lineTo(x+v*100-6,y+20)}
  fx.stroke()
 }
 fx.restore()
 }
 if(r.suite!=null&&[5,7,10].includes(r.suite)){
 fx.save();fx.globalCompositeOperation='lighter'
 for(let j=0;j<12;j++){
  let x=(j+.5)*w/12,y=h*(.19+.09*Math.sin(t+j))
  fx.beginPath();fx.moveTo(x,0);fx.bezierCurveTo(x+28,y,x-42,y*1.6,x+20*Math.cos(t+j),y*2)
  fx.strokeStyle=j%2?'#ff274c70':'#ffc45685';fx.stroke()
 }
 fx.restore()
 }
 if(magic)for(let b=0;b<3;b++){
 fx.beginPath()
 for(let x=0;x<w;x+=4){
 let y=h*(.65+.115*Math.sin(x/w*7+t*.9+b*.4)+.06*Math.sin(t*.5+x/w*5))
 fx.lineTo(x,y)}
 fx.strokeStyle='rgba('+color+',.46)';fx.shadowBlur=10;fx.shadowColor='rgb('+color+')';fx.lineWidth=1;fx.stroke()
 }
 fx.shadowBlur=0
 for(let i=1;i<=55;i++){
 let x=w*((i*.618+Math.sin(t*.3+i)*.023)%1),y=h*(1-((i*7.15+t*(.022+.009*(i%4)))%1))
 fx.fillStyle='rgba('+color+','+(.38+.34*Math.sin(t*2+i))+')'
 fx.beginPath();fx.arc(x,y,i%4*.52+.35,0,Math.PI*2);fx.fill()
 }
 if(r.key==='0.1'||r.key==='0.0'){
 let g=fx.createRadialGradient(w*.53,h*.76,0,w*.53,h*.76,42)
 g.addColorStop(0,'rgba(255,60,70,'+(.43+.4*Math.sin(t*6))+')');g.addColorStop(1,'transparent');fx.fillStyle=g;fx.fillRect(0,0,w,h)
 }
 frameId=requestAnimationFrame(playFX)
}
function effects(){if(!frameId)frameId=requestAnimationFrame(playFX);if(!level.fx)fx.clearRect(0,0,spell.width,spell.height)}
document.addEventListener('visibilitychange',()=>{if(document.hidden){silence();music.pause();stop()}else if(!$('game').hidden){effects();if(level.music)music.play().catch(()=>{})}})

for(let i=0;i<38;i++)$('home').insertAdjacentHTML('beforeend','<i style="left:'+Math.random()*100+'%;animation-delay:-'+Math.random()*8+'s"></i>')
homePage()
