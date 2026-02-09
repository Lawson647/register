import { header } from '../components/header'
import { footer } from '../components/footer'

const menuItems = [
  {
    category: 'burgers',
    name: 'Smash Classic',
    price: '10,00€',
    description: 'Double steak smashé 90g, cheddar fondu, sauce Factory, oignons caramélisés, pickles, pain brioché toasté.',
    allergens: 'Gluten, Lait, Sésame',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&h=300&fit=crop&q=80',
    badge: 'Best-seller'
  },
  {
    category: 'burgers',
    name: 'Smash Bacon',
    price: '12,00€',
    description: 'Double steak smashé, bacon croustillant, double cheddar, sauce BBQ maison, tomate, laitue croquante.',
    allergens: 'Gluten, Lait, Sésame',
    image: 'https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400&h=300&fit=crop&q=80',
    badge: 'Populaire'
  },
  {
    category: 'burgers',
    name: 'Smash BBQ',
    price: '11,00€',
    description: 'Double steak smashé, sauce BBQ fumée, oignons frits croustillants, cheddar, cornichons maison.',
    allergens: 'Gluten, Lait, Sésame, Moutarde',
    image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=400&h=300&fit=crop&q=80',
    badge: null
  },
  {
    category: 'sides',
    name: 'Frites Classiques',
    price: '4,00€',
    description: 'Frites dorées et croustillantes, sel de Guérande.',
    allergens: 'Peut contenir Gluten',
    image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&h=300&fit=crop&q=80',
    badge: null
  },
  {
    category: 'sides',
    name: 'Loaded Fries',
    price: '7,00€',
    description: 'Frites garnies de cheddar fondu, bacon émietté, sauce Factory, oignons verts, jalapeños.',
    allergens: 'Gluten, Lait',
    image: 'https://images.unsplash.com/photo-1585109649979-4e89e3a1c0d7?w=400&h=300&fit=crop&q=80',
    badge: 'Gourmand'
  },
  {
    category: 'sides',
    name: 'Nuggets Maison x6',
    price: '6,00€',
    description: '6 nuggets de poulet panés maison, sauce au choix (BBQ, Ketchup, Mayo).',
    allergens: 'Gluten, Œufs',
    image: 'https://images.unsplash.com/photo-1562967914-608f82629710?w=400&h=300&fit=crop&q=80',
    badge: null
  },
  {
    category: 'menus',
    name: 'Menu Smash',
    price: '15,00€',
    description: 'Smash Classic + Frites Classiques + Boisson 33cl au choix. Le menu signature Factory Eats.',
    allergens: 'Gluten, Lait, Sésame',
    image: 'https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=400&h=300&fit=crop&q=80',
    badge: 'Meilleur rapport'
  },
  {
    category: 'menus',
    name: 'Menu Duo',
    price: '28,00€',
    description: '2 Burgers au choix + 2 Frites + 2 Boissons. Parfait à deux, idéal pour les soirées.',
    allergens: 'Gluten, Lait, Sésame',
    image: 'https://images.unsplash.com/photo-1586816001966-79b736744398?w=400&h=300&fit=crop&q=80',
    badge: 'Économique'
  },
  {
    category: 'desserts',
    name: 'Cookie Géant',
    price: '4,50€',
    description: 'Cookie tiède aux pépites de chocolat noir, cœur fondant. Fait maison chaque jour.',
    allergens: 'Gluten, Lait, Œufs',
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&h=300&fit=crop&q=80',
    badge: null
  },
  {
    category: 'boissons',
    name: 'Boissons 33cl',
    price: '3,00€',
    description: 'Coca-Cola, Coca Zéro, Sprite, Fanta, Ice Tea Pêche. Canette bien fraîche.',
    allergens: 'Aucun',
    image: 'https://images.unsplash.com/photo-1581006852262-e4307cf6283a?w=400&h=300&fit=crop&q=80',
    badge: null
  }
]

export const menuPage = () => (
  <div>
    {header()}

    {/* HERO */}
    <section class="relative pt-24 pb-12 bg-gradient-to-br from-secondary via-secondary-light to-secondary overflow-hidden">
      <div class="absolute inset-0 opacity-8" style="background-image: url('https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=1920&q=80'); background-size: cover; background-position: center;"></div>
      <div class="absolute inset-0 bg-secondary/90"></div>
      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <span class="inline-block bg-primary/20 text-primary-light font-semibold px-4 py-1.5 rounded-full text-sm mb-6">Notre carte</span>
        <h1 class="font-poppins font-extrabold text-4xl md:text-5xl text-white mb-4">
          Un menu <span class="text-primary">irrésistible</span>
        </h1>
        <p class="text-gray-300 text-lg max-w-2xl mx-auto mb-6">
          Des smash burgers gourmands, des frites dorées et des formules malignes. Ticket moyen : 18€.
        </p>
        <div class="flex flex-wrap justify-center gap-3">
          <button class="menu-filter active bg-primary text-white px-5 py-2 rounded-full text-sm font-semibold transition-all" data-filter="all">
            Tout voir
          </button>
          <button class="menu-filter bg-white/10 text-white/70 px-5 py-2 rounded-full text-sm font-semibold hover:bg-primary hover:text-white transition-all" data-filter="burgers">
            <i class="fas fa-burger mr-1"></i> Burgers
          </button>
          <button class="menu-filter bg-white/10 text-white/70 px-5 py-2 rounded-full text-sm font-semibold hover:bg-primary hover:text-white transition-all" data-filter="sides">
            <i class="fas fa-french-fries mr-1"></i> Sides
          </button>
          <button class="menu-filter bg-white/10 text-white/70 px-5 py-2 rounded-full text-sm font-semibold hover:bg-primary hover:text-white transition-all" data-filter="menus">
            <i class="fas fa-box mr-1"></i> Menus
          </button>
          <button class="menu-filter bg-white/10 text-white/70 px-5 py-2 rounded-full text-sm font-semibold hover:bg-primary hover:text-white transition-all" data-filter="desserts">
            <i class="fas fa-cookie mr-1"></i> Desserts
          </button>
          <button class="menu-filter bg-white/10 text-white/70 px-5 py-2 rounded-full text-sm font-semibold hover:bg-primary hover:text-white transition-all" data-filter="boissons">
            <i class="fas fa-glass-water mr-1"></i> Boissons
          </button>
        </div>
      </div>
    </section>

    {/* MENU GRID */}
    <section class="py-16 lg:py-24 bg-cream">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div id="menu-grid" class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuItems.map((item, idx) => (
            <div class={`menu-item bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 fade-in`} data-category={item.category} key={idx}>
              <div class="relative h-48 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.name}
                  class="w-full h-full object-cover transform hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
                {item.badge && (
                  <div class="absolute top-3 left-3 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full">
                    {item.badge}
                  </div>
                )}
                <div class="absolute top-3 right-3 bg-white/90 backdrop-blur text-secondary font-poppins font-bold text-lg px-3 py-1 rounded-full">
                  {item.price}
                </div>
              </div>
              <div class="p-6">
                <div class="flex items-center justify-between mb-2">
                  <h3 class="font-poppins font-bold text-xl text-secondary">{item.name}</h3>
                </div>
                <p class="text-gray-500 text-sm leading-relaxed mb-4">{item.description}</p>
                <div class="flex items-center gap-2 text-xs text-gray-400">
                  <i class="fas fa-exclamation-triangle text-yellow-500"></i>
                  <span>Allergènes : {item.allergens}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* INFO LIVRAISON */}
    <section class="py-16 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid md:grid-cols-3 gap-8 text-center">
          <div class="fade-in">
            <div class="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <i class="fas fa-clock text-primary text-2xl"></i>
            </div>
            <h3 class="font-poppins font-bold text-lg mb-2">Livraison 20-30 min</h3>
            <p class="text-gray-500 text-sm">Préparation en 3-4 minutes, emballage soigné pour garder la chaleur.</p>
          </div>
          <div class="fade-in">
            <div class="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <i class="fas fa-leaf text-accent text-2xl"></i>
            </div>
            <h3 class="font-poppins font-bold text-lg mb-2">Produits frais</h3>
            <p class="text-gray-500 text-sm">Ingrédients sélectionnés, steaks frais jamais congelés, pain brioché du jour.</p>
          </div>
          <div class="fade-in">
            <div class="w-16 h-16 bg-yellow-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <i class="fas fa-box text-yellow-600 text-2xl"></i>
            </div>
            <h3 class="font-poppins font-bold text-lg mb-2">Packaging premium</h3>
            <p class="text-gray-500 text-sm">Boîtes carton kraft, stickers Factory Eats, séparation sauce. L'expérience compte.</p>
          </div>
        </div>
      </div>
    </section>

    {/* CTA COMMANDER */}
    <section class="py-16 bg-cream">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center fade-in">
        <h2 class="font-poppins font-bold text-3xl text-secondary mb-4">Envie de goûter ?</h2>
        <p class="text-gray-500 text-lg mb-8">Commandez maintenant sur votre plateforme préférée.</p>
        <div class="flex flex-wrap justify-center gap-4">
          <a href="#" class="inline-flex items-center gap-3 bg-accent text-white font-bold px-8 py-4 rounded-full hover:bg-accent-dark hover:shadow-xl transition-all text-lg">
            <i class="fas fa-motorcycle"></i>
            Commander sur Uber Eats
          </a>
          <a href="#" class="inline-flex items-center gap-3 bg-blue-500 text-white font-bold px-8 py-4 rounded-full hover:bg-blue-600 hover:shadow-xl transition-all text-lg">
            <i class="fas fa-bicycle"></i>
            Commander sur Deliveroo
          </a>
        </div>
      </div>
    </section>

    {footer()}
  </div>
)
