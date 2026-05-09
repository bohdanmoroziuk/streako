<script setup lang="ts">
const addHabit = (name: string) => {
  console.log('New habit:', name)
}
</script>

<template>
  <div class="flex flex-col gap-4">
    <HabitForm @submit="addHabit" />

    <HabitList />
  </div>
</template>
