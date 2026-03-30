<script setup lang="ts">
interface FormData {
  nom: string
  email: string
  telephone: string
  sujet: string
  message: string
  honeypot: string
}

const form = reactive<FormData>({
  nom: '',
  email: '',
  telephone: '',
  sujet: '',
  message: '',
  honeypot: '',
})

const errors = reactive<Partial<Record<keyof FormData, string>>>({})
const isSubmitting = ref(false)
const isSuccess = ref(false)
const hasError = ref(false)

const sujets = [
  'Charpente traditionnelle',
  'Menuiserie sur mesure',
  'Rénovation / Extension',
  'Ossature bois',
  'Autre demande',
]

function validate(): boolean {
  Object.keys(errors).forEach(k => delete (errors as any)[k])
  let valid = true

  if (!form.nom.trim()) {
    errors.nom = 'Votre nom est requis'
    valid = false
  }
  if (!form.email.trim()) {
    errors.email = 'Votre email est requis'
    valid = false
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = 'Adresse email invalide'
    valid = false
  }
  if (!form.sujet) {
    errors.sujet = 'Veuillez sélectionner un sujet'
    valid = false
  }
  if (!form.message.trim()) {
    errors.message = 'Votre message est requis'
    valid = false
  } else if (form.message.trim().length < 20) {
    errors.message = 'Votre message doit faire au moins 20 caractères'
    valid = false
  }

  return valid
}

async function handleSubmit() {
  if (!validate()) return
  // Honeypot check
  if (form.honeypot) return

  isSubmitting.value = true
  hasError.value = false

  try {
    // Simulate API call (no backend — in production, connect to Netlify Forms / Formspree)
    await new Promise(resolve => setTimeout(resolve, 1500))
    isSuccess.value = true
  } catch {
    hasError.value = true
  } finally {
    isSubmitting.value = false
  }
}

function reset() {
  Object.assign(form, { nom: '', email: '', telephone: '', sujet: '', message: '', honeypot: '' })
  isSuccess.value = false
  hasError.value = false
}
</script>

<template>
  <div>
    <!-- Success state -->
    <Transition
      enter-active-class="transition-all duration-500"
      enter-from-class="opacity-0 translate-y-4"
      enter-to-class="opacity-100 translate-y-0"
    >
      <div
        v-if="isSuccess"
        class="text-center py-16 px-8"
        role="alert"
        aria-live="polite"
      >
        <div class="w-16 h-16 rounded-full bg-wood-400/20 flex items-center justify-center mx-auto mb-6">
          <svg class="w-8 h-8 text-wood-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 class="font-serif text-2xl font-semibold text-cream mb-3">Message envoyé !</h3>
        <p class="text-cream/60 mb-8">
          Merci pour votre demande. Julien Perret vous répondra sous 24 à 48h ouvrées.
        </p>
        <button class="btn-wood-outline" @click="reset">
          Envoyer un autre message
        </button>
      </div>
    </Transition>

    <!-- Form -->
    <form
      v-if="!isSuccess"
      novalidate
      aria-label="Formulaire de contact"
      @submit.prevent="handleSubmit"
    >
      <!-- Error banner -->
      <div
        v-if="hasError"
        class="mb-6 p-4 bg-red-900/20 border border-red-500/30 rounded-sm flex items-start gap-3"
        role="alert"
        aria-live="assertive"
      >
        <svg class="w-5 h-5 text-red-400 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <p class="text-red-400 text-sm">Une erreur est survenue. Veuillez réessayer ou nous contacter directement.</p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <!-- Nom -->
        <div>
          <label for="contact-nom" class="form-label">
            Nom complet <span class="text-wood-400" aria-label="requis">*</span>
          </label>
          <input
            id="contact-nom"
            v-model="form.nom"
            type="text"
            name="nom"
            class="form-input"
            :class="errors.nom ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''"
            placeholder="Jean Dupont"
            autocomplete="name"
            :aria-invalid="!!errors.nom"
            :aria-describedby="errors.nom ? 'error-nom' : undefined"
          >
          <p v-if="errors.nom" id="error-nom" class="mt-1.5 text-xs text-red-400 flex items-center gap-1" role="alert">
            <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
              <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd" />
            </svg>
            {{ errors.nom }}
          </p>
        </div>

        <!-- Email -->
        <div>
          <label for="contact-email" class="form-label">
            Email <span class="text-wood-400" aria-label="requis">*</span>
          </label>
          <input
            id="contact-email"
            v-model="form.email"
            type="email"
            name="email"
            class="form-input"
            :class="errors.email ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''"
            placeholder="jean@example.com"
            autocomplete="email"
            :aria-invalid="!!errors.email"
            :aria-describedby="errors.email ? 'error-email' : undefined"
          >
          <p v-if="errors.email" id="error-email" class="mt-1.5 text-xs text-red-400 flex items-center gap-1" role="alert">
            <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
              <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd" />
            </svg>
            {{ errors.email }}
          </p>
        </div>

        <!-- Téléphone -->
        <div>
          <label for="contact-tel" class="form-label">Téléphone (optionnel)</label>
          <input
            id="contact-tel"
            v-model="form.telephone"
            type="tel"
            name="telephone"
            class="form-input"
            placeholder="06 XX XX XX XX"
            autocomplete="tel"
          >
        </div>

        <!-- Sujet -->
        <div>
          <label for="contact-sujet" class="form-label">
            Sujet <span class="text-wood-400" aria-label="requis">*</span>
          </label>
          <select
            id="contact-sujet"
            v-model="form.sujet"
            name="sujet"
            class="form-input"
            :class="errors.sujet ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''"
            :aria-invalid="!!errors.sujet"
            :aria-describedby="errors.sujet ? 'error-sujet' : undefined"
          >
            <option value="" disabled>Sélectionnez un sujet…</option>
            <option v-for="s in sujets" :key="s" :value="s">{{ s }}</option>
          </select>
          <p v-if="errors.sujet" id="error-sujet" class="mt-1.5 text-xs text-red-400 flex items-center gap-1" role="alert">
            <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
              <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd" />
            </svg>
            {{ errors.sujet }}
          </p>
        </div>

        <!-- Message -->
        <div class="md:col-span-2">
          <label for="contact-message" class="form-label">
            Votre projet <span class="text-wood-400" aria-label="requis">*</span>
          </label>
          <textarea
            id="contact-message"
            v-model="form.message"
            name="message"
            rows="6"
            class="form-input resize-none"
            :class="errors.message ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : ''"
            placeholder="Décrivez votre projet : type de charpente, surface, localisation, délai souhaité…"
            :aria-invalid="!!errors.message"
            :aria-describedby="errors.message ? 'error-message' : undefined"
          />
          <div class="flex justify-between mt-1.5">
            <p v-if="errors.message" id="error-message" class="text-xs text-red-400 flex items-center gap-1" role="alert">
              <svg class="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd" />
              </svg>
              {{ errors.message }}
            </p>
            <span class="ml-auto text-xs text-cream/30">{{ form.message.length }} / 1000</span>
          </div>
        </div>
      </div>

      <!-- Honeypot (hidden, anti-spam) -->
      <div class="hidden" aria-hidden="true">
        <label for="website">Site web (ne pas remplir)</label>
        <input id="website" v-model="form.honeypot" type="text" name="website" tabindex="-1" autocomplete="off">
      </div>

      <!-- Submit -->
      <div class="mt-8 flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <button
          type="submit"
          class="btn-primary w-full sm:w-auto justify-center"
          :disabled="isSubmitting"
          :aria-busy="isSubmitting"
        >
          <svg
            v-if="isSubmitting"
            class="w-5 h-5 animate-spin"
            fill="none"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
          </svg>
          <svg
            v-else
            class="w-5 h-5"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
          {{ isSubmitting ? 'Envoi en cours…' : 'Envoyer ma demande' }}
        </button>
        <p class="text-xs text-cream/30">
          Réponse garantie sous 48h ouvrées. Vos données restent confidentielles.
        </p>
      </div>
    </form>
  </div>
</template>
