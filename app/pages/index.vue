<script setup lang="ts">
const addHabit = (name: string) => {
  console.log('New habit:', name)
}
</script>

<template>
  <div>
    <HabitForm @submit="addHabit" />
  </div>
</template>
