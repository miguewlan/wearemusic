<template>
  <div class="music">
    <h1>Music</h1>
    <div class="tracks">
      <div class="track">
        <h3>"Cruel Pero Justo" by JPC BEATZ</h3>
        <p>Un beat intenso y poderoso que combina ritmos urbanos con toques de trap moderno.</p>
        <div class="track-links">
          <a href="https://open.spotify.com/intl-es/artist/1pxvlAhMkvYNdwTJAkH3YT" target="_blank" class="spotify-link">
            <i class="fab fa-spotify"></i> Escuchar en Spotify
          </a>
        </div>
        <!-- Placeholder for audio player -->
        <audio controls>
          <source src="" type="audio/mpeg">
          Your browser does not support the audio element.
        </audio>
      </div>
      <div class="track">
        <h3>"Se Le Ve Fresco" by JPC BEATZ</h3>
        <p>Un ritmo fresco y relajado perfecto para tracks de verano con vibes positivas.</p>
        <div class="track-links">
          <a href="https://open.spotify.com/intl-es/artist/1pxvlAhMkvYNdwTJAkH3YT" target="_blank" class="spotify-link">
            <i class="fab fa-spotify"></i> Escuchar en Spotify
          </a>
        </div>
        <audio controls>
          <source src="" type="audio/mpeg">
          Your browser does not support the audio element.
        </audio>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Music'
}
</script>

<style scoped>
.music {
  padding: 2rem;
}

.tracks {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.track {
  border: 1px solid #ddd;
  padding: 1rem;
}

.track h3 {
  margin-bottom: 0.5rem;
}

.track p {
  margin-bottom: 1rem;
}

.track-links {
  margin-bottom: 1rem;
}

.spotify-link {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background-color: #1DB954;
  color: #fff;
  text-decoration: none;
  padding: 0.5rem 1rem;
  border-radius: 25px;
  font-weight: bold;
  transition: all 0.3s ease;
}

.spotify-link:hover {
  background-color: #1ed760;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(29, 185, 84, 0.3);
}

.spotify-link i {
  font-size: 1.1rem;
}

@media (max-width: 768px) {
  .music {
    padding: 1rem;
  }

  .tracks {
    gap: 1rem;
  }

  .track {
    padding: 0.5rem;
  }

  .spotify-link {
    padding: 0.4rem 0.8rem;
    font-size: 0.9rem;
  }
}
</style>
