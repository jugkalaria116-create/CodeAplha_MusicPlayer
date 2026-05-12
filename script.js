const playBtn = document.getElementById("play");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");

const title = document.getElementById("title");
const artist = document.getElementById("artist");
const cover = document.getElementById("cover");

const progress = document.getElementById("progress");

const current = document.getElementById("current");
const duration = document.getElementById("duration");

const volume = document.getElementById("volume");

const songList = document.getElementById("songList");

const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");


// AUDIO
const audio = new Audio();


// SONG ARRAY
let songs = [];


// CURRENT SONG INDEX
let currentSong = 0;


// PLAY STATE
let isPlaying = false;



// ===============================
// FETCH SONGS FROM DEEZER API
// ===============================

async function fetchSongs(query = "arijit") {

  const url =
    `https://deezerdevs-deezer.p.rapidapi.com/search?q=${query}`;

  const options = {
    method: "GET",

    headers: {

      // YOUR API KEY
      "X-RapidAPI-Key":
        "53eb427834msh80941933855600ep151a21jsne53555b17a23",

      "X-RapidAPI-Host":
        "deezerdevs-deezer.p.rapidapi.com",
    },
  };

  try {

    const response = await fetch(url, options);

    const result = await response.json();

    songs = result.data;

    currentSong = 0;

    loadSong(currentSong);

    renderPlaylist();

  }

  catch (error) {

    console.log(error);

  }
}



// ===============================
// LOAD SONG
// ===============================

function loadSong(index) {

  title.innerText =
    songs[index].title;

  artist.innerText =
    songs[index].artist.name;

  cover.src =
    songs[index].album.cover_big;

  audio.src =
    songs[index].preview;


  // DYNAMIC BACKGROUND
  document.body.style.backgroundImage =
    `url(${songs[index].album.cover_big})`;

}



// ===============================
// PLAY SONG
// ===============================

function playSong() {

  audio.play();

  playBtn.innerHTML =
    `<i class="fa-solid fa-pause"></i>`;

  isPlaying = true;

}



// ===============================
// PAUSE SONG
// ===============================

function pauseSong() {

  audio.pause();

  playBtn.innerHTML =
    `<i class="fa-solid fa-play"></i>`;

  isPlaying = false;

}



// ===============================
// PLAY BUTTON
// ===============================

playBtn.addEventListener("click", () => {

  if (isPlaying) {

    pauseSong();

  }

  else {

    playSong();

  }

});



// ===============================
// NEXT SONG
// ===============================

nextBtn.addEventListener("click", () => {

  currentSong++;

  if (currentSong >= songs.length) {

    currentSong = 0;

  }

  loadSong(currentSong);

  playSong();

});



// ===============================
// PREVIOUS SONG
// ===============================

prevBtn.addEventListener("click", () => {

  currentSong--;

  if (currentSong < 0) {

    currentSong = songs.length - 1;

  }

  loadSong(currentSong);

  playSong();

});



// ===============================
// UPDATE PROGRESS BAR
// ===============================

audio.addEventListener("timeupdate", () => {

  const progressPercent =
    (audio.currentTime / audio.duration) * 100;

  progress.value = progressPercent;


  // CURRENT TIME
  let currentMin =
    Math.floor(audio.currentTime / 60);

  let currentSec =
    Math.floor(audio.currentTime % 60);

  if (currentSec < 10) {

    currentSec = "0" + currentSec;

  }

  current.innerText =
    `${currentMin}:${currentSec}`;


  // DURATION
  let durationMin =
    Math.floor(audio.duration / 60);

  let durationSec =
    Math.floor(audio.duration % 60);

  if (durationSec < 10) {

    durationSec = "0" + durationSec;

  }

  duration.innerText =
    `${durationMin}:${durationSec}`;

});



// ===============================
// SEEK SONG
// ===============================

progress.addEventListener("input", () => {

  audio.currentTime =
    (progress.value / 100) * audio.duration;

});



// ===============================
// VOLUME CONTROL
// ===============================

volume.addEventListener("input", () => {

  audio.volume = volume.value;

});



// ===============================
// AUTOPLAY NEXT SONG
// ===============================

audio.addEventListener("ended", () => {

  currentSong++;

  if (currentSong >= songs.length) {

    currentSong = 0;

  }

  loadSong(currentSong);

  playSong();

});



// ===============================
// RENDER PLAYLIST
// ===============================

function renderPlaylist() {

  songList.innerHTML = "";

  songs.forEach((song, index) => {

    const div = document.createElement("div");

    div.classList.add("song");

    div.innerHTML = `

      <img src="${song.album.cover_medium}">

      <div class="song-info">

        <h4>${song.title}</h4>

        <p>${song.artist.name}</p>

      </div>

    `;


    // CLICK PLAYLIST SONG
    div.addEventListener("click", () => {

      currentSong = index;

      loadSong(currentSong);

      playSong();

    });

    songList.appendChild(div);

  });

}



// ===============================
// SEARCH SONG
// ===============================

searchBtn.addEventListener("click", () => {

  const query = searchInput.value;

  if (query !== "") {

    fetchSongs(query);

  }

});



// ===============================
// ENTER KEY SEARCH
// ===============================

searchInput.addEventListener("keypress", (e) => {

  if (e.key === "Enter") {

    fetchSongs(searchInput.value);

  }

});



// ===============================
// INITIAL SONGS
// ===============================

fetchSongs();