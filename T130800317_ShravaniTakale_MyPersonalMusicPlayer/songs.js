/* =========================================================
   🎵 SONG DATA
   ========================================================= */
const songs = [
  { title: "Finesse", artist: "Bruno Mars, Cardi-B", file: "assets/music/finesse.mp3", albumImage: "assets/images/finesse.png", isFavorite: false },
  { title: "Love Scenario", artist: "iKON", file: "assets/music/love_scenario.mp3", albumImage: "assets/images/ikon.png", isFavorite: false },
  { title: "Shinunoga E-Wa", artist: "Fujii Kaze", file: "assets/music/shinunoga_e_wa.mp3", albumImage: "assets/images/fujii.png", isFavorite: false },
  { title: "Soda Pop", artist: "Saja Boyz", file: "assets/music/soda_pop.mp3", albumImage: "assets/images/soda_pop.jpeg", isFavorite: false },
  { title: "Blue", artist: "Yung Kai", file: "assets/music/blue.mp3", albumImage: "assets/images/blue.png", isFavorite: false },
  { title: "We Don't Talk Anymore", artist: "Charlie Puth, Selena Gomez", file: "assets/music/we_don't_talk_anymore.mp3", albumImage: "assets/images/we_don't_talk_anymore.png", isFavorite: false },
  { title: "Free", artist: "Rumi, Jinu", file: "assets/music/free.mp3", albumImage: "assets/images/free.png", isFavorite: false },
  { title: "This Is What You Came For You", artist: "Calvin Harris, Rihanna", file: "assets/music/this_is_what_you_came_for.mp3", albumImage: "assets/images/this_is_what_you_came_for.png", isFavorite: false },
  { title: "Gangnam Style", artist: "PSY", file: "assets/music/gangnam_style.mp3", albumImage: "assets/images/psy.png", isFavorite: false },
  { title: "APT.", artist: "ROSE, Bruno Mars", file: "assets/music/apt.mp3", albumImage: "assets/images/apt.png", isFavorite: false },
  { title: "Too Sweet", artist: "Hozier", file: "assets/music/too_sweet.mp3", albumImage: "assets/images/too_sweet.png", isFavorite: false },
  { title: "Baby", artist: "Justin Bieber", file: "assets/music/baby.mp3", albumImage: "assets/images/baby.png", isFavorite: false },
  { title: "Attention", artist: "Charlie Puth", file: "assets/music/attention.mp3", albumImage: "assets/images/attention.png", isFavorite: false },
];

/* =========================================================
   🎧 DOM ELEMENTS
   ========================================================= */
const audio = document.getElementById('audio');
const playPause = document.getElementById('playPause');
const prev = document.getElementById('prev');
const next = document.getElementById('next');
const albumImage = document.getElementById('albumImage');
const title = document.getElementById('title');
const artist = document.getElementById('artist');
const playlistContainer = document.getElementById("playlist");
const favoriteBtn = document.getElementById("favoriteBtn");
const favoritesList = document.getElementById("favoritesList");

/* =========================================================
   🔄 PLAYER STATE
   ========================================================= */
let currentSongIndex = 0;
let isPlaying = false;
let isShuffle = false;

/* =========================================================
   ❤️ FAVORITES HANDLING
   ========================================================= */
// Save favorite songs to localStorage
function saveFavorites() {
  const favorites = songs.filter(song => song.isFavorite).map(song => song.title);
  localStorage.setItem("favorites", JSON.stringify(favorites));
}

// Load favorite songs from localStorage
function loadFavorites() {
  const favorites = JSON.parse(localStorage.getItem("favorites")) || [];
  songs.forEach(song => {
    song.isFavorite = favorites.includes(song.title);
  });
}

/* =========================================================
   🎨 UI UPDATE FUNCTIONS
   ========================================================= */
// Update heart icon based on favorite status
function updateFavoriteIcon() {
  if (songs[currentSongIndex].isFavorite) {
    favoriteBtn.textContent = "♥";
    favoriteBtn.style.color = "red";
  } else {
    favoriteBtn.textContent = "❤";
    favoriteBtn.style.color = "white";
  }
}

// Render full playlist
function renderPlaylist() {
  playlistContainer.innerHTML = "";
  songs.forEach((song, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <img src="${song.albumImage}" alt="Album cover">
      <div class="song-info">
        <span class="song-title">${song.title}</span>
        <span class="song-artist">${song.artist}</span>
      </div>
    `;
    li.addEventListener("click", () => {
      currentSongIndex = index;
      loadSong(currentSongIndex);
      playSong();
    });
    playlistContainer.appendChild(li);
  });
}

// Render favorite songs list
function renderFavoritesList() {
  favoritesList.innerHTML = "";
  const favorites = songs.filter(song => song.isFavorite);
  
  if (favorites.length === 0) {
    favoritesList.innerHTML = "<li>No favorites yet</li>";
    return;
  }
  
  favorites.forEach(song => {
    const li = document.createElement("li");
    li.textContent = `${song.title} - ${song.artist}`;
    li.addEventListener("click", () => {
      currentSongIndex = songs.indexOf(song);
      loadSong(currentSongIndex);
      playSong();
    });
    favoritesList.appendChild(li);
  });
}

/* =========================================================
   🎵 PLAYER FUNCTIONS
   ========================================================= */
// Load selected song
function loadSong(index) {
  const song = songs[index];
  audio.src = song.file;
  albumImage.src = song.albumImage;
  title.textContent = song.title;
  artist.textContent = song.artist;
  updateFavoriteIcon();
}

// Play current song
function playSong() {
  audio.play();
  isPlaying = true;
  playPause.textContent = "⏸";
}

// Pause current song
function pauseSong() {
  audio.pause();
  isPlaying = false;
  playPause.textContent = "▶";
}

// Play next song (with shuffle option)
function nextSong() {
  if (isShuffle) {
    currentSongIndex = Math.floor(Math.random() * songs.length);
  } else {
    currentSongIndex = (currentSongIndex + 1) % songs.length;
  }
  loadSong(currentSongIndex);
  playSong();
}

// Play previous song
function prevSong() {
  currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
  loadSong(currentSongIndex);
  playSong();
}

/* =========================================================
   🖱️ EVENT LISTENERS
   ========================================================= */
// Play / Pause toggle
playPause.addEventListener('click', () => {
  isPlaying ? pauseSong() : playSong();
});

// Next / Prev controls
next.addEventListener('click', nextSong);
prev.addEventListener('click', prevSong);

// Auto-play next song when current one ends
audio.addEventListener("ended", nextSong);

// Toggle favorite status
favoriteBtn.addEventListener("click", () => {
  songs[currentSongIndex].isFavorite = !songs[currentSongIndex].isFavorite;
  saveFavorites();
  updateFavoriteIcon();
  renderFavoritesList();
});

/* =========================================================
   🚀 INITIALIZATION
   ========================================================= */
loadFavorites();
loadSong(currentSongIndex);
renderPlaylist();
renderFavoritesList();



















