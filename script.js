// =================== GIFTS ===================
function openGift(giftElement) {
  const message = document.getElementById("giftMessage");
  giftElement.textContent = "🎉";
  message.classList.remove("hidden");
}

// =================== SNOW ===================
const canvas = document.getElementById("snowCanvas");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let snowflakes = [];
for(let i=0;i<200;i++){
  snowflakes.push({
    x: Math.random()*canvas.width,
    y: Math.random()*canvas.height,
    r: Math.random()*4+1,
    d: Math.random()*1+1
  });
}

function drawSnow(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle = "white";
  ctx.beginPath();
  for(let i=0;i<snowflakes.length;i++){
    let f = snowflakes[i];
    ctx.moveTo(f.x, f.y);
    ctx.arc(f.x,f.y,f.r,0,Math.PI*2,true);
  }
  ctx.fill();
  updateSnow();
}

let angle=0;
function updateSnow(){
  angle += 0.01;
  for(let i=0;i<snowflakes.length;i++){
    let f=snowflakes[i];
    f.y += Math.pow(f.d,0.5);
    f.x += Math.sin(angle)*2;

    if(f.y>canvas.height){
      f.y=0;
      f.x=Math.random()*canvas.width;
    }
  }
}

setInterval(drawSnow,33);

// =================== RESIZE ===================
window.addEventListener("resize",()=>{
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

// =================== MUSIC ===================
const music = document.getElementById("music");
music.volume = 0.5;
music.play().catch(()=>{}); // some browsers require user interaction
