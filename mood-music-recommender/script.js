const musicDatabase = {
  happy: ["Happy - Pharrell Williams", "Can't Stop the Feeling - Justin Timberlake", "Walking on Sunshine - Katrina & The Waves"],
  sad: ["Someone Like You - Adele", "Fix You - Coldplay", "Stay With Me - Sam Smith"],
  chill: ["Lo-fi Chill - Various Artists", "Weightless - Marconi Union", "Sunset Lover - Petit Biscuit"],
  energetic: ["Eye of the Tiger - Survivor", "Thunderstruck - AC/DC", "Lose Yourself - Eminem"]
};

function recommendMusic() {
  const mood = document.getElementById('mood-select').value;
  const songList = document.getElementById('song-list');
  songList.innerHTML = '';

  if (!mood) {
    alert("Please select a mood!");
    return;
  }

  musicDatabase[mood].forEach(song => {
    const li = document.createElement('li');
    li.innerText = song;
    songList.appendChild(li);
  });
}
