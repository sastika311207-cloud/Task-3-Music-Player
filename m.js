
// Get HTML elements
const audio = document.getElementById("audio");
const playBtn = document.getElementById("playBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const songTitle = document.getElementById("songTitle");
const artistName = document.getElementById("artistName");
const albumImage = document.getElementById("albumImage");

const progressBar = document.getElementById("progressBar");
const currentTime = document.getElementById("currentTime");
const duration = document.getElementById("duration");

const volumeBar = document.getElementById("volumeBar");
const muteBtn = document.getElementById("muteBtn");

// Song details
const songs = [
    {
        title: "Remo",
        artist: "Anirudh Ravichander",
        file: "song1.mp3",
        image: "https://i.pinimg.com/originals/ff/30/ac/ff30ac534befd5a76bdb75ec400aa28a.jpg"
    },
     {
        title: "Sita Ramam",
        artist: " Vishal Chandrashekhar",
        file: "song3.mp3",
        image: "https://www.sakshi.com/gallery_images/2022/08/5/Sita%20Ramam%20Movie%20HD%20Images-10.jpg"
     },
    {
        title: "Hey Sinamika",
        artist: "Govind Vasantha",
        file: "song2.mp3",
        image: "https://www.cinematerial.com/p/500x/b2udsalr/hey-sinamika-indian-movie-poster.jpg?v=1733464114"
    },
    
    {
        title:"Theri",
        artist:"G.V. Prakash Kumar",
        file:"song4.mp3",
        image:"https://pbs.twimg.com/media/Cduf5vhXEAAiKzL?format=jpg&name=large"

    }
];

// Current song index
let songIndex = 0;

// Load song
function loadSong(index) {
    const song = songs[index];

    songTitle.textContent = song.title;
    artistName.textContent = song.artist;
    albumImage.src = song.image;

    audio.src = song.file;
    audio.load();

    progressBar.value = 0;
    currentTime.textContent = "0:00";
    duration.textContent = "0:00";
}
   

// Play song
function playSong() {
    console.log("Audio source:", audio.currentSrc);

    audio.play()
        .then(function() {
            playBtn.textContent = "⏸";
        })
        .catch(function(error) {
            console.error("Audio error:", error);
            alert("Playback error: " + error.message);
        });
}

// Pause song
function pauseSong() {
    audio.pause();
    playBtn.textContent = "▶";
}

// Play/Pause button
playBtn.addEventListener("click", function() {
    if (audio.paused) {
        playSong();
    } else {
        pauseSong();
    }
});

// Next song
nextBtn.addEventListener("click", function() {
    songIndex++;

    if (songIndex >= songs.length) {
        songIndex = 0;
    }

    loadSong(songIndex);
    playSong();
});

// Previous song
prevBtn.addEventListener("click", function() {
    songIndex--;

    if (songIndex < 0) {
        songIndex = songs.length - 1;
    }

    loadSong(songIndex);
    playSong();
});

// Format time
function formatTime(seconds) {
    if (!Number.isFinite(seconds)) {
        return "0:00";
    }

    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);

    return minutes + ":" + String(secs).padStart(2, "0");
}

// Update progress bar
audio.addEventListener("timeupdate", function() {
    if (audio.duration) {
        progressBar.value =
            (audio.currentTime / audio.duration) * 100;

        currentTime.textContent = formatTime(audio.currentTime);
    }
});

// Display total duration
audio.addEventListener("loadedmetadata", function() {
    duration.textContent = formatTime(audio.duration);
});

// Seek music
progressBar.addEventListener("input", function() {
    if (audio.duration) {
        audio.currentTime =
            (progressBar.value / 100) * audio.duration;
    }
});

// Volume control
volumeBar.addEventListener("input", function() {
    audio.volume = Number(volumeBar.value);
    audio.muted = false;
    muteBtn.textContent = audio.volume === 0 ? "🔇" : "🔊";
});

// Mute button
muteBtn.addEventListener("click", function() {
    audio.muted = !audio.muted;

    muteBtn.textContent = audio.muted ? "🔇" : "🔊";
});

// Update button when song ends
audio.addEventListener("ended", function() {
    songIndex++;

    if (songIndex >= songs.length) {
        songIndex = 0;
    }

    loadSong(songIndex);
    playSong();
});

// Load first song
loadSong(songIndex);
