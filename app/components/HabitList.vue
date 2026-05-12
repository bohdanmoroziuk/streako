<script setup lang="ts">
import { useHabitsStore } from '~/stores/habits'

const { habits, hasHabits } = useHabitsStore()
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
