<script setup lang="ts">
const habits = ref([
  {
    id: '1',
    name: 'Read a book',
  },
  {
    id: '2',
    name: 'Have a walk',
  },
])

const hasHabits = computed(() => habits.value.length > 0)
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
