<script setup lang="ts">
import { useHabitsStore } from '~/stores/habits'

const { habits } = useHabitsStore()

const addHabit = (name: string) => {
  console.log('New habit:', name)
}
</script>

<template>
  <div class="flex flex-col gap-4">
    <HabitForm @submit="addHabit" />

    <HabitList :habits="habits" />
  </div>
</template>
