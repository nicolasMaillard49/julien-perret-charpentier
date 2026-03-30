<script setup lang="ts">
useSeoMeta({
  title: 'Contact — Devis Charpentier Bordeaux | Julien Perret',
  description: 'Contactez Julien Perret Charpentier à Bordeaux pour votre projet de charpente, menuiserie ou extension bois. Devis gratuit sous 48h. 37 Rue Théodore Ducos, 33000 Bordeaux.',
  ogTitle: 'Contact — Julien Perret Charpentier Bordeaux',
  ogDescription: 'Demandez votre devis gratuit. Charpentier artisan à Bordeaux. Réponse sous 48h.',
})

useHead({
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: 'Contact Julien Perret Charpentier',
      url: 'https://julienperret-charpentier.fr/contact',
      mainEntity: {
        '@type': 'LocalBusiness',
        name: 'Julien Perret Charpentier',
        telephone: '+33-5-56-00-00-00',
        email: 'contact@julienperret-charpentier.fr',
        address: {
          '@type': 'PostalAddress',
          streetAddress: '37 Rue Théodore Ducos',
          addressLocality: 'Bordeaux',
          postalCode: '33000',
          addressCountry: 'FR',
        },
      },
    }),
  }],
})

const faqs = [
  {
    question: 'Combien coûte une charpente ?',
    answer: 'Le prix d\'une charpente varie selon la surface, la complexité et les essences de bois choisies. Comptez de 8 000 € à 30 000 € pour une maison individuelle. Devis gratuit et détaillé sur simple demande.',
  },
  {
    question: 'Quels sont vos délais d\'intervention ?',
    answer: 'Nous répondons à toute demande de devis sous 48h ouvrées. Les délais de chantier varient selon notre planning, généralement de 4 à 12 semaines après signature.',
  },
  {
    question: 'Intervenez-vous hors de Bordeaux ?',
    answer: 'Oui, nous intervenons dans toute la Gironde (33) et les départements limitrophes. Contactez-nous pour confirmer la faisabilité selon votre localisation.',
  },
  {
    question: 'Proposez-vous du financement ?',
    answer: 'Pour les travaux de rénovation éligibles, nous vous accompagnons dans les démarches MaPrimeRénov\' et les aides de l\'Anah. Notre label RGE est requis pour en bénéficier.',
  },
]

const openFaq = ref<number | null>(null)

function toggleFaq(i: number) {
  openFaq.value = openFaq.value === i ? null : i
}
</script>

<template>
  <div>
    <!-- Hero -->
    <section class="pt-32 pb-16 md:pt-40 md:pb-20 bg-dark-800 relative overflow-hidden">
      <div
        class="absolute inset-0 opacity-10"
        style="background: radial-gradient(ellipse 60% 60% at 30% 60%, #8B4513, transparent);"
        aria-hidden="true"
      />
      <div class="container-site relative z-10">
        <nav aria-label="Fil d'Ariane" class="flex items-center gap-2 text-xs text-cream/30 mb-8">
          <NuxtLink to="/" class="hover:text-wood-400 transition-colors">Accueil</NuxtLink>
          <span aria-hidden="true">/</span>
          <span class="text-cream/60" aria-current="page">Contact</span>
        </nav>

        <div class="flex items-center gap-3 mb-4">
          <span class="divider-wood" aria-hidden="true" />
          <span class="text-wood-400 text-sm font-medium tracking-[0.2em] uppercase">Parlons de votre projet</span>
        </div>
        <h1 class="heading-display text-5xl md:text-7xl text-cream max-w-2xl">
          Contactez<br>
          <em class="not-italic text-gradient-wood">Julien</em>
        </h1>
      </div>
    </section>

    <!-- Main content -->
    <section class="section-padding bg-dark" aria-labelledby="contact-form-title">
      <div class="container-site">
        <div class="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">

          <!-- Form — 3 cols -->
          <div class="lg:col-span-3">
            <h2 id="contact-form-title" class="heading-section text-2xl md:text-3xl text-cream mb-2">
              Votre demande de devis
            </h2>
            <p class="text-cream/50 text-sm mb-8">
              Tous les champs marqués d'un <span class="text-wood-400">*</span> sont obligatoires.
            </p>

            <ContactForm />
          </div>

          <!-- Sidebar — 2 cols -->
          <aside class="lg:col-span-2 space-y-6">
            <!-- Contact direct -->
            <div class="bg-dark-700 border border-dark-400 rounded-sm p-6">
              <h3 class="font-serif text-lg font-semibold text-cream mb-5">Contact direct</h3>

              <div class="space-y-4">
                <a
                  href="tel:+33556000000"
                  class="flex items-start gap-3 group"
                  aria-label="Appeler Julien Perret"
                >
                  <div class="w-10 h-10 rounded-sm bg-wood-400/10 border border-wood-400/20 flex items-center justify-center shrink-0 group-hover:bg-wood-400/20 transition-colors" aria-hidden="true">
                    <svg class="w-4 h-4 text-wood-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <div class="text-xs text-cream/40 uppercase tracking-wider mb-0.5">Téléphone</div>
                    <div class="text-cream font-medium group-hover:text-wood-400 transition-colors">05 56 00 00 00</div>
                    <div class="text-xs text-cream/40">Lun–Ven · 8h–18h</div>
                  </div>
                </a>

                <a
                  href="mailto:contact@julienperret-charpentier.fr"
                  class="flex items-start gap-3 group"
                >
                  <div class="w-10 h-10 rounded-sm bg-wood-400/10 border border-wood-400/20 flex items-center justify-center shrink-0 group-hover:bg-wood-400/20 transition-colors" aria-hidden="true">
                    <svg class="w-4 h-4 text-wood-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <div class="text-xs text-cream/40 uppercase tracking-wider mb-0.5">Email</div>
                    <div class="text-cream text-sm font-medium group-hover:text-wood-400 transition-colors break-all">
                      contact@julienperret-charpentier.fr
                    </div>
                    <div class="text-xs text-cream/40">Réponse sous 48h ouvrées</div>
                  </div>
                </a>

                <a
                  href="https://maps.google.com/?q=37+Rue+Théodore+Ducos,+33000+Bordeaux"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="flex items-start gap-3 group"
                  aria-label="Adresse : 37 Rue Théodore Ducos, 33000 Bordeaux (ouvre Google Maps)"
                >
                  <div class="w-10 h-10 rounded-sm bg-wood-400/10 border border-wood-400/20 flex items-center justify-center shrink-0 group-hover:bg-wood-400/20 transition-colors" aria-hidden="true">
                    <svg class="w-4 h-4 text-wood-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <div class="text-xs text-cream/40 uppercase tracking-wider mb-0.5">Atelier</div>
                    <div class="text-cream font-medium group-hover:text-wood-400 transition-colors">37 Rue Théodore Ducos</div>
                    <div class="text-sm text-cream/50">33000 Bordeaux</div>
                  </div>
                </a>
              </div>
            </div>

            <!-- Promesse -->
            <div class="bg-wood-400/10 border border-wood-400/20 rounded-sm p-6">
              <div class="flex items-center gap-2 mb-3">
                <svg class="w-5 h-5 text-wood-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
                <h3 class="font-semibold text-wood-400">Notre engagement</h3>
              </div>
              <ul class="space-y-2 text-sm text-cream/60">
                <li class="flex items-center gap-2">
                  <span class="w-1.5 h-1.5 rounded-full bg-wood-400 shrink-0" aria-hidden="true" />
                  Réponse garantie sous 48h ouvrées
                </li>
                <li class="flex items-center gap-2">
                  <span class="w-1.5 h-1.5 rounded-full bg-wood-400 shrink-0" aria-hidden="true" />
                  Devis gratuit et sans engagement
                </li>
                <li class="flex items-center gap-2">
                  <span class="w-1.5 h-1.5 rounded-full bg-wood-400 shrink-0" aria-hidden="true" />
                  Visite sur site offerte si nécessaire
                </li>
                <li class="flex items-center gap-2">
                  <span class="w-1.5 h-1.5 rounded-full bg-wood-400 shrink-0" aria-hidden="true" />
                  Données confidentielles, jamais revendues
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>

    <!-- FAQ -->
    <section class="section-padding bg-dark-800" aria-labelledby="faq-title">
      <div class="container-site max-w-3xl">
        <div class="text-center mb-12">
          <div class="flex items-center justify-center gap-3 mb-4">
            <span class="divider-wood" aria-hidden="true" />
            <span class="text-wood-400 text-sm font-medium tracking-[0.2em] uppercase">FAQ</span>
            <span class="divider-wood" aria-hidden="true" />
          </div>
          <h2 id="faq-title" class="heading-section text-3xl md:text-4xl text-cream">
            Questions fréquentes
          </h2>
        </div>

        <div class="space-y-3" role="list">
          <div
            v-for="(faq, i) in faqs"
            :key="i"
            class="bg-dark-700 border border-dark-400 rounded-sm overflow-hidden
                   hover:border-wood-400/30 transition-colors duration-200"
            role="listitem"
          >
            <button
              class="w-full flex items-center justify-between gap-4 p-6 text-left"
              :aria-expanded="openFaq === i"
              :aria-controls="`faq-answer-${i}`"
              @click="toggleFaq(i)"
            >
              <span class="font-medium text-cream">{{ faq.question }}</span>
              <svg
                class="w-5 h-5 text-wood-400 shrink-0 transition-transform duration-300"
                :class="openFaq === i ? 'rotate-180' : ''"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            <Transition
              enter-active-class="transition-all duration-300 ease-out"
              enter-from-class="opacity-0 max-h-0"
              enter-to-class="opacity-100 max-h-48"
              leave-active-class="transition-all duration-200 ease-in"
              leave-from-class="opacity-100 max-h-48"
              leave-to-class="opacity-0 max-h-0"
            >
              <div
                v-if="openFaq === i"
                :id="`faq-answer-${i}`"
                class="overflow-hidden"
              >
                <p class="px-6 pb-6 text-cream/60 text-sm leading-relaxed border-t border-dark-400 pt-4">
                  {{ faq.answer }}
                </p>
              </div>
            </Transition>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
