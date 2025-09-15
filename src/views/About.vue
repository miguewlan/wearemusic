<template>
  <div class="about">
    <h1>About WeAreMusic4Ever Records</h1>
    <div class="about-content">
      <p><strong>WeAreMusic Records: Más que un sello, tu equipo creativo.</strong></p>
      
      <p>Somos un sello discográfico independiente que va más allá de la distribución: nos encargamos de gestionar integralmente la carrera musical de artistas con talento y potencial. En WeAreMusic Records, no solo lanzamos música; la creamos, producimos y potenciamos hasta que resuena en cada rincón del mundo.</p>
      
      <p>Nuestro trabajo como productores musicales es el corazón de lo que hacemos. Colaboramos estrechamente con cada artista para refinar su sonido, dar vida a sus ideas en el estudio y lograr grabaciones de la más alta calidad, siempre manteniendo la esencia y autenticidad que los define. Desde la composición y los arreglos hasta la mezcla y mastering, estamos involucrados en cada etapa del proceso creativo.</p>
      
      <p>Pero nuestro apoyo no termina ahí. Gestionamos la estrategia de lanzamiento, la presencia en redes sociales, la colocación en plataformas digitales, la gestión de derechos de autor y la conexión con oportunidades clave en la industria, como syncs para cine y televisión, colaboraciones y giras.</p>
      
      <p>En WeAreMusic Records creemos en el arte y en el artista. Trabajamos con pasión, dedicación y un enfoque personalizado para construir carreras sólidas y duraderas. Si tienes una visión, nosotros ponemos los recursos, la experiencia y el compromiso para hacerla realidad.</p>
      
      <p><strong>WeAreMusic Records: Donde tu música encuentra su hogar.</strong></p>
    </div>
  </div>
</template>

<script>
export default {
  name: 'About'
}
</script>

<style scoped>
.about {
  padding: 2rem;
  max-width: 800px;
  margin: 0 auto;
}

.about h1 {
  margin-bottom: 2rem;
  text-align: center;
  color: #000;
  font-size: 3.5rem;
}

.about-content {
  line-height: 1.8;
  color: #333;
}

.about-content p {
  margin-bottom: 1.5rem;
}

.about-content strong {
  color: #000;
  font-weight: bold;
}

@media (max-width: 768px) {
  .about {
    padding: 1rem;
  }
  
  .about h1 {
    font-size: 2.5rem;
    margin-bottom: 1.5rem;
  }
  
  .about-content p {
    font-size: 1.2rem;
    margin-bottom: 1.2rem;
  }
}
</style>
