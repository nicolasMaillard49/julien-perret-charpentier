<script setup lang="ts">
useSeoMeta({
  title: 'Réalisations — Charpentes & Menuiseries à Bordeaux | Julien Perret',
  description: 'Découvrez les réalisations de Julien Perret Charpentier à Bordeaux : charpentes traditionnelles, menuiseries sur mesure, extensions bois. 200+ projets en Gironde.',
  ogTitle: 'Réalisations Charpenterie Bordeaux — Julien Perret',
  ogDescription: 'Galerie de charpentes, menuiseries et extensions bois réalisées à Bordeaux et en Gironde.',
})

const projets = [
  { id: 1,  title: 'Charpente mas bordelais',        category: 'Charpente',  location: 'Bordeaux Centre', year: '2024', span: 'wide' as const },
  { id: 2,  title: 'Escalier chêne en colimaçon',    category: 'Menuiserie', location: 'Mérignac',        year: '2024' },
  { id: 3,  title: 'Extension ossature bois 40m²',   category: 'Extension',  location: 'Pessac',          year: '2024' },
  { id: 4,  title: 'Charpente grange rénovée',       category: 'Rénovation', location: 'Libourne',        year: '2023', span: 'tall' as const },
  { id: 5,  title: 'Bibliothèque sur mesure',        category: 'Menuiserie', location: 'Talence',         year: '2023' },
  { id: 6,  title: 'Maison ossature bois neuve',     category: 'Charpente',  location: 'Bruges',          year: '2023', span: 'wide' as const },
  { id: 7,  title: 'Porte d\'entrée en chêne',       category: 'Menuiserie', location: 'Bordeaux',        year: '2023' },
  { id: 8,  title: 'Terrasse bois traité autoclave', category: 'Extension',  location: 'Mérignac',        year: '2022' },
  { id: 9,  title: 'Charpente ferme équestre',       category: 'Charpente',  location: 'Saint-Emilion',   year: '2022', span: 'wide' as const },
  { id: 10, title: 'Parquet massif chêne',           category: 'Menuiserie', location: 'Bordeaux',        year: '2022' },
  { id: 11, title: 'Surélévation R+1 bois',          category: 'Extension',  location: 'Cenon',           year: '2022' },
  { id: 12, title: 'Charpente chapelle restaurée',   category: 'Rénovation', location: 'Bègles',          year: '2021', span: 'tall' as const },
]

onMounted(() => {
  document.querySelectorAll('.reveal').forEach(el => {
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
        style="background: radial-gradient(ellipse 50% 60% at 20% 50%, #8B4513, transparent);"
        aria-hidden="true"
      />
      <div class="container-site relative z-10">
        <nav aria-label="Fil d'Ariane" class="flex items-center gap-2 text-xs text-cream/30 mb-8">
          <NuxtLink to="/" class="hover:text-wood-400 transition-colors">Accueil</NuxtLink>
          <span aria-hidden="true">/</span>
          <span class="text-cream/60" aria-current="page">Réalisations</span>
        </nav>

        <div class="flex items-center gap-3 mb-4">
          <span class="divider-wood" aria-hidden="true" />
          <span class="text-wood-400 text-sm font-medium tracking-[0.2em] uppercase">200+ projets</span>
        </div>
        <h1 class="heading-display text-5xl md:text-7xl text-cream mb-6">
          Nos<br>
          <em class="not-italic text-gradient-wood">réalisations</em>
        </h1>
        <p class="text-cream/60 text-lg max-w-2xl">
          Chaque projet est unique. Découvrez quelques exemples de charpentes, menuiseries
          et extensions bois réalisés par Julien Perret à Bordeaux et en Gironde.
        </p>
      </div>
    </section>

    <!-- Gallery -->
    <section class="section-padding bg-dark" aria-label="Galerie de réalisations">
      <div class="container-site">
        <GalerieGrid :items="projets" :show-filter="true" />
      </div>
    </section>

    <!-- CTA -->
    <section class="section-padding bg-dark-800">
      <div class="container-site">
        <div class="max-w-3xl mx-auto text-center">
          <h2 class="heading-section text-3xl md:text-4xl text-cream mb-4 reveal">
            Votre projet pourrait être le prochain.
          </h2>
          <p class="text-cream/60 mb-8 reveal delay-100">
            Charpente, menuiserie, extension… Parlez-nous de votre projet et obtenez un devis gratuit sous 48h.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center reveal delay-200">
            <NuxtLink to="/contact" class="btn-primary">
              Demander un devis gratuit
            </NuxtLink>
            <NuxtLink to="/services" class="btn-outline">
              Nos services
            </NuxtLink>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
