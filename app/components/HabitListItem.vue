<script setup lang="ts">
import type { Habit } from '~~/shared/types/habit'

const props = defineProps<{
  habit: Habit
}>()

const emit = defineEmits<{
  'delete': [id: string]
  'toggle-completion': [id: string, date: Date]
}>()

const completedDates = computed(() => {
  return props.habit.completedDates
})

const streak = computed(() => {
  let streak = 0
  let date = new Date()

  while (completedDates.value.some(completedDate => isSameDay(completedDate, date))) {
    streak++
    date = subDays(date, 1)
  }

  return streak
})

const hasStreak = computed(() => {
  return streak.value > 0
})

const visibleDates = ref(eachDayOfInterval({
  start: startOfWeek(new Date(), { weekStartsOn: 1 }),
  end: endOfWeek(new Date(), { weekStartsOn: 1 }),
}))

const getVisibleDateButtonColor = (date: Date) => {
  return completedDates.value.some(completedDate => isSameDay(completedDate, date))
    ? 'info'
    : 'neutral'
}
</script>

<template>
  <div class="flex flex-col gap-3 rounded-xl bg-zinc-200 p-4">
    <div class="flex items-center justify-between">
      <div class="flex items-center gap-3">
        <h4 class="font-medium">
          {{ habit.name }}
        </h4>

        <p
          v-if="hasStreak"
          class="text-sm text-amber-400"
        >
          🔥 {{ streak }}
        </p>
      </div>

      <UButton
        icon="i-lucide-trash"
        color="error"
        size="sm"
        variant="solid"
        @click="emit('delete', habit.id)"
      />
    </div>

    <div class="flex gap-1.5">
      <UButton
        v-for="date of visibleDates"
        :key="date.toISOString()"
        class="flex flex-col flex-1"
        :disabled="isFuture(date)"
        :color="getVisibleDateButtonColor(date)"
        size="sm"
        @click="emit('toggle-completion', habit.id, date)"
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
