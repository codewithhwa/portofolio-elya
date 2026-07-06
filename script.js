/* ==========================================
   TYPING TEXT (FADE)
========================================== */

const texts = [
    "Information Technology Student",
    "Backend Developer",
    "Database Enthusiast",
    "Web Developer"
];

const typing = document.getElementById("typing");

let index = 0;

function changeText() {

    typing.style.opacity = 0;

    setTimeout(() => {

        typing.textContent = texts[index];

        typing.style.opacity = 1;

        index++;

        if(index >= texts.length){

            index = 0;

        }

    },400);

}

typing.textContent = texts[0];

typing.style.transition = ".4s";

setInterval(changeText,3000);



/* ==========================================
   PROGRESS BAR
========================================== */

const progressBar = document.getElementById("progressBar");

window.addEventListener("scroll",()=>{

    const totalHeight =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;

    const progress =
    (window.scrollY / totalHeight) * 100;

    progressBar.style.width = progress + "%";

});


/* ==========================================
   NAVBAR
========================================== */

const navbar = document.getElementById("navbar");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 40){

        navbar.classList.add("scrolled");

    }

    else{

        navbar.classList.remove("scrolled");

    }

});


/* ==========================================
   REVEAL
========================================== */

const reveals = document.querySelectorAll(".reveal");

function revealSection(){

    reveals.forEach(item=>{

        const top =
        item.getBoundingClientRect().top;

        if(top < window.innerHeight - 120){

            item.classList.add("active");

        }

    });

}

window.addEventListener("scroll",revealSection);

revealSection();



/* ==========================================
   ACTIVE NAVBAR
========================================== */

const sections =
document.querySelectorAll("section");

const navLinks =
document.querySelectorAll("#navbar a");

window.addEventListener("scroll",()=>{

    let current = "";

    sections.forEach(section=>{

        const sectionTop =
        section.offsetTop - 180;

        if(window.scrollY >= sectionTop){

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href") == "#" + current){

            link.classList.add("active");

        }

    });

});



/* ==========================================
   CURSOR
========================================== */

const cursor = document.querySelector(".cursor");

window.addEventListener("mousemove",(e)=>{

    cursor.style.left = e.clientX + "px";

    cursor.style.top = e.clientY + "px";

});

/* ==========================================
   PHOTO PARALLAX
========================================== */

const photo =
document.querySelector(".photo-box");

window.addEventListener("mousemove",(e)=>{

    const x =
    (window.innerWidth/2 - e.clientX)/35;

    const y =
    (window.innerHeight/2 - e.clientY)/35;

    photo.style.transform =
    `rotate(${-x/8}deg)
    translate(${x}px,${y}px)`;

});



/* ==========================================
   FLOATING CARD
========================================== */

const card =
document.querySelector(".floating-card");

window.addEventListener("mousemove",(e)=>{

    const x =
    (window.innerWidth/2 - e.clientX)/70;

    const y =
    (window.innerHeight/2 - e.clientY)/70;

    card.style.transform =
    `translate(${x}px,${y}px)`;

});



/* ==========================================
   PROJECT HOVER
========================================== */

const projects =
document.querySelectorAll(".project-card").forEach(card=>{

    card.addEventListener("mousemove",(e)=>{

        const rect = card.getBoundingClientRect();

    });

});



/* ==========================================
   SMOOTH SCROLL
========================================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

    anchor.addEventListener("click",function(e){

        e.preventDefault();

        document.querySelector(this.getAttribute("href"))
        .scrollIntoView({

            behavior:"smooth"

        });

    });

});