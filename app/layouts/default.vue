<script setup lang="ts">
import { useHabitsStore } from '~/stores/habits'

const { habitsCount, completedHabitsTodayCount } = useHabitsStore()

const { visibleDatesRangeLabel, canGoToNextWeek, goToPreviousWeek, goToNextWeek } = useVisibleDates()
</script>

<template>
  <div class="max-w-2xl min-h-screen mx-auto p-4 flex flex-col gap-4">
    <header class="flex items-center justify-between">
      <div class="flex flex-col gap-1">
        <h1 class="text-3xl font-bold">
          Streako
        </h1>

        <p class="text-sm text-zinc-400">
          {{ completedHabitsTodayCount }} / {{ habitsCount }} done today
        </p>
      </div>

      <div class="flex flex-col gap-1">
        <p class="text-sm text-zinc-400">
          {{ visibleDatesRangeLabel }}
        </p>

        <div class="flex items-center gap-3">
          <UButton
            label="Prev"
            @click="goToPreviousWeek"
          />
          <UButton
            label="Next"
            :disabled="!canGoToNextWeek"
            @click="goToNextWeek"
          />
        </div>
      </div>
    </header>

    <main class="flex-1">
      <slot />
    </main>

    <USeparator icon="i-simple-icons-nuxtdotjs" />

    <footer class="flex items-center justify-between">
      <p class="text-sm text-zinc-400">
        Built with Nuxt • © {{ new Date().getFullYear() }}
      </p>

      <UButton
        to="https://github.com/bohdanmoroziuk/streako"
        target="_blank"
        icon="i-simple-icons-github"
        aria-label="GitHub"
        color="neutral"
        variant="ghost"
      />
    </footer>
  </div>
</template>
