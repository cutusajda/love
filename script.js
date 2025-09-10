const btn = document.getElementById("surpriseBtn");
const box = document.getElementById("wishBox");
const imgScreen = document.getElementById("imageScreen");
const countdownEl = document.getElementById("countdown");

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
  "Tu Pagal wagal hai kya 😏",
  "Chapper prea ga chapeer 😂",
  "U r impossible 😎",
  "I love u 💙",
  "🎂 Birthday special surprise loading...",
  "💝 You mean the world to me!",
  "🌟 Today is all about celebrating YOU!",
  "🎉 Hope your day is as amazing as you are!",
  "💙 Never forget how special you are to me!"
];

let gameActive = true;

// ✅ Button Dodging Game
let dodgeInterval = setInterval(() => {
  if (gameActive) {
    let maxX = box.offsetWidth - btn.offsetWidth - 20;
    let maxY = box.offsetHeight - btn.offsetHeight - 20;

    let x = Math.random() * maxX;
    let y = Math.random() * maxY;

    btn.style.position = "absolute";
    btn.style.left = x + "px";
    btn.style.top = y + "px";
  }
}, 700);

setTimeout(() => {
  gameActive = false;
  clearInterval(dodgeInterval);
  btn.style.position = "relative";
  btn.style.left = "0";
  btn.style.top = "0";
  btn.innerText = "Now Open Surprise 💌";
}, 6000);

function showNotification(text){
  const notif = document.createElement('div');
  notif.className = 'notification';
  notif.innerText = text;
  document.body.appendChild(notif);
  setTimeout(()=> notif.classList.add("show"),50);
  setTimeout(()=> { notif.classList.remove("show"); setTimeout(()=> notif.remove(),500)},4000);
}

function typeText(element,text,delay=50,callback){
  let i=0;
  function typing(){ 
    if(i<text.length){ 
      element.innerHTML+=text.charAt(i); 
      i++; 
      setTimeout(typing,delay);
    } else if(callback){ 
      callback(); 
    }
  }
  typing();
}

btn.addEventListener("click",()=>{
  btn.style.display="none";
  box.style.display="none";
  imgScreen.style.display="flex";

  setTimeout(()=>{
    imgScreen.style.display="none";
    countdownEl.style.display="block";
    let count=5;
    countdownEl.innerText = count;
    let cInt=setInterval(()=>{
      count--;
      if(count>0){ countdownEl.innerText=count; }
      else {
        clearInterval(cInt);
        countdownEl.style.display="none";
        box.style.display="block";
        box.innerHTML=`<h2 id="mainTitle"></h2>`;
        const title = document.getElementById("mainTitle");
        typeText(title,"🎉 Happy Birthday Captain Or My Chotu Bby 💙 🎉",50,()=>{

          let idx=0;
          function showNextMoment(){
            if(idx<moments.length){
              const m=document.createElement('div');
              m.className="moment typing";
              box.appendChild(m);
              typeText(m,moments[idx],40,()=>setTimeout(showNextMoment,1000));
              idx++;
            } else {
              setTimeout(()=>{
                const final=document.createElement('div');
                final.className="final-love typing";
                box.appendChild(final);
                typeText(final,"💙 I Love U 💙",100);
              },1200);
            }
          }
          showNextMoment();
        });

        let notifIndex=0;
        setInterval(()=>{
          showNotification(sideNotifications[notifIndex % sideNotifications.length]);
          notifIndex++;
        },4000);
      }
    },1000);
  },2000);
});