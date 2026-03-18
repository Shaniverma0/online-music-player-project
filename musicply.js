const audio = new Audio();

const songs = [
  {
    name: 'Kar har naidan fateh',
    artist: 'Sukhwinder Singh',
    file: 'Kar Har Maidan Fateh (Lyrical) - Sukhwinder Singh And Shreya Ghoshal - Sanju.mp3',
    cover: 'shani.jpg',
  },

  {
    name: 'SATRANGA',
    artist: 'Arjit singh',
    file: 'Satranga - Animal 128 Kbps.mp3',
    cover: 'young-woman-with-sunglasses-black-t-shirt-pointing.jpg',
  },

  {
    name: 'Pehle bhi me',
    artist: 'Vishal Mishra',
    file: 'Pehle Bhi Main Animal 128 Kbps.mp3',
    cover: 'young-woman-drinking-coffee-night-street.jpg',
  },

  {
    name: 'jinda',
    artist: 'Siddarth Mahadevan',
    file: 'Zinda Bhaag Milkha Bhaag 128 Kbps.mp3',
    cover: 'portrait-man-working-as-musician.jpg',
  },

  {
    name: 'This is the end',
    artist: 'Adele',
    file: 'Adele_-_This_is_the_end_(mp3.pm).mp3',
    cover: 'passionate-singer-red-dress.jpg',
  },

  {
    name: 'Cheri Cheri Lady',
    artist: 'Thomas anders',
    file: 'Cheri_Cheri_Lady.mp3',
    cover: 'passionate-black-male-singer-performing-against-red.jpg',
  },

  {
    name: 'Gangsta\'s Paradise (SIXSENSE REMIX)',
    artist: 'Coolio',
    file: 'Coolio - Gangsta\'s Paradise (SIXSENSE REMIX).mp3',
    cover: 'obie-fernandez-q0LiwujUDQU-unsplash.jpg',
  },

  {
    name: 'Sugar n Brownies Cover',
    artist: 'DHARIA',
    file: 'DHARIA - Sugar n Brownies Cover-(Mr-Jat.in).mp3',
    cover:
      'front-view-young-male-playing-guitar-red-wall-band-singer-live-performance-musician-concert-color.jpg',
  },

  {
    name: 'Believer',
    artist: 'Dan Reynolds',
    file: 'Imagine-Dragons-Believer-(AmkLoaded).mp3',
    cover: 'band-performing-studio.jpg',
  },

  {
    name: 'Happy Nation',
    artist: 'Ace of base',
    file: 'Happy Nation.mp3',
    cover: 'image1.jpg',
  },
];

let songIndex = 0;

const playBtn = document.querySelector('.play-img img');
const nextBtn = document.querySelector('.next-img img');
const prevBtn = document.querySelector('.pre-img img');

const volumeSlider = document.querySelector('.volume-slider');
const progress = document.querySelector('.song-duration');

const songName = document.querySelector('.song-name');
const songArtist = document.querySelector('.song-artist');
const songCover = document.querySelector('.song-cover');

function loadSong(index) {
  audio.src = songs[index].file;

  songName.textContent = songs[index].name;
  songArtist.textContent = 'Artist: ' + songs[index].artist;

  songCover.src = songs[index].cover;
}

loadSong(songIndex);

playBtn.addEventListener('click', () => {
  if (audio.paused) {
    audio.play();
    playBtn.src = 'pause.svg';
  } else {
    audio.pause();
    playBtn.src = 'play.svg';
  }
});

nextBtn.addEventListener('click', () => {
  songIndex++;

  if (songIndex >= songs.length) {
    songIndex = 0;
  }

  loadSong(songIndex);
  audio.play();
  playBtn.src = 'pause.svg';
});

prevBtn.addEventListener('click', () => {
  songIndex--;

  if (songIndex < 0) {
    songIndex = songs.length - 1;
  }

  loadSong(songIndex);
  audio.play();
  playBtn.src = 'pause.svg';
});

volumeSlider.addEventListener('input', () => {
  audio.volume = volumeSlider.value / 100;
});

audio.addEventListener('timeupdate', () => {
  const progressPercent = (audio.currentTime / audio.duration) * 100;

  progress.value = progressPercent;
});

progress.addEventListener('input', () => {
  audio.currentTime = (progress.value / 100) * audio.duration;
});

audio.addEventListener('ended', () => {
  songIndex++;

  if (songIndex >= songs.length) {
    songIndex = 0;
  }

  loadSong(songIndex);
  audio.play();
});

// kdjsjf

let playlistIcon = document.querySelector('.playlist-icon');
let playlistPanel = document.querySelector('.playlist-panel');
let playlistSongs = document.querySelectorAll('.playlist li');

playlistIcon.addEventListener('click', () => {
  playlistPanel.classList.toggle('active');
});

playlistSongs.forEach((item) => {
  item.addEventListener('click', () => {
    songIndex = item.getAttribute('data-index');

    loadSong(songIndex);

    audio.play();

    playBtn.src = 'pause.svg';

    playlistPanel.classList.remove('active');

    // active highlight
    playlistSongs.forEach((li) => li.classList.remove('active'));
    item.classList.add('active');
  });
});


