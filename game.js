const cases = {
  easy: [
    {category:"EVERYDAY OBJECTS",question:"Which item doesn't belong?",options:["Chair","Table","Sofa","Carrot"],answer:3,hint:"Three are pieces of furniture." ,why:"A carrot is food; the others are furniture."},
    {category:"ANIMALS",question:"Spot the imposter animal.",options:["Tiger","Lion","Leopard","Eagle"],answer:3,hint:"One of these animals can fly.",why:"An eagle is a bird; the others are big cats."},
    {category:"FRUITS",question:"Which one breaks the pattern?",options:["Grapes","Orange","Potato","Peach"],answer:2,hint:"Think about where these foods belong.",why:"Potato is a tuber; the others are fruits."},
    {category:"SCHOOL",question:"Find the item that doesn't fit.",options:["Notebook","Eraser","Pencil","Toaster"],answer:3,hint:"Three items are commonly used in a classroom.",why:"A toaster is a kitchen appliance."},
    {category:"TRANSPORT",question:"Who is the imposter?",options:["Bicycle","Scooter","Train","Pillow"],answer:3,hint:"Three can take you from one place to another.",why:"A pillow is not a mode of transport."},
    {category:"COLORS",question:"Find the odd one out.",options:["Crimson","Azure","Emerald","Triangle"],answer:3,hint:"Three words describe shades.",why:"Triangle is a shape, not a color."},
    {category:"TECHNOLOGY",question:"Which one doesn't belong?",options:["Keyboard","Mouse","Monitor","Waterfall"],answer:3,hint:"Three are parts of a computer setup.",why:"A waterfall is a natural feature."},
    {category:"KITCHEN",question:"Identify the unusual item.",options:["Spoon","Fork","Plate","Helmet"],answer:3,hint:"Three are used while eating.",why:"A helmet is protective headwear."},
    {category:"NATURE",question:"Spot the imposter.",options:["River","Lake","Ocean","Keyboard"],answer:3,hint:"Three are bodies of water.",why:"A keyboard is an electronic input device."},
    {category:"MUSIC",question:"Which one is different?",options:["Guitar","Piano","Drum","Microscope"],answer:3,hint:"Three can make music.",why:"A microscope is a scientific instrument."}
  ],
  medium: [
    {category:"GEOGRAPHY",question:"Which place is the imposter?",options:["Tokyo","Paris","Sydney","Amazon"],answer:3,hint:"Three are cities; one is a river/region.",why:"The Amazon is a river and rainforest region, not a city."},
    {category:"SCIENCE",question:"Find the one that doesn't belong.",options:["Oxygen","Hydrogen","Nitrogen","Granite"],answer:3,hint:"Three are chemical elements.",why:"Granite is a type of rock."},
    {category:"COMPUTING",question:"Which one is not a programming language?",options:["Python","Java","Ruby","Photoshop"],answer:3,hint:"Three are used to write code.",why:"Photoshop is image-editing software."},
    {category:"SPACE",question:"Spot the imposter in space.",options:["Mars","Venus","Jupiter","Atlantic"],answer:3,hint:"Three are planets.",why:"The Atlantic is an ocean."},
    {category:"LITERATURE",question:"Which one breaks the pattern?",options:["Novel","Poem","Drama","Compass"],answer:3,hint:"Three are forms of writing.",why:"A compass is a navigation tool."},
    {category:"MATHEMATICS",question:"Find the odd one out.",options:["Square","Rectangle","Triangle","Kilogram"],answer:3,hint:"Three are geometric shapes.",why:"A kilogram is a unit of mass."},
    {category:"HUMAN BODY",question:"Which one doesn't fit?",options:["Femur","Tibia","Humerus","Neuron"],answer:3,hint:"Three are bones.",why:"A neuron is a nerve cell."},
    {category:"WEB TECHNOLOGY",question:"Identify the imposter.",options:["HTML","CSS","JavaScript","HTTP"],answer:3,hint:"Three are commonly used to build a webpage.",why:"HTTP is a communication protocol, not a programming/styling language."},
    {category:"WEATHER",question:"Which one is different?",options:["Hail","Snow","Rain","Granite"],answer:3,hint:"Three can fall from clouds.",why:"Granite is an igneous rock."},
    {category:"INSTRUMENTS",question:"Spot the unusual instrument.",options:["Violin","Cello","Viola","Trumpet"],answer:3,hint:"Three are members of the violin family.",why:"Trumpet is a brass instrument."}
  ],
  hard: [
    {category:"COMPUTER SCIENCE",question:"Which concept is the imposter?",options:["Stack","Queue","Linked list","Compiler"],answer:3,hint:"Three are data structures.",why:"A compiler translates source code; it is not a data structure."},
    {category:"WEB DEVELOPMENT",question:"Find the odd one out.",options:["<h1>","<p>","<section>","color"],answer:3,hint:"Three are HTML tags.",why:"color is a CSS property value/name, not an HTML tag."},
    {category:"NETWORKING",question:"Which one doesn't belong?",options:["Router","Switch","Hub","MySQL"],answer:3,hint:"Three are networking devices.",why:"MySQL is a database management system."},
    {category:"DATABASE",question:"Spot the imposter.",options:["SELECT","INSERT","UPDATE","PAINT"],answer:3,hint:"Three are SQL commands.",why:"PAINT is not a standard SQL command."},
    {category:"ALGORITHMS",question:"Which one is different?",options:["Binary search","Merge sort","Quick sort","Ethernet"],answer:3,hint:"Three are algorithms.",why:"Ethernet is a networking technology."},
    {category:"CYBERSECURITY",question:"Find the imposter security term.",options:["Firewall","Encryption","MFA","JPEG"],answer:3,hint:"Three help protect systems or data.",why:"JPEG is an image file format."},
    {category:"OPERATING SYSTEMS",question:"Which one breaks the pattern?",options:["Linux","Windows","macOS","HTML"],answer:3,hint:"Three are operating systems.",why:"HTML is a markup language."},
    {category:"PROGRAMMING",question:"Which one is not a loop structure?",options:["for","while","do-while","if-else"],answer:3,hint:"Three repeat a block of code.",why:"if-else is a conditional statement, not a loop."},
    {category:"DATA",question:"Identify the odd one out.",options:["Integer","Boolean","String","Monitor"],answer:3,hint:"Three are data types.",why:"A monitor is a hardware output device."},
    {category:"DIGITAL LOGIC",question:"Which one is the imposter?",options:["AND","OR","NOT","HTML"],answer:3,hint:"Three are basic logic gates.",why:"HTML is a markup language, not a logic gate."}
  ]
};

const $ = id => document.getElementById(id);
let level="easy", player="Detective", deck=[], round=0, score=0, correct=0, timer=null, timeLeft=15, roundDuration=15, locked=false, hintUsed=false;
const screens=["welcome-screen","game-screen","result-screen","leaderboard-screen"];
function showScreen(id){screens.forEach(s=>$(s).classList.toggle("hidden",s!==id));}
document.querySelectorAll(".difficulty").forEach(btn=>btn.addEventListener("click",()=>{document.querySelectorAll(".difficulty").forEach(b=>b.classList.remove("active"));btn.classList.add("active");level=btn.dataset.level;}));
function shuffle(a){const x=[...a];for(let i=x.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[x[i],x[j]]=[x[j],x[i]];}return x;}
function startGame(){player=$("player-name").value.trim().slice(0,18)||"Detective";roundDuration={easy:15,medium:12,hard:10}[level];deck=shuffle(cases[level]).slice(0,10);round=0;score=0;correct=0;showScreen("game-screen");loadRound();}
$("start-btn").addEventListener("click",startGame);
function loadRound(){
  if(round>=deck.length){finishGame();return;}
  locked=false;hintUsed=false;timeLeft=roundDuration;
  const c=deck[round];$("round-stat").innerHTML=String(round+1).padStart(2,"0")+" <small>/ 10</small>";$("score-stat").textContent=String(score).padStart(3,"0");
  $("category-label").textContent=`CASE ${String(round+1).padStart(2,"0")} · ${c.category}`;$("question-text").textContent=c.question;$("feedback").textContent="";$("feedback").className="feedback";
  $("hint-btn").disabled=false;$("hint-btn").innerHTML="💡 Reveal a hint <span>(−5 pts)</span>";
  $("progress-bar").style.width=(round/10*100)+"%";
  const answers=shuffle(c.options.map((value,index)=>({value,correct:index===c.answer})));
  $("answers").innerHTML="";
  answers.forEach((item,i)=>{const b=document.createElement("button");b.className="answer-option";b.innerHTML=`<span class="option-letter">${String.fromCharCode(65+i)}</span><span>${item.value.replaceAll("<","&lt;").replaceAll(">","&gt;")}</span>`;b.addEventListener("click",()=>chooseAnswer(item,b));$("answers").appendChild(b);});
  updateTimer();clearInterval(timer);timer=setInterval(()=>{timeLeft--;updateTimer();if(timeLeft<=0){clearInterval(timer);timeUp();}},1000);
}
function updateTimer(){$("timer-stat").textContent=timeLeft+"s";$("timer-bar").style.width=(timeLeft/roundDuration*100)+"%";$("timer-bar").style.background=timeLeft<=5?"var(--red)":"var(--cyan)";}
function chooseAnswer(item,button){
  if(locked)return;locked=true;clearInterval(timer);
  document.querySelectorAll(".answer-option").forEach(b=>b.disabled=true);
  const c=deck[round];
  if(item.correct){correct++;const earned=10+(timeLeft>roundDuration-5?5:0);score+=earned;button.classList.add("correct");$("feedback").textContent=`Correct! +${earned} points. ${c.why}`;}
  else{button.classList.add("wrong");const correctText=c.options[c.answer];$("feedback").textContent=`Not quite. ${correctText} is the imposter. ${c.why}`;$("feedback").classList.add("bad");}
  $("score-stat").textContent=String(score).padStart(3,"0");$("hint-btn").disabled=true;
  setTimeout(()=>{round++;loadRound();},2100);
}
function timeUp(){if(locked)return;locked=true;document.querySelectorAll(".answer-option").forEach(b=>b.disabled=true);const c=deck[round];$("feedback").textContent=`Time's up! ${c.options[c.answer]} was the imposter. ${c.why}`;$("feedback").classList.add("bad");$("hint-btn").disabled=true;setTimeout(()=>{round++;loadRound();},2100);}
$("hint-btn").addEventListener("click",()=>{if(locked||hintUsed)return;hintUsed=true;score=Math.max(0,score-5);$("score-stat").textContent=String(score).padStart(3,"0");$("feedback").textContent="HINT: "+deck[round].hint;$("hint-btn").disabled=true;$("hint-btn").textContent="Hint used";});
function finishGame(){clearInterval(timer);showScreen("result-screen");$("final-score").textContent=score;$("correct-count").textContent=`${correct}/10`;$("accuracy").textContent=Math.round(correct/10*100)+"%";$("result-title").textContent=correct>=8?"Brilliant work, Detective!":correct>=5?"Good investigation!":"Keep training, Detective!";$("result-message").textContent=correct>=8?"You have a sharp eye for details. The city is safe!":"Every case makes you sharper. Ready for another investigation?";$("save-status").textContent="Saving your score…";saveScore();}
async function saveScore(){try{const r=await fetch("api.php?action=save",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name:player,score,correct,level})});const data=await r.json();$("save-status").textContent=data.success?"✓ Score saved to the detective leaderboard.":("Score not saved: "+(data.message||"server unavailable"));}catch(e){$("save-status").textContent="Leaderboard unavailable. Check your PHP/MySQL setup."}}
$("play-again-btn").addEventListener("click",()=>{showScreen("welcome-screen");});
$("quit-btn").addEventListener("click",()=>{clearInterval(timer);showScreen("welcome-screen");});
$("leaderboard-btn").addEventListener("click",async()=>{showScreen("leaderboard-screen");await loadLeaderboard();});
$("back-result-btn").addEventListener("click",()=>showScreen("result-screen"));
$("leaderboard-play-btn").addEventListener("click",()=>showScreen("welcome-screen"));
async function loadLeaderboard(){const box=$("leaderboard-list");box.innerHTML='<p class="empty-state">Loading scores…</p>';try{const r=await fetch("api.php?action=leaderboard");const data=await r.json();if(!data.success||!data.scores.length){box.innerHTML='<p class="empty-state">No scores yet. Be the first detective on the board!</p>';return;}box.innerHTML=data.scores.map((s,i)=>`<div class="leader-row"><span class="rank">#${i+1}</span><div><span class="leader-name">${escapeHtml(s.player_name)}</span><span class="leader-date">${escapeHtml(s.difficulty)} · ${escapeHtml(s.played_at)}</span></div><span class="leader-score">${s.score} pts</span></div>`).join("");}catch(e){box.innerHTML='<p class="empty-state">Could not load leaderboard. Make sure PHP and MySQL are running.</p>';}}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[c]));}
