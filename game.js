const QUESTIONS = [
 {q:"Which planet is famous for its prominent rings?",a:["Mars","Saturn","Venus","Mercury"],c:1,e:"Saturn is famous for its spectacular ring system."},
 {q:"What comes next: 2, 6, 12, 20, 30, ___?",a:["36","40","42","44"],c:2,e:"The gaps grow by 2: +4, +6, +8, +10, then +12."},
 {q:"Which animal has three hearts?",a:["Shark","Octopus","Dolphin","Penguin"],c:1,e:"An octopus has three hearts."},
 {q:"What is the smallest prime number?",a:["0","1","2","3"],c:2,e:"Two is the smallest prime number."},
 {q:"If you pass the person in second place, what place are you in?",a:["First","Second","Third","Fourth"],c:1,e:"You take the place of the person you passed: second."},
 {q:"Which number does not belong: 16, 25, 36, 48, 49?",a:["16","36","48","49"],c:2,e:"16, 25, 36 and 49 are perfect squares."},
 {q:"How many sides does a dodecagon have?",a:["10","11","12","14"],c:2,e:"A dodecagon has 12 sides."},
 {q:"Which is the fastest land animal?",a:["Lion","Cheetah","Horse","Leopard"],c:1,e:"The cheetah is the fastest land animal."},
 {q:"What is 15% of 200?",a:["20","25","30","35"],c:2,e:"15% of 200 is 30."},
 {q:"A clock shows 3:15. What is the smaller angle between its hands?",a:["0°","7.5°","15°","22.5°"],c:1,e:"The minute hand is at 90° and the hour hand at 97.5°."},
 {q:"Which ocean is the largest?",a:["Atlantic","Indian","Arctic","Pacific"],c:3,e:"The Pacific Ocean is the largest."},
 {q:"How many bits are in one byte?",a:["4","8","16","32"],c:1,e:"One byte contains 8 bits."},
 {q:"What is the square root of 144?",a:["10","11","12","14"],c:2,e:"12 × 12 = 144."},
 {q:"Which gas do plants absorb from the atmosphere?",a:["Oxygen","Nitrogen","Carbon dioxide","Hydrogen"],c:2,e:"Plants use carbon dioxide during photosynthesis."},
 {q:"Which shape has exactly three sides?",a:["Square","Triangle","Pentagon","Hexagon"],c:1,e:"A triangle has three sides."}
];

const $ = id => document.getElementById(id);
let players=[], scores=[0,0], round=0, turn=0, order=[], challengeTarget=null, challengeName="";
const setup=$("setup"), game=$("game"), results=$("results");

function shuffle(items){const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function show(el){el.classList.remove("hidden");}
function hide(el){el.classList.add("hidden");}
function cleanName(value,fallback){return value.trim().slice(0,24)||fallback;}
function readChallenge(){
 const p=new URLSearchParams(location.search);
 const target=Number(p.get("target"));
 if(Number.isFinite(target)&&target>=0&&target<=1500){challengeTarget=target;challengeName=(p.get("from")||"A friend").slice(0,24);$("challengeNote").textContent=`Challenge from ${challengeName}: try to beat ${challengeTarget} points!`;show($("challengeNote"));}
}
$("mode").addEventListener("change",()=> $("secondNameWrap").classList.toggle("hidden",$("mode").value!=="local"));
$("startBtn").addEventListener("click",()=>{
 const first=cleanName($("playerName").value,"Player 1");
 const local=$("mode").value==="local";
 players=local?[first,cleanName($("secondName").value,"Player 2")]:[first];
 scores=[0,0];round=0;turn=0;order=shuffle(QUESTIONS).slice(0,10);
 hide(setup);show(game);renderQuestion();
});
function renderQuestion(){
 const q=order[round];
 $("scoreName1").textContent=players[0];$("score1").textContent=scores[0];
 $("scoreCard2").classList.toggle("hidden",players.length===1);
 if(players.length>1){$("scoreName2").textContent=players[1];$("score2").textContent=scores[1];}
 $("scoreCard1").classList.toggle("active",turn===0);
 $("scoreCard2").classList.toggle("active",turn===1);
 $("roundLabel").textContent=`QUESTION ${round+1} / 10`;
 $("turnLabel").textContent=players.length===1?`${players[0]}'s turn`:`${players[turn]}'s turn`;
 $("progressBar").style.width=`${(round+1)*10}%`;
 $("questionText").textContent=q.q;
 $("feedback").className="feedback hidden";$("nextBtn").classList.add("hidden");
 const answers=$("answers");answers.innerHTML="";
 q.a.forEach((answer,i)=>{
  const b=document.createElement("button");b.className="answer";
  const letter=document.createElement("span");letter.className="letter";letter.textContent=String.fromCharCode(65+i);
  const label=document.createElement("span");label.textContent=answer;
  b.append(letter,label);b.addEventListener("click",()=>choose(i));answers.append(b);
 });
}
function choose(index){
 const q=order[round],correct=index===q.c;
 if(correct)scores[turn]+=100;
 [...$("answers").children].forEach((b,i)=>{b.disabled=true;if(i===q.c)b.classList.add("correct");else if(i===index)b.classList.add("wrong");});
 $("score1").textContent=scores[0];if(players.length>1)$("score2").textContent=scores[1];
 const fb=$("feedback");fb.textContent=(correct?"✓ Correct! ":"✗ Not quite. ")+q.e;fb.className=`feedback ${correct?"good":"bad"}`;show(fb);
 show($("nextBtn"));
}
$("nextBtn").addEventListener("click",()=>{
 if(round===9){finish();return;}
 round++;if(players.length>1)turn=1-turn;renderQuestion();
});
function finish(){
 hide(game);show(results);
 let winner;
 if(players.length===1)winner=players[0];
 else winner=scores[0]===scores[1]?"It's a tie!":scores[0]>scores[1]?`${players[0]} wins!`:`${players[1]} wins!`;
 $("winnerText").textContent=players.length===1?"Challenge complete!":winner;
 $("resultSummary").textContent=players.length===1?`${players[0]}, you scored ${scores[0]} out of 1,000 points.`:"The battle is over. Here's the final score:";
 const box=$("finalScores");box.innerHTML="";
 players.forEach((p,i)=>{const row=document.createElement("div");row.className="final-score";const n=document.createElement("span");n.textContent=p;const s=document.createElement("strong");s.textContent=`${scores[i]} pts`;row.append(n,s);box.append(row);});
 if(challengeTarget!==null&&players.length===1){$("challengeResult").textContent=scores[0]>challengeTarget?`You beat ${challengeName}'s challenge by ${scores[0]-challengeTarget} points! 🎉`:scores[0]===challengeTarget?`You matched ${challengeName}'s score!`: `${challengeName} is ahead by ${challengeTarget-scores[0]} points. Try again!`;show($("challengeResult"));}
 else hide($("challengeResult"));
}
$("shareBtn").addEventListener("click",async()=>{
 const name=players[0],score=scores[0];
 const url=new URL(location.href);url.search="";url.searchParams.set("target",String(score));url.searchParams.set("from",name);
 const text=`🧠 I scored ${score}/1,000 in Brain Battle! Think you can beat me? Play my challenge: ${url.toString()}`;
 try{if(navigator.share){await navigator.share({title:"Brain Battle challenge",text,url:url.toString()});}else if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(text);alert("Challenge text copied. Paste it into LinkedIn, WhatsApp or Facebook!");}else{prompt("Copy your challenge:",text);}}catch(e){if(e.name!=="AbortError")alert("You can copy the challenge link from the address bar and share it.");}
});
$("againBtn").addEventListener("click",()=>{hide(results);show(setup);});
$("quitBtn").addEventListener("click",()=>{hide(game);show(setup);});
readChallenge();
