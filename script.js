
const pages = document.querySelectorAll(".page");
const counter = document.getElementById("counter");
const hearts = document.getElementById("hearts");

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const answers = document.querySelector(".answers");

const response = document.getElementById("response");
const goodbye = document.getElementById("goodbyeMessage");

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

let currentPage = 0;
let noClicks = 0;
let responseSent = false;

// ===== EMAILJS =====

emailjs.init({
  publicKey: "jnHOmMw3klq3UEJ-r"
});

async function sendNotification(choice) {
  if (responseSent) return;

  responseSent = true;

  try {
    await emailjs.send(
      "service_kdkyk39",
      "template_auik6b5",
      {
        choice: choice,
        time: new Date().toLocaleString("en-IN")
      }
    );

    console.log("Email sent successfully");

  } catch (error) {
    responseSent = false;
    console.error("Email failed:", error);
  }
}

// ===== MUSIC =====

async function startMusic() {
  try {
    await music.play();
    musicBtn.textContent = "♫ Music ON";
  } catch (error) {
    musicBtn.textContent = "♫ Tap for Music";
  }
}

musicBtn.addEventListener("click", async () => {
  if (music.paused) {
    await startMusic();
  } else {
    music.pause();
    musicBtn.textContent = "♫ Music OFF";
  }
});

// ===== PAGE NAVIGATION =====

function showPage(index) {
  if (index < 0 || index >= pages.length) return;

  pages[currentPage].classList.remove("active");

  currentPage = index;
  pages[currentPage].classList.add("active");

  counter.textContent =
    `${currentPage + 1} / ${pages.length}`;

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

document.querySelectorAll("[data-next]").forEach(button => {
  button.addEventListener("click", () => {
    startMusic();
    showPage(currentPage + 1);
  });
});

document.querySelectorAll(".back").forEach(button => {
  button.addEventListener("click", () => {
    showPage(currentPage - 1);
  });
});

// ===== FLOATING HEARTS =====

function createHeart() {
  const heart = document.createElement("span");

  heart.className = "floating-heart";
  heart.textContent =
    Math.random() > 0.5 ? "♥" : "♡";

  heart.style.left =
    Math.random() * 100 + "vw";

  heart.style.fontSize =
    (12 + Math.random() * 18) + "px";

  heart.style.animationDuration =
    (4 + Math.random() * 5) + "s";

  hearts.appendChild(heart);

  setTimeout(() => heart.remove(), 9000);
}

setInterval(createHeart, 450);

// ===== YES BUTTON =====

yesBtn.addEventListener("click", async () => {
  if (responseSent) return;

  yesBtn.disabled = true;
  noBtn.disabled = true;

  response.textContent =
    "Thank you for giving me a chance ❤️";

  showPage(pages.length - 1);

  for (let i = 0; i < 25; i++) {
    setTimeout(createHeart, i * 100);
  }

  await sendNotification("YES");
});

// ===== NO BUTTON MOVEMENT =====

noBtn.addEventListener("click", async () => {
  if (responseSent) return;

  noClicks++;

  if (noClicks <= 4) {
    response.textContent = "Take your time ♡";

    const maxLeft = Math.max(
      0,
      answers.clientWidth - noBtn.offsetWidth
    );

    const maxTop = Math.max(
      0,
      answers.clientHeight - noBtn.offsetHeight
    );

    noBtn.style.position = "absolute";

    noBtn.style.left =
      Math.random() * maxLeft + "px";

    noBtn.style.top =
      Math.random() * maxTop + "px";

  } else {
    yesBtn.disabled = true;
    noBtn.disabled = true;

    response.textContent =
      "Thank you for being honest ♡";

    goodbye.classList.add("show");

    await sendNotification("NO");
  }
});

// ===== RESTART =====

document.getElementById("restartBtn")
  .addEventListener("click", () => {
    noClicks = 0;
    responseSent = false;

    yesBtn.disabled = false;
    noBtn.disabled = false;

    noBtn.style.position = "";
    noBtn.style.left = "";
    noBtn.style.top = "";

    goodbye.classList.remove("show");
    response.textContent = "";

    showPage(0);
  });

