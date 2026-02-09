import { header } from '../components/header'
import { footer } from '../components/footer'

export const aboutPage = () => (
  <div>
    {header()}

    {/* HERO */}
    <section class="relative pt-24 pb-16 bg-gradient-to-br from-secondary via-secondary-light to-secondary overflow-hidden">
      <div class="absolute inset-0 opacity-5" style="background-image: url('https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1920&q=80'); background-size: cover;"></div>
      <div class="absolute top-20 right-20 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
      <div class="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <span class="inline-block bg-primary/20 text-primary-light font-semibold px-4 py-1.5 rounded-full text-sm mb-6">Notre Histoire</span>
        <h1 class="font-poppins font-extrabold text-4xl md:text-5xl text-white mb-6">
          Factory Eats, c'est <span class="text-primary">nous.</span>
        </h1>
        <p class="text-gray-300 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
          Deux entrepreneurs passionnés de food qui ont trouvé une façon de révolutionner la livraison en France. Sans cuisine propre, mais avec les meilleurs partenaires.
        </p>
      </div>
    </section>

    {/* HISTOIRE */}
    <section class="py-20 lg:py-28 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div class="fade-in">
            <span class="inline-block bg-primary/10 text-primary font-semibold px-4 py-1.5 rounded-full text-sm mb-6">L'origine</span>
            <h2 class="font-poppins font-bold text-3xl md:text-4xl text-secondary mb-6">
              De l'idée à la <span class="text-primary">réalité</span>
            </h2>
            <div class="space-y-4 text-gray-600 leading-relaxed">
              <p>
                Tout commence début 2026 à Tarbes, dans les Hautes-Pyrénées. Un constat simple : des restaurants et food trucks ont du potentiel inexploité pendant les heures creuses, et des milliers de clients commandent en livraison chaque jour.
              </p>
              <p>
                <strong class="text-secondary">L'idée de Dropeats est née :</strong> créer des marques virtuelles de restauration optimisées pour les plateformes de livraison, en s'appuyant sur les cuisines de partenaires existants. Pas de murs, pas de loyer, pas de charges fixes.
              </p>
              <p>
                Le premier concept ? <strong class="text-primary">Les Smash Burgers.</strong> Un menu simple, rapide à exécuter (3-4 minutes par burger), avec un coût matière maîtrisé et des marges attractives pour le partenaire comme pour nous.
              </p>
              <p>
                Après un succès immédiat à Aureilhan, le concept se structure sous la marque <strong class="text-secondary">Factory Eats</strong> : une marque unique, des cuisines partenaires multiples, une expansion ville par ville à travers toute la France.
              </p>
            </div>
          </div>
          <div class="fade-in-delay relative">
            <img 
              src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=600&h=500&fit=crop&q=80" 
              alt="L'équipe Factory Eats" 
              class="rounded-3xl shadow-2xl w-full object-cover h-80 lg:h-[450px]"
              loading="lazy"
            />
            <div class="absolute -bottom-6 -right-6 bg-primary text-white rounded-2xl p-6 shadow-xl">
              <div class="font-poppins font-extrabold text-3xl">2026</div>
              <div class="text-white/80 text-sm">Année de lancement</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* TIMELINE */}
    <section class="py-20 lg:py-28 bg-cream">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16 fade-in">
          <span class="inline-block bg-blue-100 text-blue-700 font-semibold px-4 py-1.5 rounded-full text-sm mb-4">Notre parcours</span>
          <h2 class="font-poppins font-bold text-3xl md:text-4xl text-secondary">Les étapes clés</h2>
        </div>
        <div class="relative">
          {/* Vertical line */}
          <div class="absolute left-4 md:left-1/2 transform md:-translate-x-0.5 top-0 bottom-0 w-0.5 bg-primary/20"></div>
          
          {/* Timeline items */}
          <div class="space-y-12">
            <div class="relative flex items-start md:justify-between fade-in">
              <div class="hidden md:block md:w-5/12 text-right pr-8">
                <div class="font-poppins font-bold text-primary text-lg">Janvier 2026</div>
                <h3 class="font-poppins font-bold text-xl text-secondary mb-2">Naissance de l'idée</h3>
                <p class="text-gray-500 text-sm">Concept de restaurant virtuel + partenaires physiques. Premiers brainstorms.</p>
              </div>
              <div class="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 w-9 h-9 bg-primary rounded-full flex items-center justify-center z-10">
                <i class="fas fa-lightbulb text-white text-sm"></i>
              </div>
              <div class="ml-14 md:ml-0 md:w-5/12 md:pl-8 md:hidden">
                <div class="font-poppins font-bold text-primary text-lg">Janvier 2026</div>
                <h3 class="font-poppins font-bold text-xl text-secondary mb-2">Naissance de l'idée</h3>
                <p class="text-gray-500 text-sm">Concept de restaurant virtuel + partenaires physiques.</p>
              </div>
            </div>

            <div class="relative flex items-start md:justify-between fade-in">
              <div class="hidden md:block md:w-5/12"></div>
              <div class="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 w-9 h-9 bg-primary rounded-full flex items-center justify-center z-10">
                <i class="fas fa-file-contract text-white text-sm"></i>
              </div>
              <div class="ml-14 md:ml-0 md:w-5/12 md:pl-8">
                <div class="font-poppins font-bold text-primary text-lg">Février 2026</div>
                <h3 class="font-poppins font-bold text-xl text-secondary mb-2">Premier partenaire signé</h3>
                <p class="text-gray-500 text-sm">Food truck à Aureilhan. Lancement Smash Burgers sur Uber Eats.</p>
              </div>
            </div>

            <div class="relative flex items-start md:justify-between fade-in">
              <div class="hidden md:block md:w-5/12 text-right pr-8">
                <div class="font-poppins font-bold text-primary text-lg">Mars 2026</div>
                <h3 class="font-poppins font-bold text-xl text-secondary mb-2">Premiers résultats</h3>
                <p class="text-gray-500 text-sm">+25 commandes/jour. Le modèle est validé !</p>
              </div>
              <div class="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 w-9 h-9 bg-accent rounded-full flex items-center justify-center z-10">
                <i class="fas fa-chart-line text-white text-sm"></i>
              </div>
              <div class="ml-14 md:ml-0 md:w-5/12 md:pl-8 md:hidden">
                <div class="font-poppins font-bold text-primary text-lg">Mars 2026</div>
                <h3 class="font-poppins font-bold text-xl text-secondary mb-2">Premiers résultats</h3>
                <p class="text-gray-500 text-sm">+25 commandes/jour. Le modèle est validé !</p>
              </div>
            </div>

            <div class="relative flex items-start md:justify-between fade-in">
              <div class="hidden md:block md:w-5/12"></div>
              <div class="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 w-9 h-9 bg-primary rounded-full flex items-center justify-center z-10">
                <i class="fas fa-rocket text-white text-sm"></i>
              </div>
              <div class="ml-14 md:ml-0 md:w-5/12 md:pl-8">
                <div class="font-poppins font-bold text-primary text-lg">2026 - En cours</div>
                <h3 class="font-poppins font-bold text-xl text-secondary mb-2">Expansion nationale</h3>
                <p class="text-gray-500 text-sm">Objectif 12 villes, 50+ partenaires. Paris, Lyon, Marseille, Toulouse...</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* EQUIPE */}
    <section class="py-20 lg:py-28 bg-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16 fade-in">
          <span class="inline-block bg-purple-100 text-purple-700 font-semibold px-4 py-1.5 rounded-full text-sm mb-4">L'équipe</span>
          <h2 class="font-poppins font-bold text-3xl md:text-4xl text-secondary mb-4">Les visages de Factory Eats</h2>
          <p class="text-gray-500 text-lg">Une équipe jeune, motivée et passionnée de food.</p>
        </div>
        <div class="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div class="text-center group fade-in">
            <div class="relative mb-6">
              <div class="w-40 h-40 rounded-full mx-auto overflow-hidden bg-gradient-to-br from-primary/20 to-primary/5 group-hover:shadow-xl transition-shadow">
                <div class="w-full h-full flex items-center justify-center">
                  <i class="fas fa-user text-5xl text-primary/40"></i>
                </div>
              </div>
              <div class="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full">CEO</div>
            </div>
            <h3 class="font-poppins font-bold text-xl text-secondary mb-1">Mehdi B.</h3>
            <p class="text-primary font-medium text-sm mb-2">Co-fondateur & CEO</p>
            <p class="text-gray-500 text-sm">Stratégie, partenariats et vision. L'architecte du modèle Factory Eats.</p>
          </div>
          <div class="text-center group fade-in">
            <div class="relative mb-6">
              <div class="w-40 h-40 rounded-full mx-auto overflow-hidden bg-gradient-to-br from-accent/20 to-accent/5 group-hover:shadow-xl transition-shadow">
                <div class="w-full h-full flex items-center justify-center">
                  <i class="fas fa-user text-5xl text-accent/40"></i>
                </div>
              </div>
              <div class="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-accent text-white text-xs font-bold px-3 py-1 rounded-full">COO</div>
            </div>
            <h3 class="font-poppins font-bold text-xl text-secondary mb-1">Karim L.</h3>
            <p class="text-accent font-medium text-sm mb-2">Co-fondateur & COO</p>
            <p class="text-gray-500 text-sm">Opérations, logistique et relations partenaires. Sur le terrain au quotidien.</p>
          </div>
          <div class="text-center group fade-in">
            <div class="relative mb-6">
              <div class="w-40 h-40 rounded-full mx-auto overflow-hidden bg-gradient-to-br from-blue-200 to-blue-50 group-hover:shadow-xl transition-shadow">
                <div class="w-full h-full flex items-center justify-center">
                  <i class="fas fa-user text-5xl text-blue-400/40"></i>
                </div>
              </div>
              <div class="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded-full">CMO</div>
            </div>
            <h3 class="font-poppins font-bold text-xl text-secondary mb-1">Sarah T.</h3>
            <p class="text-blue-500 font-medium text-sm mb-2">Directrice Marketing</p>
            <p class="text-gray-500 text-sm">Branding, photos, Uber Eats SEO. Les visuels qui donnent faim, c'est elle.</p>
          </div>
        </div>
      </div>
    </section>

    {/* VALEURS */}
    <section class="py-20 lg:py-28 bg-cream">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16 fade-in">
          <span class="inline-block bg-primary/10 text-primary font-semibold px-4 py-1.5 rounded-full text-sm mb-4">Nos valeurs</span>
          <h2 class="font-poppins font-bold text-3xl md:text-4xl text-secondary">Ce qui nous guide</h2>
        </div>
        <div class="grid md:grid-cols-3 gap-8">
          <div class="bg-white rounded-2xl p-8 text-center hover:shadow-lg transition-shadow fade-in">
            <div class="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <i class="fas fa-gem text-primary text-2xl"></i>
            </div>
            <h3 class="font-poppins font-bold text-xl mb-3">Qualité d'abord</h3>
            <p class="text-gray-500 text-sm leading-relaxed">Des recettes standardisées, des ingrédients frais, un packaging soigné. Chaque commande doit donner envie de recommander.</p>
          </div>
          <div class="bg-white rounded-2xl p-8 text-center hover:shadow-lg transition-shadow fade-in">
            <div class="w-16 h-16 bg-accent/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <i class="fas fa-handshake text-accent text-2xl"></i>
            </div>
            <h3 class="font-poppins font-bold text-xl mb-3">Simplicité</h3>
            <p class="text-gray-500 text-sm leading-relaxed">Pas de jargon, pas de process compliqué. On signe, on lance, vous cuisinez. Le business model le plus simple possible.</p>
          </div>
          <div class="bg-white rounded-2xl p-8 text-center hover:shadow-lg transition-shadow fade-in">
            <div class="w-16 h-16 bg-yellow-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <i class="fas fa-coins text-yellow-600 text-2xl"></i>
            </div>
            <h3 class="font-poppins font-bold text-xl mb-3">Rentabilité partagée</h3>
            <p class="text-gray-500 text-sm leading-relaxed">50/50 sur les marges. Si vous gagnez, on gagne. Pas de frais cachés, pas d'abonnement, pas de surprise.</p>
          </div>
        </div>
      </div>
    </section>

    {/* CHIFFRES CLÉS */}
    <section class="py-20 lg:py-28 bg-secondary text-white">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16 fade-in">
          <h2 class="font-poppins font-bold text-3xl md:text-4xl text-white">Factory Eats en chiffres</h2>
        </div>
        <div class="grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div class="text-center fade-in">
            <div class="font-poppins font-extrabold text-5xl text-primary mb-2 counter" data-target="13">0</div>
            <div class="text-lg text-primary font-bold">k€</div>
            <div class="text-gray-400 text-sm mt-1">CA moyen/mois par restaurant</div>
          </div>
          <div class="text-center fade-in">
            <div class="font-poppins font-extrabold text-5xl text-accent mb-2 counter" data-target="50">0</div>
            <div class="text-lg text-accent font-bold">partenaires</div>
            <div class="text-gray-400 text-sm mt-1">dans toute la France</div>
          </div>
          <div class="text-center fade-in">
            <div class="font-poppins font-extrabold text-5xl text-white mb-2">3-4</div>
            <div class="text-lg text-primary font-bold">min</div>
            <div class="text-gray-400 text-sm mt-1">Temps de préparation/burger</div>
          </div>
          <div class="text-center fade-in">
            <div class="font-poppins font-extrabold text-5xl text-white mb-2 counter" data-target="0">0</div>
            <div class="text-lg text-accent font-bold">€ d'investissement</div>
            <div class="text-gray-400 text-sm mt-1">Pour démarrer le partenariat</div>
          </div>
        </div>
      </div>
    </section>

    {footer()}
  </div>
)
