<template>
  <div class="home">
    <section class="hero">
      <div class="hero-content">
        <h1>Welcome to WeAreMusic4Ever Records</h1>
        <p>Discover the beats of JPC BEATZ and the future of music.</p>
      </div>
      <div class="hero-carousel">
        <div class="carousel-container">
          <div v-for="(image, index) in carouselImages" 
               :key="index" 
               class="carousel-slide" 
               :class="{ active: index === currentSlide }">
            <img :src="image.src" :alt="image.alt" />
          </div>
        </div>
        <button class="carousel-btn prev" @click="prevSlide">&lt;</button>
        <button class="carousel-btn next" @click="nextSlide">&gt;</button>
        <div class="carousel-indicators">
          <span v-for="(image, index) in carouselImages" 
                :key="index" 
                class="indicator" 
                :class="{ active: index === currentSlide }"
                @click="goToSlide(index)"></span>
        </div>
      </div>
    </section>
    <section class="intro">
      <h2>Jpc Beatz: La Esencia Sonora de WeAreMusic Records</h2>
      <p>En WeAreMusic Records, tenemos el orgullo de contar con talento de primer nivel, y un pilar fundamental de nuestro sonido es Jpc Beatz. Más que un productor, Jpc Beatz es un arquitecto de emociones, un creador que da forma a la identidad sonora de nuestros artistas desde el corazón del estudio.</p>
      <p>Con una paleta musical que fusiona lo moderno y lo atemporal, Jpc Beatz se especializa en construir beats innovadores y atmósferas sonoras que capturan la esencia de cada proyecto. Su oído clínico para los detalles—desde una línea de bajo contundente hasta una melodía que se queda grabada en la memoria—es lo que transforma una buena canción en un hit potencial.</p>
      <p>Su trabajo con nuestros artistas va más allá de simplemente programar ritmos; es un colaborador creativo que se sumerge en la visión del músico para potenciarla, refinarla y llevarla al siguiente nivel. Jpc Beatz es el responsable de esa base sólida sobre la que se construyen grandes temas, manejando con maestría géneros que van desde el trap y el reggaetón hasta el pop urbano y el R&B.</p>
      <p>En cada proyecto, Jpc Beatz imprime su sello: profesionalidad, versatilidad y una búsqueda constante de la excelencia. Es el partner ideal para artistas que buscan no solo un productor, sino un aliado estratégico en su desarrollo musical.</p>
      <p>Jpc Beatz en WeAreMusic Records: Donde las ideas se convierten en sonido, y el sonido, en éxito.</p>
      <p>¿Tienes un proyecto en mente? Jpc Beatz está listo para darle vida.</p>
    </section>
  </div>
</template>

<script>
export default {
  name: 'Home',
  data() {
    return {
      currentSlide: 0,
      carouselImages: [
        {
          src: 'https://pixabay.com/get/ga89d35070be286572427e4870123ce6411e5675943563110b79fbc40e2d8b7db1d686c4f807286121cf031c4dc22d99f_1920.jpg',
          alt: 'Music Studio'
        },
        {
          src: 'https://pixabay.com/get/ge653994746f8fbfea534dc71d0b062b089e96f95ca75be8a2375fdedf423e1c49d4b14b5d2bd9ca3148e95db3894d02b_1920.jpg',
          alt: 'AI Generated Musician Studio'
        }
      ]
    }
  },
  mounted() {
    this.startAutoSlide();
  },
  beforeUnmount() {
    this.stopAutoSlide();
  },
  methods: {
    nextSlide() {
      this.currentSlide = (this.currentSlide + 1) % this.carouselImages.length;
    },
    prevSlide() {
      this.currentSlide = (this.currentSlide - 1 + this.carouselImages.length) % this.carouselImages.length;
    },
    goToSlide(index) {
      this.currentSlide = index;
    },
    startAutoSlide() {
      this.autoSlideInterval = setInterval(() => {
        this.nextSlide();
      }, 5000); // Change slide every 5 seconds
    },
    stopAutoSlide() {
      if (this.autoSlideInterval) {
        clearInterval(this.autoSlideInterval);
      }
    }
  }
}
</script>

<style scoped>
.hero {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 2rem;
  background-color: #f4f4f4;
}

.hero-content {
  text-align: center;
  margin-bottom: 2rem;
}

.hero-content h1 {
  font-size: 4rem;
  margin-bottom: 1rem;
}

.hero-carousel {
  position: relative;
  width: 100%;
  height: 600px;
  overflow: hidden;
}

.carousel-container {
  position: relative;
  width: 100%;
  height: 100%;
}

.carousel-slide {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  transition: opacity 0.5s ease-in-out;
}

.carousel-slide.active {
  opacity: 1;
}

.carousel-slide img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.carousel-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background-color: rgba(0, 0, 0, 0.5);
  color: white;
  border: none;
  padding: 10px;
  cursor: pointer;
  font-size: 18px;
  z-index: 10;
}

.carousel-btn:hover {
  background-color: rgba(0, 0, 0, 0.8);
}

.carousel-btn.prev {
  left: 10px;
}

.carousel-btn.next {
  right: 10px;
}

.carousel-indicators {
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 10px;
}

.indicator {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background-color: rgba(255, 255, 255, 0.5);
  cursor: pointer;
  transition: background-color 0.3s;
}

.indicator.active {
  background-color: white;
}

.indicator:hover {
  background-color: rgba(255, 255, 255, 0.8);
}

.intro {
  padding: 2rem;
  text-align: center;
  max-width: 800px;
  margin: 0 auto;
}

.intro h2 {
  margin-bottom: 1rem;
}

.intro p {
  margin-bottom: 1rem;
}

@media (max-width: 768px) {
  .hero {
    padding: 1rem;
  }

  .hero-content {
    margin-bottom: 1rem;
  }

  .hero-content h1 {
    font-size: 3rem;
  }

  .hero-carousel {
    height: 400px;
  }

  .carousel-btn {
    padding: 8px;
    font-size: 16px;
  }
}
</style>
