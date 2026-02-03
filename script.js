document.addEventListener("DOMContentLoaded", () => {
  const checkbox = document.getElementById("messageState");
  const message = document.querySelector(".message");
  const heart = document.querySelector(".heart");
  const container = document.querySelector(".container");

  if (!checkbox || !message || !heart || !container) return;

  checkbox.addEventListener("change", () => {
    // reset animation classes
    message.classList.remove("openNor", "closeNor");
    heart.classList.remove("openHer", "closeHer", "openedHer");

    if (checkbox.checked) {
      message.classList.remove("closed", "no-anim");
      message.classList.add("openNor");

      heart.classList.remove("no-anim");
      heart.classList.add("openHer");

      container.style.backgroundColor = "#f48fb1";
    } else {
      message.classList.remove("no-anim");
      message.classList.add("closeNor");

      heart.classList.remove("no-anim");
      heart.classList.add("closeHer");

      container.style.backgroundColor = "#fce4ec";
    }
  });

  // after message animation ends
  message.addEventListener("animationend", () => {
    if (message.classList.contains("closeNor")) {
      message.classList.add("closed");
    }
    message.classList.remove("openNor", "closeNor");
    message.classList.add("no-anim");
  });

  // after heart animation ends
  heart.addEventListener("animationend", () => {
    if (!heart.classList.contains("closeHer")) {
      heart.classList.add("openedHer", "beating");
    } else {
      heart.classList.add("no-anim");
      heart.classList.remove("beating");
    }
    heart.classList.remove("openHer", "closeHer");
  });
});
