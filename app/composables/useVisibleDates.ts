export const useVisibleDates = () => {
  const weekOffset = useState('weekOffset', () => 0)

  const week = computed(() => {
    return addWeeks(new Date(), weekOffset.value)
  })

  const visibleDates = computed(() => {
    return eachDayOfInterval({
      start: startOfWeek(week.value, { weekStartsOn: 1 }),
      end: endOfWeek(week.value, { weekStartsOn: 1 }),
    })
  })

  const visibleDatesRangeLabel = computed(() => {
    return `${format(visibleDates.value.at(0)!, 'MMM d')} - ${format(visibleDates.value.at(-1)!, 'MMM d')}`
  })

  const canGoToNextWeek = computed(() => {
    return weekOffset.value < 0
  })

  const goToPreviousWeek = () => {
    weekOffset.value -= 1
  }

  const goToNextWeek = () => {
    if (canGoToNextWeek.value) {
      weekOffset.value += 1
    }
  }

  return {
    visibleDates,
    visibleDatesRangeLabel,
    canGoToNextWeek,
    goToPreviousWeek,
    goToNextWeek,
  }
}
