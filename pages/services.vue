<script setup lang="ts">
useSeoMeta({
  title: 'Services — Charpente, Menuiserie, Rénovation Bois | Julien Perret Bordeaux',
  description: 'Découvrez tous les services de Julien Perret Charpentier à Bordeaux : charpente traditionnelle, menuiserie sur mesure, rénovation et extension ossature bois en Gironde.',
  ogTitle: 'Services Charpenterie & Menuiserie Bordeaux — Julien Perret',
  ogDescription: 'Charpente, menuiserie, rénovation bois. Artisan qualifié à Bordeaux. Devis gratuit.',
})

useHead({
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: 'Services de Julien Perret Charpentier',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Charpente traditionnelle', url: 'https://julienperret-charpentier.fr/services#charpente' },
        { '@type': 'ListItem', position: 2, name: 'Menuiserie sur mesure', url: 'https://julienperret-charpentier.fr/services#menuiserie' },
        { '@type': 'ListItem', position: 3, name: 'Rénovation & Extension', url: 'https://julienperret-charpentier.fr/services#renovation' },
        { '@type': 'ListItem', position: 4, name: 'Étude & Conception', url: 'https://julienperret-charpentier.fr/services#conception' },
      ],
    }),
  }],
})

const services = [
  {
    id: 'charpente',
    icon: '🏗️',
    title: 'Charpente traditionnelle',
    subtitle: 'Le cœur de notre métier',
    description: 'La charpente est l\'ossature de votre maison. Julien Perret réalise des charpentes en bois massif, alliant techniques ancestrales et normes contemporaines pour un résultat durable et solide.',
    details: [
      'Charpentes à la française (chevronnée, pannes, fermes)',
      'Charpentes complexes : croupes, noues, lucarnes',
      'Charpentes de maisons individuelles et bâtiments d\'exception',
      'Charpentes industrielles et commerciales',
      'Bois certifié C24 minimum, séché en chambre',
    ],
    avantages: ['Calcul de structure intégré', 'Assemblages traditionnels tenon-mortaise', 'Traitement insecticide/fongicide', 'Garantie décennale'],
    image: '🏗️',
    gradient: 'from-amber-900/80 to-dark-800',
  },
  {
    id: 'menuiserie',
    icon: '🪵',
    title: 'Menuiserie sur mesure',
    subtitle: 'L\'art du détail',
    description: 'Notre atelier bordelais fabrique des pièces uniques en bois massif ou en panneaux nobles. Escaliers, portes, fenêtres, bibliothèques, parquets — chaque pièce est une œuvre.',
    details: [
      'Escaliers bois : tournants, droits, hélicoïdaux',
      'Portes intérieures et extérieures sur mesure',
      'Fenêtres et volets en bois massif',
      'Parquets massifs et planchéiages',
      'Mobilier intégré : bibliothèques, dressings, cuisines bois',
    ],
    avantages: ['Essences au choix : chêne, frêne, pin, noyer', 'Finitions vernis, huile ou cire', 'Délai de fabrication 4 à 8 semaines', 'Pose par nos équipes'],
    image: '🪵',
    gradient: 'from-wood-600/70 to-dark-800',
  },
  {
    id: 'renovation',
    icon: '🏠',
    title: 'Rénovation & Extension',
    subtitle: 'Donner une seconde vie',
    description: 'La rénovation de charpente ancienne exige expertise et respect du bâti. Julien Perret diagnostique, consolide et rénove les structures tout en préservant leur caractère.',
    details: [
      'Diagnostic et expertise de charpente ancienne',
      'Remplacement de pièces dégradées (chevrons, pannes, arbalétriers)',
      'Renforcement et stabilisation de structures',
      'Extensions ossature bois : légères, rapides, économiques',
      'Surélévations et combles aménagés',
    ],
    avantages: ['Prise en charge intégrale', 'Coordination avec couvreurs et électriciens', 'Extension Permis de construire ou déclaration préalable', 'Financement MaPrimeRénov\' possible'],
    image: '🔨',
    gradient: 'from-orange-900/70 to-dark-800',
  },
  {
    id: 'conception',
    icon: '✏️',
    title: 'Étude & Conception',
    subtitle: 'Votre projet de A à Z',
    description: 'Chaque projet commence par une écoute attentive. Julien Perret vous accompagne depuis le simple croquis jusqu\'à la remise des clés, avec rigueur et transparence.',
    details: [
      'Étude de faisabilité et diagnostic initial gratuit',
      'Plans et coupes en 2D/3D',
      'Chiffrage détaillé et transparent',
      'Suivi de chantier hebdomadaire',
      'Coordination des corps d\'état (couverture, isolation, électricité)',
    ],
    avantages: ['Interlocuteur unique du début à la fin', 'Devis gratuit sous 48h', 'Pas de sous-traitance non maîtrisée', 'Compte rendu de chantier régulier'],
    image: '📐',
    gradient: 'from-yellow-900/60 to-dark-800',
  },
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
    <!-- Page Hero -->
    <section class="pt-32 pb-20 md:pt-40 md:pb-28 bg-dark-800 relative overflow-hidden">
      <div
        class="absolute inset-0 opacity-10"
        style="background: radial-gradient(ellipse 50% 60% at 80% 50%, #D2691E, transparent);"
        aria-hidden="true"
      />
      <div class="container-site relative z-10">
        <!-- Breadcrumb -->
        <nav aria-label="Fil d'Ariane" class="flex items-center gap-2 text-xs text-cream/30 mb-8">
          <NuxtLink to="/" class="hover:text-wood-400 transition-colors">Accueil</NuxtLink>
          <span aria-hidden="true">/</span>
          <span class="text-cream/60" aria-current="page">Services</span>
        </nav>

        <div class="flex items-center gap-3 mb-4">
          <span class="divider-wood" aria-hidden="true" />
          <span class="text-wood-400 text-sm font-medium tracking-[0.2em] uppercase">Ce que nous faisons</span>
        </div>
        <h1 class="heading-display text-5xl md:text-7xl text-cream max-w-3xl">
          Nos<br>
          <em class="not-italic text-gradient-wood">services</em>
        </h1>
      </div>
    </section>

    <!-- Services Detail -->
    <section class="bg-dark" aria-label="Détail des services">
      <div
        v-for="(service, i) in services"
        :id="service.id"
        :key="service.id"
        class="border-b border-dark-400 last:border-0"
      >
        <div class="container-site py-20 md:py-28">
          <div
            class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center"
            :class="i % 2 === 1 ? 'lg:grid-flow-dense' : ''"
          >
            <!-- Text -->
            <div :class="i % 2 === 1 ? 'lg:col-start-2' : ''">
              <div class="flex items-center gap-3 mb-3 reveal-left">
                <span class="text-xs text-wood-400 font-medium tracking-[0.2em] uppercase">{{ service.subtitle }}</span>
              </div>

              <h2 class="heading-section text-3xl md:text-4xl text-cream mb-4 reveal-left delay-100">
                {{ service.title }}
              </h2>

              <div class="divider-wood mb-6 reveal-left delay-150" />

              <p class="text-cream/60 leading-relaxed mb-8 reveal-left delay-200">
                {{ service.description }}
              </p>

              <!-- Details list -->
              <ul class="space-y-3 mb-8">
                <li
                  v-for="(detail, j) in service.details"
                  :key="detail"
                  class="flex items-start gap-3 text-sm text-cream/60 reveal-left"
                  :class="`delay-${(j+2)*50+200}`"
                >
                  <svg class="w-4 h-4 text-wood-400 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" />
                  </svg>
                  {{ detail }}
                </li>
              </ul>

              <!-- Avantages tags -->
              <div class="flex flex-wrap gap-2 mb-8 reveal-left delay-400">
                <span
                  v-for="av in service.avantages"
                  :key="av"
                  class="px-3 py-1.5 bg-wood-400/10 border border-wood-400/20 text-wood-400 text-xs font-medium rounded-sm"
                >
                  {{ av }}
                </span>
              </div>

              <NuxtLink to="/contact" class="btn-primary reveal-left delay-500">
                Demander un devis
                <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </NuxtLink>
            </div>

            <!-- Visual -->
            <div :class="['reveal-right delay-200', i % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : '']">
              <div
                class="aspect-[4/3] rounded-sm overflow-hidden flex items-center justify-center"
                :style="`background: linear-gradient(135deg, ${i === 0 ? '#2d1409 0%, #1a0a04' : i === 1 ? '#3d1a06 0%, #0d0502' : i === 2 ? '#2a1005 0%, #0a0a0a' : '#1f1005 0%, #0d0502'} 100%);`"
              >
                <div
                  class="w-full h-full opacity-20"
                  style="background: repeating-linear-gradient(30deg, transparent, transparent 5px, rgba(139,69,19,0.15) 5px, rgba(139,69,19,0.15) 6px);"
                  aria-hidden="true"
                />
                <div class="absolute flex flex-col items-center justify-center">
                  <span class="text-8xl mb-4" aria-hidden="true">{{ service.image }}</span>
                  <span class="text-cream/20 text-xs tracking-widest uppercase">Photo à intégrer</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="section-padding bg-dark-800">
      <div class="container-site text-center">
        <h2 class="heading-section text-3xl md:text-4xl text-cream mb-4 reveal">
          Un projet en tête ?
        </h2>
        <p class="text-cream/60 mb-8 reveal delay-100">
          Contactez Julien Perret pour un premier échange gratuit et sans engagement.
        </p>
        <NuxtLink to="/contact" class="btn-primary inline-flex reveal delay-200">
          Prendre contact
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </NuxtLink>
      </div>
    </section>
  </div>
</template>
