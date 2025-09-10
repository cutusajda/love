const moments = [
  "Aapka smile dekh ke din bright ho jaata hai 😍",
  "Aapki baatein sun ke dil khush ho jaata hai 💙",
  "Aap jitne smart aur talented ho, utna hi amazing ho 😎",
  "Aapke saath time spent karna hamesha special lagta hai 🥰",
  "Aapki hasi sun ke sab tension door ho jaata hai 😄",
  "Aapke honesty aur kindness ko main hamesha admire karti hoon 💖",
  "Aapki strength aur support mere liye priceless hai 💪",
  "Aap jitne cool ho, utne hi caring bhi ho 😏",
  "Aapke jokes aur sense of humor hamesha entertaining hai 😂",
  "Aap mere favorite ho, forever aur always 💙",
  "Aapki vibes se pura mood lift ho jaata hai ✨"
];

const sideNotifications = [
  "🎂 Birthday special surprise loading...",
  "💝 You mean the world to me!",
  "🌟 Today is all about celebrating YOU!",
  "Tu Pagal wagal hai kya 😏",
  "Chapper prea ga chapeer 😂",
  "U r impossible 😎",
  "🎉 Hope your day is as amazing as you are!",
  "💙 Never forget how special you are to me!",
  "I love u 💙",
  
];

const btn = document.getElementById("surpriseBtn");
const box = document.getElementById("wishBox");
let gameActive = true;

// Dodge button for 10 sec
let dodgeInterval = setInterval(() => {
  if(gameActive){
    btn.style.transform = `translate(${Math.random()*200-100}px, ${Math.random()*150-75}px)`;
  }
}, 500);

setTimeout(() => {
  gameActive = false;
  clearInterval(dodgeInterval);
  btn.style.transform = "translate(0,0)";
  btn.innerText = "Now Open Your Surprise 💌";
}, 10000);

function createEmoji(type){
  const emoji = document.createElement('div');
  emoji.className = type;
  emoji.style.left = Math.random()*window.innerWidth + 'px';
  emoji.style.top = Math.random()*window.innerHeight + 'px';
  emoji.innerText = type=="heart"?"💖":"🎈";
  document.body.appendChild(emoji);
  setTimeout(()=> emoji.remove(), 5000);
}

function createConfetti(){
  for(let i=0;i<50;i++){
    const conf = document.createElement('div');
    conf.className = 'confetti';
    conf.style.left = Math.random()*window.innerWidth + 'px';
    conf.style.background = `hsl(${Math.random()*360}, 70%, 60%)`;
    document.body.appendChild(conf);
    setTimeout(()=> conf.remove(),5000);
  }
}

function showNotification(text){
  const notif = document.createElement('div');
  notif.className = 'notification';
  notif.innerText = text;
  document.body.appendChild(notif);
  setTimeout(()=> notif.classList.add("show"),50);
  setTimeout(()=> { notif.classList.remove("show"); setTimeout(()=> notif.remove(),500)},4000);
}

function typeText(element,text,delay=50){
  let i=0;
  function typing(){ if(i<text.length){ element.innerHTML+=text.charAt(i); i++; setTimeout(typing,delay);} }
  typing();
}

// First "I love u 💙" notification, then open box
btn.addEventListener("click",()=>{
  btn.style.display="none";
  showNotification("I love u 💙");

  setTimeout(()=>{
    box.innerHTML=`<h2 id="mainTitle"></h2><p></p>`;
    const title = document.getElementById("mainTitle");
    typeText(title,"🎉 Happy Birthday Captain Chotu Bby 💙 🎉",50);

    // Balloons + hearts + confetti
    for(let i=0;i<30;i++){ setTimeout(()=> createEmoji("balloon"), i*150); }
    for(let i=0;i<20;i++){ setTimeout(()=> createEmoji("heart"), i*200); }
    setTimeout(()=> createConfetti(), 500);

    let idx=0;
    function showNextMoment(){
      if(idx<moments.length){
        const m = document.createElement('div');
        m.className="moment typing";
        box.appendChild(m);
        typeText(m,moments[idx],40);
        idx++;
        setTimeout(showNextMoment,1500);
      } else {
        sideNotifications.forEach((msg,i)=> setTimeout(()=> showNotification(msg), i*3000));
      }
    }
    showNextMoment();
  },1500);
});
