export const header = () => (
  <header id="main-header" class="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md shadow-sm transition-all duration-300">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16 lg:h-20">
        {/* Logo */}
        <a href="/" class="flex items-center gap-2 group">
          <div class="w-10 h-10 lg:w-12 lg:h-12 bg-gradient-to-br from-primary to-primary-dark rounded-xl flex items-center justify-center transform group-hover:scale-105 transition-transform">
            <i class="fas fa-utensils text-white text-lg lg:text-xl"></i>
          </div>
          <div>
            <span class="font-poppins font-extrabold text-xl lg:text-2xl text-secondary">Factory</span>
            <span class="font-poppins font-extrabold text-xl lg:text-2xl text-primary"> Eats</span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav class="hidden lg:flex items-center gap-1">
          <a href="/" class="nav-link px-4 py-2 rounded-lg font-medium text-secondary hover:text-primary hover:bg-primary/5 transition-all">Accueil</a>
          <a href="/about" class="nav-link px-4 py-2 rounded-lg font-medium text-secondary hover:text-primary hover:bg-primary/5 transition-all">À Propos</a>
          <a href="/partners" class="nav-link px-4 py-2 rounded-lg font-medium text-secondary hover:text-primary hover:bg-primary/5 transition-all">Partenaires</a>
          <a href="/menu" class="nav-link px-4 py-2 rounded-lg font-medium text-secondary hover:text-primary hover:bg-primary/5 transition-all">Menu</a>
          <a href="/contact" class="nav-link px-4 py-2 rounded-lg font-medium text-secondary hover:text-primary hover:bg-primary/5 transition-all">Contact</a>
        </nav>

        {/* CTA + Dark mode + Mobile */}
        <div class="flex items-center gap-3">
          <button id="dark-mode-toggle" class="w-10 h-10 rounded-full flex items-center justify-center text-secondary hover:bg-gray-100 transition-all" aria-label="Toggle dark mode">
            <i class="fas fa-moon text-lg"></i>
          </button>
          <a href="/contact" class="hidden sm:inline-flex items-center gap-2 bg-gradient-to-r from-primary to-primary-dark text-white font-semibold px-5 py-2.5 rounded-full hover:shadow-lg hover:shadow-primary/30 transform hover:-translate-y-0.5 transition-all">
            <i class="fas fa-handshake text-sm"></i>
            Devenir partenaire
          </a>
          <button id="mobile-menu-btn" class="lg:hidden w-10 h-10 rounded-lg flex items-center justify-center text-secondary hover:bg-gray-100 transition-all" aria-label="Menu">
            <i class="fas fa-bars text-xl"></i>
          </button>
        </div>
      </div>
    </div>

    {/* Mobile Menu */}
    <div id="mobile-menu" class="lg:hidden hidden bg-white border-t border-gray-100 shadow-lg">
      <div class="px-4 py-4 space-y-1">
        <a href="/" class="block px-4 py-3 rounded-xl font-medium text-secondary hover:text-primary hover:bg-primary/5 transition-all">
          <i class="fas fa-home mr-3 w-5 text-center"></i>Accueil
        </a>
        <a href="/about" class="block px-4 py-3 rounded-xl font-medium text-secondary hover:text-primary hover:bg-primary/5 transition-all">
          <i class="fas fa-info-circle mr-3 w-5 text-center"></i>À Propos
        </a>
        <a href="/partners" class="block px-4 py-3 rounded-xl font-medium text-secondary hover:text-primary hover:bg-primary/5 transition-all">
          <i class="fas fa-map-marker-alt mr-3 w-5 text-center"></i>Partenaires
        </a>
        <a href="/menu" class="block px-4 py-3 rounded-xl font-medium text-secondary hover:text-primary hover:bg-primary/5 transition-all">
          <i class="fas fa-utensils mr-3 w-5 text-center"></i>Menu
        </a>
        <a href="/contact" class="block px-4 py-3 rounded-xl font-medium text-secondary hover:text-primary hover:bg-primary/5 transition-all">
          <i class="fas fa-envelope mr-3 w-5 text-center"></i>Contact
        </a>
        <div class="pt-2">
          <a href="/contact" class="block text-center bg-gradient-to-r from-primary to-primary-dark text-white font-semibold px-5 py-3 rounded-xl">
            <i class="fas fa-handshake mr-2"></i>Devenir partenaire
          </a>
        </div>
      </div>
    </div>
  </header>
)
