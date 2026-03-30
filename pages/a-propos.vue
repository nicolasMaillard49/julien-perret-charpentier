<script setup lang="ts">
useSeoMeta({
  title: 'À propos — Julien Perret Charpentier Bordeaux | Histoire & Valeurs',
  description: 'Découvrez l\'histoire de Julien Perret, charpentier artisan à Bordeaux depuis 15 ans. Valeurs, savoir-faire et engagement pour des réalisations haut de gamme en Gironde.',
  ogTitle: 'À propos — Julien Perret Charpentier Bordeaux',
  ogDescription: 'Artisan charpentier passionné, 15 ans d\'expérience à Bordeaux. Découvrez son histoire et ses valeurs.',
})

const valeurs = [
  {
    icon: '🎯',
    title: 'Excellence',
    description: 'Chaque détail compte. Du choix du bois jusqu\'aux finitions, aucun compromis sur la qualité.',
  },
  {
    icon: '🤝',
    title: 'Transparence',
    description: 'Un devis clair et détaillé. Aucune mauvaise surprise. Le prix annoncé est le prix facturé.',
  },
  {
    icon: '🌱',
    title: 'Durabilité',
    description: 'Bois certifié PEFC/FSC uniquement. Construire en bois, c\'est choisir l\'avenir.',
  },
  {
    icon: '❤️',
    title: 'Passion',
    description: 'Le bois est un matériau vivant. Julien Perret aime son métier et cela se ressent dans chaque projet.',
  },
]

const timeline = [
  { annee: '2009', titre: 'CAP & BTM Charpente', description: 'Formation au lycée professionnel de Bordeaux. Mention très bien au BTM (Brevet Technique des Métiers).' },
  { annee: '2011', titre: 'Compagnonnage', description: 'Tour de France avec le Compagnonnage du Devoir. Passage à Lyon, Toulouse, Rennes, Strasbourg.' },
  { annee: '2014', titre: 'Création de l\'entreprise', description: 'Création de Julien Perret Charpentier à Bordeaux. Premiers clients, premières belles réalisations.' },
  { annee: '2018', titre: 'Label RGE', description: 'Obtention du label Reconnu Garant de l\'Environnement. Développement des extensions ossature bois éco-responsables.' },
  { annee: '2024', titre: 'Aujourd\'hui', description: '15 ans d\'expérience, 200+ projets réalisés, une équipe de 4 artisans qualifiés et une réputation solide en Gironde.' },
]

onMounted(() => {
  document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
    const { observe } = useScrollReveal()
    observe(el)
  })
})
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="pt-32 pb-20 md:pt-40 md:pb-28 bg-dark-800 relative overflow-hidden">
      <div
        class="absolute inset-0 opacity-10"
        style="background: radial-gradient(ellipse 60% 70% at 60% 40%, #D2691E, transparent);"
        aria-hidden="true"
      />
      <div class="container-site relative z-10">
        <nav aria-label="Fil d'Ariane" class="flex items-center gap-2 text-xs text-cream/30 mb-8">
          <NuxtLink to="/" class="hover:text-wood-400 transition-colors">Accueil</NuxtLink>
          <span aria-hidden="true">/</span>
          <span class="text-cream/60" aria-current="page">À propos</span>
        </nav>

        <div class="flex items-center gap-3 mb-4">
          <span class="divider-wood" aria-hidden="true" />
          <span class="text-wood-400 text-sm font-medium tracking-[0.2em] uppercase">L'artisan</span>
        </div>
        <h1 class="heading-display text-5xl md:text-7xl text-cream max-w-3xl">
          Julien Perret,<br>
          <em class="not-italic text-gradient-wood">charpentier</em><br>
          à Bordeaux
        </h1>
      </div>
    </section>

    <!-- Portrait section -->
    <section class="section-padding bg-dark">
      <div class="container-site">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <!-- Photo placeholder -->
          <div class="reveal-left">
            <div class="relative">
              <div
                class="aspect-[3/4] rounded-sm overflow-hidden"
                style="background: linear-gradient(135deg, #2d1409 0%, #1a0a04 60%, #0d0502 100%);"
              >
                <div
                  class="w-full h-full opacity-30"
                  style="background: repeating-linear-gradient(15deg, transparent, transparent 6px, rgba(139,69,19,0.12) 6px, rgba(139,69,19,0.12) 7px);"
                  aria-hidden="true"
                />
                <div class="absolute inset-0 flex flex-col items-center justify-center">
                  <span class="text-8xl mb-4" aria-hidden="true">👨‍🔧</span>
                  <span class="text-cream/20 text-xs tracking-widest uppercase">Portrait de Julien</span>
                </div>
              </div>

              <!-- Badge flottant -->
              <div class="absolute -bottom-6 -right-6 bg-wood-400 p-6 rounded-sm shadow-wood-lg">
                <div class="text-white text-center">
                  <div class="font-serif text-3xl font-bold">15</div>
                  <div class="text-xs uppercase tracking-wider font-medium mt-1 text-white/80">ans de<br>métier</div>
                </div>
              </div>
            </div>
          </div>

          <!-- Text -->
          <div class="reveal-right delay-200">
            <h2 class="heading-section text-3xl md:text-4xl text-cream mb-6">
              Un artisan passionné,<br>
              <em class="not-italic text-wood-400">enraciné à Bordeaux</em>
            </h2>

            <div class="space-y-4 text-cream/60 leading-relaxed">
              <p>
                Né et élevé en Gironde, Julien Perret a choisi le bois comme compagnon de vie.
                Après un CAP et un BTM charpente obtenus avec mention, il part en tour de France
                avec les Compagnons du Devoir — une aventure humaine qui forgera son exigence
                et son regard sur le métier.
              </p>
              <p>
                De retour à Bordeaux en 2014, il crée son entreprise avec une conviction : faire
                de l\'artisanat local une référence en matière de qualité. Chaque charpente,
                chaque escalier, chaque menuiserie porte sa signature : celle d\'un travail
                soigné, honnête et durable.
              </p>
              <p>
                Aujourd'hui, Julien Perret Charpentier c'est une équipe de 4 artisans qualifiés,
                plus de 200 projets réalisés en Gironde, et la confiance de clients qui recommandent
                sans hésiter.
              </p>
            </div>

            <!-- Qualifications -->
            <div class="mt-8 grid grid-cols-2 gap-4">
              <div
                v-for="qual in ['Compagnon du Devoir', 'Label RGE', 'Assurance décennale', 'PEFC/FSC certifié']"
                :key="qual"
                class="flex items-center gap-2 text-sm text-cream/60"
              >
                <svg class="w-4 h-4 text-wood-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                {{ qual }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Timeline -->
    <section class="section-padding bg-dark-800" aria-labelledby="parcours-title">
      <div class="container-site">
        <div class="text-center mb-14">
          <div class="flex items-center justify-center gap-3 mb-4 reveal">
            <span class="divider-wood" aria-hidden="true" />
            <span class="text-wood-400 text-sm font-medium tracking-[0.2em] uppercase">Parcours</span>
            <span class="divider-wood" aria-hidden="true" />
          </div>
          <h2 id="parcours-title" class="heading-section text-4xl md:text-5xl text-cream reveal delay-100">
            15 ans d'histoire
          </h2>
        </div>

        <!-- Timeline -->
        <div class="max-w-3xl mx-auto relative">
          <!-- Vertical line -->
          <div class="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-dark-400 md:-translate-x-px" aria-hidden="true" />

          <div
            v-for="(event, i) in timeline"
            :key="event.annee"
            class="relative flex gap-6 md:gap-0 mb-12 last:mb-0 reveal"
            :class="`delay-${i * 100}`"
          >
            <!-- Dot -->
            <div
              class="relative z-10 w-12 h-12 rounded-full flex items-center justify-center shrink-0
                     border-2 border-wood-400 bg-dark md:mx-auto"
              :class="i === timeline.length - 1 ? 'bg-wood-400' : 'bg-dark'"
              aria-hidden="true"
            >
              <span
                class="font-serif text-xs font-bold"
                :class="i === timeline.length - 1 ? 'text-white' : 'text-wood-400'"
              >
                {{ event.annee.slice(2) }}
              </span>
            </div>

            <!-- Content -->
            <div
              class="md:absolute md:w-[calc(50%-3rem)] bg-dark-700 border border-dark-400 rounded-sm p-6
                     hover:border-wood-400/30 transition-colors duration-300"
              :class="i % 2 === 0
                ? 'md:left-[calc(50%+3rem)]'
                : 'md:right-[calc(50%+3rem)] md:text-right'"
            >
              <div class="text-wood-400 font-bold text-lg font-serif mb-1">{{ event.annee }}</div>
              <h3 class="text-cream font-semibold mb-2">{{ event.titre }}</h3>
              <p class="text-cream/50 text-sm leading-relaxed">{{ event.description }}</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Valeurs -->
    <section class="section-padding bg-dark" aria-labelledby="valeurs-title">
      <div class="container-site">
        <div class="text-center mb-14">
          <div class="flex items-center justify-center gap-3 mb-4 reveal">
            <span class="divider-wood" aria-hidden="true" />
            <span class="text-wood-400 text-sm font-medium tracking-[0.2em] uppercase">Ce qui nous guide</span>
            <span class="divider-wood" aria-hidden="true" />
          </div>
          <h2 id="valeurs-title" class="heading-section text-4xl md:text-5xl text-cream reveal delay-100">
            Nos valeurs
          </h2>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div
            v-for="(valeur, i) in valeurs"
            :key="valeur.title"
            class="reveal bg-dark-700 border border-dark-400 rounded-sm p-8 text-center
                   hover:border-wood-400/30 hover:-translate-y-1 transition-all duration-300"
            :class="`delay-${(i+1)*100}`"
          >
            <div class="text-4xl mb-5" aria-hidden="true">{{ valeur.icon }}</div>
            <h3 class="font-serif text-xl font-semibold text-cream mb-3">{{ valeur.title }}</h3>
            <p class="text-cream/50 text-sm leading-relaxed">{{ valeur.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Localisation -->
    <section class="section-padding bg-dark-800" aria-labelledby="localisation-title">
      <div class="container-site">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div class="flex items-center gap-3 mb-4 reveal-left">
              <span class="divider-wood" aria-hidden="true" />
              <span class="text-wood-400 text-sm font-medium tracking-[0.2em] uppercase">Notre atelier</span>
            </div>
            <h2 id="localisation-title" class="heading-section text-3xl md:text-4xl text-cream mb-6 reveal-left delay-100">
              Basé à Bordeaux,<br>
              <em class="not-italic text-wood-400">actif en Gironde</em>
            </h2>
            <p class="text-cream/60 leading-relaxed mb-8 reveal-left delay-200">
              L'atelier de Julien Perret est situé au cœur de Bordeaux, au 37 Rue Théodore Ducos.
              Nous intervenons dans tout le département de la Gironde (33) et les départements
              limitrophes selon la nature du projet.
            </p>

            <!-- Address card -->
            <address
              class="not-italic bg-dark-700 border border-dark-400 rounded-sm p-6 space-y-4 reveal-left delay-300"
              aria-label="Coordonnées de Julien Perret Charpentier"
            >
              <div class="flex items-start gap-3">
                <svg class="w-5 h-5 text-wood-400 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <div>
                  <div class="text-cream font-medium">37 Rue Théodore Ducos</div>
                  <div class="text-cream/50 text-sm">33000 Bordeaux, France</div>
                </div>
              </div>

              <div class="flex items-center gap-3">
                <svg class="w-5 h-5 text-wood-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a href="tel:+33556000000" class="text-cream hover:text-wood-400 transition-colors">05 56 00 00 00</a>
              </div>

              <div class="flex items-center gap-3">
                <svg class="w-5 h-5 text-wood-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href="mailto:contact@julienperret-charpentier.fr" class="text-cream hover:text-wood-400 transition-colors text-sm">
                  contact@julienperret-charpentier.fr
                </a>
              </div>

              <div class="pt-4 border-t border-dark-400">
                <a
                  href="https://maps.google.com/?q=37+Rue+Théodore+Ducos,+33000+Bordeaux"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn-wood-outline w-full justify-center text-sm"
                  aria-label="Ouvrir dans Google Maps (nouvel onglet)"
                >
                  <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  Ouvrir dans Google Maps
                </a>
              </div>
            </address>
          </div>

          <!-- Map placeholder -->
          <div class="reveal-right delay-300">
            <div
              class="aspect-square rounded-sm overflow-hidden bg-dark-700 border border-dark-400 relative"
            >
              <div
                class="w-full h-full"
                style="background: linear-gradient(135deg, #1a1a1a 0%, #141414 100%);"
              />
              <!-- Map grid lines -->
              <div
                class="absolute inset-0"
                style="background-image: linear-gradient(rgba(139,69,19,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(139,69,19,0.1) 1px, transparent 1px); background-size: 40px 40px;"
                aria-hidden="true"
              />
              <!-- Pin -->
              <div class="absolute inset-0 flex items-center justify-center">
                <div class="text-center">
                  <div class="text-5xl mb-3 drop-shadow-lg animate-bounce" aria-hidden="true">📍</div>
                  <div class="bg-dark-800/90 backdrop-blur-sm border border-wood-400/30 rounded-sm px-4 py-2">
                    <div class="text-cream text-sm font-semibold">Julien Perret Charpentier</div>
                    <div class="text-cream/50 text-xs mt-0.5">37 Rue Théodore Ducos, Bordeaux</div>
                  </div>
                </div>
              </div>
              <!-- Integrate Google Maps iframe in production:
                   <iframe src="https://maps.google.com/maps?q=37+Rue+Théodore+Ducos,+33000+Bordeaux&z=15&output=embed" ...></iframe>
              -->
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
