<template>
  <div class="min-h-full flex flex-col transition-colors duration-500 relative overflow-hidden"
       :class="store.isYounger ? 'bg-[#FFFAF0]' : 'bg-older-bg'">

    <!-- 背景装饰 -->
    <div v-if="store.isYounger" class="absolute -top-20 -right-20 w-60 h-60 bg-blue-300 rounded-full blur-3xl opacity-50 pointer-events-none -z-0"></div>
    <div v-else class="absolute top-20 left-0 w-full h-64 bg-blue-500/10 blur-3xl pointer-events-none -z-0"></div>

    <div class="flex-1 overflow-y-auto pb-24 z-10 pt-2">
      <!-- 总体表现卡片 -->
      <div class="mx-4 mt-2 p-6 rounded-3xl shadow-xl"
           :class="store.isYounger ? 'bg-gradient-to-br from-blue-400 to-blue-600' : 'bg-gradient-to-br from-blue-700 to-blue-900'">
        <h2 class="text-white text-2xl font-bold mb-2">学习报告 📊</h2>
        <p class="text-white/80 text-sm mb-4">查看你的学习数据和成长轨迹</p>
        
        <div class="flex items-center gap-4">
          <div class="flex-1">
            <div class="text-white/60 text-xs mb-1">综合得分</div>
            <div class="text-white text-4xl font-bold">{{ overallScore }}</div>
          </div>
          <div class="flex-1 text-right">
            <div class="text-white/60 text-xs mb-1">学习天数</div>
            <div class="text-white text-2xl font-bold">{{ studyDays }} 天</div>
          </div>
        </div>
      </div>

      <!-- 能力分析模块 -->
      <div class="px-4 mt-6">
        <h3 class="text-lg font-bold mb-4" :class="store.isYounger ? 'text-slate-800' : 'text-white'">
          🎯 能力分析
        </h3>

        <!-- 能力雷达图 -->
        <div class="p-4 rounded-2xl mb-4"
             :class="store.isYounger ? 'bg-white shadow-md' : 'bg-slate-800 shadow-lg'">
          <div class="relative w-full h-64">
            <!-- 雷达图 -->
            <svg viewBox="0 0 200 200" class="w-full h-full">
              <!-- 背景网格 -->
              <g v-for="level in [5, 4, 3, 2, 1]" :key="level">
                <polygon
                  :points="getRadarPoints(level * 20)"
                  fill="none"
                  :stroke="store.isYounger ? '#e5e7eb' : '#374151'"
                  stroke-width="1"
                  opacity="0.3"
                />
              </g>

              <!-- 轴线 -->
              <g v-for="(ability, index) in abilities" :key="index">
                <line
                  x1="100"
                  y1="100"
                  :x2="100 + (ability.score / 100) * 80 * Math.cos((index * 72 - 90) * Math.PI / 180)"
                  :y2="100 + (ability.score / 100) * 80 * Math.sin((index * 72 - 90) * Math.PI / 180)"
                  :stroke="store.isYounger ? '#9ca3af' : '#4b5563'"
                  stroke-width="1"
                  opacity="0.5"
                />
              </g>

              <!-- 数据区域 -->
              <polygon
                :points="getRadarPoints(abilities.map(a => a.score * 0.8))"
                fill="rgba(59, 130, 246, 0.3)"
                stroke="#3b82f6"
                stroke-width="2"
              />

              <!-- 数据点 -->
              <g v-for="(ability, index) in abilities" :key="'point-' + index">
                <circle
                  :cx="100 + (ability.score / 100) * 80 * Math.cos((index * 72 - 90) * Math.PI / 180)"
                  :cy="100 + (ability.score / 100) * 80 * Math.sin((index * 72 - 90) * Math.PI / 180)"
                  r="4"
                  fill="#3b82f6"
                />
              </g>

              <!-- 标签 -->
              <g v-for="(ability, index) in abilities" :key="'label-' + index">
                <text
                  :x="100 + 95 * Math.cos((index * 72 - 90) * Math.PI / 180)"
                  :y="100 + 95 * Math.sin((index * 72 - 90) * Math.PI / 180) + 4"
                  text-anchor="middle"
                  :fill="store.isYounger ? '#374151' : '#e5e7eb'"
                  font-size="10"
                  font-weight="bold"
                >
                  {{ ability.name }}
                </text>
              </g>
            </svg>
          </div>

          <!-- 能力说明 -->
          <div class="grid grid-cols-2 gap-3 mt-4">
            <div v-for="ability in abilities" :key="ability.name"
                 class="p-2 rounded-xl text-center"
                 :class="store.isYounger ? 'bg-gray-50' : 'bg-slate-700'">
              <div class="text-xs" :class="store.isYounger ? 'text-gray-500' : 'text-slate-400'">
                {{ ability.name }}
              </div>
              <div class="text-lg font-bold" :class="store.isYounger ? 'text-gray-800' : 'text-white'">
                {{ ability.score }}%
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 五大板块均衡度图表 -->
      <div class="px-4 mt-6">
        <h3 class="text-lg font-bold mb-4" :class="store.isYounger ? 'text-slate-800' : 'text-white'">
          📊 五大板块均衡度
        </h3>

        <!-- 板块柱状图 -->
        <div class="p-4 rounded-2xl mb-4"
             :class="store.isYounger ? 'bg-white shadow-md' : 'bg-slate-800 shadow-lg'">
          <div class="space-y-3">
            <div v-for="(module, index) in trainingModules" :key="module.name"
                 class="transition-all duration-300 hover:scale-[1.02]">
              <div class="flex items-center gap-3 mb-2">
                <span class="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold text-white"
                      :style="{ backgroundColor: module.color }">
                  {{ index + 1 }}
                </span>
                <span class="text-sm font-bold flex-1" :class="store.isYounger ? 'text-slate-800' : 'text-white'">
                  {{ module.name }}
                </span>
                <span class="text-xs font-bold px-2 py-1 rounded-full"
                      :style="{ backgroundColor: module.color + '20', color: module.color }">
                  {{ module.score }} 分
                </span>
              </div>
              <div class="h-10 rounded-xl overflow-hidden bg-gray-200 dark:bg-slate-700 relative">
                <div
                  class="h-full transition-all duration-1000 ease-out rounded-xl flex items-center"
                  :style="{ width: module.score + '%', backgroundColor: module.color }"
                >
                  <!-- 渐变效果 -->
                  <div class="h-full w-full opacity-30"
                       :style="{ background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.4))' }">
                  </div>
                  <!-- 图标 -->
                  <div class="absolute right-2 text-xl opacity-80">{{ module.icon }}</div>
                </div>
                <!-- 分数标签 -->
                <span class="absolute inset-0 flex items-center justify-center text-xs font-bold text-white drop-shadow-lg">
                  {{ module.score }}
                </span>
              </div>
            </div>
          </div>

          <!-- 均衡度评价 -->
          <div class="mt-6 p-4 rounded-xl"
               :class="store.isYounger ? 'bg-blue-50' : 'bg-blue-900/30'">
            <div class="flex items-center gap-2 mb-2">
              <span class="text-2xl">⚖️</span>
              <span class="font-bold text-sm" :class="store.isYounger ? 'text-blue-700' : 'text-blue-300'">
                均衡度评价
              </span>
            </div>
            <p class="text-xs leading-relaxed" :class="store.isYounger ? 'text-blue-600' : 'text-blue-400'">
              {{ balanceDescription }}
            </p>
          </div>

          <!-- 数据统计卡片 -->
          <div class="mt-4 grid grid-cols-3 gap-3">
            <div class="p-3 rounded-xl text-center"
                 :class="store.isYounger ? 'bg-gray-50' : 'bg-slate-700'">
              <div class="text-lg font-bold" :class="store.isYounger ? 'text-blue-600' : 'text-blue-400'">
                {{ averageScore }}
              </div>
              <div class="text-xs" :class="store.isYounger ? 'text-gray-500' : 'text-slate-400'">
                平均分
              </div>
            </div>
            <div class="p-3 rounded-xl text-center"
                 :class="store.isYounger ? 'bg-gray-50' : 'bg-slate-700'">
              <div class="text-lg font-bold" :class="store.isYounger ? 'text-green-600' : 'text-green-400'">
                {{ maxScore }}
              </div>
              <div class="text-xs" :class="store.isYounger ? 'text-gray-500' : 'text-slate-400'">
                最高分
              </div>
            </div>
            <div class="p-3 rounded-xl text-center"
                 :class="store.isYounger ? 'bg-gray-50' : 'bg-slate-700'">
              <div class="text-lg font-bold" :class="store.isYounger ? 'text-red-600' : 'text-red-400'">
                {{ minScore }}
              </div>
              <div class="text-xs" :class="store.isYounger ? 'text-gray-500' : 'text-slate-400'">
                最低分
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 学习建议 -->
      <div class="px-4 mt-6 mb-4">
        <h3 class="text-lg font-bold mb-4" :class="store.isYounger ? 'text-slate-800' : 'text-white'">
          💡 学习建议
        </h3>

        <div class="space-y-3">
          <div v-for="(suggestion, index) in suggestions" :key="index"
               class="p-4 rounded-2xl flex items-start gap-3"
               :class="store.isYounger ? 'bg-white shadow-md' : 'bg-slate-800 shadow-lg'">
            <div class="w-8 h-8 rounded-lg flex items-center justify-center text-lg flex-shrink-0"
                 :style="{ backgroundColor: suggestion.color + '20', color: suggestion.color }">
              {{ suggestion.icon }}
            </div>
            <div class="flex-1">
              <h4 class="font-bold text-sm mb-1" :class="store.isYounger ? 'text-slate-800' : 'text-white'">
                {{ suggestion.title }}
              </h4>
              <p class="text-xs" :class="store.isYounger ? 'text-gray-500' : 'text-slate-400'">
                {{ suggestion.description }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useAgeStore } from '../store'

const store = useAgeStore()

// 总体表现数据
const overallScore = computed(() => {
  const scores = abilities.value.map(a => a.score)
  return Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
})

const studyDays = 28

// 能力数据
const abilities = ref([
  { name: '逻辑思维', score: 85 },
  { name: '数学能力', score: 78 },
  { name: '语言表达', score: 92 },
  { name: '推理能力', score: 76 },
  { name: '空间想象', score: 82 }
])

// 五大训练板块数据
const trainingModules = ref([
  { name: '逻辑思维', icon: '🧠', score: 85, color: '#6366f1' },
  { name: '数学推理', icon: '📐', score: 78, color: '#3b82f6' },
  { name: '语言表达', icon: '💬', score: 92, color: '#8b5cf6' },
  { name: '空间想象', icon: '🎨', score: 76, color: '#ec4899' },
  { name: '综合应用', icon: '🔧', score: 82, color: '#14b8a6' }
])

// 均衡度评价
const balanceDescription = computed(() => {
  const scores = trainingModules.value.map(m => m.score)
  const max = Math.max(...scores)
  const min = Math.min(...scores)
  const diff = max - min
  const avg = scores.reduce((a, b) => a + b, 0) / scores.length

  // 计算标准差
  const variance = scores.reduce((sum, score) => sum + Math.pow(score - avg, 2), 0) / scores.length
  const stdDev = Math.sqrt(variance)

  if (diff <= 10 && stdDev < 8) {
    return '你的五大板块发展非常均衡，各方面能力协调统一，继续保持这种全面发展的状态！各板块水平相当，无明显短板。'
  } else if (diff <= 20 && stdDev < 12) {
    return '你的五大板块发展基本均衡，各板块水平较为接近。可以在保持优势板块的同时，适当关注相对薄弱的板块，争取更加全面的发展。'
  } else {
    return '你的五大板块差异较大，存在明显的发展不平衡。建议重点加强薄弱板块的训练，同时利用优势板块带动弱势板块，实现均衡发展。'
  }
})

// 统计数据
const averageScore = computed(() => {
  const scores = trainingModules.value.map(m => m.score)
  return Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
})

const maxScore = computed(() => {
  return Math.max(...trainingModules.value.map(m => m.score))
})

const minScore = computed(() => {
  return Math.min(...trainingModules.value.map(m => m.score))
})

// 学习建议
const suggestions = computed(() => {
  const modules = trainingModules.value
  const sorted = [...modules].sort((a, b) => a.score - b.score)
  const weakest = sorted[0]
  const strongest = sorted[4]
  const midLevel = sorted.slice(1, 3)

  return [
    {
      icon: '📈',
      title: '加强' + weakest.name,
      description: `${weakest.name}板块（${weakest.score}分）相对薄弱，建议每天增加${weakest.name}专项训练时间，多做相关练习题。`,
      color: weakest.color
    },
    {
      icon: '⭐',
      title: '保持优势',
      description: `${strongest.name}板块（${strongest.score}分）是你的强项，继续保持并挑战更高难度题目，同时可以尝试将方法应用到其他板块。`,
      color: strongest.color
    },
    {
      icon: '🔄',
      title: '错题复习',
      description: '定期回顾错题本，重点关注薄弱板块的错题，分析错误原因，总结解题思路，避免重复错误。',
      color: '#22c55e'
    },
    {
      icon: '🎯',
      title: '均衡发展',
      description: `关注${midLevel.map(m => m.name).join('和')}等中间板块，在提升短板的同时，保持中等板块的稳定发展。`,
      color: '#f59e0b'
    }
  ]
})

// 雷达图坐标计算
const getRadarPoints = (values) => {
  return abilities.value.map((_ability, index) => {
    const value = Array.isArray(values) ? values[index] : values
    const angle = (index * 72 - 90) * Math.PI / 180
    const x = 100 + value * Math.cos(angle)
    const y = 100 + value * Math.sin(angle)
    return `${x},${y}`
  }).join(' ')
}
</script>
