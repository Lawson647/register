import { header } from '../components/header'
import { footer } from '../components/footer'

export const partnersPage = () => (
  <div>
    {header()}

    {/* HERO */}
    <section class="relative pt-24 pb-12 bg-gradient-to-br from-secondary via-secondary-light to-secondary overflow-hidden">
      <div class="absolute top-10 right-10 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
        <span class="inline-block bg-primary/20 text-primary-light font-semibold px-4 py-1.5 rounded-full text-sm mb-6">Notre réseau</span>
        <h1 class="font-poppins font-extrabold text-4xl md:text-5xl text-white mb-4">
          Nos partenaires <span class="text-primary">partout en France</span>
        </h1>
        <p class="text-gray-300 text-lg max-w-2xl mx-auto">
          Découvrez les restaurants et food trucks qui font déjà partie de l'aventure Factory Eats.
        </p>
      </div>
    </section>

    {/* FILTERS */}
    <section class="bg-white border-b border-gray-100 sticky top-16 lg:top-20 z-40">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div class="flex flex-wrap items-center gap-4">
          <label class="text-sm font-medium text-gray-600"><i class="fas fa-filter mr-1"></i> Filtrer :</label>
          <select id="filter-region" class="bg-cream border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-medium text-secondary focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none">
            <option value="all">Toutes les régions</option>
            <option value="occitanie">Occitanie</option>
            <option value="ile-de-france">Île-de-France</option>
            <option value="auvergne-rhone-alpes">Auvergne-Rhône-Alpes</option>
            <option value="provence">Provence-Alpes-Côte d'Azur</option>
            <option value="nouvelle-aquitaine">Nouvelle-Aquitaine</option>
            <option value="hauts-de-france">Hauts-de-France</option>
            <option value="grand-est">Grand Est</option>
            <option value="bretagne">Bretagne</option>
            <option value="pays-de-la-loire">Pays de la Loire</option>
          </select>
          <select id="filter-type" class="bg-cream border border-gray-200 rounded-xl px-4 py-2.5 text-sm font-medium text-secondary focus:ring-2 focus:ring-primary/30 focus:border-primary outline-none">
            <option value="all">Tous les types</option>
            <option value="food-truck">Food Truck</option>
            <option value="restaurant">Restaurant</option>
            <option value="dark-kitchen">Dark Kitchen</option>
          </select>
          <div class="ml-auto hidden md:flex items-center gap-2 text-sm text-gray-500">
            <span class="w-3 h-3 bg-accent rounded-full inline-block"></span>
            <span>Partenaire actif</span>
          </div>
        </div>
      </div>
    </section>

    {/* MAP SECTION */}
    <section class="bg-white">
      <div id="partners-map" class="w-full" style="height: 80vh; min-height: 500px;">
        {/* Map initialized by JS */}
        <div class="h-full flex items-center justify-center text-gray-400 bg-gray-50">
          <div class="text-center">
            <i class="fas fa-map-marked-alt text-5xl mb-3 text-primary/30"></i>
            <p class="text-lg font-medium">Chargement de la carte interactive...</p>
            <p class="text-sm mt-2">Les marqueurs apparaîtront ici</p>
          </div>
        </div>
      </div>
    </section>

    {/* PARTNERS LIST */}
    <section class="py-16 bg-cream">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12 fade-in">
          <h2 class="font-poppins font-bold text-2xl md:text-3xl text-secondary mb-4">Liste des partenaires</h2>
          <p class="text-gray-500">Cliquez sur un partenaire pour le localiser sur la carte.</p>
        </div>
        <div id="partners-grid" class="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {/* Populated by JS */}
        </div>
        
        {/* CTA */}
        <div class="text-center mt-16 fade-in">
          <div class="bg-gradient-to-r from-primary/5 to-accent/5 rounded-3xl p-10 border border-primary/10">
            <i class="fas fa-map-pin text-primary text-4xl mb-4"></i>
            <h3 class="font-poppins font-bold text-2xl text-secondary mb-3">Votre ville n'apparaît pas ?</h3>
            <p class="text-gray-500 mb-6 max-w-xl mx-auto">Nous recherchons activement des partenaires dans toute la France. Rejoignez le réseau Factory Eats !</p>
            <a href="/contact" class="inline-flex items-center gap-2 bg-gradient-to-r from-primary to-primary-dark text-white font-bold px-8 py-3.5 rounded-full hover:shadow-xl hover:shadow-primary/30 transform hover:-translate-y-0.5 transition-all">
              <i class="fas fa-plus-circle"></i>
              Rejoindre le réseau
            </a>
          </div>
        </div>
      </div>
    </section>

    {footer()}
  </div>
)
