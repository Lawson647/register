import { Hono } from 'hono'
import { renderer } from './renderer'
import { homePage } from './pages/home'
import { aboutPage } from './pages/about'
import { partnersPage } from './pages/partners'
import { menuPage } from './pages/menu'
import { contactPage } from './pages/contact'
import { legalPage } from './pages/legal'

const app = new Hono()

app.use(renderer)

// ===== PAGES =====
app.get('/', (c) => {
  return c.render(homePage(), { title: 'Factory Eats - Restaurant Virtuel | Partenaires recherchés partout en France' })
})

app.get('/about', (c) => {
  return c.render(aboutPage(), { title: 'À Propos - Factory Eats | Notre Histoire' })
})

app.get('/partners', (c) => {
  return c.render(partnersPage(), { title: 'Nos Partenaires - Factory Eats | Réseau de Restaurants' })
})

app.get('/menu', (c) => {
  return c.render(menuPage(), { title: 'Notre Menu - Factory Eats | Smash Burgers & Bowls' })
})

app.get('/contact', (c) => {
  return c.render(contactPage(), { title: 'Devenir Partenaire - Factory Eats | Contact' })
})

app.get('/legal', (c) => {
  return c.render(legalPage(), { title: 'Mentions Légales - Factory Eats' })
})

// ===== API ROUTES =====
app.post('/api/contact', async (c) => {
  try {
    const body = await c.req.json()
    const { nom, prenom, restaurant, ville, telephone, email, message } = body
    
    // Validation
    if (!nom || !prenom || !restaurant || !ville || !telephone || !email) {
      return c.json({ success: false, error: 'Tous les champs obligatoires doivent être remplis.' }, 400)
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return c.json({ success: false, error: 'Email invalide.' }, 400)
    }

    // In production, integrate with email service (Formspree, EmailJS, etc.)
    console.log('New partner contact:', { nom, prenom, restaurant, ville, telephone, email, message })
    
    return c.json({ 
      success: true, 
      message: 'Merci ! Votre demande a été envoyée. Nous vous recontacterons sous 24h.' 
    })
  } catch (e) {
    return c.json({ success: false, error: 'Erreur serveur. Veuillez réessayer.' }, 500)
  }
})

app.get('/api/partners', (c) => {
  return c.json({
    partners: [
      { id: 1, name: "Smash & Co - Aureilhan", city: "Aureilhan", lat: 43.2333, lng: 0.0667, capacity: "25 cmd/jour", type: "Food Truck", status: "active" },
      { id: 2, name: "Le Comptoir Parisien", city: "Paris 1er", lat: 48.8566, lng: 2.3522, capacity: "40 cmd/jour", type: "Dark Kitchen", status: "active" },
      { id: 3, name: "Lyon Street Food", city: "Lyon 3e", lat: 45.7640, lng: 4.8357, capacity: "35 cmd/jour", type: "Restaurant", status: "active" },
      { id: 4, name: "Marseille Grill House", city: "Marseille 1er", lat: 43.2965, lng: 5.3698, capacity: "30 cmd/jour", type: "Food Truck", status: "active" },
      { id: 5, name: "Toulouse Burger Lab", city: "Toulouse", lat: 43.6047, lng: 1.4442, capacity: "20 cmd/jour", type: "Restaurant", status: "active" },
      { id: 6, name: "Bordeaux Kitchen", city: "Bordeaux", lat: 44.8378, lng: -0.5792, capacity: "28 cmd/jour", type: "Dark Kitchen", status: "active" },
      { id: 7, name: "Lille Food Factory", city: "Lille", lat: 50.6292, lng: 3.0573, capacity: "22 cmd/jour", type: "Food Truck", status: "active" },
      { id: 8, name: "Nice Riviera Eats", city: "Nice", lat: 43.7102, lng: 7.2620, capacity: "18 cmd/jour", type: "Restaurant", status: "active" },
      { id: 9, name: "Nantes Urban Kitchen", city: "Nantes", lat: 47.2184, lng: -1.5536, capacity: "24 cmd/jour", type: "Dark Kitchen", status: "active" },
      { id: 10, name: "Strasbourg Gourmet", city: "Strasbourg", lat: 48.5734, lng: 7.7521, capacity: "15 cmd/jour", type: "Restaurant", status: "active" },
      { id: 11, name: "Montpellier Fresh", city: "Montpellier", lat: 43.6108, lng: 3.8767, capacity: "20 cmd/jour", type: "Food Truck", status: "active" },
      { id: 12, name: "Rennes Food Hub", city: "Rennes", lat: 48.1173, lng: -1.6778, capacity: "16 cmd/jour", type: "Dark Kitchen", status: "active" },
    ]
  })
})

export default app
