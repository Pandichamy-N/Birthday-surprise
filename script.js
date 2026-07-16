// Surprise Popup

const surpriseBtn = document.getElementById("surpriseBtn");
const popup = document.getElementById("popup");

surpriseBtn.addEventListener("click", () => {
    popup.style.display = "flex";
});

// Close Popup

function closePopup() {
    popup.style.display = "none";
}

// Smooth Fade Animation

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }

    });

}, {
    threshold: 0.1
});

// Animate Sections

document.querySelectorAll(
    ".gallery, .love-letter, .timeline, .reasons, .final-section"
).forEach((section) => {

    section.style.opacity = "0";
    section.style.transform = "translateY(50px)";
    section.style.transition = "all 1s ease";

    observer.observe(section);

});

// Welcome Message

window.onload = () => {

    setTimeout(() => {

        alert(
            `💜 Happiest Birthday Dii Thangoww 💜

Welcome to your special surprise!

Made with love by Your Loveable Bava ❤️`
        );

    }, 1000);

};

// Floating Hearts Generator

const heartsContainer = document.querySelector(".hearts");

setInterval(() => {

    const heart = document.createElement("span");

    heart.innerHTML = "💜";

    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.top = "-20px";
    heart.style.fontSize =
        Math.random() * 20 + 15 + "px";

    heart.style.opacity = "0.8";
    heart.style.zIndex = "999";

    document.body.appendChild(heart);

    let position = -20;

    const fall = setInterval(() => {

        position += 3;

        heart.style.top = position + "px";

        if (position > window.innerHeight) {

            clearInterval(fall);
            heart.remove();

        }

    }, 20);

}, 800);

// Final Surprise Effect

surpriseBtn.addEventListener("mouseover", () => {

    surpriseBtn.style.transform = "scale(1.1)";

});

surpriseBtn.addEventListener("mouseout", () => {

    surpriseBtn.style.transform = "scale(1)";

});

// Console Secret Message 😍

console.log(
    "💜 Happiest Birthday Dii Thangamayilee 💜\nMade with Love by Your Loveable Bava ❤️"
);
const startDate = new Date("2024-12-04");

function updateLoveCounter() {

    const today = new Date();

    const difference =
        today - startDate;

    const days =
        Math.floor(
            difference /
            (1000 * 60 * 60 * 24)
        );

    document.getElementById(
        "daysTogether"
    ).innerHTML =

        `
💜 Together For

<h1>${days}</h1>

Days ❤️
`;

}

updateLoveCounter();
function secretLove() {
    alert(

        ` My Dear Loveable Pondatti...
        You are the most beautiful person in my life. Your smile lights up my world, and your love fills my heart with joy. I am grateful for every moment we share together. You are my everything, and I promise to cherish and love you forever.
        Once Again I wish Happiest birthday Dii Thangoww... ❤️`
    )
}
const text = "💜 ";

let i = 0;

function typeWriter() {

    if (i < text.length) {
        document.getElementById("typing-text").innerHTML += text.charAt(i);
        i++;
        setTimeout(typeWriter, 100);
    }
}
typeWriter();

const startDate1 = new Date("2024-12-04");

function updateCounter() {

    const today = new Date();
    const diff = today - startDate;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    document.getElementById("daysTogether").innerHTML = `${days} Days`;

}
updateCounter();

const photos = [
    "images/img.1.jpeg", "💜 Happy Birthday Dii Thangamayilee 💜",
    "images/img.2.jpeg", "🎉 Our Second Celebration 🎉",
    "images/img.3.jpeg", "🌹 A Beautiful Moment Together 🌹",
    "images/img.4.jpeg", "💑 Forever In Love 💑",
    "images/img.5.jpeg", "✨ Our Journey Begins ✨",
    "images/img.6.jpeg", "💖 Cherished Memories 💖",
    "images/img.7.jpeg", "🌈 Together We Shine 🌈"
];
let current = 0;
setInterval(() => {
    current++;
    if (current >= photos.length) current = 0;
    document.getElementById("slider-image").src = photos[current];
}, 3000);

const reasons = [
    "Your smile 😊",
    "Your kindness 💖",
    "Your laughter 😂",
    "Your love ❤️",
    "Your support 🤗",
    "Your inspiration 🌟",
    "Your voice 🎶",
    "Your presence 🥰",
    "Your warmth ☀️"
];
function nextReason() {
    const random =
        Math.floor(Math.random() * reasons.length);
    document.getElementById("reasonBox").innerHTML = reasons[random];
}

function showFireworks() {
    alert("🎆 Happiest Birthday Dii Thangoww! 🎆\nMay your day be filled with love, joy, and unforgettable memories! ❤️");
}

/*
 window.onload = () => {
    setTimeout(() => {
        document.getElementById("loader").style.display = "none";
    }, 2500);
} 

*/