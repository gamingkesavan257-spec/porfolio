const words = ["AI DEVELOPER |", "FRONTEND DEVELOPER |", "PYTHON DEVELOPER |"];
let wordIndex = 0;
let charIndex = 0;
const typingElement = document.getElementById("typing");
const typingSpeed = 150;
const erasingSpeed = 20;
const delayBetweenWords = 1000;

function type() {
  if (charIndex < words[wordIndex].length) {
    typingElement.textContent += words[wordIndex].charAt(charIndex);
    charIndex++;
    setTimeout(type, typingSpeed);
  } else {
    setTimeout(erase, delayBetweenWords);
  }
}

function erase() {
  if (charIndex > 0) {
    typingElement.textContent = words[wordIndex].substring(0, charIndex - 1);
    charIndex--;
    setTimeout(erase, erasingSpeed);
  } else {
    wordIndex = (wordIndex + 1) % words.length;
    setTimeout(type, typingSpeed);
  }
}

document.addEventListener("DOMContentLoaded", type);

const menuBtn = document.getElementById("menu-btn");
const sidebar = document.getElementById("sidebar");

menuBtn.addEventListener("click", () => {
  menuBtn.classList.toggle("open");
  sidebar.classList.toggle("open");
});