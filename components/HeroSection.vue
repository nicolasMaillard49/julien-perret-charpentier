<script setup lang="ts">
const heroRef = ref<HTMLElement | null>(null)
const parallaxY = ref(0)

// Counters
const stats = [
  { value: 15, suffix: ' ans',   label: "d'expérience", prefix: '' },
  { value: 200, suffix: '+',     label: 'projets réalisés', prefix: '' },
  { value: 100, suffix: '%',     label: 'clients satisfaits', prefix: '' },
]

const counters = stats.map(s => useCounter(s.value, 2200))
const statsStarted = ref(false)

function startCounters() {
  if (statsStarted.value) return
  statsStarted.value = true
  counters.forEach(c => c.start())
}

onMounted(() => {
  // Parallax
  const handleScroll = () => {
    if (!heroRef.value) return
    parallaxY.value = window.scrollY * 0.4
  }
  window.addEventListener('scroll', handleScroll, { passive: true })

  // Start counters when visible
  const observer = new IntersectionObserver(
    (entries) => {
      if (entries[0]?.isIntersecting) startCounters()
    },
    { threshold: 0.3 }
  )
  if (heroRef.value) observer.observe(heroRef.value)

  onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll)
    observer.disconnect()
  })
})
</script>

<template>
  <section
    ref="heroRef"
    class="relative min-h-screen flex flex-col justify-center overflow-hidden noise"
    aria-labelledby="hero-title"
  >
    <!-- Background Image with Parallax -->
    <div
      class="absolute inset-0 will-change-transform"
      :style="{ transform: `translateY(${parallaxY}px)`, top: '-10%', height: '120%' }"
    >
      <!-- Gradient placeholder (production: replace with real image via NuxtImg) -->
      <div
        class="w-full h-full"
        style="background: linear-gradient(135deg, #1a0e08 0%, #2d1409 25%, #1a0a04 50%, #0d0502 75%, #0A0A0A 100%);"
      />
      <!-- Wood texture pattern overlay -->
      <div
        class="absolute inset-0 opacity-20"
        style="background-image: repeating-linear-gradient(
          90deg,
          transparent,
          transparent 40px,
          rgba(139,69,19,0.08) 40px,
          rgba(139,69,19,0.08) 41px
        ), repeating-linear-gradient(
          180deg,
          transparent,
          transparent 80px,
          rgba(139,69,19,0.05) 80px,
          rgba(139,69,19,0.05) 81px
        );"
      />
    </div>

    <!-- Dark overlay gradient -->
    <div class="absolute inset-0 bg-gradient-to-b from-dark/40 via-dark/20 to-dark/80" />
    <div class="absolute inset-0 bg-gradient-to-r from-dark/60 via-transparent to-transparent" />

    <!-- Content -->
    <div class="relative z-10 container-site pt-28 pb-16 md:pt-32 md:pb-20">
      <div class="max-w-4xl">
        <!-- Eyebrow -->
        <div
          class="inline-flex items-center gap-2 mb-6 animate-fade-in"
          style="animation-delay: 0.2s; animation-fill-mode: both;"
        >
          <span class="w-8 h-px bg-wood-400" aria-hidden="true" />
          <span class="text-wood-400 text-sm font-medium tracking-[0.25em] uppercase">
            Charpentier à Bordeaux
          </span>
        </div>

        <!-- Main Title -->
        <h1
          id="hero-title"
          class="heading-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl text-cream mb-6 animate-fade-up"
          style="animation-delay: 0.3s; animation-fill-mode: both;"
        >
          L'art du bois,<br>
          <em class="not-italic text-gradient-wood">façonné</em><br>
          à la main.
        </h1>

        <!-- Subtitle -->
        <p
          class="text-lg md:text-xl text-cream/65 max-w-2xl leading-relaxed mb-10 animate-fade-up"
          style="animation-delay: 0.5s; animation-fill-mode: both;"
        >
          Julien Perret conçoit et réalise vos charpentes, menuiseries et structures bois
          sur mesure à Bordeaux. Un savoir-faire artisanal haut de gamme, au service de vos projets.
        </p>

        <!-- CTA Buttons -->
        <div
          class="flex flex-col sm:flex-row gap-4 animate-fade-up"
          style="animation-delay: 0.7s; animation-fill-mode: both;"
        >
          <NuxtLink to="/contact" class="btn-primary text-base">
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Demander un devis gratuit
          </NuxtLink>
          <NuxtLink to="/realisations" class="btn-outline text-base">
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Voir les réalisations
          </NuxtLink>
        </div>
      </div>

      <!-- Stats Bar -->
      <div
        class="mt-20 md:mt-24 grid grid-cols-3 gap-4 md:gap-8 max-w-2xl animate-fade-up"
        style="animation-delay: 0.9s; animation-fill-mode: both;"
      >
        <div
          v-for="(stat, i) in stats"
          :key="i"
          class="text-center md:text-left"
        >
          <div class="font-serif text-3xl md:text-4xl font-bold text-cream">
            <span class="text-gradient-wood">{{ counters[i].count.value }}{{ stat.suffix }}</span>
          </div>
          <div class="text-xs md:text-sm text-cream/50 mt-1 leading-tight">
            {{ stat.label }}
          </div>
        </div>
      </div>
    </div>

    <!-- Scroll indicator -->
    <div
      class="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-fade-in"
      style="animation-delay: 1.2s; animation-fill-mode: both;"
      aria-hidden="true"
    >
      <span class="text-xs text-cream/30 tracking-widest uppercase">Découvrir</span>
      <div class="w-px h-12 bg-gradient-to-b from-wood-400/60 to-transparent animate-pulse" />
    </div>
  </section>
</template>
