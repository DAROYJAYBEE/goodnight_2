// ============================
// Elements
// ============================

const moon = document.getElementById("moon");
const text = document.getElementById("text");
const hearts = document.getElementById("hearts");
const water = document.querySelector(".water");
const reflection = document.querySelector(".reflection");

let clicked = false;

// ============================
// Moon Click
// ============================

moon.addEventListener("click", () => {

    if(clicked) return;

    clicked = true;

    // Change Message
    text.innerHTML =
    "Sleep Well, my lolove 💜<br><br>" +
    "Nice Game my love nakabawi najud ta ganiha, you did great loveee.<br>" +
    "Unta makauli naka ugma para maka-hug nako nimo💜💜💜💜💜.";

    // Moon Glow
    moon.style.boxShadow =
    "0 0 50px white, 0 0 120px #f0b5ff";

    moon.style.transform =
    "translateX(-50%) scale(1.1)";

    // Reflection Brightens
    reflection.style.opacity = "1";
    reflection.style.height = "220px";

    // Ripple Effect
    createRipple();

    // Floating Hearts
    createHearts();

});

// ============================
// Ripple
// ============================

function createRipple(){

    const ripple = document.createElement("div");

    ripple.className = "ripple";

    water.appendChild(ripple);

    setTimeout(() => {

        ripple.remove();

    },2000);

}

// ============================
// Hearts
// ============================

function createHearts(){

    const emojis = ["💜","🤙","✨"];

    for(let i=0;i<30;i++){

        setTimeout(()=>{

            const heart = document.createElement("div");

            heart.className="heart";

            heart.innerHTML =
            emojis[Math.floor(Math.random()*emojis.length)];

            heart.style.left =
            Math.random()*100+"vw";

            heart.style.fontSize =
            (18+Math.random()*18)+"px";

            heart.style.animationDuration =
            (4+Math.random()*3)+"s";

            hearts.appendChild(heart);

            setTimeout(()=>{

                heart.remove();

            },7000);

        },i*120);

    }

}

// ============================
// Twinkling Moon
// ============================

let glow = true;

setInterval(()=>{

    if(!clicked){

        moon.style.boxShadow = glow
        ? "0 0 30px white,0 0 80px #d49cff"
        : "0 0 45px white,0 0 110px #efb8ff";

        glow = !glow;

    }

},1200);

// ============================
// Reflection Animation
// ============================

setInterval(()=>{

    reflection.style.transform =
    "scaleY(1.05)";

    setTimeout(()=>{

        reflection.style.transform =
        "scaleY(1)";

    },700);

},1800);