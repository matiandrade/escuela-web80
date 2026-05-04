const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const pads = document.querySelectorAll(".pad[data-frequency]");
const patternText = document.getElementById("pattern");
const clearButton = document.getElementById("clearPattern");

let sequence = [];
let audioContext;

function getAudioContext() {
  if (!audioContext) {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
  }

  if (audioContext.state === "suspended") {
    audioContext.resume();
  }

  return audioContext;
}

function playTone(frequency) {
  const context = getAudioContext();
  const oscillator = context.createOscillator();
  const gain = context.createGain();

  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(frequency, context.currentTime);

  gain.gain.setValueAtTime(0.0001, context.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.28, context.currentTime + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.55);

  oscillator.connect(gain);
  gain.connect(context.destination);

  oscillator.start(context.currentTime);
  oscillator.stop(context.currentTime + 0.56);
}

function updateSequence() {
  if (!patternText) return;

  patternText.textContent = sequence.length
    ? sequence.join(" - ")
    : "Tocá los pads para crear una secuencia.";
}

pads.forEach((pad) => {
  pad.addEventListener("click", () => {
    const note = pad.dataset.note;
    const frequency = Number(pad.dataset.frequency);

    if (!note || !frequency) return;

    sequence.push(note);
    updateSequence();
    playTone(frequency);

    pad.classList.add("is-playing");
    window.setTimeout(() => pad.classList.remove("is-playing"), 180);
  });
});

if (clearButton) {
  clearButton.addEventListener("click", () => {
    sequence = [];
    updateSequence();
  });
}
