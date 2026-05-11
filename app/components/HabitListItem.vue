<script setup lang="ts">
import type { Habit } from '~~/shared/types/habit'

defineProps<{
  habit: Habit
}>()

const visibleDates = ref(eachDayOfInterval({
  start: startOfWeek(new Date(), { weekStartsOn: 1 }),
  end: endOfWeek(new Date(), { weekStartsOn: 1 }),
}))
</script>

<template>
  <div class="flex flex-col gap-3 rounded-xl bg-zinc-200 p-4">
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-3">
        <h4 class="font-medium">
          {{ habit.name }}
        </h4>

        <p class="text-sm text-amber-400">
          🔥 3
        </p>
      </div>

      <UButton
        icon="i-lucide-trash"
        color="error"
        size="sm"
        variant="solid"
      />
    </div>

    <div class="flex gap-1.5">
      <UButton
        v-for="date of visibleDates"
        :key="date.toISOString()"
        class="flex flex-col flex-1"
        :disabled="isFuture(date)"
        color="info"
        size="sm"
      >
        <p class="font-medium">
          {{ format(date, 'EEE') }}
        </p>

        <p>
          {{ format(date, 'd') }}
        </p>
      </UButton>
    </div>
  </div>
</template>
