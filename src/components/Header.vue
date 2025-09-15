<template>
  <header class="header">
    <div class="logo">
      <img src="/wearemusic.jpg" alt="WeAreMusic4Ever Records Logo" class="logo-img" />
      <h1>WeAreMusic4Ever Records</h1>
    </div>
    <nav>
      <router-link to="/">Home</router-link>
      <router-link to="/about">About</router-link>
      <router-link to="/artists">Artists</router-link>
      <router-link to="/music">Music</router-link>
      <router-link to="/playlist">Playlist</router-link>
      <router-link to="/contact">Contact</router-link>
    </nav>
  </header>
</template>

<script>
export default {
  name: 'Header'
}
</script>

<style scoped>
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem 2rem;
  background-color: #000;
  color: #fff;
}

.logo {
  display: flex;
  align-items: center;
}

.logo-img {
  width: 100px;
  height: 60px;
  margin-right: 1rem;
  border-radius: 8px;
}

.logo h1 {
  margin: 0;
  font-size: 2.5rem;
}

nav a {
  margin: 0 1rem;
  color: #fff;
  text-decoration: none;
  transition: all 0.3s ease;
}

nav a:hover {
  background-color: #fff;
  color: #000;
  border-radius: 5px;
  padding: 6px 12px;
}

nav a.router-link-active {
  font-weight: bold;
  background-color: #fff;
  color: #000;
  border-radius: 5px;
  padding: 6px 12px;
}

@media (max-width: 768px) {
  .header {
    flex-direction: column;
    padding: 1rem;
  }

  .logo-img {
    width: 75px;
    height: 45px;
    margin-right: 0.5rem;
  }

  .logo h1 {
    font-size: 2rem;
    margin-bottom: 1rem;
  }

  nav {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
  }

  nav a {
    margin: 0.5rem;
  }
}
</style>
