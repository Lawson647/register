export const footer = () => (
  <footer class="bg-secondary text-white">
    {/* CTA Band */}
    <div class="bg-gradient-to-r from-primary to-primary-dark">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <h2 class="font-poppins font-bold text-2xl md:text-3xl text-white mb-3">
          Prêt à booster votre chiffre d'affaires ?
        </h2>
        <p class="text-white/90 text-lg mb-6 max-w-2xl mx-auto">
          Rejoignez Factory Eats et commencez à générer du CA supplémentaire dès la première semaine.
        </p>
        <a href="/contact" class="inline-flex items-center gap-2 bg-white text-primary font-bold px-8 py-3.5 rounded-full hover:bg-cream hover:shadow-xl transform hover:-translate-y-0.5 transition-all">
          <i class="fas fa-rocket"></i>
          Devenir partenaire maintenant
        </a>
      </div>
    </div>

    {/* Main Footer */}
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div class="lg:col-span-1">
          <div class="flex items-center gap-2 mb-4">
            <div class="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
              <i class="fas fa-utensils text-white"></i>
            </div>
            <span class="font-poppins font-extrabold text-xl text-white">Factory Eats</span>
          </div>
          <p class="text-gray-400 text-sm leading-relaxed mb-6">
            Restaurant virtuel nouvelle génération. Nous connectons les meilleurs cuisiniers avec les clients affamés partout en France.
          </p>
          <div class="flex gap-3">
            <a href="https://instagram.com/factoryeats" target="_blank" class="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors" aria-label="Instagram">
              <i class="fab fa-instagram"></i>
            </a>
            <a href="https://facebook.com/factoryeats" target="_blank" class="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors" aria-label="Facebook">
              <i class="fab fa-facebook-f"></i>
            </a>
            <a href="https://tiktok.com/@factoryeats" target="_blank" class="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors" aria-label="TikTok">
              <i class="fab fa-tiktok"></i>
            </a>
            <a href="https://linkedin.com/company/factoryeats" target="_blank" class="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors" aria-label="LinkedIn">
              <i class="fab fa-linkedin-in"></i>
            </a>
          </div>
        </div>

        {/* Navigation */}
        <div>
          <h3 class="font-poppins font-bold text-lg mb-4">Navigation</h3>
          <ul class="space-y-3">
            <li><a href="/" class="text-gray-400 hover:text-primary transition-colors text-sm">Accueil</a></li>
            <li><a href="/about" class="text-gray-400 hover:text-primary transition-colors text-sm">À Propos</a></li>
            <li><a href="/partners" class="text-gray-400 hover:text-primary transition-colors text-sm">Nos Partenaires</a></li>
            <li><a href="/menu" class="text-gray-400 hover:text-primary transition-colors text-sm">Menu Exemple</a></li>
            <li><a href="/contact" class="text-gray-400 hover:text-primary transition-colors text-sm">Devenir Partenaire</a></li>
          </ul>
        </div>

        {/* Info */}
        <div>
          <h3 class="font-poppins font-bold text-lg mb-4">Informations</h3>
          <ul class="space-y-3">
            <li><a href="/legal" class="text-gray-400 hover:text-primary transition-colors text-sm">Mentions Légales</a></li>
            <li><a href="/legal" class="text-gray-400 hover:text-primary transition-colors text-sm">Politique de confidentialité</a></li>
            <li><a href="/legal" class="text-gray-400 hover:text-primary transition-colors text-sm">CGU / CGV</a></li>
            <li><a href="/contact" class="text-gray-400 hover:text-primary transition-colors text-sm">FAQ Partenaires</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 class="font-poppins font-bold text-lg mb-4">Contact</h3>
          <ul class="space-y-3">
            <li class="flex items-center gap-3 text-gray-400 text-sm">
              <i class="fas fa-envelope text-primary w-4"></i>
              <a href="mailto:contact@factoryeats.fr" class="hover:text-primary transition-colors">contact@factoryeats.fr</a>
            </li>
            <li class="flex items-center gap-3 text-gray-400 text-sm">
              <i class="fas fa-phone text-primary w-4"></i>
              <a href="tel:+33600000000" class="hover:text-primary transition-colors">+33 6 00 00 00 00</a>
            </li>
            <li class="flex items-center gap-3 text-gray-400 text-sm">
              <i class="fab fa-whatsapp text-primary w-4"></i>
              <a href="https://wa.me/33600000000" class="hover:text-primary transition-colors">WhatsApp</a>
            </li>
            <li class="flex items-start gap-3 text-gray-400 text-sm">
              <i class="fas fa-map-marker-alt text-primary w-4 mt-0.5"></i>
              <span>Aureilhan, Hautes-Pyrénées<br/>France</span>
            </li>
          </ul>
        </div>
      </div>
    </div>

    {/* Bottom */}
    <div class="border-t border-white/10">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p class="text-gray-500 text-sm">&copy; 2026 Factory Eats. Tous droits réservés.</p>
        <p class="text-gray-500 text-xs">Conforme RGPD | Données hébergées en France</p>
      </div>
    </div>
  </footer>
)
