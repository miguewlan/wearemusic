<template>
  <div class="playlist">
    <h1>Playlist</h1>
    <p>Discover our curated playlists featuring JPC Beatz and other amazing artists.</p>
    
    <div class="playlist-section">
      <h2>JPC Beatz Essentials</h2>
      <div class="playlist-embed">
        <!-- Spotify Playlist Embed Placeholder -->
        <iframe 
          src="https://open.spotify.com/embed/playlist/3GSJ8K2TgW1hlnjjuSYW3u" 
          width="100%" 
          height="380" 
          frameborder="0" 
          allowtransparency="true" 
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy">
        </iframe>
      </div>
    </div>

    <div class="playlist-section">
      <h2>Featured Playlists</h2>
      <div class="playlists-grid">
        <div class="playlist-card">
          <h3>Urban Beats</h3>
          <p>Modern urban tracks perfect for your next project.</p>
          <a href="https://open.spotify.com/intl-es/artist/1pxvlAhMkvYNdwTJAkH3YT" target="_blank" class="playlist-link">
            <i class="fab fa-spotify"></i> Listen on Spotify
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Playlist'
}
</script>

<style scoped>
.playlist {
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

.playlist h1 {
  text-align: center;
  margin-bottom: 1rem;
}

.playlist > p {
  text-align: center;
  margin-bottom: 3rem;
  font-size: 1.2rem;
  color: #666;
}

.playlist-section {
  margin-bottom: 3rem;
}

.playlist-section h2 {
  margin-bottom: 1.5rem;
  color: #000;
}

.playlist-embed {
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
}

.playlists-grid {
  display: flex;
  justify-content: center;
  max-width: 400px;
  margin: 0 auto;
}

.playlist-card {
  background-color: #f9f9f9;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
}

.playlist-card:hover {
  transform: translateY(-5px);
}

.playlist-card h3 {
  margin-bottom: 0.5rem;
  color: #000;
}

.playlist-card p {
  margin-bottom: 1rem;
  color: #666;
}

.playlist-link {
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

.playlist-link:hover {
  background-color: #1ed760;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(29, 185, 84, 0.3);
}

@media (max-width: 768px) {
  .playlist {
    padding: 1rem;
  }

  .playlists-grid {
    max-width: 100%;
  }

  .playlist-embed iframe {
    height: 280px;
  }
}
</style>
