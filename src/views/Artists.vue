<template>
  <div class="artists">
    <h1>Our Artists</h1>
    <div class="artist">
      <img src="https://prod-artist-profile-image.s3.eu-west-2.amazonaws.com/01011674/origin_66293669b462c.png?X-Amz-Content-Sha256=UNSIGNED-PAYLOAD&X-Amz-Algorithm=AWS4-HMAC-SHA256&X-Amz-Credential=AKIA2SKU3JLGABUKUI3R%2F20250915%2Feu-west-2%2Fs3%2Faws4_request&X-Amz-Date=20250915T012623Z&X-Amz-SignedHeaders=host&X-Amz-Expires=14400&X-Amz-Signature=fb34ac3f441c365997ee94d9e672bdfe4980305e0625d53794001813d9716853" alt="JPC BEATZ" />
      <h2>JPC BEATZ</h2>
      <p>JPC BEATZ is a talented beatmaker known for his unique sound and innovative productions. Explore his music and join the journey.</p>
      <a href="/music">Listen to Music</a>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Artists'
}
</script>

<style scoped>
.artists {
  padding: 2rem;
  text-align: center;
}

.artist {
  max-width: 600px;
  margin: 0 auto;
}

.artist img {
  width: 100%;
  max-width: 300px;
  height: auto;
  margin-bottom: 1rem;
}

.artist h2 {
  margin-bottom: 1rem;
}

.artist p {
  margin-bottom: 1rem;
}

.artist a {
  display: inline-block;
  padding: 0.5rem 1rem;
  background-color: #000;
  color: #fff;
  text-decoration: none;
}

@media (max-width: 768px) {
  .artists {
    padding: 1rem;
  }

  .artist {
    max-width: 100%;
  }
}
</style>
