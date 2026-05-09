<script setup lang="ts">
import type { FormError, FormSubmitEvent } from '@nuxt/ui'

const emit = defineEmits<{
  submit: [name: string]
}>()

const { state, resetState } = useFormState({ name: '' })

type Schema = typeof state

const validate = (state: Partial<Schema>): FormError[] => {
  if (state.name?.length === 0) {
    return [{ name: 'name', message: 'Required' }]
  }

  if (state.name!.length < 3) {
    return [{ name: 'name', message: 'Must be at least 3 characters' }]
  }

  return []
}

const submit = (event: FormSubmitEvent<Schema>) => {
  emit('submit', event.data.name)
  resetState()
}
</script>

<template>
  <UForm
    class="flex items-start gap-3"
    :validate="validate"
    :state="state"
    @submit="submit"
  >
    <UFormField
      class="flex-1"
      name="name"
    >
      <UInput
        v-model="state.name"
        class="w-full"
        placeholder="New habit"
      />
    </UFormField>

    <UButton type="submit">
      Add
    </UButton>
  </UForm>
</template>
