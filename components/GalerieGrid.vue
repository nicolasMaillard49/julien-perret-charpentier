<script setup lang="ts">
interface GalerieItem {
  id: number
  title: string
  category: string
  location: string
  year: string
  span?: 'normal' | 'wide' | 'tall'
}

const props = defineProps<{
  items: GalerieItem[]
  showFilter?: boolean
}>()

const categories = computed(() => {
  const cats = ['Tous', ...new Set(props.items.map(i => i.category))]
  return cats
})

const activeCategory = ref('Tous')
const lightboxOpen = ref(false)
const lightboxItem = ref<GalerieItem | null>(null)

const filteredItems = computed(() => {
  if (activeCategory.value === 'Tous') return props.items
  return props.items.filter(i => i.category === activeCategory.value)
})

// Gradient colors per index for the placeholder cards
const gradients = [
  'from-amber-900/80 to-stone-900',
  'from-wood-600/80 to-dark-700',
  'from-orange-900/70 to-dark-800',
  'from-yellow-900/60 to-stone-900',
  'from-amber-800/70 to-dark-700',
  'from-wood-500/60 to-dark-800',
  'from-orange-800/70 to-stone-900',
  'from-amber-700/60 to-dark-700',
]

function openLightbox(item: GalerieItem) {
  lightboxItem.value = item
  lightboxOpen.value = true
}

function closeLightbox() {
  lightboxOpen.value = false
  lightboxItem.value = null
}

// Close on Escape
onMounted(() => {
  const handleKey = (e: KeyboardEvent) => {
    if (e.key === 'Escape') closeLightbox()
  }
  window.addEventListener('keydown', handleKey)
  onUnmounted(() => window.removeEventListener('keydown', handleKey))
})

// Scroll reveal
const gridRef = ref<HTMLElement | null>(null)
const { observe } = useScrollReveal()
onMounted(() => {
  if (gridRef.value) {
    gridRef.value.querySelectorAll('.galerie-item').forEach((el, i) => {
      (el as HTMLElement).style.transitionDelay = `${i * 60}ms`
      observe(el)
    })
  }
})
</script>

<template>
  <div>
    <!-- Category Filter -->
    <div
      v-if="showFilter"
      class="flex flex-wrap gap-2 mb-10"
      role="tablist"
      aria-label="Filtrer par catégorie"
    >
      <button
        v-for="cat in categories"
        :key="cat"
        :class="[
          'px-5 py-2 text-sm font-medium rounded-sm border transition-all duration-200',
          activeCategory === cat
            ? 'bg-wood-400 border-wood-400 text-white'
            : 'bg-transparent border-dark-400 text-cream/60 hover:border-wood-400 hover:text-wood-400',
        ]"
        role="tab"
        :aria-selected="activeCategory === cat"
        @click="activeCategory = cat"
      >
        {{ cat }}
      </button>
    </div>

    <!-- Masonry Grid -->
    <div
      ref="gridRef"
      class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-[280px]"
    >
      <div
        v-for="(item, i) in filteredItems"
        :key="item.id"
        :class="[
          'galerie-item reveal group relative overflow-hidden rounded-sm cursor-pointer',
          item.span === 'wide'  ? 'sm:col-span-2' : '',
          item.span === 'tall'  ? 'row-span-2' : '',
        ]"
        tabindex="0"
        role="button"
        :aria-label="`Voir le projet : ${item.title}`"
        @click="openLightbox(item)"
        @keydown.enter="openLightbox(item)"
        @keydown.space.prevent="openLightbox(item)"
      >
        <!-- Placeholder image with gradient -->
        <div
          :class="['absolute inset-0 bg-gradient-to-br transition-transform duration-500 group-hover:scale-105', gradients[i % gradients.length]]"
        />

        <!-- Wood pattern overlay -->
        <div
          class="absolute inset-0 opacity-30"
          style="background-image: repeating-linear-gradient(45deg, rgba(139,69,19,0.08) 0, rgba(139,69,19,0.08) 1px, transparent 0, transparent 50%); background-size: 12px 12px;"
          aria-hidden="true"
        />

        <!-- Category badge -->
        <div class="absolute top-4 left-4 z-10">
          <span class="px-3 py-1 bg-dark/70 backdrop-blur-sm text-wood-400 text-xs font-medium rounded-full border border-wood-400/20">
            {{ item.category }}
          </span>
        </div>

        <!-- Content overlay -->
        <div
          class="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/30 to-transparent
                 translate-y-4 group-hover:translate-y-0 transition-transform duration-300"
        >
          <div class="absolute bottom-0 left-0 right-0 p-5">
            <h3 class="font-serif text-lg font-semibold text-cream mb-1">{{ item.title }}</h3>
            <p class="text-sm text-cream/50">{{ item.location }} — {{ item.year }}</p>
          </div>
        </div>

        <!-- Hover zoom icon -->
        <div
          class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10
                 w-12 h-12 rounded-full bg-wood-400/90 flex items-center justify-center
                 opacity-0 group-hover:opacity-100 scale-50 group-hover:scale-100
                 transition-all duration-300"
          aria-hidden="true"
        >
          <svg class="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
          </svg>
        </div>
      </div>
    </div>

    <!-- Lightbox -->
    <Teleport to="body">
      <Transition
        enter-active-class="transition-all duration-300"
        enter-from-class="opacity-0"
        enter-to-class="opacity-100"
        leave-active-class="transition-all duration-200"
        leave-from-class="opacity-100"
        leave-to-class="opacity-0"
      >
        <div
          v-if="lightboxOpen && lightboxItem"
          class="fixed inset-0 z-[100] bg-dark/95 backdrop-blur-lg flex items-center justify-center p-4"
          role="dialog"
          :aria-label="lightboxItem.title"
          aria-modal="true"
          @click.self="closeLightbox"
        >
          <button
            class="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center
                   text-cream hover:bg-wood-400 hover:text-white transition-all duration-200"
            aria-label="Fermer"
            @click="closeLightbox"
          >
            <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div class="max-w-3xl w-full">
            <div class="aspect-video rounded-sm overflow-hidden bg-dark-700 mb-6">
              <div class="w-full h-full bg-gradient-to-br from-wood-600/40 to-dark-800 flex items-center justify-center">
                <span class="text-6xl">🪵</span>
              </div>
            </div>
            <h2 class="font-serif text-2xl font-bold text-cream mb-2">{{ lightboxItem.title }}</h2>
            <p class="text-cream/50">
              <span class="text-wood-400">{{ lightboxItem.category }}</span>
              · {{ lightboxItem.location }} · {{ lightboxItem.year }}
            </p>
          </div>
        </div>
      </Transition>
    </Teleport>
  </div>
</template>
