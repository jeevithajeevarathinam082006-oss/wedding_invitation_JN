
const startBtn = document.getElementById("startBtn");

startBtn.addEventListener("click", function () {

    const name = document.getElementById("guestName").value;

    if (name === "") {
        alert("Please enter your name");
        return;
    }

    document.getElementById("welcome-page").style.display = "none";

    document.getElementById("main-page").style.display = "flex";

    document.getElementById("personalGreeting").innerHTML =
        "Dear " + name +
", Your presence would make our special day even more memorable. We warmly invite you to celebrate with us 💖";

});
const nextBtn = document.getElementById("nextBtn");

nextBtn.addEventListener("click", function(){

    const guest =
        document.getElementById("guestName").value;

    document.getElementById("main-page").style.display = "none";

    document.getElementById("thankyou-page").style.display = "flex";

    document.getElementById("thankName").innerHTML =
        "Thank You, " + guest + " 💖";
        createPetals();

});
function createPetals(){

    for(let i=0; i<20; i++){

        let petal =
            document.createElement("div");

        petal.classList.add("petal");

        petal.innerHTML = "🌸";

        petal.style.left =
            Math.random() * 100 + "vw";

        petal.style.animationDuration =
            (3 + Math.random()*5) + "s";

        document.body.appendChild(petal);
    }

}
const eventDate =
new Date("August 24, 2026 18:00:00").getTime();

setInterval(function(){

    const now = new Date().getTime();

    const distance = eventDate - now;

    const days =
    Math.floor(distance / (1000*60*60*24));

    document.getElementById("countdown").innerHTML =
    "⏳ " + days +
    " Days Left For Reception";
},1000);