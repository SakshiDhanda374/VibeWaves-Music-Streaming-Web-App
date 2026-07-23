// ==========================
// Elements
// ==========================

const audioPlayer = document.getElementById("audioPlayer");

const playerCover = document.getElementById("playerCover");
const playerTitle = document.getElementById("playerTitle");
const playerArtist = document.getElementById("playerArtist");

const playPauseBtn = document.getElementById("playPauseBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

const progressBar = document.getElementById("progressBar");
const currentTime = document.getElementById("currentTime");
const duration = document.getElementById("duration");

const volumeSlider = document.getElementById("volumeSlider");

const playButtons = document.querySelectorAll(".play-btn");

let currentSong = 0;
let isPlaying = false;


// ==========================
// Load Song
// ==========================

function loadSong(index){

    currentSong = index;

    audioPlayer.src = songs[index].audio;

    playerCover.src = songs[index].cover;

    playerTitle.innerText = songs[index].title;

    playerArtist.innerText = songs[index].artist;

    

}


// ==========================
// Play Song
// ==========================

function playSong(){

    audioPlayer.play().catch(() => {});

    isPlaying = true;

    if(typeof addRecentSong === "function"){
        addRecentSong(songs[currentSong].id);
    }

    playPauseBtn.innerHTML =
    '<i class="fa-solid fa-pause"></i>';

}


// ==========================
// Pause Song
// ==========================

function pauseSong(){

    audioPlayer.pause();

    isPlaying = false;

    playPauseBtn.innerHTML =
    '<i class="fa-solid fa-play"></i>';

}


// ==========================
// Footer Play / Pause Button
// ==========================

playPauseBtn.addEventListener("click",()=>{

    if(isPlaying){

        pauseSong();

    }

    else{

        playSong();

    }

});


// ==========================
// Song Play Button Click
// ==========================

playButtons.forEach((button)=>{

    button.addEventListener("click",(event)=>{

        event.stopPropagation();

        const id = Number(button.dataset.id);

        if(currentSong === id-1){

            if(isPlaying){

                pauseSong();

            }

            else{

                playSong();

            }

        }

        else{

            loadSong(id-1);

            playSong();

        }

    });

});
// ==========================
// Previous Song
// ==========================

prevBtn.addEventListener("click",()=>{

    currentSong--;

    if(currentSong < 0){

        currentSong = songs.length - 1;

    }

    loadSong(currentSong);

    playSong();

});


// ==========================
// Next Song
// ==========================

nextBtn.addEventListener("click",()=>{

    currentSong++;

    if(currentSong >= songs.length){

        currentSong = 0;

    }

    loadSong(currentSong);

    playSong();

});


// ==========================
// Progress Bar
// ==========================

audioPlayer.addEventListener("timeupdate",()=>{

    if(audioPlayer.duration){

        const progress =
        (audioPlayer.currentTime / audioPlayer.duration) * 100;

        progressBar.value = progress;

        currentTime.innerText =
        formatTime(audioPlayer.currentTime);

        duration.innerText =
        formatTime(audioPlayer.duration);

    }

});


// ==========================
// Seek Song
// ==========================

progressBar.addEventListener("input",()=>{

    if(audioPlayer.duration){

        audioPlayer.currentTime =
        (progressBar.value / 100) * audioPlayer.duration;

    }

});


// ==========================
// Time Format
// ==========================

function formatTime(time){

    if(isNaN(time)){

        return "00:00";

    }

    let min = Math.floor(time / 60);

    let sec = Math.floor(time % 60);

    if(sec < 10){

        sec = "0" + sec;

    }

    return min + ":" + sec;

}


// ==========================
// Volume
// ==========================

volumeSlider.addEventListener("input",()=>{

    audioPlayer.volume = volumeSlider.value / 100;

});


// ==========================
// Song End
// ==========================

audioPlayer.addEventListener("ended",()=>{

    currentSong++;

    if(currentSong >= songs.length){

        currentSong = 0;

    }

    loadSong(currentSong);

    playSong();

});


// ==========================
// Load First Song
// ==========================

loadSong(currentSong);

audioPlayer.volume = 1;