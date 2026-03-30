<script setup lang="ts">
const route = useRoute()
const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)

const navLinks = [
  { label: 'Accueil',      to: '/' },
  { label: 'Services',     to: '/services' },
  { label: 'Réalisations', to: '/realisations' },
  { label: 'À propos',     to: '/a-propos' },
  { label: 'Contact',      to: '/contact' },
]

onMounted(() => {
  const handleScroll = () => {
    isScrolled.value = window.scrollY > 60
  }
  window.addEventListener('scroll', handleScroll, { passive: true })
  onUnmounted(() => window.removeEventListener('scroll', handleScroll))
})

watch(() => route.path, () => {
  isMobileMenuOpen.value = false
})
</script>

<template>
  <header
    :class="[
      'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
      isScrolled
        ? 'bg-dark/90 backdrop-blur-md border-b border-white/5 shadow-dark py-3'
        : 'bg-transparent py-5',
    ]"
    role="banner"
  >
    <div class="container-site flex items-center justify-between">
      <!-- Logo -->
      <NuxtLink
        to="/"
        class="group flex flex-col leading-none focus-visible:outline-2 focus-visible:outline-wood-400 focus-visible:outline-offset-4"
        aria-label="Julien Perret Charpentier — Retour à l'accueil"
      >
        <span class="font-serif text-lg font-bold text-cream tracking-wide group-hover:text-wood-400 transition-colors duration-300">
          Julien Perret
        </span>
        <span class="text-xs font-medium text-wood-400 tracking-[0.2em] uppercase">
          Charpentier
        </span>
      </NuxtLink>

      <!-- Desktop Nav -->
      <nav aria-label="Navigation principale" class="hidden md:flex items-center gap-8">
        <NuxtLink
          v-for="link in navLinks"
          :key="link.to"
          :to="link.to"
          :class="[
            'relative text-sm font-medium tracking-wide transition-colors duration-300',
            'after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-px after:bg-wood-400 after:transition-all after:duration-300 after:ease-out',
            'hover:text-wood-400 hover:after:w-full',
            'focus-visible:outline-none focus-visible:text-wood-400',
            route.path === link.to
              ? 'text-wood-400 after:w-full'
              : 'text-cream/70',
          ]"
        >
          {{ link.label }}
        </NuxtLink>
      </nav>

      <!-- CTA Desktop -->
      <NuxtLink
        to="/contact"
        class="hidden md:inline-flex btn-primary text-sm px-6 py-3"
        aria-label="Demander un devis gratuit"
      >
        <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
        Devis gratuit
      </NuxtLink>

      <!-- Mobile Hamburger -->
      <button
        class="md:hidden flex flex-col gap-1.5 p-2 rounded focus-visible:ring-2 focus-visible:ring-wood-400"
        :aria-expanded="isMobileMenuOpen"
        aria-controls="mobile-menu"
        aria-label="Ouvrir le menu"
        @click="isMobileMenuOpen = !isMobileMenuOpen"
      >
        <span
          :class="['block w-6 h-0.5 bg-cream transition-all duration-300', isMobileMenuOpen && 'rotate-45 translate-y-2']"
        />
        <span
          :class="['block w-6 h-0.5 bg-cream transition-all duration-300', isMobileMenuOpen && 'opacity-0 scale-x-0']"
        />
        <span
          :class="['block w-6 h-0.5 bg-cream transition-all duration-300', isMobileMenuOpen && '-rotate-45 -translate-y-2']"
        />
      </button>
    </div>

    <!-- Mobile Menu -->
    <Transition
      enter-active-class="transition-all duration-300 ease-out"
      enter-from-class="opacity-0 -translate-y-4"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition-all duration-200 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-4"
    >
      <div
        v-if="isMobileMenuOpen"
        id="mobile-menu"
        class="md:hidden bg-dark-800/95 backdrop-blur-lg border-t border-white/5"
      >
        <nav aria-label="Menu mobile" class="container-site py-6 flex flex-col gap-1">
          <NuxtLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            :class="[
              'py-3 px-4 text-base font-medium rounded-sm transition-all duration-200',
              route.path === link.to
                ? 'text-wood-400 bg-wood-400/10'
                : 'text-cream/80 hover:text-wood-400 hover:bg-white/5',
            ]"
          >
            {{ link.label }}
          </NuxtLink>
          <NuxtLink
            to="/contact"
            class="mt-4 btn-primary justify-center"
          >
            Demander un devis
          </NuxtLink>
        </nav>
      </div>
    </Transition>
  </header>
</template>
