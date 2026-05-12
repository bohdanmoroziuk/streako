<script setup lang="ts">
import { useHabitsStore } from '~/stores/habits'

const props = defineProps<{
  habit: Habit
}>()

const { deleteHabit, toggleHabitCompletion } = useHabitsStore()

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

const getVisibleDateButtonColor = (date: Date) => {
  return completedDates.value.some(completedDate => isSameDay(completedDate, date))
    ? 'info'
    : 'neutral'
}

const { visibleDates } = useVisibleDates()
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
        @click="deleteHabit(habit.id)"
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
        @click="toggleHabitCompletion(habit.id, date)"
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
