<script setup lang="ts">
const currentYear = new Date().getFullYear()

const services = [
  { label: 'Charpente traditionnelle', to: '/services' },
  { label: 'Menuiserie sur mesure',    to: '/services' },
  { label: 'Rénovation & Extension',   to: '/services' },
  { label: 'Ossature bois',           to: '/services' },
]

const links = [
  { label: 'Accueil',      to: '/' },
  { label: 'Services',     to: '/services' },
  { label: 'Réalisations', to: '/realisations' },
  { label: 'À propos',     to: '/a-propos' },
  { label: 'Contact',      to: '/contact' },
]
</script>

<template>
  <footer class="bg-dark-800 border-t border-dark-400" role="contentinfo">
    <!-- Main footer -->
    <div class="container-site py-16 md:py-20">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">

        <!-- Brand -->
        <div class="lg:col-span-2">
          <div class="flex flex-col mb-6">
            <span class="font-serif text-2xl font-bold text-cream">Julien Perret</span>
            <span class="text-sm text-wood-400 tracking-[0.2em] uppercase font-medium">Charpentier</span>
          </div>
          <p class="text-cream/50 text-sm leading-relaxed max-w-sm mb-6">
            Artisan charpentier basé à Bordeaux. Charpentes, menuiseries et structures bois
            sur mesure. 15 ans d'expérience au service de votre habitat.
          </p>

          <!-- Contact Info -->
          <div class="space-y-3 text-sm">
            <a
              href="https://maps.google.com/?q=37+Rue+Théodore+Ducos,+33000+Bordeaux"
              target="_blank"
              rel="noopener noreferrer"
              class="flex items-start gap-3 text-cream/50 hover:text-wood-400 transition-colors duration-200 group"
              aria-label="Adresse : 37 Rue Théodore Ducos, 33000 Bordeaux (ouvre Google Maps)"
            >
              <svg class="w-4 h-4 mt-0.5 shrink-0 text-wood-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span class="group-hover:text-wood-400 transition-colors">
                37 Rue Théodore Ducos<br>33000 Bordeaux
              </span>
            </a>

            <a
              href="tel:+33556000000"
              class="flex items-center gap-3 text-cream/50 hover:text-wood-400 transition-colors duration-200"
              aria-label="Téléphone"
            >
              <svg class="w-4 h-4 shrink-0 text-wood-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              05 56 00 00 00
            </a>

            <a
              href="mailto:contact@julienperret-charpentier.fr"
              class="flex items-center gap-3 text-cream/50 hover:text-wood-400 transition-colors duration-200"
            >
              <svg class="w-4 h-4 shrink-0 text-wood-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              contact@julienperret-charpentier.fr
            </a>
          </div>
        </div>

        <!-- Services -->
        <div>
          <h2 class="text-xs font-semibold tracking-[0.2em] uppercase text-cream/40 mb-5">
            Nos services
          </h2>
          <ul class="space-y-2.5">
            <li v-for="service in services" :key="service.label">
              <NuxtLink
                :to="service.to"
                class="text-sm text-cream/50 hover:text-wood-400 transition-colors duration-200 flex items-center gap-2 group"
              >
                <span class="w-1 h-1 rounded-full bg-wood-400/50 group-hover:bg-wood-400 transition-colors" aria-hidden="true" />
                {{ service.label }}
              </NuxtLink>
            </li>
          </ul>
        </div>

        <!-- Navigation -->
        <div>
          <h2 class="text-xs font-semibold tracking-[0.2em] uppercase text-cream/40 mb-5">
            Navigation
          </h2>
          <ul class="space-y-2.5">
            <li v-for="link in links" :key="link.label">
              <NuxtLink
                :to="link.to"
                class="text-sm text-cream/50 hover:text-wood-400 transition-colors duration-200 flex items-center gap-2 group"
              >
                <span class="w-1 h-1 rounded-full bg-wood-400/50 group-hover:bg-wood-400 transition-colors" aria-hidden="true" />
                {{ link.label }}
              </NuxtLink>
            </li>
          </ul>

          <!-- Zone d'intervention -->
          <div class="mt-8">
            <h3 class="text-xs font-semibold tracking-[0.2em] uppercase text-cream/40 mb-3">
              Zone d'intervention
            </h3>
            <p class="text-sm text-cream/40 leading-relaxed">
              Bordeaux, Mérignac, Pessac,<br>
              Mérignac, Talence, Libourne<br>
              et toute la Gironde (33)
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Bottom bar -->
    <div class="border-t border-dark-400">
      <div class="container-site py-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <p class="text-xs text-cream/30 text-center md:text-left">
          © {{ currentYear }} Julien Perret Charpentier · SIRET 000 000 000 00000 · Bordeaux, France
        </p>
        <p class="text-xs text-cream/20">
          Artisan qualifié RGE · Assurance décennale
        </p>
      </div>
    </div>
  </footer>
</template>
