// =============================
// MEMBUAT BINTANG
// =============================

for(let i=0;i<130;i++){

const star=document.createElement("div");

star.className="star";

star.style.left=Math.random()*100+"vw";

star.style.top=Math.random()*100+"vh";

let size=Math.random()*3+1;

star.style.width=size+"px";

star.style.height=size+"px";

star.style.animationDelay=Math.random()*2+"s";

document.body.appendChild(star);

}

// =============================
// PESAN
// =============================

const text=

`Kalau kamu lagi buka ini...

Mungkin sekarang kamu lagi capek...

Tapi sebelum lanjut kerja lagi...

Boleh pinjam waktu kamu sebentar? ❤️`;

let i=0;

function typing(){

if(i<text.length){

document.getElementById("typing").innerHTML+=text.charAt(i);

i++;

setTimeout(typing,45);

}

}

typing();

// =============================
// LOVE
// =============================

function createLove(){

const love=document.createElement("div");

love.className="love";

love.innerHTML="❤️";

love.style.left=Math.random()*100+"vw";

love.style.animationDuration=

4+Math.random()*4+"s";

document.body.appendChild(love);

setTimeout(()=>{

love.remove();

},7000);

}

setInterval(createLove,550);

// =============================
// BUTTON
// =============================

document.getElementById("nextBtn")

.addEventListener("click",()=>{

// Part 2

});





function showPage(current,next){

document
.getElementById(current)
.classList.remove("active");

document
.getElementById(next)
.classList.add("active");

}

// Page 1 -> 2

document
.getElementById("nextBtn")
.addEventListener("click",()=>{

showPage("page1","page2");

});

// Page 2 -> 3

document
.getElementById("btnPage2")
.addEventListener("click",()=>{

showPage("page2","page3");

});

// Page 3 -> 4

document
.getElementById("btnPage3")
.addEventListener("click",()=>{

showPage("page3","page4");

});

// Page 4 -> 5

document
.getElementById("btnPage4")
.addEventListener("click",()=>{

showPage("page4","page5");

});

// Page 5 -> 6

document
.getElementById("btnPage5")
.addEventListener("click",()=>{

showPage("page5","page6");

});

// Final Button

document
.getElementById("loveBtn")
.addEventListener("click",()=>{

document
.getElementById("finalMessage")
.style.display="block";

});