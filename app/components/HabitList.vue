<script setup lang="ts">
import type { Habit } from '~~/shared/types/habit'

const props = defineProps<{
  habits: Habit[]
}>()

const emit = defineEmits<{
  'delete-habit': [id: string]
  'toggle-habit-completion': [id: string, date: Date]
}>()

const hasHabits = computed(() => props.habits.length > 0)

const deleteHabit = (id: string) => {
  emit('delete-habit', id)
}

const toggleHabitCompletion = (id: string, date: Date) => {
  emit('toggle-habit-completion', id, date)
}
</script>

<template>
  <div
    v-if="hasHabits"
    class="flex flex-col gap-3"
  >
    <HabitListItem
      v-for="habit of habits"
      :key="habit.name"
      :habit="habit"
      @delete="deleteHabit"
      @toggle-completion="toggleHabitCompletion"
    />
  </div>

  <HabitListEmpty v-else />
</template>
