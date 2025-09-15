<template>
  <footer class="footer">
    <div class="social">
      <a href="https://facebook.com" target="_blank" class="social-link">
        <i class="fab fa-facebook-f"></i>
      </a>
      <a href="https://twitter.com" target="_blank" class="social-link">
        <i class="fab fa-twitter"></i>
      </a>
      <a href="https://instagram.com" target="_blank" class="social-link">
        <i class="fab fa-instagram"></i>
      </a>
    </div>
    <div class="contact">
      <p>Email: miguelrojasweb@gmail.com</p>
    </div>
    <div class="copyright">
      <p>&copy; 2025 WeAreMusic4Ever Records. All Rights Reserved.</p>
    </div>
  </footer>
</template>

<script>
export default {
  name: 'Footer'
}
</script>

<style scoped>
.footer {
  background-color: #000;
  color: #fff;
  padding: 2rem;
  text-align: center;
  margin-top: 2rem;
  height: 200px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.social {
  display: flex;
  justify-content: center;
  gap: 2rem;
  margin-bottom: 1rem;
}

.social-link {
  color: #fff;
  text-decoration: none;
  font-size: 1.5rem;
  transition: all 0.3s ease;
  display: inline-block;
}

.social-link:hover {
  background-color: #fff;
  color: #000;
  border-radius: 5px;
  padding: 6px;
}

.contact p, .copyright p {
  margin: 0.5rem 0;
  color: #ccc;
}

@media (max-width: 768px) {
  .footer {
    padding: 1rem;
  }

  .social {
    gap: 1.5rem;
  }

  .social-link {
    font-size: 1.3rem;
  }
}
</style>
