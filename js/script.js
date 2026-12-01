// Toggle Menu Mobile (Hamburger)
function hamburg() {
    const navbar = document.querySelector(".dropdown");
    if (navbar) {
        navbar.style.transform = "translateY(0px)";
    }
}

function cancel() {
    const navbar = document.querySelector(".dropdown");
    if (navbar) {
        navbar.style.transform = "translateY(-500px)";
    }
}

// ==========================================
// 1. ANIMASI MENULIS (TYPEWRITER EFFECT)
// ==========================================
const texts = [
    "Tuan Muda",
    "Gabuters",
    "Orang Baik"
];

const speed = 100;
const textElements = document.querySelector(".typewriter-text");

let textIndex = 0;
let characterIndex = 0;

function typeWriter() {
    if (!textElements) return; // Cegah error di halaman tanpa typewriter

    if (characterIndex < texts[textIndex].length) {
        textElements.textContent += texts[textIndex].charAt(characterIndex);
        characterIndex++;
        setTimeout(typeWriter, speed);
    } else {
        setTimeout(eraseText, 1200);
    }
}

function eraseText() {
    if (!textElements) return;

    if (textElements.textContent.length > 0) {
        textElements.textContent = textElements.textContent.slice(0, -1);
        setTimeout(eraseText, 50);
    } else {
        textIndex = (textIndex + 1) % texts.length;
        characterIndex = 0;
        setTimeout(typeWriter, 400);
    }
}

// ==========================================
// 2. ANIMASI SENTUHAN / KLIK (BLUE RIPPLE & SPARKS)
// ==========================================
function initTouchAnimation() {
    // Suntikkan CSS animasi sentuhan secara otomatis
    const style = document.createElement("style");
    style.textContent = `
        .touch-ripple {
            position: fixed;
            border-radius: 50%;
            border: 2px solid rgb(0, 119, 255);
            box-shadow: 0 0 12px rgba(0, 119, 255, 0.8);
            pointer-events: none;
            transform: translate(-50%, -50%) scale(0);
            animation: rippleExpand 0.6s ease-out forwards;
            z-index: 9999;
        }

        .touch-spark {
            position: fixed;
            width: 5px;
            height: 5px;
            border-radius: 50%;
            background: rgb(0, 162, 255);
            box-shadow: 0 0 8px rgb(0, 119, 255);
            pointer-events: none;
            z-index: 9999;
            animation: sparkFly 0.55s ease-out forwards;
        }

        @keyframes rippleExpand {
            0% {
                width: 10px;
                height: 10px;
                opacity: 1;
                transform: translate(-50%, -50%) scale(0.5);
            }
            100% {
                width: 70px;
                height: 70px;
                opacity: 0;
                transform: translate(-50%, -50%) scale(1.4);
            }
        }

        @keyframes sparkFly {
            0% {
                opacity: 1;
                transform: translate(-50%, -50%) scale(1);
            }
            100% {
                opacity: 0;
                transform: translate(calc(-50% + var(--dx)), calc(-50% + var(--dy))) scale(0);
            }
        }
    `;
    document.head.appendChild(style);

    // Fungsi pembuat efek saat layar disentuh atau diklik
    function createTouchEffect(x, y) {
        // Lingkaran gelombang (Ripple)
        const ripple = document.createElement("span");
        ripple.className = "touch-ripple";
        ripple.style.left = `${x}px`;
        ripple.style.top = `${y}px`;
        document.body.appendChild(ripple);
        setTimeout(() => ripple.remove(), 600);

        // 6 percikan partikel kecil menyebar
        const sparkCount = 6;
        for (let i = 0; i < sparkCount; i++) {
            const spark = document.createElement("span");
            spark.className = "touch-spark";
            const angle = (Math.PI * 2 * i) / sparkCount + (Math.random() * 0.5);
            const distance = 25 + Math.random() * 25;
            const dx = Math.cos(angle) * distance;
            const dy = Math.sin(angle) * distance;

            spark.style.left = `${x}px`;
            spark.style.top = `${y}px`;
            spark.style.setProperty("--dx", `${dx}px`);
            spark.style.setProperty("--dy", `${dy}px`);

            document.body.appendChild(spark);
            setTimeout(() => spark.remove(), 550);
        }
    }

    // Dukung klik mouse (desktop) & sentuhan jari (mobile)
    document.addEventListener("pointerdown", (e) => {
        createTouchEffect(e.clientX, e.clientY);
    });
}

// Jalankan semua saat halaman siap
document.addEventListener("DOMContentLoaded", () => {
    if (textElements) {
        typeWriter();
    }
    initTouchAnimation();
});
