
const pages = document.querySelectorAll(".page");
const counter = document.getElementById("counter");
const hearts = document.getElementById("hearts");

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const answers = document.getElementById("answers");

const response = document.getElementById("response");
const goodbye = document.getElementById("goodbyeMessage");

const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

let currentPage = 0;
let responseSent = false;

// ===== EMAILJS INITIALIZATION =====

emailjs.init({
  publicKey: "jnHOmMw3klq3UEJ-r"
});

// ===== SEND EMAIL NOTIFICATION =====

async function sendNotification(choice) {
  if (responseSent) return;

  responseSent = true;

  const templateParams = {
    choice: choice,
    time: new Date().toLocaleString("en-IN")
  };

  try {
    await emailjs.send(
      "service_kdkyk39",
      "template_auik6b5",
      templateParams
    );

    console.log("Response email sent successfully.");

  } catch (error) {
    responseSent = false;
    console.error("Email sending failed:", error);
  }
}

// ===== BACKGROUND MUSIC =====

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

// NEXT BUTTONS

document.querySelectorAll("[data-next]").forEach(button => {
  button.addEventListener("click", () => {
    startMusic();
    showPage(currentPage + 1);
  });
});

// BACK BUTTONS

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

  setTimeout(() => {
    heart.remove();
  }, 9000);
}

setInterval(createHeart, 450);

// ===== YES BUTTON =====

yesBtn.addEventListener("click", async () => {
  if (responseSent) return;

  yesBtn.disabled = true;
  noBtn.disabled = true;

  showPage(pages.length - 1);

  for (let i = 0; i < 60; i++) {
    setTimeout(createHeart, i * 100);
  }

  await sendNotification("YES");
});

// ===== NO BUTTON =====

noBtn.addEventListener("click", async () => {
  if (responseSent) return;

  yesBtn.disabled = true;
  noBtn.disabled = true;

  goodbye.classList.add("show");

  response.textContent =
    "Thank you for being honest. I respect your choice.";

  await sendNotification("NO");
});

// ===== RESTART WEBSITE =====

document.getElementById("restartBtn")
  .addEventListener("click", () => {

    noBtn.disabled = false;
    yesBtn.disabled = false;

    goodbye.classList.remove("show");
    response.textContent = "";

    showPage(0);
  });
