import { header } from '../components/header'
import { footer } from '../components/footer'

export const homePage = () => (
  <div>
    {header()}
    
    {/* HERO SECTION */}
    <section class="relative min-h-screen flex items-center overflow-hidden pt-16">
      {/* Background */}
      <div class="absolute inset-0 z-0">
        <div class="absolute inset-0 bg-gradient-to-br from-secondary via-secondary-light to-secondary"></div>
        <div class="absolute inset-0 opacity-10" style="background-image: url('https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1920&q=80'); background-size: cover; background-position: center;"></div>
        <div class="absolute inset-0 bg-gradient-to-r from-secondary/95 via-secondary/80 to-transparent"></div>
        {/* Decorative circles */}
        <div class="absolute top-20 right-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl"></div>
        <div class="absolute bottom-20 left-10 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
      </div>

      <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div class="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div class="fade-in">
            <div class="inline-flex items-center gap-2 bg-primary/20 text-primary-light px-4 py-2 rounded-full text-sm font-medium mb-6">
              <i class="fas fa-fire"></i>
              <span>Partenaires recherchés partout en France</span>
            </div>
            <h1 class="font-poppins font-extrabold text-4xl md:text-5xl lg:text-6xl text-white leading-tight mb-6">
              Factory Eats
              <br/>
              <span class="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary-light">
                Votre restaurant virtuel rentable.
              </span>
            </h1>
            <p class="text-gray-300 text-lg md:text-xl leading-relaxed mb-8 max-w-xl">
              Nous gérons la marque, le menu, les photos et l'optimisation Uber Eats. 
              <strong class="text-white"> Vous cuisinez et partagez les marges 50/50.</strong> Zéro investissement initial.
            </p>
            <div class="flex flex-wrap gap-4 mb-10">
              <a href="/contact" class="inline-flex items-center gap-2 bg-gradient-to-r from-primary to-primary-dark text-white font-bold px-8 py-4 rounded-full hover:shadow-xl hover:shadow-primary/30 transform hover:-translate-y-1 transition-all text-lg">
                <i class="fas fa-handshake"></i>
                Devenir partenaire
              </a>
              <a href="/menu" class="inline-flex items-center gap-2 bg-white/10 backdrop-blur text-white font-semibold px-8 py-4 rounded-full hover:bg-white/20 transition-all text-lg border border-white/20">
                <i class="fas fa-utensils"></i>
                Voir le menu
              </a>
            </div>
            {/* Trust badges */}
            <div class="flex flex-wrap items-center gap-6">
              <div class="flex items-center gap-2 text-gray-400 text-sm">
                <i class="fas fa-check-circle text-accent"></i>
                <span>0€ d'investissement</span>
              </div>
              <div class="flex items-center gap-2 text-gray-400 text-sm">
                <i class="fas fa-check-circle text-accent"></i>
                <span>Formation incluse</span>
              </div>
              <div class="flex items-center gap-2 text-gray-400 text-sm">
                <i class="fas fa-check-circle text-accent"></i>
                <span>Contrat test 1 mois</span>
              </div>
            </div>
          </div>

          {/* Right - Stats Card */}
          <div class="fade-in-delay hidden lg:block">
            <div class="relative">
              <div class="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent rounded-3xl blur-2xl"></div>
              <div class="relative bg-white/10 backdrop-blur-xl rounded-3xl p-8 border border-white/10">
                <div class="grid grid-cols-2 gap-6">
                  <div class="text-center p-4">
                    <div class="text-4xl font-poppins font-extrabold text-primary mb-2 counter" data-target="12">0</div>
                    <div class="text-gray-300 text-sm">Villes actives</div>
                  </div>
                  <div class="text-center p-4">
                    <div class="text-4xl font-poppins font-extrabold text-primary mb-2 counter" data-target="50">0</div>
                    <div class="text-gray-300 text-sm">Partenaires</div>
                  </div>
                  <div class="text-center p-4">
                    <div class="font-poppins font-extrabold text-primary mb-2"><span class="text-4xl counter" data-target="13">0</span><span class="text-2xl">k€</span></div>
                    <div class="text-gray-300 text-sm">CA moyen/mois</div>
                  </div>
                  <div class="text-center p-4">
                    <div class="text-4xl font-poppins font-extrabold text-accent mb-2">50/50</div>
                    <div class="text-gray-300 text-sm">Partage marges</div>
                  </div>
                </div>
                <div class="mt-6 pt-6 border-t border-white/10">
                  <div class="flex items-center gap-3">
                    <div class="flex -space-x-2">
                      <div class="w-8 h-8 rounded-full bg-primary/30 flex items-center justify-center text-xs text-white border-2 border-white/20">JM</div>
                      <div class="w-8 h-8 rounded-full bg-accent/30 flex items-center justify-center text-xs text-white border-2 border-white/20">AP</div>
                      <div class="w-8 h-8 rounded-full bg-blue-500/30 flex items-center justify-center text-xs text-white border-2 border-white/20">LD</div>
                    </div>
                    <p class="text-gray-400 text-xs">+47 partenaires nous font confiance</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 animate-bounce">
        <i class="fas fa-chevron-down text-white/40 text-2xl"></i>
      </div>
    </section>

    {/* COMMENT CA MARCHE */}
    <section class="py-20 lg:py-28 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16 fade-in">
          <span class="inline-block bg-primary/10 text-primary font-semibold px-4 py-1.5 rounded-full text-sm mb-4">Simple & Efficace</span>
          <h2 class="font-poppins font-bold text-3xl md:text-4xl text-secondary mb-4">Comment ça marche ?</h2>
          <p class="text-gray-500 text-lg max-w-2xl mx-auto">En 3 étapes, commencez à générer du CA supplémentaire sans effort commercial.</p>
        </div>
        <div class="grid md:grid-cols-3 gap-8 lg:gap-12">
          <div class="text-center group fade-in">
            <div class="w-20 h-20 bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:bg-primary/20 transition-all">
              <i class="fas fa-handshake text-primary text-3xl"></i>
            </div>
            <div class="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary text-white font-bold text-sm mb-4">1</div>
            <h3 class="font-poppins font-bold text-xl mb-3">On signe ensemble</h3>
            <p class="text-gray-500 leading-relaxed">Vous avez un restaurant ou food truck ? On crée une marque virtuelle ensemble. Contrat test d'1 mois, sans engagement.</p>
          </div>
          <div class="text-center group fade-in">
            <div class="w-20 h-20 bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:bg-primary/20 transition-all">
              <i class="fas fa-rocket text-primary text-3xl"></i>
            </div>
            <div class="inline-flex items-center justify-center w-8 h-8 rounded-full bg-primary text-white font-bold text-sm mb-4">2</div>
            <h3 class="font-poppins font-bold text-xl mb-3">On lance la marque</h3>
            <p class="text-gray-500 leading-relaxed">Nous gérons tout : nom, identité visuelle, photos pro, menu optimisé, inscription Uber Eats & Deliveroo.</p>
          </div>
          <div class="text-center group fade-in">
            <div class="w-20 h-20 bg-gradient-to-br from-accent/10 to-accent/5 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 group-hover:bg-accent/20 transition-all">
              <i class="fas fa-euro-sign text-accent text-3xl"></i>
            </div>
            <div class="inline-flex items-center justify-center w-8 h-8 rounded-full bg-accent text-white font-bold text-sm mb-4">3</div>
            <h3 class="font-poppins font-bold text-xl mb-3">Vous encaissez</h3>
            <p class="text-gray-500 leading-relaxed">Les commandes tombent, vous préparez. Partage 50/50 sur la marge nette. Jusqu'à +2 000€/mois de CA additionnel.</p>
          </div>
        </div>
      </div>
    </section>

    {/* AVANTAGES PARTENAIRES */}
    <section class="py-20 lg:py-28 bg-cream">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div class="fade-in">
            <span class="inline-block bg-accent/10 text-accent font-semibold px-4 py-1.5 rounded-full text-sm mb-4">Pourquoi nous rejoindre ?</span>
            <h2 class="font-poppins font-bold text-3xl md:text-4xl text-secondary mb-6">
              5 raisons de devenir 
              <span class="text-primary">partenaire</span>
            </h2>
            <div class="space-y-5">
              <div class="flex gap-4 p-4 rounded-xl bg-white shadow-sm hover:shadow-md transition-shadow">
                <div class="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <i class="fas fa-chart-line text-primary text-xl"></i>
                </div>
                <div>
                  <h4 class="font-poppins font-bold text-lg mb-1">CA additionnel heures creuses</h4>
                  <p class="text-gray-500 text-sm">Exploitez votre cuisine quand elle est sous-utilisée. Jusqu'à +2 000€/mois supplémentaires.</p>
                </div>
              </div>
              <div class="flex gap-4 p-4 rounded-xl bg-white shadow-sm hover:shadow-md transition-shadow">
                <div class="w-12 h-12 bg-accent/10 rounded-xl flex items-center justify-center flex-shrink-0">
                  <i class="fas fa-graduation-cap text-accent text-xl"></i>
                </div>
                <div>
                  <h4 class="font-poppins font-bold text-lg mb-1">Formation incluse (1h30)</h4>
                  <p class="text-gray-500 text-sm">On vous forme sur les recettes en moins de 2 heures. Smash burgers prêts en 3-4 minutes.</p>
                </div>
              </div>
              <div class="flex gap-4 p-4 rounded-xl bg-white shadow-sm hover:shadow-md transition-shadow">
                <div class="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <i class="fas fa-list-check text-blue-600 text-xl"></i>
                </div>
                <div>
                  <h4 class="font-poppins font-bold text-lg mb-1">Menu simple à exécuter</h4>
                  <p class="text-gray-500 text-sm">3 burgers, 3 sides, 2 menus. Recettes standardisées, impossible de se tromper.</p>
                </div>
              </div>
              <div class="flex gap-4 p-4 rounded-xl bg-white shadow-sm hover:shadow-md transition-shadow">
                <div class="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <i class="fas fa-chart-bar text-purple-600 text-xl"></i>
                </div>
                <div>
                  <h4 class="font-poppins font-bold text-lg mb-1">Optimisation algorithme Uber Eats</h4>
                  <p class="text-gray-500 text-sm">Photos pro, descriptions SEO, promotions ciblées : on maximise votre visibilité.</p>
                </div>
              </div>
              <div class="flex gap-4 p-4 rounded-xl bg-white shadow-sm hover:shadow-md transition-shadow">
                <div class="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <i class="fas fa-shield-halved text-yellow-600 text-xl"></i>
                </div>
                <div>
                  <h4 class="font-poppins font-bold text-lg mb-1">Contrat test 1 mois, zéro risque</h4>
                  <p class="text-gray-500 text-sm">Aucun investissement initial, aucune charge fixe. Si ça ne marche pas, vous arrêtez.</p>
                </div>
              </div>
            </div>
          </div>
          {/* Right - Image + Stats */}
          <div class="fade-in-delay">
            <div class="relative">
              <img 
                src="https://images.unsplash.com/photo-1550547660-d9450f859349?w=600&h=700&fit=crop&q=80" 
                alt="Smash Burger Factory Eats" 
                class="rounded-3xl shadow-2xl w-full object-cover h-96 lg:h-[500px]"
                loading="lazy"
              />
              {/* Floating card */}
              <div class="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-5 border border-gray-100">
                <div class="flex items-center gap-3">
                  <div class="w-12 h-12 bg-accent rounded-full flex items-center justify-center">
                    <i class="fas fa-arrow-up text-white text-xl"></i>
                  </div>
                  <div>
                    <div class="font-poppins font-bold text-2xl text-secondary">+2 024€</div>
                    <div class="text-gray-400 text-sm">CA mensuel moyen</div>
                  </div>
                </div>
              </div>
              {/* Floating badge */}
              <div class="absolute -top-4 -right-4 bg-primary text-white rounded-2xl shadow-xl p-4">
                <div class="font-poppins font-bold text-xl">50/50</div>
                <div class="text-white/80 text-xs">Partage équitable</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* SIMULATION ECONOMIQUE */}
    <section class="py-20 lg:py-28 bg-secondary text-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16 fade-in">
          <span class="inline-block bg-primary/20 text-primary-light font-semibold px-4 py-1.5 rounded-full text-sm mb-4">Transparence totale</span>
          <h2 class="font-poppins font-bold text-3xl md:text-4xl text-white mb-4">Combien allez-vous gagner ?</h2>
          <p class="text-gray-400 text-lg max-w-2xl mx-auto">Simulation basée sur un Smash Burger Classic à 12€.</p>
        </div>
        <div class="grid md:grid-cols-3 gap-8 mb-12">
          <div class="bg-white/5 backdrop-blur rounded-2xl p-8 border border-white/10 hover:border-primary/30 transition-colors fade-in">
            <div class="text-primary font-poppins font-bold text-sm mb-2">SCÉNARIO PRUDENT</div>
            <div class="font-poppins font-extrabold text-4xl text-white mb-1">1 012€</div>
            <div class="text-gray-400 text-sm mb-6">/mois pour vous</div>
            <ul class="space-y-3 text-sm text-gray-300">
              <li class="flex items-center gap-2"><i class="fas fa-burger text-primary w-4"></i> 20 burgers/jour</li>
              <li class="flex items-center gap-2"><i class="fas fa-calendar text-primary w-4"></i> 22 jours/mois</li>
              <li class="flex items-center gap-2"><i class="fas fa-coins text-primary w-4"></i> 2,30€ marge/burger</li>
            </ul>
          </div>
          <div class="bg-primary/10 backdrop-blur rounded-2xl p-8 border-2 border-primary relative fade-in">
            <div class="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full">RECOMMANDÉ</div>
            <div class="text-primary font-poppins font-bold text-sm mb-2">SCÉNARIO RÉALISTE</div>
            <div class="font-poppins font-extrabold text-4xl text-white mb-1">1 518€</div>
            <div class="text-gray-400 text-sm mb-6">/mois pour vous</div>
            <ul class="space-y-3 text-sm text-gray-300">
              <li class="flex items-center gap-2"><i class="fas fa-burger text-primary w-4"></i> 30 burgers/jour</li>
              <li class="flex items-center gap-2"><i class="fas fa-calendar text-primary w-4"></i> 22 jours/mois</li>
              <li class="flex items-center gap-2"><i class="fas fa-coins text-primary w-4"></i> 2,30€ marge/burger</li>
            </ul>
          </div>
          <div class="bg-white/5 backdrop-blur rounded-2xl p-8 border border-white/10 hover:border-accent/30 transition-colors fade-in">
            <div class="text-accent font-poppins font-bold text-sm mb-2">SCÉNARIO OBJECTIF</div>
            <div class="font-poppins font-extrabold text-4xl text-white mb-1">2 024€</div>
            <div class="text-gray-400 text-sm mb-6">/mois pour vous</div>
            <ul class="space-y-3 text-sm text-gray-300">
              <li class="flex items-center gap-2"><i class="fas fa-burger text-accent w-4"></i> 40 burgers/jour</li>
              <li class="flex items-center gap-2"><i class="fas fa-calendar text-accent w-4"></i> 22 jours/mois</li>
              <li class="flex items-center gap-2"><i class="fas fa-coins text-accent w-4"></i> 2,30€ marge/burger</li>
            </ul>
          </div>
        </div>
        {/* Breakdown */}
        <div class="bg-white/5 rounded-2xl p-8 max-w-2xl mx-auto fade-in">
          <h3 class="font-poppins font-bold text-lg mb-4 text-center">Décomposition par burger (12€)</h3>
          <div class="space-y-3">
            <div class="flex justify-between items-center">
              <span class="text-gray-300">Prix de vente TTC</span>
              <span class="font-bold text-white">12,00€</span>
            </div>
            <div class="flex justify-between items-center text-red-400">
              <span>Commission Uber Eats (30%)</span>
              <span class="font-bold">-3,60€</span>
            </div>
            <div class="flex justify-between items-center text-red-400">
              <span>Coût matières premières</span>
              <span class="font-bold">-3,80€</span>
            </div>
            <div class="h-px bg-white/20 my-2"></div>
            <div class="flex justify-between items-center text-accent">
              <span class="font-bold">Marge nette totale</span>
              <span class="font-bold text-xl">4,60€</span>
            </div>
            <div class="flex justify-between items-center">
              <span class="text-gray-300">Votre part (50%)</span>
              <span class="font-poppins font-bold text-xl text-primary">2,30€</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* TÉMOIGNAGES */}
    <section class="py-20 lg:py-28 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16 fade-in">
          <span class="inline-block bg-yellow-100 text-yellow-700 font-semibold px-4 py-1.5 rounded-full text-sm mb-4">Ils nous font confiance</span>
          <h2 class="font-poppins font-bold text-3xl md:text-4xl text-secondary mb-4">Ce que disent nos partenaires</h2>
        </div>
        <div class="grid md:grid-cols-3 gap-8">
          <div class="bg-cream rounded-2xl p-8 hover:shadow-lg transition-shadow fade-in">
            <div class="flex text-yellow-400 mb-4">
              <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i>
            </div>
            <p class="text-gray-600 mb-6 italic leading-relaxed">"En 3 semaines, on faisait déjà 25 burgers/jour en plus de notre activité principale. Aucun investissement, juste de l'huile de coude !"</p>
            <div class="flex items-center gap-3">
              <div class="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center text-white font-bold">JM</div>
              <div>
                <div class="font-poppins font-bold text-secondary">Jean-Marc D.</div>
                <div class="text-gray-400 text-sm">Food Truck - Aureilhan</div>
              </div>
            </div>
          </div>
          <div class="bg-cream rounded-2xl p-8 hover:shadow-lg transition-shadow fade-in">
            <div class="flex text-yellow-400 mb-4">
              <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i>
            </div>
            <p class="text-gray-600 mb-6 italic leading-relaxed">"L'équipe Factory Eats a tout géré : photos, menu, Uber Eats. J'ai juste eu à cuisiner. Mon CA a augmenté de 30% le premier mois."</p>
            <div class="flex items-center gap-3">
              <div class="w-12 h-12 rounded-full bg-gradient-to-br from-accent to-accent-dark flex items-center justify-center text-white font-bold">AP</div>
              <div>
                <div class="font-poppins font-bold text-secondary">Amina P.</div>
                <div class="text-gray-400 text-sm">Restaurant - Lyon</div>
              </div>
            </div>
          </div>
          <div class="bg-cream rounded-2xl p-8 hover:shadow-lg transition-shadow fade-in">
            <div class="flex text-yellow-400 mb-4">
              <i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star"></i><i class="fas fa-star-half-alt"></i>
            </div>
            <p class="text-gray-600 mb-6 italic leading-relaxed">"Le concept est génial. Le menu est simple, rapide à exécuter, et les clients adorent les smash burgers. On est passés de 0 à 35 commandes/jour."</p>
            <div class="flex items-center gap-3">
              <div class="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-white font-bold">LD</div>
              <div>
                <div class="font-poppins font-bold text-secondary">Lucas D.</div>
                <div class="text-gray-400 text-sm">Dark Kitchen - Paris</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* CARTE TEASER */}
    <section class="py-20 lg:py-28 bg-cream">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12 fade-in">
          <span class="inline-block bg-blue-100 text-blue-700 font-semibold px-4 py-1.5 rounded-full text-sm mb-4">Notre réseau grandit</span>
          <h2 class="font-poppins font-bold text-3xl md:text-4xl text-secondary mb-4">Déjà présent dans 12 villes</h2>
          <p class="text-gray-500 text-lg">Et bientôt partout en France. Votre ville est-elle la prochaine ?</p>
        </div>
        <div class="bg-white rounded-3xl shadow-lg overflow-hidden fade-in">
          <div id="map-teaser" class="h-80 lg:h-96 w-full bg-gray-200 relative">
            {/* Map placeholder - initialized by JS */}
            <div class="absolute inset-0 flex items-center justify-center text-gray-400">
              <div class="text-center">
                <i class="fas fa-map-marked-alt text-4xl mb-2"></i>
                <p>Chargement de la carte...</p>
              </div>
            </div>
          </div>
          <div class="p-6 text-center">
            <a href="/partners" class="inline-flex items-center gap-2 text-primary font-semibold hover:text-primary-dark transition-colors">
              Voir tous nos partenaires sur la carte
              <i class="fas fa-arrow-right"></i>
            </a>
          </div>
        </div>
      </div>
    </section>

    {/* PLATEFORMES */}
    <section class="py-16 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-10 fade-in">
          <p class="text-gray-400 text-sm font-medium uppercase tracking-wider">Disponible sur</p>
        </div>
        <div class="flex flex-wrap justify-center items-center gap-10 lg:gap-16 opacity-60 fade-in">
          <div class="flex items-center gap-3">
            <i class="fas fa-motorcycle text-3xl text-green-600"></i>
            <span class="font-poppins font-bold text-xl text-gray-600">Uber Eats</span>
          </div>
          <div class="flex items-center gap-3">
            <i class="fas fa-bicycle text-3xl text-blue-500"></i>
            <span class="font-poppins font-bold text-xl text-gray-600">Deliveroo</span>
          </div>
          <div class="flex items-center gap-3">
            <i class="fas fa-truck text-3xl text-red-500"></i>
            <span class="font-poppins font-bold text-xl text-gray-600">Just Eat</span>
          </div>
        </div>
      </div>
    </section>

    {footer()}
  </div>
)
