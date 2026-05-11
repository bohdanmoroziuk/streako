<script setup lang="ts">
import type { Habit } from '~~/shared/types/habit'

const props = defineProps<{
  habits: Habit[]
}>()

const hasHabits = computed(() => props.habits.length > 0)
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
    />
  </div>

  <HabitListEmpty v-else />
</template>
