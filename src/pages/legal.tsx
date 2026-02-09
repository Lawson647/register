import { header } from '../components/header'
import { footer } from '../components/footer'

export const legalPage = () => (
  <div>
    {header()}

    <section class="pt-28 pb-20 bg-cream">
      <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 class="font-poppins font-bold text-3xl md:text-4xl text-secondary mb-8">Mentions Légales</h1>
        
        <div class="bg-white rounded-2xl p-8 lg:p-10 shadow-sm space-y-8">
          <div>
            <h2 class="font-poppins font-bold text-xl text-secondary mb-3">1. Informations légales</h2>
            <p class="text-gray-600 text-sm leading-relaxed">
              <strong>Raison sociale :</strong> Factory Eats<br/>
              <strong>Forme juridique :</strong> En cours de constitution<br/>
              <strong>Siège social :</strong> Aureilhan, Hautes-Pyrénées, France<br/>
              <strong>Email :</strong> contact@factoryeats.fr<br/>
              <strong>Directeur de la publication :</strong> Mehdi B.
            </p>
          </div>

          <div>
            <h2 class="font-poppins font-bold text-xl text-secondary mb-3">2. Hébergement</h2>
            <p class="text-gray-600 text-sm leading-relaxed">
              Le site est hébergé par Cloudflare, Inc.<br/>
              101 Townsend St, San Francisco, CA 94107, États-Unis.
            </p>
          </div>

          <div>
            <h2 class="font-poppins font-bold text-xl text-secondary mb-3">3. Propriété intellectuelle</h2>
            <p class="text-gray-600 text-sm leading-relaxed">
              L'ensemble du contenu de ce site (textes, images, logos, graphismes) est protégé par le droit d'auteur. Toute reproduction, totale ou partielle, sans autorisation préalable est interdite.
            </p>
          </div>

          <div>
            <h2 class="font-poppins font-bold text-xl text-secondary mb-3">4. Protection des données personnelles (RGPD)</h2>
            <p class="text-gray-600 text-sm leading-relaxed mb-3">
              Conformément au Règlement Général sur la Protection des Données (RGPD) et à la loi Informatique et Libertés, vous disposez des droits suivants sur vos données personnelles :
            </p>
            <ul class="list-disc list-inside text-gray-600 text-sm space-y-1 ml-4">
              <li>Droit d'accès, de rectification et de suppression</li>
              <li>Droit à la portabilité des données</li>
              <li>Droit d'opposition et de limitation du traitement</li>
              <li>Droit de retirer votre consentement à tout moment</li>
            </ul>
            <p class="text-gray-600 text-sm leading-relaxed mt-3">
              <strong>Données collectées :</strong> Nom, prénom, email, téléphone, nom du restaurant, ville. Ces données sont collectées uniquement dans le cadre de la prise de contact pour un partenariat.<br/>
              <strong>Durée de conservation :</strong> 2 ans maximum à compter de la dernière interaction.<br/>
              <strong>Contact DPO :</strong> contact@factoryeats.fr
            </p>
          </div>

          <div>
            <h2 class="font-poppins font-bold text-xl text-secondary mb-3">5. Cookies</h2>
            <p class="text-gray-600 text-sm leading-relaxed">
              Ce site utilise des cookies techniques nécessaires au fonctionnement du site, ainsi que des cookies analytiques (Google Analytics) pour mesurer l'audience. Vous pouvez configurer vos préférences de cookies à tout moment.
            </p>
          </div>

          <div>
            <h2 class="font-poppins font-bold text-xl text-secondary mb-3">6. Conditions Générales d'Utilisation</h2>
            <p class="text-gray-600 text-sm leading-relaxed">
              L'utilisation de ce site implique l'acceptation des présentes conditions. Factory Eats se réserve le droit de modifier les contenus du site à tout moment et sans préavis. Les informations présentées sont données à titre indicatif.
            </p>
          </div>

          <div>
            <h2 class="font-poppins font-bold text-xl text-secondary mb-3">7. Limitation de responsabilité</h2>
            <p class="text-gray-600 text-sm leading-relaxed">
              Factory Eats ne saurait être tenu responsable des dommages directs ou indirects résultant de l'utilisation de ce site. Les photographies de plats sont présentées à titre illustratif et peuvent différer des produits réellement servis.
            </p>
          </div>

          <div class="pt-4 border-t border-gray-100">
            <p class="text-gray-400 text-xs">Dernière mise à jour : Février 2026</p>
          </div>
        </div>
      </div>
    </section>

    {footer()}
  </div>
)
