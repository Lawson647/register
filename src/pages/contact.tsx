import { header } from '../components/header'
import { footer } from '../components/footer'

export const contactPage = () => (
  <div>
    {header()}

    {/* HERO */}
    <section class="relative pt-24 pb-12 bg-gradient-to-br from-secondary via-secondary-light to-secondary overflow-hidden">
      <div class="absolute top-10 left-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
      <div class="absolute bottom-10 right-10 w-48 h-48 bg-accent/10 rounded-full blur-3xl"></div>
      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <span class="inline-block bg-accent/20 text-accent font-semibold px-4 py-1.5 rounded-full text-sm mb-6">
          <i class="fas fa-handshake mr-1"></i> Rejoignez-nous
        </span>
        <h1 class="font-poppins font-extrabold text-4xl md:text-5xl text-white mb-4">
          Devenez partenaire <span class="text-primary">Factory Eats</span>
        </h1>
        <p class="text-gray-300 text-lg max-w-2xl mx-auto">
          Remplissez le formulaire ci-dessous. Notre équipe vous recontacte sous 24h pour discuter de votre partenariat.
        </p>
      </div>
    </section>

    {/* FORM SECTION */}
    <section class="py-16 lg:py-24 bg-cream">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid lg:grid-cols-5 gap-12">
          
          {/* LEFT - Benefits */}
          <div class="lg:col-span-2 fade-in">
            <h2 class="font-poppins font-bold text-2xl text-secondary mb-6">Pourquoi nous contacter ?</h2>
            <div class="space-y-5 mb-10">
              <div class="flex gap-4">
                <div class="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <i class="fas fa-euro-sign text-primary"></i>
                </div>
                <div>
                  <h4 class="font-bold text-secondary mb-1">0€ d'investissement</h4>
                  <p class="text-gray-500 text-sm">On fournit tout : marque, photos, menu. Vous n'avancez rien.</p>
                </div>
              </div>
              <div class="flex gap-4">
                <div class="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <i class="fas fa-chart-line text-accent"></i>
                </div>
                <div>
                  <h4 class="font-bold text-secondary mb-1">+2 000€/mois potentiel</h4>
                  <p class="text-gray-500 text-sm">CA additionnel basé sur 40 burgers/jour.</p>
                </div>
              </div>
              <div class="flex gap-4">
                <div class="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <i class="fas fa-calendar-check text-blue-600"></i>
                </div>
                <div>
                  <h4 class="font-bold text-secondary mb-1">Contrat test 1 mois</h4>
                  <p class="text-gray-500 text-sm">Sans engagement. Si ça ne vous convient pas, on arrête.</p>
                </div>
              </div>
              <div class="flex gap-4">
                <div class="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <i class="fas fa-graduation-cap text-purple-600"></i>
                </div>
                <div>
                  <h4 class="font-bold text-secondary mb-1">Formation 1h30</h4>
                  <p class="text-gray-500 text-sm">On vous forme sur les recettes, le packaging et Uber Eats.</p>
                </div>
              </div>
            </div>

            {/* Contact direct */}
            <div class="bg-white rounded-2xl p-6 shadow-sm">
              <h3 class="font-poppins font-bold text-lg mb-4">Contact direct</h3>
              <div class="space-y-3">
                <a href="mailto:contact@factoryeats.fr" class="flex items-center gap-3 text-gray-600 hover:text-primary transition-colors">
                  <i class="fas fa-envelope text-primary w-5"></i>
                  <span class="text-sm">contact@factoryeats.fr</span>
                </a>
                <a href="tel:+33600000000" class="flex items-center gap-3 text-gray-600 hover:text-primary transition-colors">
                  <i class="fas fa-phone text-primary w-5"></i>
                  <span class="text-sm">+33 6 00 00 00 00</span>
                </a>
                <a href="https://wa.me/33600000000" class="flex items-center gap-3 text-gray-600 hover:text-accent transition-colors">
                  <i class="fab fa-whatsapp text-accent w-5"></i>
                  <span class="text-sm">WhatsApp - Réponse rapide</span>
                </a>
              </div>
            </div>

            {/* Calendly placeholder */}
            <div class="mt-6 bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl p-6 border border-primary/10">
              <h3 class="font-poppins font-bold text-lg mb-2">
                <i class="fas fa-calendar-alt text-primary mr-2"></i>
                Réserver un créneau
              </h3>
              <p class="text-gray-500 text-sm mb-4">Planifiez un appel de 15 minutes avec notre équipe.</p>
              <a href="https://calendly.com/factoryeats" target="_blank" class="inline-flex items-center gap-2 bg-primary text-white font-semibold px-5 py-2.5 rounded-full text-sm hover:bg-primary-dark transition-colors">
                <i class="fas fa-external-link-alt"></i>
                Ouvrir Calendly
              </a>
            </div>
          </div>

          {/* RIGHT - Form */}
          <div class="lg:col-span-3 fade-in-delay">
            <div class="bg-white rounded-3xl shadow-lg p-8 lg:p-10">
              <h2 class="font-poppins font-bold text-2xl text-secondary mb-2">Formulaire de contact</h2>
              <p class="text-gray-500 text-sm mb-8">Les champs marqués * sont obligatoires.</p>

              <form id="contact-form" class="space-y-6" novalidate>
                <div class="grid md:grid-cols-2 gap-6">
                  <div>
                    <label for="nom" class="block text-sm font-semibold text-secondary mb-2">Nom *</label>
                    <input type="text" id="nom" name="nom" required 
                      class="w-full px-4 py-3 bg-cream border border-gray-200 rounded-xl text-secondary placeholder-gray-400 focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none transition-all"
                      placeholder="Votre nom"
                    />
                    <p class="text-red-500 text-xs mt-1 hidden error-msg" data-field="nom">Ce champ est obligatoire</p>
                  </div>
                  <div>
                    <label for="prenom" class="block text-sm font-semibold text-secondary mb-2">Prénom *</label>
                    <input type="text" id="prenom" name="prenom" required 
                      class="w-full px-4 py-3 bg-cream border border-gray-200 rounded-xl text-secondary placeholder-gray-400 focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none transition-all"
                      placeholder="Votre prénom"
                    />
                    <p class="text-red-500 text-xs mt-1 hidden error-msg" data-field="prenom">Ce champ est obligatoire</p>
                  </div>
                </div>

                <div>
                  <label for="restaurant" class="block text-sm font-semibold text-secondary mb-2">Nom du restaurant / food truck *</label>
                  <input type="text" id="restaurant" name="restaurant" required 
                    class="w-full px-4 py-3 bg-cream border border-gray-200 rounded-xl text-secondary placeholder-gray-400 focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none transition-all"
                    placeholder="Ex: Chez Marco, Le Camion Gourmand..."
                  />
                  <p class="text-red-500 text-xs mt-1 hidden error-msg" data-field="restaurant">Ce champ est obligatoire</p>
                </div>

                <div class="grid md:grid-cols-2 gap-6">
                  <div>
                    <label for="ville" class="block text-sm font-semibold text-secondary mb-2">Ville *</label>
                    <input type="text" id="ville" name="ville" required 
                      class="w-full px-4 py-3 bg-cream border border-gray-200 rounded-xl text-secondary placeholder-gray-400 focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none transition-all"
                      placeholder="Ex: Aureilhan, Paris, Lyon..."
                    />
                    <p class="text-red-500 text-xs mt-1 hidden error-msg" data-field="ville">Ce champ est obligatoire</p>
                  </div>
                  <div>
                    <label for="type-cuisine" class="block text-sm font-semibold text-secondary mb-2">Type d'établissement</label>
                    <select id="type-cuisine" name="type_cuisine"
                      class="w-full px-4 py-3 bg-cream border border-gray-200 rounded-xl text-secondary focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none transition-all">
                      <option value="">Sélectionnez...</option>
                      <option value="food-truck">Food Truck</option>
                      <option value="restaurant">Restaurant</option>
                      <option value="dark-kitchen">Dark Kitchen</option>
                      <option value="traiteur">Traiteur</option>
                      <option value="autre">Autre</option>
                    </select>
                  </div>
                </div>

                <div class="grid md:grid-cols-2 gap-6">
                  <div>
                    <label for="telephone" class="block text-sm font-semibold text-secondary mb-2">Téléphone / WhatsApp *</label>
                    <input type="tel" id="telephone" name="telephone" required 
                      class="w-full px-4 py-3 bg-cream border border-gray-200 rounded-xl text-secondary placeholder-gray-400 focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none transition-all"
                      placeholder="+33 6 XX XX XX XX"
                    />
                    <p class="text-red-500 text-xs mt-1 hidden error-msg" data-field="telephone">Numéro de téléphone invalide</p>
                  </div>
                  <div>
                    <label for="email" class="block text-sm font-semibold text-secondary mb-2">Email *</label>
                    <input type="email" id="email" name="email" required 
                      class="w-full px-4 py-3 bg-cream border border-gray-200 rounded-xl text-secondary placeholder-gray-400 focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none transition-all"
                      placeholder="votre@email.com"
                    />
                    <p class="text-red-500 text-xs mt-1 hidden error-msg" data-field="email">Email invalide</p>
                  </div>
                </div>

                <div>
                  <label for="message" class="block text-sm font-semibold text-secondary mb-2">Message - Pourquoi Factory Eats vous intéresse ?</label>
                  <textarea id="message" name="message" rows="4"
                    class="w-full px-4 py-3 bg-cream border border-gray-200 rounded-xl text-secondary placeholder-gray-400 focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none transition-all resize-none"
                    placeholder="Parlez-nous de votre activité, vos horaires, votre capacité..."
                  ></textarea>
                </div>

                <div class="flex items-start gap-3">
                  <input type="checkbox" id="rgpd" name="rgpd" required 
                    class="mt-1 w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
                  />
                  <label for="rgpd" class="text-sm text-gray-500">
                    J'accepte que Factory Eats traite mes données pour me recontacter dans le cadre de ce partenariat. 
                    <a href="/legal" class="text-primary hover:underline">Politique de confidentialité</a>. *
                  </label>
                </div>
                <p class="text-red-500 text-xs hidden error-msg" data-field="rgpd">Vous devez accepter les conditions</p>

                <button type="submit" id="submit-btn"
                  class="w-full bg-gradient-to-r from-primary to-primary-dark text-white font-bold py-4 rounded-xl hover:shadow-xl hover:shadow-primary/30 transform hover:-translate-y-0.5 transition-all text-lg flex items-center justify-center gap-2">
                  <i class="fas fa-paper-plane"></i>
                  Envoyer ma candidature
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* FAQ */}
    <section class="py-16 bg-white">
      <div class="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12 fade-in">
          <h2 class="font-poppins font-bold text-2xl md:text-3xl text-secondary mb-4">Questions fréquentes</h2>
        </div>
        <div class="space-y-4 fade-in">
          <div class="faq-item bg-cream rounded-2xl overflow-hidden">
            <button class="faq-toggle w-full flex items-center justify-between p-6 text-left font-poppins font-semibold text-secondary hover:text-primary transition-colors">
              <span>Combien ça coûte pour devenir partenaire ?</span>
              <i class="fas fa-chevron-down text-primary transition-transform"></i>
            </button>
            <div class="faq-answer hidden px-6 pb-6">
              <p class="text-gray-500 text-sm leading-relaxed">
                <strong>Zéro euro.</strong> Nous ne demandons aucun investissement initial, aucun frais d'inscription, aucune charge fixe. Nous partageons uniquement les marges sur les commandes réellement effectuées (50/50 sur la marge nette après commission Uber Eats et coût matière).
              </p>
            </div>
          </div>
          <div class="faq-item bg-cream rounded-2xl overflow-hidden">
            <button class="faq-toggle w-full flex items-center justify-between p-6 text-left font-poppins font-semibold text-secondary hover:text-primary transition-colors">
              <span>Quel équipement faut-il ?</span>
              <i class="fas fa-chevron-down text-primary transition-transform"></i>
            </button>
            <div class="faq-answer hidden px-6 pb-6">
              <p class="text-gray-500 text-sm leading-relaxed">
                Une plancha (ou plaque de cuisson), une friteuse (optionnel) et vos ustensiles habituels. Pas besoin d'équipement spécialisé. Les smash burgers se préparent en 3-4 minutes avec du matériel standard.
              </p>
            </div>
          </div>
          <div class="faq-item bg-cream rounded-2xl overflow-hidden">
            <button class="faq-toggle w-full flex items-center justify-between p-6 text-left font-poppins font-semibold text-secondary hover:text-primary transition-colors">
              <span>Combien de temps dure la formation ?</span>
              <i class="fas fa-chevron-down text-primary transition-transform"></i>
            </button>
            <div class="faq-answer hidden px-6 pb-6">
              <p class="text-gray-500 text-sm leading-relaxed">
                Environ 1h30. Nous vous formons sur les recettes, les techniques de smash, le packaging et l'utilisation de la tablette Uber Eats. C'est simple et rapide.
              </p>
            </div>
          </div>
          <div class="faq-item bg-cream rounded-2xl overflow-hidden">
            <button class="faq-toggle w-full flex items-center justify-between p-6 text-left font-poppins font-semibold text-secondary hover:text-primary transition-colors">
              <span>Puis-je arrêter quand je veux ?</span>
              <i class="fas fa-chevron-down text-primary transition-transform"></i>
            </button>
            <div class="faq-answer hidden px-6 pb-6">
              <p class="text-gray-500 text-sm leading-relaxed">
                Oui. Le contrat initial est un test d'1 mois. Après cette période, le partenariat se poursuit mois par mois. Vous pouvez arrêter à tout moment avec un préavis de 15 jours.
              </p>
            </div>
          </div>
          <div class="faq-item bg-cream rounded-2xl overflow-hidden">
            <button class="faq-toggle w-full flex items-center justify-between p-6 text-left font-poppins font-semibold text-secondary hover:text-primary transition-colors">
              <span>Est-ce que ça fonctionne avec ma cuisine existante ?</span>
              <i class="fas fa-chevron-down text-primary transition-transform"></i>
            </button>
            <div class="faq-answer hidden px-6 pb-6">
              <p class="text-gray-500 text-sm leading-relaxed">
                Absolument. C'est le principe : les smash burgers sont complémentaires à votre cuisine (portugaise, pizza, kebab...). Pas de cannibalisation. Vous pouvez préparer les burgers en parallèle de vos commandes habituelles pendant les heures creuses.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* SUCCESS MODAL */}
    <div id="success-modal" class="fixed inset-0 z-50 hidden">
      <div class="absolute inset-0 bg-black/50 backdrop-blur-sm" id="modal-overlay"></div>
      <div class="absolute inset-0 flex items-center justify-center p-4">
        <div class="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full relative transform scale-95 opacity-0 transition-all duration-300" id="modal-content">
          <button class="absolute top-4 right-4 w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 hover:bg-gray-200 transition-colors" id="close-modal">
            <i class="fas fa-times"></i>
          </button>
          <div class="text-center">
            <div class="w-20 h-20 bg-accent/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <i class="fas fa-check-circle text-accent text-4xl"></i>
            </div>
            <h3 class="font-poppins font-bold text-2xl text-secondary mb-3">Candidature envoyée !</h3>
            <p class="text-gray-500 mb-6">Merci pour votre intérêt. Notre équipe vous recontactera sous 24h pour discuter de votre partenariat.</p>
            <button class="bg-primary text-white font-bold px-6 py-3 rounded-full hover:bg-primary-dark transition-colors" id="modal-ok-btn">
              Parfait !
            </button>
          </div>
        </div>
      </div>
    </div>

    {/* ERROR MODAL */}
    <div id="error-modal" class="fixed inset-0 z-50 hidden">
      <div class="absolute inset-0 bg-black/50 backdrop-blur-sm" id="error-modal-overlay"></div>
      <div class="absolute inset-0 flex items-center justify-center p-4">
        <div class="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full relative" id="error-modal-content">
          <button class="absolute top-4 right-4 w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 hover:bg-gray-200 transition-colors" id="close-error-modal">
            <i class="fas fa-times"></i>
          </button>
          <div class="text-center">
            <div class="w-20 h-20 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <i class="fas fa-exclamation-triangle text-red-500 text-4xl"></i>
            </div>
            <h3 class="font-poppins font-bold text-2xl text-secondary mb-3">Erreur</h3>
            <p class="text-gray-500 mb-6" id="error-modal-msg">Une erreur s'est produite. Veuillez réessayer.</p>
            <button class="bg-primary text-white font-bold px-6 py-3 rounded-full hover:bg-primary-dark transition-colors" id="error-ok-btn">
              Réessayer
            </button>
          </div>
        </div>
      </div>
    </div>

    {footer()}
  </div>
)
