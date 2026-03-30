<script setup lang="ts">
interface Props {
  title: string
  description: string
  icon: string
  features?: string[]
  link?: string
}

const props = withDefaults(defineProps<Props>(), {
  features: () => [],
  link: '/services',
})

const cardRef = ref<HTMLElement | null>(null)
const rotateX = ref(0)
const rotateY = ref(0)
const glowX = ref(50)
const glowY = ref(50)
const isHovered = ref(false)

function handleMouseMove(e: MouseEvent) {
  if (!cardRef.value) return
  const rect = cardRef.value.getBoundingClientRect()
  const x = e.clientX - rect.left
  const y = e.clientY - rect.top
  const centerX = rect.width / 2
  const centerY = rect.height / 2

  rotateX.value = -((y - centerY) / centerY) * 8
  rotateY.value = ((x - centerX) / centerX) * 8
  glowX.value = (x / rect.width) * 100
  glowY.value = (y / rect.height) * 100
}

function handleMouseLeave() {
  rotateX.value = 0
  rotateY.value = 0
  glowX.value = 50
  glowY.value = 50
  isHovered.value = false
}
</script>

<template>
  <div class="perspective-1000">
    <NuxtLink
      :to="link"
      class="block outline-none"
      :aria-label="`En savoir plus sur ${title}`"
    >
      <div
        ref="cardRef"
        class="card-3d relative bg-dark-700 border border-dark-400 rounded-sm overflow-hidden group cursor-pointer
               transition-all duration-400"
        :style="{
          transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        }"
        @mouseenter="isHovered = true"
        @mousemove="handleMouseMove"
        @mouseleave="handleMouseLeave"
      >
        <!-- Glow effect -->
        <div
          class="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          :style="{
            background: `radial-gradient(circle at ${glowX}% ${glowY}%, rgba(210,105,30,0.12) 0%, transparent 60%)`,
          }"
          aria-hidden="true"
        />

        <!-- Top accent line -->
        <div
          class="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-wood-400 to-transparent
                 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out"
          aria-hidden="true"
        />

        <div class="p-8 md:p-10">
          <!-- Icon -->
          <div
            class="w-14 h-14 rounded-sm flex items-center justify-center mb-6 text-2xl
                   bg-wood-400/10 border border-wood-400/20 
                   group-hover:bg-wood-400/20 group-hover:border-wood-400/40
                   transition-all duration-300"
            aria-hidden="true"
          >
            {{ icon }}
          </div>

          <!-- Title -->
          <h3
            class="font-serif text-xl md:text-2xl font-semibold text-cream mb-3
                   group-hover:text-wood-400 transition-colors duration-300"
          >
            {{ title }}
          </h3>

          <!-- Description -->
          <p class="text-cream/60 text-sm leading-relaxed mb-6">
            {{ description }}
          </p>

          <!-- Features list -->
          <ul v-if="features.length" class="space-y-2 mb-6">
            <li
              v-for="feature in features"
              :key="feature"
              class="flex items-start gap-2 text-sm text-cream/50"
            >
              <svg
                class="w-4 h-4 text-wood-400 mt-0.5 shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" />
              </svg>
              {{ feature }}
            </li>
          </ul>

          <!-- Arrow -->
          <div
            class="flex items-center gap-2 text-wood-400 text-sm font-medium
                   group-hover:gap-4 transition-all duration-300"
          >
            <span>En savoir plus</span>
            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </div>
        </div>
      </div>
    </NuxtLink>
  </div>
</template>
