/*=========================
    SCROLL TO TOP
=========================*/

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {
        topBtn.style.display = "flex";
    } else {
        topBtn.style.display = "none";
    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/*=========================
    HEADER SHADOW
=========================*/

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {
        header.style.boxShadow = "0 10px 30px rgba(0,0,0,.08)";
    } else {
        header.style.boxShadow = "none";
    }

});


/*=========================
      COUNTER
=========================*/

function counter(id, end, speed) {

    let value = 0;

    const element = document.getElementById(id);

    const update = () => {

        value++;

        element.innerHTML = value + "+";

        if (value < end) {

            setTimeout(update, speed);

        }

    };

    update();

}

counter("customer-count",500,5);

counter("product-count",30,40);

counter("service-count",365,8);
/*=========================
    SCROLL REVEAL
=========================*/

const revealElements = document.querySelectorAll(
".product-card,.about,.payment-card,.contact-card,.review-card,.faq-item,.video-box,.info-card"
);

function revealOnScroll(){

const windowHeight = window.innerHeight;

revealElements.forEach((el)=>{

const top = el.getBoundingClientRect().top;

if(top < windowHeight - 100){

el.style.opacity = "1";
el.style.transform = "translateY(0)";

}

});

}

revealElements.forEach((el)=>{

el.style.opacity = "0";
el.style.transform = "translateY(60px)";
el.style.transition = ".8s ease";

});

window.addEventListener("scroll",revealOnScroll);

revealOnScroll();


/*=========================
      GREETING
=========================*/

const hour = new Date().getHours();

let message = "";

if(hour < 12){

message = "🌞 Good Morning! Welcome to Samaul Shop";

}else if(hour < 18){

message = "☀️ Good Afternoon! Welcome to Samaul Shop";

}else{

message = "🌙 Good Evening! Welcome to Samaul Shop";

}

console.log(message);


/*=========================
      SHOP STATUS
=========================*/

const currentHour = new Date().getHours();

if(currentHour >= 7 && currentHour < 22){

console.log("🟢 Shop is Open");

}else{

console.log("🔴 Shop is Closed");

}