/* ===========================================
   Birthday Website
   app.js
   Part 1
===========================================*/

// =========================
// MUSIC PLAYER
// =========================

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

let musicStarted = false;

musicBtn.addEventListener("click", async () => {

    try {

        if (music.paused) {

            await music.play();

            musicBtn.innerHTML = "⏸ Pause Music";

            musicStarted = true;

        } else {

            music.pause();

            musicBtn.innerHTML = "🎵 Play Music";

        }

    }

    catch (err) {

        console.log(err);

        alert("Click once anywhere on the page, then press Play Music.");

    }

});


// =========================
// AUTO PLAY AFTER FIRST CLICK
// =========================

document.addEventListener("click", function () {

    if (!musicStarted) {

        music.play().then(() => {

            musicStarted = true;

            musicBtn.innerHTML = "⏸ Pause Music";

        }).catch(() => {});

    }

}, { once: true });


// =========================
// SMOOTH SCROLL
// =========================

function nextSection(id) {

    document.getElementById(id).scrollIntoView({

        behavior: "smooth"

    });

}


// =========================
// HOME SCROLL BUTTON
// =========================

const scrollBtn = document.getElementById("scrollDown");

if (scrollBtn) {

    scrollBtn.addEventListener("click", () => {

        nextSection("memories");

    });

}


// =========================
// SCROLL TO TOP ON LOAD
// =========================

window.onload = () => {

    window.scrollTo({

        top: 0,

        behavior: "instant"

    });

};
/* ===========================================
   app.js
   Part 2
   Floating Hearts • Sparkles • Stars
===========================================*/


// =========================
// FLOATING HEARTS
// =========================

const heartsContainer = document.getElementById("hearts");

function createHeart() {

    if (!heartsContainer) return;

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * 100 + "%";

    heart.style.fontSize = (20 + Math.random() * 20) + "px";

    heart.style.animationDuration = (6 + Math.random() * 6) + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 12000);

}

setInterval(createHeart, 500);


// =========================
// SPARKLES
// =========================

const sparkleContainer = document.getElementById("sparkles");

function createSparkle() {

    if (!sparkleContainer) return;

    const sparkle = document.createElement("span");

    sparkle.className = "sparkle";

    sparkle.style.left = Math.random() * 100 + "%";

    sparkle.style.top = Math.random() * 100 + "%";

    sparkle.style.animationDuration = (2 + Math.random()) + "s";

    sparkleContainer.appendChild(sparkle);

    setTimeout(() => {

        sparkle.remove();

    }, 3000);

}

setInterval(createSparkle, 200);


// =========================
// STARS
// =========================

const stars = document.getElementById("stars");

function createStar() {

    if (!stars) return;

    const star = document.createElement("span");

    star.className = "star";

    star.style.left = Math.random() * 100 + "%";

    star.style.top = Math.random() * 100 + "%";

    star.style.animationDuration = (2 + Math.random() * 3) + "s";

    stars.appendChild(star);

    setTimeout(() => {

        star.remove();

    }, 5000);

}

setInterval(createStar, 150);


// =========================
// RANDOM GOLD GLOW
// =========================

setInterval(() => {

    document.querySelectorAll(".gold-btn").forEach(btn => {

        btn.style.boxShadow = "0 0 20px gold";

        setTimeout(() => {

            btn.style.boxShadow = "0 0 5px rgba(255,215,0,.3)";

        }, 1000);

    });

}, 3000);


// =========================
// PAGE FADE-IN
// =========================

document.querySelectorAll(".page").forEach(section => {

    section.style.opacity = "0";

});

window.addEventListener("load", () => {

    document.querySelectorAll(".page").forEach((section, index) => {

        setTimeout(() => {

            section.style.transition = "1.2s";

            section.style.opacity = "1";

        }, index * 200);

    });

});
/* ===========================================
   app.js
   Part 3
   Gallery Lightbox
===========================================*/

// =========================
// GALLERY
// =========================

const galleryImages = document.querySelectorAll(".gallery-item img");

const lightbox = document.getElementById("lightbox");

const lightboxImage = document.getElementById("lightboxImage");

const closeLightbox = document.getElementById("closeLightbox");

const prevImage = document.getElementById("prevImage");

const nextImage = document.getElementById("nextImage");

let currentImage = 0;


// =========================
// OPEN IMAGE
// =========================

galleryImages.forEach((img,index)=>{

    img.addEventListener("click",()=>{

        currentImage=index;

        openLightbox();

    });

});

function openLightbox(){

    lightbox.style.display="flex";

    lightboxImage.src=galleryImages[currentImage].src;

}


// =========================
// CLOSE
// =========================

closeLightbox.addEventListener("click",()=>{

    lightbox.style.display="none";

});


// =========================
// NEXT
// =========================

nextImage.addEventListener("click",()=>{

    currentImage++;

    if(currentImage>=galleryImages.length){

        currentImage=0;

    }

    lightboxImage.src=galleryImages[currentImage].src;

});


// =========================
// PREVIOUS
// =========================

prevImage.addEventListener("click",()=>{

    currentImage--;

    if(currentImage<0){

        currentImage=galleryImages.length-1;

    }

    lightboxImage.src=galleryImages[currentImage].src;

});


// =========================
// CLICK OUTSIDE
// =========================

lightbox.addEventListener("click",(e)=>{

    if(e.target===lightbox){

        lightbox.style.display="none";

    }

});


// =========================
// KEYBOARD SUPPORT
// =========================

document.addEventListener("keydown",(e)=>{

    if(lightbox.style.display!=="flex") return;

    if(e.key==="ArrowRight"){

        nextImage.click();

    }

    if(e.key==="ArrowLeft"){

        prevImage.click();

    }

    if(e.key==="Escape"){

        lightbox.style.display="none";

    }

});


// =========================
// MOBILE SWIPE
// =========================

let touchStart=0;

let touchEnd=0;

lightbox.addEventListener("touchstart",(e)=>{

touchStart=e.changedTouches[0].screenX;

});

lightbox.addEventListener("touchend",(e)=>{

touchEnd=e.changedTouches[0].screenX;

if(touchStart-touchEnd>50){

nextImage.click();

}

if(touchEnd-touchStart>50){

prevImage.click();

}

});
/* ===========================================
   app.js
   Part 4
   Letter Section
===========================================*/


// ==========================================
// LETTER TEXT
// ==========================================

const letterMessage = `

Happy Birthday My Love ❤️. 
Every day with you is a beautiful blessing.
You have filled my life with happiness, care, laughter and countless unforgettable memories.
Whenever I am with you,the whole world feels brighter.
Thank you for always supporting me, believing in me, and loving me unconditionally.
I promise to stand beside you, to protect you, to respect you, and to love you forever.
May your life always be filled with happiness, good health, success, and endless smiles.
You are my healer of sadness, you are my Gubluu.
I am very happy with you. 
Thank you for staying with me. 
I am attached here a script for you, which is made my me 2 years ego.

।।শুভ জন্মদিন ।।

আজকের এই শুভ জন্মদিবসে
এক মেয়ের কোল আলো করলে সবে,
এক মেয়ের "মা" চরিত্রের স্বাদ দিলে
মেয়ে "মায়ের রূপ" প্রমান করতে স্বার্থক হোলে।

দেখতে দেখতে উনিশ টি বছর করলে তুমি পার
আনন্দ, সুখে বাকি জীবনটা গুছিয়ে রেখো বারেবার,
সারাটা জীবন তোমার কাছে পাশে আমি আছি
সদা সর্বদা দেখতে চাই তোমার মুখের মিষ্টি হাসি।

ভগবান সদা মঙ্গল করুন এই আমার কামনা
পূর্ণ হোক তোমার জীবনের প্রত্যেকটি বাসনা,
সকল বাসনা পূরণ করতে পাশে তোমার আছি
আমি শুধু দেখতে চাই তোমার মুখের হাসি।

নতুন নতুন বিষয়বস্তু করো আবিষ্কার
তা দেখে পুরো বিশ্ব দারুন চমকে যাক,
তোমার সৃষ্টি অন্যের সৃষ্টির প্রেরণা হোক
তোমায় চরিত্রের আলোয় শ্রদ্ধায় মাথা নামাক লোক।

তোমার হাতে সর্বদা থাকবে আমার ভালোবাসার হাত
মিষ্টি মিষ্টি স্বপ্নে কাটুক তোমার প্রতিটা রাত,
আমার তোমার মিলনে তৃপ্তি আসুক জীবনে
পুড়ে যাক সকল বেদনা ভালোবাসার দাবানলে।

তোমার উনিশ তম জন্মদিনে পারলাম না উপস্থিত থাকতে
কিন্তু খুব শীগ্রহী নিজের হাতে তোমার মায়ের মতো আয়োজন করবো রাত থাকতে,,,,,,,,,,,,,,,
কথা দিলাম।।                
                                                   ---তোমার আঁখি (ক্ষিপু)


শুভ জন্মদিন প্ৰিয় ❤️।এই দিনটি তোমার সাথে আমার কাটানো প্রথম জন্মদিন বলবো না। কারণ তোমার সাথে থাকতে পারছি না কোনো দুর্ভাগ্য কারণের জন্য।কিন্তু আমাদের প্রেমের সূচনার প্রথম জন্মদিন।আজ থেকে ঠিক একটি বছর আগে তোমার অস্ত্বিত্ব জানতাম না।তুমি বলে কেউ পৃথিবীতে আছো জানতাম না। তারপর ধীরে ধীরে এই একটা বছরে তোমার অস্ত্বিত্ব জানার সাথে সাথে তোমায় এমন ভাবে চিনলাম,তুমি এমন ভাবে নিজেকে আমার কাছে উপস্থিত করলে যে শুধু চেনা তে মন আর টিকলো না,তোমায় আরো ভালোভাবে কাছ থেকে জানার ইচ্ছেতে প্রেমে পড়লাম।তুমি এক মায়া। তোমায় জড়ালে বেরিয়ে আসা খুব কঠিন।তুমি আমায় প্রকৃত প্রেমিকের সন্ধান দিয়েছো,প্রকৃত প্রেমিকের ভালোবাসা দিয়েছো।আমার ভালোবাসায় জড়িয়ে রেখেছো।আজ আমার সেই প্রিয় মানুষের জন্মদিনে পাশে থাকতে না পেরে খুব দুঃখিত।তোমার ঐ কথাটা বার বার মনে পড়ে,এবং তুমি তা বুঝিয়েছো সুন্দর করে যে "মানুষ যদি মানুষ হয় তাকে চিনতে সময় লাগে না।" তুমি আমার প্রেমিক।আমার মতো সৌভাগ্যবতী হয়তো এই দুনিয়ায় নেই।তুমি তুমিই, তোমার তুলনা হয়না।যে মেয়েটা হয়তো একটা সময় তোমায় প্রেমিকের চোখে দেখেনি সেই মেয়েটাই আজ তোমায় মত্ত।তুমিই তার সব।এক নারী তোমায় আসক্ত।এই জন্মদিনে হয়তো তোমার হাতে একটা গোলাপ দিয়ে যদি বলতে পারতাম "ভালোবাসি তোমায়" তবে খুব ভালো হোতো। কিন্তু দুর্ভাগ্য আমি। এই জন্মদিনে তোমায় উপহার হিসেবে যাই দিই কিন্তু এই দিনে দিতে পারলাম না।তুমি দীর্ঘ্যজীবী হও,সুখী হও,অনেক বড় হও, জীবনে এমন কিছু করো যাতে তুমি অন্যের প্রেরণা হও।চিন্তা কোরো না, এই পাগলি টা তোমায় ছাড়ছে না,তোমার জীবনে সারাজীবনের জন্য প্রবেশ করেছে। তোমার "destined future"।ভগবান তোমার মঙ্গল করুন।
শুধু আমায় নয়,তোমার মা কেও তুমি মাতৃত্বের স্বাদ দিয়েছো। তোমার যেমন আজ শুভ জন্মদিন,তোমার মায়ের ও আজ প্রথম "মা" হওয়ার দিন। 
২০০৪ খ্রি,২ জুলাই সকাল থেকে তুমি তোমার মাকে জানান দিলে তুমি আসছো।অসহ্য যন্ত্রনার মধ্যে মা অপেক্ষা করতে থাকলো তোমার আসার। তারপর তুমি ঠিক সকাল ১১ টা নাগাদ প্রথম বিশ্ব দেখলে ও তুমি কান্না দিয়ে জানান দিলে এসে গেছো।তোমার কান্নার শব্দে তোমার মায়ের অপেক্ষার অবসান হলো। মায়ের দুই চোখ দিয়ে আনন্দাশ্রু বয়ে এলো। মায়ের সব যন্ত্রনা দূর হলো তোমার মিষ্টি মুখ দেখে। বাবা মা দুই জনের কোল আলো করে তুমি এলে।তুমি নিজেই ভাবো কত বড় উপহার দিয়েছে বাবা মা তোমায়।তোমায় প্রাণ দিয়েছে।আর তুমিই তাঁদের উপহার।

জন্মদিন খুব ভালোভাবে কাটাও।আজকের দিনে আমার এই ছোট্ট লেখাটা উপহার দিলাম তোমায়।ভালো থেকো।শান্তিতে থেকো।
                                           ---ইতি তোমার ভালোবাসা❤️
Happy Birthday once again,My King❤️
I Love You Forever ❤️
`;


// ==========================================
// ELEMENTS
// ==========================================

const envelope = document.getElementById("envelope");

const letterCard = document.getElementById("letterCard");

const typingText = document.getElementById("typingText");

let typingStarted = false;


// ==========================================
// OPEN ENVELOPE
// ==========================================

if(envelope){

envelope.addEventListener("click",()=>{

envelope.classList.add("open");

setTimeout(()=>{

letterCard.classList.add("show");

startTyping();

},700);

});

}


// ==========================================
// TYPING EFFECT
// ==========================================

function startTyping(){

if(typingStarted) return;

typingStarted=true;

let i=0;

typingText.innerHTML="";

const typing=setInterval(()=>{

typingText.innerHTML+=letterMessage.charAt(i);

i++;

typingText.scrollTop=typingText.scrollHeight;

if(i>=letterMessage.length){

clearInterval(typing);

}

},35);

}


// ==========================================
// LOVE CARDS
// ==========================================

const loveCards=document.querySelectorAll(".love-box");

loveCards.forEach((card,index)=>{

setTimeout(()=>{

card.classList.add("show");

},index*250);

});


// ==========================================
// FLOATING HEARTS
// ==========================================

const floatingHearts=document.getElementById("floatingHearts");

function createLetterHeart(){

if(!floatingHearts) return;

const heart=document.createElement("div");

heart.className="heart";

heart.innerHTML="❤️";

heart.style.left=Math.random()*100+"%";

heart.style.fontSize=(18+Math.random()*18)+"px";

heart.style.animationDuration=(5+Math.random()*5)+"s";

floatingHearts.appendChild(heart);

setTimeout(()=>{

heart.remove();

},9000);

}

setInterval(createLetterHeart,600);


// ==========================================
// LETTER SPARKLES
// ==========================================

const letterSparkles=document.getElementById("letterSparkles");

function createLetterSparkle(){

if(!letterSparkles) return;

const sparkle=document.createElement("span");

sparkle.className="sparkle";

sparkle.style.left=Math.random()*100+"%";

sparkle.style.top=Math.random()*100+"%";

letterSparkles.appendChild(sparkle);

setTimeout(()=>{

sparkle.remove();

},2500);

}

setInterval(createLetterSparkle,250);


// ==========================================
// LOVE BOX HOVER EFFECT
// ==========================================

loveCards.forEach(card=>{

card.addEventListener("mouseenter",()=>{

card.style.transform="translateY(-12px) scale(1.05)";

});

card.addEventListener("mouseleave",()=>{

card.style.transform="translateY(0) scale(1)";

});

});
/* ===========================================
   app.js
   Part 5
   Countdown • Fireworks • Confetti
   Balloons • Gifts • Final Effects
===========================================*/


// ==========================================
// COUNTDOWN
// ==========================================

// Change this date to your anniversary date
const startDate = new Date("2022-08-29 00:00:00");

function updateCountdown(){

const now = new Date();

const diff = now - startDate;

const days = Math.floor(diff/(1000*60*60*24));

const hours = Math.floor((diff%(1000*60*60*24))/(1000*60*60));

const minutes = Math.floor((diff%(1000*60*60))/(1000*60));

const seconds = Math.floor((diff%(1000*60))/1000);

const d=document.getElementById("days");
const h=document.getElementById("hours");
const m=document.getElementById("minutes");
const s=document.getElementById("seconds");

if(d)d.innerHTML=days;
if(h)h.innerHTML=hours;
if(m)m.innerHTML=minutes;
if(s)s.innerHTML=seconds;

}

setInterval(updateCountdown,1000);

updateCountdown();


// ==========================================
// GIFT ANIMATION
// ==========================================

const giftCards=document.querySelectorAll(".gift-card");

giftCards.forEach(card=>{

card.addEventListener("click",()=>{

card.classList.toggle("opened");

});

});


// ==========================================
// FIREWORKS
// ==========================================

const fireworks=document.getElementById("fireworks");

function createFirework(){

if(!fireworks) return;

const fire=document.createElement("div");

fire.className="firework";

fire.style.left=Math.random()*100+"%";

fire.style.top=Math.random()*80+"%";

fireworks.appendChild(fire);

setTimeout(()=>{

fire.remove();

},1500);

}

setInterval(createFirework,900);


// ==========================================
// CONFETTI
// ==========================================

const confetti=document.getElementById("confetti");

function createConfetti(){

if(!confetti) return;

const piece=document.createElement("div");

piece.className="confetti-piece";

piece.style.left=Math.random()*100+"%";

piece.style.animationDuration=(4+Math.random()*4)+"s";

confetti.appendChild(piece);

setTimeout(()=>{

piece.remove();

},7000);

}

setInterval(createConfetti,200);


// ==========================================
// BALLOONS
// ==========================================

function createBalloon(){

const balloon=document.createElement("div");

balloon.className="balloon";

balloon.innerHTML="🎈";

balloon.style.left=Math.random()*100+"%";

balloon.style.fontSize=(35+Math.random()*20)+"px";

document.body.appendChild(balloon);

setTimeout(()=>{

balloon.remove();

},12000);

}

setInterval(createBalloon,1800);


// ==========================================
// CAKE ANIMATION
// ==========================================

const cake=document.querySelector(".cake");

if(cake){

cake.addEventListener("click",()=>{

cake.style.transform="scale(1.25) rotate(8deg)";

setTimeout(()=>{

cake.style.transform="scale(1) rotate(0deg)";

},500);

});

}


// ==========================================
// FINAL POPUP
// ==========================================

setTimeout(()=>{

alert("🎉 Happy Birthday ❤️\n\nI Love You Forever ❤️");

},5000);


// ==========================================
// BUTTON RIPPLE EFFECT
// ==========================================

document.querySelectorAll(".gold-btn").forEach(btn=>{

btn.addEventListener("click",function(e){

const ripple=document.createElement("span");

ripple.className="ripple";

ripple.style.left=e.offsetX+"px";

ripple.style.top=e.offsetY+"px";

this.appendChild(ripple);

setTimeout(()=>{

ripple.remove();

},600);

});

});


// ==========================================
// END
// ==========================================

console.log("Birthday Website Loaded ❤️");