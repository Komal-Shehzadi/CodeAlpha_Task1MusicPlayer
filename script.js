const songs = [

{
title:"Song One",
artist:"Artist One",
src:"songs/song1.mp3",
cover:"covers/cover1.jpg"
},
{
title:"Song Two",
artist:"Artist Two",
src:"songs/song2.mp3",
cover:"covers/cover2.jpg"
},
{
title:"Song Three",
artist:"Artist Three",
src:"songs/song3.mp3",
cover:"covers/cover3.jpg"
},
{
title:"Song Four",
artist:"Artist Four",
src:"songs/song4.mp3",
cover:"covers/cover4.jpg"
},
{
title:"Song Five",
artist:"Artist Five",
src:"songs/song5.mp3",
cover:"covers/cover5.jpg"
},
{
title:"Song Six",
artist:"Artist Six",
src:"songs/song6.mp3",
cover:"covers/cover6.jpg"
},
{
title:"Song Seven",
artist:"Artist Seven",
src:"songs/song7.mp3",
cover:"covers/cover7.jpg"
}

];

let currentSong = 0;
let isPlaying = false;
let isRepeat = false;
let isShuffle = false;
let isMuted = false;

const audio = document.getElementById("audio");
const cover = document.getElementById("cover");
const title = document.getElementById("title");
const artist = document.getElementById("artist");

const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

const shuffleBtn = document.getElementById("shuffleBtn");
const repeatBtn = document.getElementById("repeatBtn");

const volumeBtn = document.getElementById("volumeBtn");
const volumeBox = document.getElementById("volumeBox");
const volume = document.getElementById("volume");
const volText = document.getElementById("volText");

const playlist = document.getElementById("playlist");

const progress = document.getElementById("progress");
const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");

/* LOAD SONG */
function loadSong(index){
const song = songs[index];

title.textContent = song.title;
artist.textContent = song.artist;
cover.src = song.cover;
audio.src = song.src;

updatePlaylist();
}

/* PLAY */
function playSong(){
audio.play();
isPlaying = true;
playBtn.innerHTML = '<i class="fas fa-pause"></i>';
}

/* PAUSE */
function pauseSong(){
audio.pause();
isPlaying = false;
playBtn.innerHTML = '<i class="fas fa-play"></i>';
}

playBtn.onclick = () => isPlaying ? pauseSong() : playSong();

/* NEXT / PREV */
nextBtn.onclick = () => changeSong(1);
prevBtn.onclick = () => changeSong(-1);

function changeSong(dir){

if(isShuffle){
currentSong = Math.floor(Math.random()*songs.length);
} else {
currentSong += dir;
}

if(currentSong < 0) currentSong = songs.length-1;
if(currentSong >= songs.length) currentSong = 0;

loadSong(currentSong);
playSong();
}

/* SHUFFLE */
shuffleBtn.onclick = () => {
isShuffle = !isShuffle;
shuffleBtn.style.color = isShuffle ? "#1db954" : "white";
};

/* REPEAT */
repeatBtn.onclick = () => {
isRepeat = !isRepeat;
repeatBtn.style.color = isRepeat ? "#1db954" : "white";
};

/* END */
audio.onended = () => {
if(isRepeat){
playSong();
} else {
changeSong(1);
}
};

/* =========================
   🔊 VOLUME (FIXED VERSION)
========================= */

volumeBtn.onclick = () => {

volumeBox.style.display =
volumeBox.style.display === "flex" ? "none" : "flex";
};

volume.oninput = () => {

audio.volume = volume.value;

if(volume.value == 0){
isMuted = true;
audio.muted = true;
volumeBtn.innerHTML = '<i class="fas fa-volume-mute"></i>';
volText.textContent = "Muted";
} else {
isMuted = false;
audio.muted = false;
volumeBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
volText.textContent = "Volume";
}
};

/* extra safety toggle (true mute button behavior) */
volumeBtn.addEventListener("dblclick", () => {

isMuted = !isMuted;
audio.muted = isMuted;

if(isMuted){
volumeBtn.innerHTML = '<i class="fas fa-volume-mute"></i>';
volText.textContent = "Muted";
volume.value = 0;
} else {
volumeBtn.innerHTML = '<i class="fas fa-volume-up"></i>';
volText.textContent = "Unmuted";
volume.value = audio.volume || 0.5;
}
});

/* =========================
   ⏱️ PROGRESS + TIME (FIXED)
========================= */

audio.addEventListener("loadedmetadata", () => {
durationEl.textContent = formatTime(audio.duration);
});

audio.addEventListener("timeupdate", () => {

if(!audio.duration) return;

progress.value = (audio.currentTime / audio.duration) * 100;

currentTimeEl.textContent = formatTime(audio.currentTime);
durationEl.textContent = formatTime(audio.duration);
});

progress.oninput = () => {
audio.currentTime = (progress.value/100)*audio.duration;
};

/* FORMAT TIME */
function formatTime(t){
if(isNaN(t)) return "0:00";

let m = Math.floor(t/60);
let s = Math.floor(t%60);

return `${m}:${s.toString().padStart(2,"0")}`;
}

/* =========================
PLAYLIST
========================= */

function renderPlaylist(){

playlist.innerHTML = "";

songs.forEach((song,index)=>{

const li = document.createElement("li");

li.innerHTML = `
<img src="${song.cover}">
<span>${song.title} - ${song.artist}</span>
`;

li.onclick = () => {
currentSong = index;
loadSong(index);
playSong();
};

playlist.appendChild(li);
});
}

function updatePlaylist(){

document.querySelectorAll("#playlist li")
.forEach((li,i)=>{
li.classList.remove("active-song");
if(i === currentSong) li.classList.add("active-song");
});
}

/* INIT */
renderPlaylist();
loadSong(currentSong);