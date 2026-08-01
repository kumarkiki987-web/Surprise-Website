// ===============================
// Romantic Website JavaScript
// ===============================

// Get all pages
const pages = document.querySelectorAll(".page");

// Show Selected Page
function showPage(pageId) {

    pages.forEach(page => {
        page.classList.remove("active");
    });

    const currentPage = document.getElementById(pageId);

    if (currentPage) {
        currentPage.classList.add("active");

        const card = currentPage.querySelector(".glass-card");

        if (card) {
            card.animate(
                [
                    { transform: "scale(0.9)", opacity: 0 },
                    { transform: "scale(1)", opacity: 1 }
                ],
                {
                    duration: 500,
                    easing: "ease"
                }
            );
        }
    }
}

// ===============================
// Background Music
// ===============================

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

let playing = false;

if (music && musicBtn) {

    musicBtn.addEventListener("click", () => {

        if (playing) {

            music.pause();
            musicBtn.innerHTML = '<i class="fas fa-music"></i>';

        } else {

            music.play().catch(() => {});
            musicBtn.innerHTML = '<i class="fas fa-pause"></i>';

        }

        playing = !playing;

    });

    // Auto Play Music After First Click
    document.body.addEventListener("click", () => {

        if (!playing) {

            music.play().catch(() => {});
            playing = true;
            musicBtn.innerHTML = '<i class="fas fa-pause"></i>';

        }

    }, { once: true });

}

// ===============================
// Floating Hearts
// ===============================

function createHeart() {

    const heart = document.createElement("span");

    heart.innerHTML = "❤";

    Object.assign(heart.style, {

        position: "fixed",
        left: Math.random() * 100 + "vw",
        bottom: "-40px",
        fontSize: (Math.random() * 20 + 15) + "px",
        color: "#ff4d94",
        opacity: "0.8",
        pointerEvents: "none",
        zIndex: "999"

    });

    document.body.appendChild(heart);

    const duration = Math.random() * 3000 + 5000;

    heart.animate(
        [
            {
                transform: "translateY(0) rotate(0deg)",
                opacity: 0.8
            },
            {
                transform: "translateY(-120vh) rotate(360deg)",
                opacity: 0
            }
        ],
        {
            duration,
            easing: "linear"
        }
    );

    setTimeout(() => {
        heart.remove();
    }, duration);

}

setInterval(createHeart, 800);

// ===============================
// Button Hover Effect
// ===============================

document.querySelectorAll(".btn").forEach(btn => {

    btn.addEventListener("mouseenter", () => {
        btn.style.transform = "scale(1.08)";
        btn.style.transition = "0.3s";
    });

    btn.addEventListener("mouseleave", () => {
        btn.style.transform = "scale(1)";
    });

});

// ===============================
// Sparkle Cursor Effect
// ===============================

document.addEventListener("mousemove", e => {

    const sparkle = document.createElement("div");

    Object.assign(sparkle.style, {

        position: "fixed",
        left: e.clientX + "px",
        top: e.clientY + "px",
        width: "6px",
        height: "6px",
        borderRadius: "50%",
        background: "#ff77aa",
        boxShadow: "0 0 15px #ff77aa",
        pointerEvents: "none",
        zIndex: "9999"

    });

    document.body.appendChild(sparkle);

    sparkle.animate(
        [
            { transform: "scale(1)", opacity: 1 },
            { transform: "scale(0)", opacity: 0 }
        ],
        {
            duration: 500
        }
    );

    setTimeout(() => {
        sparkle.remove();
    }, 500);

});

// ===============================
// Heart Pulse Animation
// ===============================

setInterval(() => {

    const icon = document.querySelector(".heart-icon");

    if (icon) {

        icon.animate(
            [
                { transform: "scale(1)" },
                { transform: "scale(1.25)" },
                { transform: "scale(1)" }
            ],
            {
                duration: 700
            }
        );

    }

}, 3000);

// ===============================
// Typing Effect
// ===============================

window.addEventListener("load", () => {

    const heading = document.querySelector("#home h1");

    if (!heading) return;

    const text = heading.textContent;

    heading.textContent = "";

    let i = 0;

    const typing = setInterval(() => {

        heading.textContent += text.charAt(i);

        i++;

        if (i >= text.length) {

            clearInterval(typing);

        }

    }, 90);

});

// ===============================
// Console Message
// ===============================

console.log(
    "%cMade with ❤️ just for someone special.",
    "color:#ff4d94;font-size:18px;font-weight:bold;"
);