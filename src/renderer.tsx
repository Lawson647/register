import { jsxRenderer } from 'hono/jsx-renderer'

export const renderer = jsxRenderer(({ children, title }) => {
  return (
    <html lang="fr">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>{title || 'Factory Eats - Restaurant Virtuel | Partenaires Uber Eats & Deliveroo'}</title>
        <meta name="description" content="Factory Eats révolutionne la livraison avec des restaurants virtuels optimisés. Devenez partenaire, générez du CA supplémentaire sans investissement initial." />
        <meta name="keywords" content="restaurant virtuel, cloud kitchen, dark kitchen, Uber Eats, Deliveroo, partenaire restaurant, livraison, Factory Eats" />
        
        {/* Open Graph */}
        <meta property="og:title" content="Factory Eats - Votre Restaurant Virtuel Rentable" />
        <meta property="og:description" content="Rejoignez le réseau Factory Eats. Générez du CA supplémentaire sans investissement." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://factoryeats.fr" />
        
        {/* Schema.org */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "Factory Eats",
          "description": "Restaurant virtuel - Cloud Kitchen spécialisée livraison Uber Eats & Deliveroo",
          "url": "https://factoryeats.fr",
          "address": { "@type": "PostalAddress", "addressCountry": "FR" },
          "contactPoint": { "@type": "ContactPoint", "contactType": "sales", "email": "contact@factoryeats.fr" }
        })}} />
        
        {/* Fonts */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800;900&family=Open+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
        
        {/* Icons */}
        <link href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.5.0/css/all.min.css" rel="stylesheet" />
        
        {/* Tailwind */}
        <script src="https://cdn.tailwindcss.com"></script>
        <script dangerouslySetInnerHTML={{ __html: `
          tailwind.config = {
            theme: {
              extend: {
                colors: {
                  primary: '#FF6B35',
                  'primary-dark': '#E55A2B',
                  'primary-light': '#FF8A5C',
                  secondary: '#2E3440',
                  'secondary-light': '#3B4252',
                  accent: '#28A745',
                  'accent-dark': '#1E7E34',
                  cream: '#FAFAFA',
                  dark: '#1a1a2e',
                  'dark-card': '#16213e',
                },
                fontFamily: {
                  poppins: ['Poppins', 'sans-serif'],
                  opensans: ['Open Sans', 'sans-serif'],
                }
              }
            }
          }
        ` }} />
        
        {/* PWA */}
        <link rel="manifest" href="/static/manifest.json" />
        <meta name="theme-color" content="#FF6B35" />
        <link rel="icon" type="image/svg+xml" href="/static/favicon.svg" />
        
        {/* Styles */}
        <link href="/static/style.css" rel="stylesheet" />
      </head>
      <body class="font-opensans bg-cream text-secondary antialiased">
        {children}
        <script src="/static/app.js"></script>
      </body>
    </html>
  )
})
