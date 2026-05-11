<script setup lang="ts">
import { useHabitsStore } from '~/stores/habits'

const { habits, addHabit, deleteHabit, toggleHabitCompletion } = useHabitsStore()
</script>

<template>
  <div class="flex flex-col gap-4">
    <HabitForm @submit="addHabit" />

    <HabitList
      :habits="habits"
      @delete-habit="deleteHabit"
      @toggle-habit-completion="toggleHabitCompletion"
    />
  </div>
</template>
