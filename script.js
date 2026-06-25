const songs = [
{
    title: "Song 1",
    artist: "Artist 1",
    src: "songs/song1.mp3"
},
{
    title: "Song 2",
    artist: "Artist 2",
    src: "songs/song2.mp3"
},
{
    title: "Song 3",
    artist: "Artist 3",
    src: "songs/song3.mp3"
}
];

let currentSong = 0;

const audio = document.getElementById("audio");
const title = document.getElementById("song-title");
const artist = document.getElementById("artist");

const playBtn = document.getElementById("play");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");

const progress = document.getElementById("progress");
const volume = document.getElementById("volume");

function loadSong(index){
    title.textContent = songs[index].title;
    artist.textContent = songs[index].artist;
    audio.src = songs[index].src;
}

loadSong(currentSong);

playBtn.addEventListener("click", () => {

    if(audio.paused){
        audio.play();
        playBtn.textContent = "⏸";
    }
    else{
        audio.pause();
        playBtn.textContent = "▶";
    }

});

nextBtn.addEventListener("click", () => {

    currentSong++;

    if(currentSong >= songs.length){
        currentSong = 0;
    }

    loadSong(currentSong);
    audio.play();
    playBtn.textContent = "⏸";
});

prevBtn.addEventListener("click", () => {

    currentSong--;

    if(currentSong < 0){
        currentSong = songs.length - 1;
    }

    loadSong(currentSong);
    audio.play();
    playBtn.textContent = "⏸";
});

audio.addEventListener("timeupdate", () => {

    const value =
    (audio.currentTime / audio.duration) * 100;

    progress.value = value || 0;
});

progress.addEventListener("input", () => {

    audio.currentTime =
    (progress.value / 100) * audio.duration;
});

volume.addEventListener("input", () => {

    audio.volume = volume.value;
});

audio.addEventListener("ended", () => {

    currentSong++;

    if(currentSong >= songs.length){
        currentSong = 0;
    }

    loadSong(currentSong);
    audio.play();
});