const envelope = document.getElementById("envelope-container");
const playSongButton = document.getElementById("play-button");
const letterWindow = document.querySelector(".letter-window");
const letter = document.getElementById("letter-container");
const noBtn = document.querySelector(".no-btn");
const yesBtn = document.querySelector(".yes-btn");
const letterWindowSteps = document.getElementById("letter-window-steps");
const letterWindowStepsForm = document.getElementById("letter-window-steps-form");
const letterWindowStepsactivity = document.getElementById("letter-window-steps-activity");
const letterWindowStepsResult = document.getElementById("letter-window-steps-result");
const letterTitleSteps = document.getElementById("letter-title-steps");
const nextArrow = document.getElementById("next-arrow");
const nextArrow2 = document.getElementById("next-arrow-2");
const noWrapper = document.querySelector(".no-wrapper");
const activitySelect = document.querySelectorAll(".activity");
const resultDatetime = document.getElementById("resultDatetime");
const resultactivity = document.getElementById("resultactivity");

const title = document.getElementById("letter-title");
const dogImg = document.getElementById("letter-dog");
let dogImg2 = document.getElementById("letter-dog-2");
const buttons = document.getElementById("letter-buttons");
const finalText = document.getElementById("final-text");

const song = document.getElementById("song");
const popsound = document.getElementById("popsound");
const pageturnsound = document.getElementById("pageturnsound");
song.volume=0.05;
popsound.volume=0.2;
pageturnsound.volume=0.15;

let time = "";
let date = "";
let activity = "";

/* playSongButton.addEventListener("click", (e) => {
    song.loop = true;
    song.play();
});

playSongButton.addEventListener("touchend", (e) => {
    song.loop = true;
    song.play();
}); */

envelope.addEventListener("click", () => {
    song.loop = true;
    song.play();
    envelope.style.display = "none";
    letter.style.display = "flex";
    pageturnsound.play();
    setTimeout( () => {
        document.querySelector(".letter-window").classList.add("open");
    },50);
});

nextArrow.addEventListener("click", () => {
    dogImg2.src = "./assets/images/dogeat.gif"
    nextArrow2.style.display = "block";
    letterWindowStepsactivity.style.display = "grid";
    letterWindowStepsForm.style.display = "none";
    letterTitleSteps.textContent = "What would you like to do ?"
    nextArrow.style.display = "none";
    popsound.play();
    let time = 0;
    activitySelect.forEach(item => {
        const element = item;
        setTimeout(() => {
            element.style.transform = "scale(1)";
        }, time);
        item.addEventListener("click", function () {
            activitySelect.forEach(el => {
                el.classList.remove("selected");
            });
            this.classList.add("selected");
            activity = this.getAttribute("data-attribute");
        });
        time += 100;
    });
});

nextArrow2.addEventListener("click", () => {
    dogImg2.style.display = "none";
    popsound.play();
    letterWindowStepsactivity.style.display = "none";
    letterWindowStepsResult.style.display = "flex";
    letterTitleSteps.style.display = "none";
    const date = document.getElementById("fdate").value; // ex: 2026-06-22
    const time = document.getElementById("ftime").value; // ex: 22:30
    const datetime = new Date(`${date}T${time}`);
    const formattedDate = datetime.toLocaleDateString("en-EN", {
        day: "numeric",
        month: "long",
        year: "numeric"
    });
    const formattedTime = datetime.toLocaleTimeString("en-EN", {
        hour: "2-digit",
        minute: "2-digit"
    });
    resultDatetime.textContent = "Date and time - " + formattedDate + " " + formattedTime;
    resultactivity.textContent = "Let's do " + activity;
    nextArrow2.style.display = "none";
});


noBtn.addEventListener("mouseover", () => {
    const min = 400;
    const max = 500;

    const distance = Math.random() * (max - min) + min;
    const angle = Math.random() * Math.PI * 2;

    const moveX = Math.cos(angle) * distance;
    const moveY = Math.sin(angle) * distance;

    noBtn.style.transition = "transform 0.3s ease";
    noBtn.style.transform = `translate(${moveX}px, ${moveY}px)`;
});


yesBtn.addEventListener("click", () => {
    popsound.play();

    letterWindow.style.animationName = "toThePit";
    letterWindow.style.animationDuration = "1.1s";
    letterWindowSteps.style.position = "absolute";
    letterWindowSteps.style.animationName = "toTheShow";
    letterWindowSteps.style.animationDuration = "1s";
    letterWindowSteps.style.display = "flex";
    setTimeout(() => {
        letterWindow.style.display = "none";
        letterWindowSteps.style.position = "relative";
    }, 1000);

    confetti({
        particleCount: 300,
        spread: 180,
        origin: { x: 1, y: 0.9 },
        startVelocity: 120
    });

    confetti({
        particleCount: 300,
        spread: 180,
        origin: { x: 0, y: 0.9 },
        startVelocity: 120
    });
});

const heartsContainer = document.getElementById("hearts-container");
function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");

    // Taille aléatoire
    const size = Math.random() * 30 + 20;
    heart.style.width = `${size}px`;
    heart.style.height = `${size}px`;

    // Position aléatoire
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.top = `${Math.random() * 100}%`;

    // Rotation aléatoire
    heart.style.transform = `rotate(${Math.random() * 360}deg)`;


    heartsContainer.appendChild(heart);

    heart.addEventListener("animationend", () => {
        heart.remove();
    });
}
setInterval(createHeart, 1400);

const giftsWrapper = document.getElementById("gifts-wrapper");
const giftsWrapperChildren = giftsWrapper.querySelectorAll(".gift-wrapper");
giftsWrapper.addEventListener("click", (e) => {
    const giftWrapper = e.target.closest(".gift-wrapper");
    if (e.target.tagName !== "IMG") return;
    if (giftWrapper.classList.contains("disabled")) return;
    giftsWrapperChildren.forEach(gift => {
        if (giftWrapper.dataset.id !== gift.dataset.id) {
            gift.classList.add("disabled");
            gift.style.filter = "grayscale(1)"
        }
    });
    const gift = giftWrapper.querySelectorAll("img");
    let firstImg = gift[0];
    let secondImg = gift[1];
    let thirdImg = gift[2];
    firstImg.style.transition = "opacity 2s linear"
    firstImg.style.opacity = 0;
    secondImg.style.opacity = 1;
    setTimeout(() => {
        thirdImg.style.opacity = 1;
        secondImg.style.opacity = 0;
        firstImg.style.display = "none";
        secondImg.style.display = "none";
    }, 2000);
});