const QUESTIONS = [
// ===== GENERAL KNOWLEDGE (13) =====
// Easy
{q:"How many days are there in a leap year?",a:["364","365","366","367"],c:2,e:"A leap year adds February 29, giving 366 days."},
{q:"What color do you get by mixing blue and yellow paint?",a:["Green","Purple","Orange","Brown"],c:0,e:"Blue and yellow paint mix to make green."},
{q:"Which animal is known as the 'King of the Jungle'?",a:["Tiger","Elephant","Gorilla","Lion"],c:3,e:"The lion is traditionally called the King of the Jungle."},
{q:"How many sides does a hexagon have?",a:["Five","Six","Seven","Eight"],c:1,e:"The prefix 'hex' means six."},
{q:"Which is the largest mammal in the world?",a:["African elephant","Giraffe","Blue whale","Hippopotamus"],c:2,e:"The blue whale is the largest mammal and can exceed 25 meters in length."},
// Medium
{q:"What is the official currency of Japan?",a:["Won","Yen","Yuan","Ringgit"],c:1,e:"Japan's currency is the yen."},
{q:"How many keys does a standard modern piano have?",a:["76","82","92","88"],c:3,e:"A standard piano has 88 keys: 52 white and 36 black."},
{q:"What is a group of crows called?",a:["A murder","A pride","A pod","A gaggle"],c:0,e:"A group of crows is known as a murder."},
{q:"Which language has the most native speakers?",a:["English","Hindi","Mandarin Chinese","Arabic"],c:2,e:"Mandarin Chinese has more native speakers than any other language."},
{q:"What does a sommelier specialize in?",a:["Cheese","Wine","Bread","Chocolate"],c:1,e:"A sommelier is a trained wine professional."},
// Hard
{q:"What is the fear of the number 13 called?",a:["Arachnophobia","Ailurophobia","Nyctophobia","Triskaidekaphobia"],c:3,e:"Triskaidekaphobia is the fear of the number 13."},
{q:"Which letter does not appear in any U.S. state name?",a:["Q","J","Z","X"],c:0,e:"No U.S. state name contains the letter Q."},
{q:"What is the national animal of Scotland?",a:["Red deer","Golden eagle","Unicorn","Highland cow"],c:2,e:"The unicorn is Scotland's national animal."},

// ===== SCIENCE (13) =====
// Easy
{q:"What is the chemical formula for water?",a:["CO2","H2O","O2","NaCl"],c:1,e:"Water has two hydrogen atoms and one oxygen atom."},
{q:"Which planet is known as the Red Planet?",a:["Mars","Venus","Jupiter","Mercury"],c:0,e:"Iron oxide on its surface gives Mars a reddish color."},
{q:"Which gas do plants absorb during photosynthesis?",a:["Oxygen","Nitrogen","Helium","Carbon dioxide"],c:3,e:"Plants use carbon dioxide, water and light to make glucose."},
{q:"What force pulls objects toward the Earth?",a:["Friction","Magnetism","Gravity","Tension"],c:2,e:"Gravity attracts objects with mass toward one another."},
{q:"Which organ pumps blood through the human body?",a:["Lungs","Heart","Liver","Kidney"],c:1,e:"The heart pumps blood through the circulatory system."},
// Medium
{q:"What is the chemical symbol for gold?",a:["Ag","Gd","Go","Au"],c:3,e:"Au comes from 'aurum', the Latin word for gold."},
{q:"Which part of a cell is often called its powerhouse?",a:["Mitochondrion","Nucleus","Ribosome","Golgi apparatus"],c:0,e:"Mitochondria produce most of the cell's ATP."},
{q:"What is the most abundant gas in Earth's atmosphere?",a:["Oxygen","Carbon dioxide","Nitrogen","Argon"],c:2,e:"Nitrogen makes up about 78% of the atmosphere."},
{q:"How many bones are in a typical adult human body?",a:["186","206","226","246"],c:1,e:"Adults typically have 206 bones."},
{q:"What is the pH of pure water at 25°C?",a:["5","6","8","7"],c:3,e:"A pH of 7 is neutral at 25°C."},
// Hard
{q:"Which subatomic particle has no electric charge?",a:["Neutron","Proton","Electron","Positron"],c:0,e:"Neutrons are electrically neutral."},
{q:"What is the hardest known naturally occurring mineral on the Mohs scale?",a:["Corundum","Topaz","Diamond","Quartz"],c:2,e:"Diamond ranks 10, the top of the Mohs scale."},
{q:"Which scientist formulated the uncertainty principle?",a:["Niels Bohr","Werner Heisenberg","Erwin Schrödinger","Max Planck"],c:1,e:"Werner Heisenberg introduced the uncertainty principle in 1927."},

// ===== TECHNOLOGY (13) =====
// Easy
{q:"What does 'CPU' stand for?",a:["Central Processing Unit","Computer Personal Unit","Central Program Utility","Core Power Unit"],c:0,e:"The CPU is the Central Processing Unit."},
{q:"Which company makes the iPhone?",a:["Samsung","Google","Apple","Nokia"],c:2,e:"Apple introduced the iPhone in 2007."},
{q:"What does 'WWW' stand for?",a:["World Wide Web","World Web Window","Wide World Web","Web World Wide"],c:0,e:"WWW stands for World Wide Web."},
{q:"Which device is used to type text into a computer?",a:["Monitor","Speaker","Printer","Keyboard"],c:3,e:"A keyboard is an input device for typing."},
{q:"What does 'USB' stand for?",a:["United System Board","Universal Serial Bus","Universal System Backup","Unified Serial Base"],c:1,e:"USB means Universal Serial Bus."},
// Medium
{q:"Who co-founded Microsoft with Paul Allen?",a:["Steve Jobs","Larry Page","Bill Gates","Michael Dell"],c:2,e:"Bill Gates and Paul Allen founded Microsoft in 1975."},
{q:"What does 'HTML' stand for?",a:["HyperText Markup Language","High Tech Modern Language","HyperTransfer Machine Language","Home Tool Markup Language"],c:0,e:"HTML is the standard markup language for web pages."},
{q:"How many bits are in one byte?",a:["4","16","32","8"],c:3,e:"One byte consists of 8 bits."},
{q:"Which type of memory loses its data when the power is off?",a:["ROM","RAM","SSD","Flash drive"],c:1,e:"RAM is volatile memory."},
{q:"Which protocol secures communication between a browser and a website?",a:["FTP","SMTP","HTTPS","Telnet"],c:2,e:"HTTPS encrypts web traffic using TLS."},
// Hard
{q:"Who is credited with inventing the World Wide Web?",a:["Vint Cerf","Tim Berners-Lee","Alan Turing","Linus Torvalds"],c:1,e:"Tim Berners-Lee proposed the Web at CERN in 1989."},
{q:"What is the binary representation of the decimal number 10?",a:["1001","1100","0110","1010"],c:3,e:"1010 in binary equals 8 + 2 = 10."},
{q:"Which data structure works on a Last In, First Out basis?",a:["Stack","Queue","Linked list","Tree"],c:0,e:"A stack removes the most recently added item first."},

// ===== HISTORY (13) =====
// Easy
{q:"Who was the first President of the United States?",a:["Thomas Jefferson","Abraham Lincoln","George Washington","John Adams"],c:2,e:"George Washington served from 1789 to 1797."},
{q:"Which ancient civilization built the pyramids of Giza?",a:["Romans","Egyptians","Greeks","Persians"],c:1,e:"The ancient Egyptians built them over 4,500 years ago."},
{q:"In which year did World War II end?",a:["1945","1939","1918","1950"],c:0,e:"World War II ended in 1945."},
{q:"Who was the first person to walk on the Moon?",a:["Buzz Aldrin","Yuri Gagarin","John Glenn","Neil Armstrong"],c:3,e:"Neil Armstrong stepped onto the Moon in 1969."},
{q:"Which ship sank after hitting an iceberg in 1912?",a:["Lusitania","Titanic","Bismarck","Mayflower"],c:1,e:"The Titanic sank in April 1912 on its maiden voyage."},
// Medium
{q:"In which year did the Berlin Wall fall?",a:["1985","1991","1989","1993"],c:2,e:"The Berlin Wall fell in November 1989."},
{q:"Who was the first Emperor of Rome?",a:["Augustus","Julius Caesar","Nero","Constantine"],c:0,e:"Augustus became the first Roman emperor in 27 BC."},
{q:"Which document, sealed in 1215, limited the English king's power?",a:["Bill of Rights","Domesday Book","Treaty of Paris","Magna Carta"],c:3,e:"King John agreed to Magna Carta in 1215."},
{q:"Who led India's nonviolent independence movement?",a:["Subhas Chandra Bose","Mahatma Gandhi","B. R. Ambedkar","Bhagat Singh"],c:1,e:"Gandhi championed nonviolent resistance to British rule."},
{q:"The French Revolution began in which year?",a:["1776","1804","1789","1815"],c:2,e:"The revolution began in 1789, the year the Bastille was stormed."},
// Hard
{q:"In which year did Constantinople fall to the Ottoman Empire?",a:["1453","1492","1204","1517"],c:0,e:"Sultan Mehmed II captured Constantinople in 1453."},
{q:"Which treaty ended the Thirty Years' War in 1648?",a:["Treaty of Versailles","Treaty of Utrecht","Treaty of Tordesillas","Peace of Westphalia"],c:3,e:"The Peace of Westphalia ended the war in 1648."},
{q:"Which female pharaoh ruled Egypt for about two decades in the 15th century BC?",a:["Cleopatra","Hatshepsut","Nefertiti","Nefertari"],c:1,e:"Hatshepsut ruled Egypt for about 20 years in the 15th century BC."},

// ===== GEOGRAPHY (12) =====
// Easy
{q:"What is the capital of France?",a:["London","Rome","Paris","Berlin"],c:2,e:"Paris is the capital of France."},
{q:"Which is the largest ocean on Earth?",a:["Atlantic","Pacific","Indian","Arctic"],c:1,e:"The Pacific is the largest and deepest ocean."},
{q:"How many continents are there in the common seven-continent model?",a:["Seven","Five","Six","Eight"],c:0,e:"They are Africa, Antarctica, Asia, Australia, Europe, North America and South America."},
{q:"In which country would you find the Great Barrier Reef?",a:["Brazil","South Africa","Indonesia","Australia"],c:3,e:"The reef lies off the coast of Queensland, Australia."},
// Medium
{q:"What is the capital of Canada?",a:["Toronto","Vancouver","Ottawa","Montreal"],c:2,e:"Ottawa is Canada's capital."},
{q:"Which is the smallest country in the world by area?",a:["Monaco","Vatican City","San Marino","Liechtenstein"],c:1,e:"Vatican City covers less than half a square kilometer."},
{q:"Which mountain range separates Europe from Asia in Russia?",a:["Ural Mountains","Alps","Andes","Carpathians"],c:0,e:"The Urals are a traditional boundary between Europe and Asia."},
{q:"Which river flows through Baghdad?",a:["Nile","Jordan","Euphrates","Tigris"],c:3,e:"Baghdad sits on the Tigris River."},
// Hard
{q:"What is the capital of Australia?",a:["Sydney","Canberra","Melbourne","Perth"],c:1,e:"Canberra was chosen as a compromise between Sydney and Melbourne."},
{q:"Which is the deepest lake in the world?",a:["Lake Superior","Lake Tanganyika","Lake Baikal","Lake Victoria"],c:2,e:"Lake Baikal in Siberia is over 1,600 meters deep."},
{q:"Which African country was formerly known as Abyssinia?",a:["Ethiopia","Sudan","Ghana","Zimbabwe"],c:0,e:"Abyssinia is a historical name for Ethiopia."},
{q:"Which country has the most natural lakes?",a:["Russia","United States","Finland","Canada"],c:3,e:"Canada has more lakes than any other country."},

// ===== SPORTS (12) =====
// Easy
{q:"How many players from one team are on the field in a soccer match?",a:["9","10","11","12"],c:2,e:"Each soccer team fields 11 players, including the goalkeeper."},
{q:"In which sport would you perform a slam dunk?",a:["Basketball","Volleyball","Tennis","Baseball"],c:0,e:"A slam dunk is a basketball shot."},
{q:"How many rings are on the Olympic flag?",a:["Four","Five","Six","Seven"],c:1,e:"The five interlocking rings represent the union of the continents."},
{q:"Which sport uses a shuttlecock?",a:["Squash","Table tennis","Cricket","Badminton"],c:3,e:"Badminton is played with a shuttlecock."},
// Medium
{q:"In tennis, what is the term for a score of zero?",a:["Nil","Love","Duck","Blank"],c:1,e:"Zero is called 'love' in tennis."},
{q:"How many points is a touchdown worth in American football?",a:["6","7","3","5"],c:0,e:"A touchdown is worth 6 points, before any extra attempt."},
{q:"Which country won the first FIFA World Cup in 1930?",a:["Brazil","Argentina","Uruguay","Italy"],c:2,e:"Uruguay hosted and won the 1930 tournament."},
{q:"What is the official distance of a marathon?",a:["40 km","45 km","38.5 km","42.195 km"],c:3,e:"A marathon is 42.195 km, or about 26.2 miles."},
// Hard
{q:"What is the maximum break in snooker without any foul-related free balls?",a:["155","147","167","137"],c:1,e:"A standard maximum break is 147."},
{q:"In golf, what is a score of three under par on a single hole called?",a:["Eagle","Birdie","Albatross","Bogey"],c:2,e:"Three under par is an albatross, also called a double eagle."},
{q:"Who was the first athlete to run a mile in under four minutes?",a:["Roger Bannister","Jesse Owens","Paavo Nurmi","Sebastian Coe"],c:0,e:"Roger Bannister did it in 1954."},
{q:"In which city were the first modern Olympic Games held in 1896?",a:["Paris","London","Rome","Athens"],c:3,e:"Athens hosted the 1896 Games."},

// ===== MATHEMATICS (12) =====
// Easy
{q:"Which shape has exactly three sides?",a:["Square","Triangle","Pentagon","Hexagon"],c:1,e:"A triangle has three sides."},
{q:"What is 7 × 8?",a:["54","64","56","48"],c:2,e:"7 multiplied by 8 equals 56."},
{q:"What is half of 150?",a:["75","70","65","80"],c:0,e:"150 divided by 2 is 75."},
{q:"How many degrees are in a right angle?",a:["45","60","180","90"],c:3,e:"A right angle measures 90 degrees."},
// Medium
{q:"What is the value of pi to two decimal places?",a:["3.12","3.14","3.16","3.18"],c:1,e:"Pi is approximately 3.14159."},
{q:"What is the square root of 144?",a:["12","14","16","11"],c:0,e:"12 × 12 = 144."},
{q:"What is 15% of 200?",a:["15","20","30","35"],c:2,e:"0.15 × 200 = 30."},
{q:"What is the smallest prime number?",a:["0","1","3","2"],c:3,e:"2 is the smallest and the only even prime."},
// Hard
{q:"What is the sum of the interior angles of a pentagon?",a:["360°","540°","720°","450°"],c:1,e:"(5 − 2) × 180° = 540°."},
{q:"What is the derivative of x² with respect to x?",a:["x","x²/2","2x","2"],c:2,e:"By the power rule, the derivative of x² is 2x."},
{q:"What is the next number in the sequence 1, 1, 2, 3, 5, 8?",a:["13","11","12","15"],c:0,e:"In the Fibonacci sequence, 5 + 8 = 13."},
{q:"What is log₂(64)?",a:["4","5","8","6"],c:3,e:"2 raised to the 6th power is 64."},

// ===== ENTERTAINMENT (12) =====
// Easy
{q:"What is the name of the cowboy doll in 'Toy Story'?",a:["Buzz","Woody","Rex","Slinky"],c:1,e:"Woody is the cowboy doll."},
{q:"Which instrument has six strings in its standard form?",a:["Violin","Cello","Guitar","Ukulele"],c:2,e:"A standard guitar has six strings."},
{q:"What is the name of the wizard school in the Harry Potter series?",a:["Hogwarts","Narnia","Rivendell","Camelot"],c:0,e:"Harry attends Hogwarts School of Witchcraft and Wizardry."},
{q:"In chess, which piece moves in an L-shape?",a:["Bishop","Rook","Queen","Knight"],c:3,e:"The knight moves in an L-shape and can jump over pieces."},
// Medium
{q:"Who directed the 1993 film 'Jurassic Park'?",a:["James Cameron","Steven Spielberg","George Lucas","Ridley Scott"],c:1,e:"Steven Spielberg directed Jurassic Park."},
{q:"Which band included John Lennon and Paul McCartney?",a:["The Rolling Stones","Queen","The Beatles","The Who"],c:2,e:"Lennon and McCartney were members of The Beatles."},
{q:"Who wrote the play 'Romeo and Juliet'?",a:["William Shakespeare","Charles Dickens","Oscar Wilde","George Bernard Shaw"],c:0,e:"Shakespeare wrote Romeo and Juliet in the 1590s."},
{q:"Which film won the first Academy Award for Best Animated Feature?",a:["Monsters, Inc.","Toy Story","Spirited Away","Shrek"],c:3,e:"Shrek won the first award in that category, presented in 2002."},
// Hard
{q:"Who composed 'The Four Seasons'?",a:["Johann Sebastian Bach","Antonio Vivaldi","Wolfgang Amadeus Mozart","George Frideric Handel"],c:1,e:"Vivaldi's set of four violin concertos was published in 1725."},
{q:"What was the first feature-length film with synchronized dialogue sequences?",a:["Metropolis","The Gold Rush","The Jazz Singer","Steamboat Willie"],c:2,e:"The Jazz Singer premiered in 1927."},
{q:"In which year was the first episode of 'The Simpsons' aired as a half-hour series?",a:["1989","1987","1991","1993"],c:0,e:"The half-hour series premiered in December 1989."},
{q:"Who painted the ceiling of the Sistine Chapel?",a:["Leonardo da Vinci","Raphael","Donatello","Michelangelo"],c:3,e:"Michelangelo painted it between 1508 and 1512."},

// ===== FROM YOUR ORIGINAL SET =====
{q:"Which planet is famous for its prominent rings?",a:["Mars","Saturn","Venus","Mercury"],c:1,e:"Saturn is famous for its spectacular ring system."},
{q:"What comes next: 2, 6, 12, 20, 30, ___?",a:["36","40","42","44"],c:2,e:"The gaps grow by 2: +4, +6, +8, +10, then +12."},
{q:"Which animal has three hearts?",a:["Shark","Octopus","Dolphin","Penguin"],c:1,e:"An octopus has three hearts."},
{q:"If you pass the person in second place, what place are you in?",a:["First","Second","Third","Fourth"],c:1,e:"You take the place of the person you passed: second."},
{q:"Which number does not belong: 16, 25, 36, 48, 49?",a:["16","36","48","49"],c:2,e:"16, 25, 36 and 49 are perfect squares."},
{q:"How many sides does a dodecagon have?",a:["10","11","12","14"],c:2,e:"A dodecagon has 12 sides."},
{q:"Which is the fastest land animal?",a:["Lion","Cheetah","Horse","Leopard"],c:1,e:"The cheetah is the fastest land animal."},
{q:"A clock shows 3:15. What is the smaller angle between its hands?",a:["0°","7.5°","15°","22.5°"],c:1,e:"The minute hand is at 90° and the hour hand at 97.5°."}
];

const $ = id => document.getElementById(id);
let players=[], scores=[0,0], round=0, turn=0, order=[], challengeTarget=null, challengeName="";
const setup=$("setup"), game=$("game"), results=$("results");

function shuffle(items){const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
// Use every question once before any question comes back.
let seen=[];
try{const saved=JSON.parse(localStorage.getItem("brainBattleSeen"));if(Array.isArray(saved))seen=saved;}catch(e){}
function pickQuestions(count){
 let picked=shuffle(QUESTIONS.filter(q=>!seen.includes(q.q))).slice(0,count);
 if(picked.length<count){
  seen=[];
  picked=picked.concat(shuffle(QUESTIONS.filter(q=>!picked.includes(q))).slice(0,count-picked.length));
 }
 seen=seen.concat(picked.map(q=>q.q));
 try{localStorage.setItem("brainBattleSeen",JSON.stringify(seen));}catch(e){}
 return picked;
}
function show(el){el.classList.remove("hidden");}
function hide(el){el.classList.add("hidden");}
function cleanName(value,fallback){return value.trim().slice(0,24)||fallback;}
function readChallenge(){
 const p=new URLSearchParams(location.search);
 const raw=p.get("target"),target=Number(raw);
 if(raw!==null&&Number.isFinite(target)&&target>=0&&target<=1500){challengeTarget=target;challengeName=(p.get("from")||"A friend").slice(0,24);$("challengeNote").textContent=`Challenge from ${challengeName}: try to beat ${challengeTarget} points!`;show($("challengeNote"));}
}
$("mode").addEventListener("change",()=> $("secondNameWrap").classList.toggle("hidden",$("mode").value!=="local"));
$("startBtn").addEventListener("click",()=>{
 const first=cleanName($("playerName").value,"Player 1");
 const local=$("mode").value==="local";
 players=local?[first,cleanName($("secondName").value,"Player 2")]:[first];
 scores=[0,0];round=0;turn=0;order=pickQuestions(10);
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