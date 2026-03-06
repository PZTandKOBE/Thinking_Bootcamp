import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAgeStore = defineStore('age', () => {
  const ageGroup = ref('6-8') // 默认值
  const isYounger = computed(() => ageGroup.value === '6-8')
  return { ageGroup, isYounger }
})