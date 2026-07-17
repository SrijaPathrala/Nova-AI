// ==========================
// ELEMENTS
// ==========================

const navbar = document.querySelector("header");
const topBtn = document.getElementById("topBtn");

// ==========================
// NAVBAR ON SCROLL
// ==========================

function navbarEffect(){

    if(window.scrollY > 100){

        navbar.style.background = "rgba(11,16,32,.9)";
        navbar.style.boxShadow = "0 10px 25px rgba(0,0,0,.35)";

    }

    else{

        navbar.style.background = "rgba(11,16,32,.55)";
        navbar.style.boxShadow = "none";

    }

}

// ==========================
// SCROLL BUTTON
// ==========================

function topButton(){

    if(window.scrollY > 400){

        topBtn.style.display = "block";

    }

    else{

        topBtn.style.display = "none";

    }

}
// ==========================
// SCROLL REVEAL
// ==========================

const reveals = document.querySelectorAll(".reveal");

function revealSections(){

    console.log("Running reveal");

    reveals.forEach((section)=>{

        console.log(section);

        const windowHeight = window.innerHeight;

        const revealTop = section.getBoundingClientRect().top;

        console.log(revealTop);

        if(revealTop < windowHeight - 100){

            section.classList.add("active");

        }

    });

}
// ==========================
// EVENTS
// ==========================

window.addEventListener("scroll",()=>{

    navbarEffect();

    topButton();

    revealSections();

});

topBtn.addEventListener("click",()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});
revealSections();
// ==========================
// FAQ
// ==========================

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item)=>{

    const button = item.querySelector(".faq-question");

    button.addEventListener("click",()=>{

        item.classList.toggle("active");

    });

});