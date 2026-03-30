<script setup lang="ts">
// SEO
useSeoMeta({
  title: 'Julien Perret Charpentier Bordeaux — Charpente & Menuiserie sur mesure',
  description: 'Julien Perret, charpentier artisan à Bordeaux (33). Charpentes traditionnelles, menuiseries sur mesure, ossature bois. Devis gratuit. 15 ans d\'expérience, 200+ projets réalisés en Gironde.',
  ogTitle: 'Julien Perret Charpentier Bordeaux — Charpente & Menuiserie sur mesure',
  ogDescription: 'Artisan charpentier à Bordeaux. Charpentes, menuiseries et structures bois sur mesure. 15 ans d\'expérience. Devis gratuit.',
  ogImage: 'https://julienperret-charpentier.fr/og-home.jpg',
  ogUrl: 'https://julienperret-charpentier.fr',
  ogType: 'website',
  twitterCard: 'summary_large_image',
})

useHead({
  title: 'Julien Perret Charpentier Bordeaux — Charpente & Menuiserie sur mesure',
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'LocalBusiness',
        '@id': 'https://julienperret-charpentier.fr',
        name: 'Julien Perret Charpentier',
        url: 'https://julienperret-charpentier.fr',
        telephone: '+33-5-56-00-00-00',
        email: 'contact@julienperret-charpentier.fr',
        address: {
          '@type': 'PostalAddress',
          streetAddress: '37 Rue Théodore Ducos',
          addressLocality: 'Bordeaux',
          postalCode: '33000',
          addressCountry: 'FR',
        },
        geo: {
          '@type': 'GeoCoordinates',
          latitude: 44.8404,
          longitude: -0.5805,
        },
        areaServed: {
          '@type': 'GeoCircle',
          geoMidpoint: { '@type': 'GeoCoordinates', latitude: 44.8404, longitude: -0.5805 },
          geoRadius: '80000',
        },
        description: 'Artisan charpentier à Bordeaux. Charpentes traditionnelles, menuiseries sur mesure et structures bois. 15 ans d\'expérience, 200+ projets réalisés en Gironde.',
        priceRange: '€€€',
        currenciesAccepted: 'EUR',
        paymentAccepted: 'Cash, Check, Transfer',
        openingHoursSpecification: [
          { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday','Tuesday','Wednesday','Thursday','Friday'], opens: '08:00', closes: '18:00' },
        ],
      }),
    },
  ],
})

// Services data
const services = [
  {
    icon: '🏗️',
    title: 'Charpente traditionnelle',
    description: 'Conception et réalisation de charpentes en bois massif, du projet à la pose. Charpente à l\'ancienne, fermettes, charpentes complexes.',
    features: ['Bois massif certifié', 'Calcul de structure', 'Pose et levage', 'Garantie décennale'],
    link: '/services',
  },
  {
    icon: '🪵',
    title: 'Menuiserie sur mesure',
    description: 'Escaliers, portes, fenêtres, parquets et aménagements intérieurs bois façonnés sur mesure dans notre atelier bordelais.',
    features: ['Fabrication atelier', 'Essences nobles', 'Finitions premium', 'Installation incluse'],
    link: '/services',
  },
  {
    icon: '🏠',
    title: 'Rénovation & Extension',
    description: 'Réhabilitation de charpentes anciennes, surélévations et extensions ossature bois pour agrandir votre habitat en douceur.',
    features: ['Diagnostic gratuit', 'Respect du bâti existant', 'Extension bois', 'Isolation intégrée'],
    link: '/services',
  },
  {
    icon: '✏️',
    title: 'Étude & Conception',
    description: 'Accompagnement complet de votre projet : plans, chiffrage, suivi de chantier. Du dessin à la clé en main.',
    features: ['Plans 3D inclus', 'Devis détaillé', 'Suivi chantier', 'Coordination corps d\'état'],
    link: '/services',
  },
]

// Réalisations preview
const realisations = [
  { id: 1, title: 'Charpente mas provençal', category: 'Charpente', location: 'Bordeaux', year: '2024', span: 'wide' as const },
  { id: 2, title: 'Escalier en chêne massif', category: 'Menuiserie', location: 'Mérignac', year: '2024' },
  { id: 3, title: 'Extension ossature bois', category: 'Extension', location: 'Pessac', year: '2023' },
  { id: 4, title: 'Charpente maison de ville', category: 'Charpente', location: 'Bordeaux', year: '2023' },
  { id: 5, title: 'Véranda bois & verre', category: 'Menuiserie', location: 'Talence', year: '2023', span: 'wide' as const },
]

// Témoignages
const temoignages = [
  {
    nom: 'Thomas & Marie D.',
    ville: 'Bordeaux',
    note: 5,
    texte: 'Julien a réalisé la charpente de notre maison neuve avec un soin exceptionnel. Travail soigné, délais respectés, tarif transparent. On recommande les yeux fermés.',
  },
  {
    nom: 'Patrick R.',
    ville: 'Mérignac',
    note: 5,
    texte: 'Notre escalier en chêne est une véritable pièce maîtresse. Julien a su intégrer notre vision tout en apportant son expertise technique. Résultat splendide.',
  },
  {
    nom: 'Claire M.',
    ville: 'Libourne',
    note: 5,
    texte: 'Extension ossature bois impeccable. Julien est à l\'écoute, professionnel et passionné. Le chantier s\'est déroulé sans accroc et le résultat dépasse nos espérances.',
  },
]

// Scroll reveal
const sectionsRef = ref<HTMLElement[]>([])

onMounted(() => {
  const { observe } = useScrollReveal()
  document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => observe(el))
})
</script>

<template>
  <div>
    <!-- Hero -->
    <HeroSection />

    <!-- ── Services ── -->
    <section class="section-padding bg-dark" aria-labelledby="services-title">
      <div class="container-site">
        <!-- Header -->
        <div class="max-w-2xl mb-16 md:mb-20">
          <div class="flex items-center gap-3 mb-4 reveal">
            <span class="divider-wood" aria-hidden="true" />
            <span class="text-wood-400 text-sm font-medium tracking-[0.2em] uppercase">Notre expertise</span>
          </div>
          <h2 id="services-title" class="heading-section text-4xl md:text-5xl text-cream mb-5 reveal delay-100">
            Des services<br>
            <em class="not-italic text-gradient-wood">sur mesure</em>
          </h2>
          <p class="text-cream/60 text-lg leading-relaxed reveal delay-200">
            De la charpente traditionnelle à la menuiserie d'exception, chaque projet est
            abordé avec le même niveau d'exigence et de soin.
          </p>
        </div>

        <!-- Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div
            v-for="(service, i) in services"
            :key="service.title"
            class="reveal"
            :class="`delay-${(i + 1) * 100}`"
          >
            <ServiceCard
              :title="service.title"
              :description="service.description"
              :icon="service.icon"
              :features="service.features"
              :link="service.link"
            />
          </div>
        </div>

        <div class="mt-12 text-center reveal delay-500">
          <NuxtLink to="/services" class="btn-wood-outline">
            Découvrir tous nos services
            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </NuxtLink>
        </div>
      </div>
    </section>

    <!-- ── Réalisations preview ── -->
    <section class="section-padding bg-dark-800" aria-labelledby="realisations-title">
      <div class="container-site">
        <div class="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div>
            <div class="flex items-center gap-3 mb-4 reveal">
              <span class="divider-wood" aria-hidden="true" />
              <span class="text-wood-400 text-sm font-medium tracking-[0.2em] uppercase">Nos réalisations</span>
            </div>
            <h2 id="realisations-title" class="heading-section text-4xl md:text-5xl text-cream reveal delay-100">
              Chaque projet,<br>
              <em class="not-italic text-gradient-wood">une signature</em>
            </h2>
          </div>
          <NuxtLink to="/realisations" class="btn-outline shrink-0 reveal delay-200">
            Voir tout
            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </NuxtLink>
        </div>

        <GalerieGrid :items="realisations" />
      </div>
    </section>

    <!-- ── Pourquoi Julien Perret ── -->
    <section class="section-padding bg-dark" aria-labelledby="about-home-title">
      <div class="container-site">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <!-- Text -->
          <div>
            <div class="flex items-center gap-3 mb-4 reveal-left">
              <span class="divider-wood" aria-hidden="true" />
              <span class="text-wood-400 text-sm font-medium tracking-[0.2em] uppercase">Pourquoi nous choisir</span>
            </div>
            <h2 id="about-home-title" class="heading-section text-4xl md:text-5xl text-cream mb-6 reveal-left delay-100">
              L'artisanat<br>comme héritage
            </h2>
            <p class="text-cream/60 leading-relaxed mb-8 reveal-left delay-200">
              Installé à Bordeaux depuis 15 ans, Julien Perret est un artisan charpentier
              passionné qui perpétue les techniques traditionnelles tout en maîtrisant
              les matériaux et méthodes contemporains.
            </p>
            <p class="text-cream/60 leading-relaxed mb-10 reveal-left delay-300">
              Chaque projet est traité de manière personnalisée, de l'étude au chantier,
              avec un interlocuteur unique, une transparence totale sur les prix
              et une exigence absolue sur la qualité.
            </p>

            <ul class="space-y-4 mb-10">
              <li
                v-for="(item, i) in ['Artisan RGE qualifié', 'Assurance décennale 10 ans', 'Matériaux certifiés PEFC/FSC', 'Devis gratuit sous 48h']"
                :key="item"
                class="flex items-center gap-3 text-cream/70 reveal-left"
                :class="`delay-${(i+3)*100}`"
              >
                <span class="w-6 h-6 rounded-full bg-wood-400/20 border border-wood-400/30 flex items-center justify-center shrink-0" aria-hidden="true">
                  <svg class="w-3.5 h-3.5 text-wood-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                {{ item }}
              </li>
            </ul>

            <NuxtLink to="/a-propos" class="btn-primary reveal-left delay-500">
              Découvrir notre histoire
              <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </NuxtLink>
          </div>

          <!-- Visual -->
          <div class="reveal-right delay-200">
            <div class="relative">
              <!-- Main card -->
              <div
                class="aspect-[4/5] rounded-sm overflow-hidden bg-dark-700"
                style="background: linear-gradient(135deg, #2d1409 0%, #1a0a04 50%, #0d0502 100%);"
              >
                <!-- Wood grain pattern -->
                <div
                  class="w-full h-full opacity-40"
                  style="background: repeating-linear-gradient(
                    20deg,
                    transparent,
                    transparent 4px,
                    rgba(139,69,19,0.15) 4px,
                    rgba(139,69,19,0.15) 5px
                  );"
                  aria-hidden="true"
                />
                <div class="absolute inset-0 flex items-center justify-center">
                  <div class="text-center">
                    <div class="text-8xl mb-4" aria-hidden="true">🪚</div>
                    <p class="text-cream/30 text-sm font-medium tracking-wider uppercase">Photo réelle à intégrer</p>
                  </div>
                </div>
              </div>

              <!-- Stats overlay cards -->
              <div class="absolute -bottom-6 -left-6 bg-dark-800 border border-dark-400 rounded-sm p-5 shadow-dark">
                <div class="font-serif text-3xl font-bold text-gradient-wood">15 ans</div>
                <div class="text-xs text-cream/50 mt-1">d'expérience à Bordeaux</div>
              </div>

              <div class="absolute -top-6 -right-6 bg-wood-400 rounded-sm p-5 shadow-wood-lg">
                <div class="font-serif text-3xl font-bold text-white">200+</div>
                <div class="text-xs text-white/70 mt-1">projets réalisés</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ── Témoignages ── -->
    <section class="section-padding bg-dark-800" aria-labelledby="temoignages-title">
      <div class="container-site">
        <div class="text-center mb-14">
          <div class="flex items-center justify-center gap-3 mb-4 reveal">
            <span class="divider-wood" aria-hidden="true" />
            <span class="text-wood-400 text-sm font-medium tracking-[0.2em] uppercase">Témoignages</span>
            <span class="divider-wood" aria-hidden="true" />
          </div>
          <h2 id="temoignages-title" class="heading-section text-4xl md:text-5xl text-cream reveal delay-100">
            Ce que disent<br>nos clients
          </h2>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <article
            v-for="(t, i) in temoignages"
            :key="t.nom"
            class="reveal bg-dark-700 border border-dark-400 rounded-sm p-8 hover:border-wood-400/30 transition-colors duration-300"
            :class="`delay-${(i+1)*100}`"
          >
            <!-- Stars -->
            <div class="flex gap-1 mb-5" :aria-label="`Note : ${t.note}/5`">
              <svg
                v-for="n in 5"
                :key="n"
                class="w-4 h-4 text-wood-400"
                fill="currentColor"
                viewBox="0 0 20 20"
                aria-hidden="true"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </div>

            <!-- Quote -->
            <blockquote class="text-cream/70 leading-relaxed mb-6 italic">
              "{{ t.texte }}"
            </blockquote>

            <!-- Author -->
            <footer class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-full bg-wood-400/20 border border-wood-400/30 flex items-center justify-center text-wood-400 font-serif font-bold" aria-hidden="true">
                {{ t.nom[0] }}
              </div>
              <div>
                <div class="font-medium text-cream text-sm">{{ t.nom }}</div>
                <div class="text-xs text-cream/40">{{ t.ville }}</div>
              </div>
            </footer>
          </article>
        </div>
      </div>
    </section>

    <!-- ── CTA Final ── -->
    <section class="section-padding bg-dark relative overflow-hidden" aria-labelledby="cta-title">
      <!-- Background decoration -->
      <div
        class="absolute inset-0 opacity-5"
        style="background: radial-gradient(ellipse 60% 80% at 50% 100%, #D2691E, transparent);"
        aria-hidden="true"
      />

      <div class="container-site text-center relative z-10">
        <div class="max-w-3xl mx-auto">
          <div class="flex items-center justify-center gap-3 mb-6 reveal">
            <span class="divider-wood" aria-hidden="true" />
            <span class="text-wood-400 text-sm font-medium tracking-[0.2em] uppercase">Votre projet</span>
            <span class="divider-wood" aria-hidden="true" />
          </div>

          <h2 id="cta-title" class="heading-display text-4xl md:text-6xl text-cream mb-6 reveal delay-100">
            Prêt à donner vie<br>à votre projet ?
          </h2>

          <p class="text-cream/60 text-lg leading-relaxed mb-10 reveal delay-200">
            Contactez Julien Perret pour une étude personnalisée et un devis gratuit.
            Réponse sous 48h ouvrées.
          </p>

          <div class="flex flex-col sm:flex-row gap-4 justify-center reveal delay-300">
            <NuxtLink to="/contact" class="btn-primary text-base">
              <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Demander un devis gratuit
            </NuxtLink>
            <a href="tel:+33556000000" class="btn-outline text-base">
              <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              05 56 00 00 00
            </a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
