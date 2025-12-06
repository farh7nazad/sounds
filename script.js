const soundMap = {
    dog: "Sounds/dog.wav",
    clap: "Sounds/clap.wav",
    pop: "Sounds/pop.wav",
    laugh: "Sounds/laugh.wav",
    bell: "Sounds/bell.wav",
    snap: "Sounds/snap.wav"
};

let currentVolume = 1;
let isMuted = false;
let activeAudios = [];

const buttons = document.querySelectorAll(".sound-btn");
const volumeControl = document.getElementById("volume");
const muteBtn = document.getElementById("mute-btn");
const stopAllBtn = document.getElementById("stop-all");

// console.log(volumeSlider)

for(let i = 0; i < buttons.length; i++){
    console.log(buttons[i].textContent)
    let audio = new Audio(`${buttons[i].textContent}.wav`)
    buttons[i].addEventListener('click',()=>{

        audio.play()
        .then(() => console.log("Playing sound..."))
        .catch(err => console.error("Playback failed:", err));
        audio.volume = parseFloat(volumeControl.value);
        
        // Listen for slider changes
        volumeControl.addEventListener('input', function () {
          const newVolume = parseFloat(this.value);
        
          // Ensure volume is within valid range
          if (newVolume >= 0 && newVolume <= 1) {
            audio.volume = newVolume;
          }
        });
    })
    stopAllBtn.addEventListener('click' , stopAudio())
    
    function stopAudio() {
          audio.pause();
          audio.currentTime = 0; // Reset to beginning
    }
}

// Set initial volume