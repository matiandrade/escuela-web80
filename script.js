const pads = document.querySelectorAll(".pad");
const patternText = document.getElementById("pattern");
const clearButton = document.getElementById("clearPattern");

let pattern = [];

const notes = {
  do: 261.63,
  re: 293.66,
  mi: 329.63,
  fa: 349.23,
  sol: 392.00,
  la: 440.00
};

function playTone(frequency) {
  const audioContext = new (window.AudioContext || window.webkitAudioContext)();
  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();

  oscillator.type = "sine";
  oscillator.frequency.value = frequency;

  oscillator.connect(gain);
  gain.connect(audioContext.destination);

  gain.gain.setValueAtTime(0.2, audioContext.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.5);

  oscillator.start();
  oscillator.stop(audioContext.currentTime + 0.5);
}

pads.forEach((pad) => {
  pad.addEventListener("click", () => {
    const sound = pad.dataset.sound;
    pattern.push(sound.toUpperCase());
    patternText.textContent = pattern.join(" - ");
    playTone(notes[sound]);
  });
});

clearButton.addEventListener("click", () => {
  pattern = [];
  patternText.textContent = "Tocá los pads para crear una secuencia.";
});