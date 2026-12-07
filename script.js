/* =====================================
   A STORY CALLED US
   PANKAJ & SONIKA
===================================== */


/* =====================================
   1. POPUP SYSTEM
===================================== */

function showPopup(emoji, title, message) {

    // Create popup only once
    let overlay = document.getElementById("customPopup");

    if (!overlay) {

        overlay = document.createElement("div");

        overlay.id = "customPopup";
        overlay.className = "popup-overlay";

        overlay.innerHTML = `
            <div class="popup-box">
                <div class="popup-emoji" id="popupEmoji"></div>
                <h2 id="popupTitle"></h2>
                <p id="popupMessage"></p>
                <button class="popup-close" id="popupClose">
                    Close ♡
                </button>
            </div>
        `;

        document.body.appendChild(overlay);

        overlay.querySelector("#popupClose").addEventListener(
            "click",
            closePopup
        );

        overlay.addEventListener("click", event => {
            if (event.target === overlay) closePopup();
        });
    }

    document.getElementById("popupEmoji").textContent = emoji;
    document.getElementById("popupTitle").textContent = title;
    document.getElementById("popupMessage").textContent = message;

    overlay.classList.add("show");
    document.body.style.overflow = "hidden";
}

function closePopup() {

    const overlay = document.getElementById("customPopup");

    if (overlay) overlay.classList.remove("show");

    document.body.style.overflow = "";
}


/* =====================================
   2. HOME PAGE WELCOME
===================================== */

function welcomePopup() {

    showPopup(
        "💗",
        "A Little Surprise!",
        "Pankaj Bhaiya and Sonika Bhabhi, this little corner of the internet was made just for you. Ready to relive some beautiful memories?"
    );

    createHeartBurst();
}

function storyPopup() {

    showPopup(
        "🥹",
        "And the story continues...",
        "Some bonds become more beautiful with every passing day. Here's to your forever!"
    );

}


/* =====================================
   3. FLOATING HEARTS
===================================== */

function createFloatingHeart() {

    const container =
        document.querySelector(".floating-hearts");

    if (!container) return;

    const heart = document.createElement("span");

    const emojis = ["♡", "💕", "💗", "✨", "🌸"];

    heart.textContent =
        emojis[Math.floor(Math.random() * emojis.length)];

    heart.className = "heart";

    heart.style.left = Math.random() * 100 + "%";

    heart.style.fontSize =
        (15 + Math.random() * 18) + "px";

    heart.style.animationDuration =
        (7 + Math.random() * 6) + "s";

    container.appendChild(heart);

    setTimeout(() => heart.remove(), 14000);
}

if (document.querySelector(".floating-hearts")) {
    setInterval(createFloatingHeart, 1000);
}


/* =====================================
   4. HEART EXPLOSION
===================================== */

function createHeartBurst() {

    const emojis = ["💗", "💕", "💖", "✨", "🌸", "🥰"];

    for (let i = 0; i < 25; i++) {

        const heart = document.createElement("span");

        heart.textContent =
            emojis[Math.floor(Math.random() * emojis.length)];

        heart.style.position = "fixed";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.top = Math.random() * 80 + "vh";

        heart.style.fontSize =
            (18 + Math.random() * 20) + "px";

        heart.style.zIndex = "250";
        heart.style.pointerEvents = "none";

        heart.style.transition =
            "transform 2s ease, opacity 2s ease";

        document.body.appendChild(heart);

        requestAnimationFrame(() => {

            heart.style.transform =
                `translate(${Math.random() * 160 - 80}px,
                ${Math.random() * 160 - 80}px) scale(2)`;

            heart.style.opacity = "0";

        });

        setTimeout(() => heart.remove(), 2200);
    }
}


/* =====================================
   5. GALLERY FILTERS
===================================== */

const filterButtons =
    document.querySelectorAll(".filter-btn");

const photoCards =
    document.querySelectorAll(".photo-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        const category = button.dataset.filter;

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        photoCards.forEach(card => {

            const match =
                category === "all" ||
                card.dataset.category === category;

            card.classList.toggle("hidden", !match);

        });

    });

});


/* =====================================
   6. PHOTO LIGHTBOX
===================================== */

const lightbox =
    document.getElementById("lightbox");

const lightboxImage =
    document.getElementById("lightboxImage");

const lightboxCaption =
    document.getElementById("lightboxCaption");

const closeLightbox =
    document.getElementById("closeLightbox");


photoCards.forEach(card => {

    card.addEventListener("click", () => {

        const image = card.querySelector("img");

        const caption = card.querySelector("p");

        if (!lightbox || !image) return;

        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;

        lightboxCaption.textContent =
            caption ? caption.textContent : "";

        lightbox.classList.add("show");

        document.body.style.overflow = "hidden";

    });

});


function closePhoto() {

    if (!lightbox) return;

    lightbox.classList.remove("show");

    lightboxImage.src = "";

    document.body.style.overflow = "";

}


if (closeLightbox) {
    closeLightbox.addEventListener("click", closePhoto);
}


if (lightbox) {

    lightbox.addEventListener("click", event => {

        if (event.target === lightbox) {
            closePhoto();
        }

    });

}


/* =====================================
   7. COUPLE QUIZ
===================================== */

const questions = [

    "Who steals the last bite of food? 🍕",

    "Who takes longer to get ready? 😂",

    "Who takes more photographs? 📸",

    "Who plans more surprises? 🎁",

    "Who falls asleep first during movies? 😴",

    "Who is more likely to win an argument? 🤭",

    "Who orders extra food? 🍰",

    "Who is more dramatic? 🎭",

    "Who says sorry first? 🥹",

    "Who loves surprise gifts more? 🎀"

];

let currentQuestion = 0;


window.answerGame = function(person) {

    const result =
        document.getElementById("gameResult");

    if (!result) return;

    result.textContent =
        "Haha! We knew it! " + person + " 😂💗";

    createHeartBurst();

};


window.nextQuestion = function() {

    currentQuestion =
        (currentQuestion + 1) % questions.length;

    const question =
        document.getElementById("question");

    const result =
        document.getElementById("gameResult");

    if (question) {
        question.textContent = questions[currentQuestion];
    }

    if (result) result.textContent = "";

};


/* =====================================
   8. RANDOM LOVE NOTES
===================================== */

const notes = [

    "You two make ordinary moments extraordinary. ♡",

    "May you always find your favourite person in each other. 💗",

    "The best kind of love feels like home. 🏡",

    "Keep laughing at each other's silly jokes. 😂",

    "May your togetherness always feel like an adventure. ✨",

    "Two beautiful souls, one wonderful journey. 🌸",

    "May every tomorrow be sweeter than yesterday. 💕",

    "Your story is our favourite kind of magic. 🥹",

    "Here's to a lifetime of choosing each other. 💍",

    "May your smiles never run out. 🌷"

];


window.loveNote = function() {

    const result =
        document.getElementById("loveResult");

    if (!result) return;

    const random =
        Math.floor(Math.random() * notes.length);

    result.textContent = notes[random];

};


/* =====================================
   9. BIG SURPRISE
===================================== */

window.bigSurprise = function() {

    showPopup(
        "🎉💗",
        "A Lifetime of Happiness!",
        "Pankaj Bhaiya & Sonika Bhabhi, may your life always be filled with love, laughter, adventures and countless beautiful memories. We love you both!"
    );

    createHeartBurst();

};


/* =====================================
   10. OPEN PERSONAL LETTER
===================================== */

window.openLetter = function() {

    const envelope =
        document.getElementById("envelope");

    const letter =
        document.getElementById("letterContent");

    if (!letter || !envelope) return;

    envelope.style.display = "none";

    letter.classList.add("show");

    letter.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

    createHeartBurst();

};


/* =====================================
   11. FINAL SURPRISE
===================================== */

window.finalPopup = function() {

    showPopup(
        "🤗💖",
        "Sending You Both a Big Hug!",
        "Happy Anniversary, Pankaj Bhaiya and Sonika Bhabhi! Keep smiling, keep loving and keep making beautiful memories. Lots of love from your favourite little sibling!"
    );

    createHeartBurst();

};


/* =====================================
   12. ESCAPE KEY
===================================== */

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        closePopup();
        closePhoto();

    }

});