import { createRouter, createWebHistory } from 'vue-router'
import Home from './views/Home.vue'
import About from './views/About.vue'
import Artists from './views/Artists.vue'
import Music from './views/Music.vue'
import Playlist from './views/Playlist.vue'
import Contact from './views/Contact.vue'

const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/about', name: 'About', component: About },
  { path: '/artists', name: 'Artists', component: Artists },
  { path: '/music', name: 'Music', component: Music },
  { path: '/playlist', name: 'Playlist', component: Playlist },
  { path: '/contact', name: 'Contact', component: Contact }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
