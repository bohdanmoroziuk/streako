<script setup lang="ts">
import { useHabitsStore } from '~/stores/habits'

const { getHabits } = useHabitsStore()

onMounted(getHabits)
</script>

<template>
  <UApp>
    <NuxtRouteAnnouncer />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </UApp>
</template>
