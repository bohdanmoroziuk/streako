<script setup lang="ts">
import { useHabitsStore } from '~/stores/habits'

const { habits, addHabit } = useHabitsStore()
</script>

<template>
  <div class="flex flex-col gap-4">
    <HabitForm @submit="addHabit" />

    <HabitList :habits="habits" />
  </div>
</template>
