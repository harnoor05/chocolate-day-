document.addEventListener("DOMContentLoaded", () => {
  const startBtn = document.getElementById("startBtn");
  const loveBtn = document.getElementById("loveBtn");
  const welcome = document.getElementById("welcome");
  const card = document.getElementById("card");
  const videoCard = document.getElementById("videoCard");
  const chocoContainer = document.querySelector(".chocolate-container");

  let chocoInterval;

  // START BUTTON
  startBtn.addEventListener("click", () => {
    welcome.style.display = "none";
    card.classList.remove("hidden");

    if (!chocoInterval) {
      chocoInterval = setInterval(createChocolateEmoji, 800);
    }
  });

  // LOVE BUTTON → SHOW VIDEO
  loveBtn.addEventListener("click", () => {
    card.classList.add("hidden");
    videoCard.classList.remove("hidden");

    clearInterval(chocoInterval);
    chocoContainer.innerHTML = "";

    const video = document.getElementById("loveVideo");
    video.muted = false;
    video.play();
  });

  // 🍫 EMOJI FLOAT (NO IMAGE)
  function createChocolateEmoji() {
    const choco = document.createElement("span");
    choco.className = "choco";
    choco.innerText = "🍫";

    choco.style.left = Math.random() * 100 + "vw";
    choco.style.animationDuration = 4 + Math.random() * 3 + "s";

    chocoContainer.appendChild(choco);

    setTimeout(() => {
      choco.remove();
    }, 7000);
  }
});
