const buttons = document.querySelectorAll(".sound-btn");
const volumeSlider = document.getElementById("volume");
const muteBtn = document.getElementById("muteBtn");

let currentVolume = 1;
buttons.forEach((btn) => {


  btn.addEventListener("click", () => {
    const soundFile = btn.getAttribute("data-sound");

    const audio = new Audio(soundFile);

    audio.volume = currentVolume; 
    audio.play();
  });
});


volumeSlider.addEventListener("input", (e) => {
  currentVolume = e.target.value;
});


muteBtn.addEventListener("click", () => {
  if (currentVolume > 0) {

    currentVolume = 0;
    volumeSlider.value = 0;
    muteBtn.textContent = "Unmute 🔊";
  } else {
    currentVolume = 1;
    volumeSlider.value = 1;
    muteBtn.textContent = "Mute 🔇";
  }
});
