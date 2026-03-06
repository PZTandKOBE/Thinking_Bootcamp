<template>
  <div class="min-h-full flex flex-col transition-colors duration-500 relative overflow-hidden"
       :class="store.isYounger ? 'bg-[#FFFAF0]' : 'bg-older-bg'">

    <!-- 背景装饰 -->
    <div v-if="store.isYounger" class="absolute -top-20 -right-20 w-60 h-60 bg-yellow-300 rounded-full blur-3xl opacity-50 pointer-events-none -z-0"></div>
    <div v-else class="absolute top-20 left-0 w-full h-64 bg-yellow-500/10 blur-3xl pointer-events-none -z-0"></div>

    <div class="flex-1 overflow-y-auto pb-24 z-10 pt-2">
      <!-- 顶部统计卡片 -->
      <div class="mx-4 mt-2 p-6 rounded-3xl shadow-xl"
           :class="store.isYounger ? 'bg-gradient-to-br from-yellow-400 to-orange-500' : 'bg-gradient-to-br from-amber-600 to-yellow-700'">
        <div class="flex items-center gap-4">
          <div class="text-5xl">🏆</div>
          <div class="flex-1">
            <h2 class="text-white text-2xl font-bold mb-1">我的勋章</h2>
            <p class="text-white/80 text-sm">已解锁 {{ unlockedCount }} / {{ allBadges.length }} 个勋章</p>
          </div>
        </div>

        <!-- 进度条 -->
        <div class="mt-4 h-3 bg-white/30 rounded-full overflow-hidden">
          <div
            class="h-full transition-all duration-1000 ease-out bg-white rounded-full"
            :style="{ width: (unlockedCount / allBadges.length * 100) + '%' }"
          ></div>
        </div>

        <div class="mt-2 text-right text-white/80 text-xs">
          完成度 {{ Math.round(unlockedCount / allBadges.length * 100) }}%
        </div>
      </div>

      <!-- 勋章分类 -->
      <div class="px-4 mt-6">
        <div class="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          <button
            v-for="category in categories"
            :key="category.id"
            @click="selectedCategory = category.id"
            class="px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all"
            :class="selectedCategory === category.id
              ? (store.isYounger ? 'bg-yellow-500 text-white' : 'bg-amber-600 text-white')
              : (store.isYounger ? 'bg-white text-gray-600 shadow-md' : 'bg-slate-800 text-gray-400')"
          >
            {{ category.icon }} {{ category.name }}
          </button>
        </div>
      </div>

      <!-- 勋章列表 -->
      <div class="px-4 mt-4 space-y-3">
        <div
          v-for="badge in filteredBadges"
          :key="badge.id"
          @click="selectedBadge = badge; showDetailModal = true"
          class="p-4 rounded-2xl transition-all cursor-pointer"
          :class="badge.unlocked
            ? (store.isYounger ? 'bg-white shadow-md hover:shadow-lg' : 'bg-slate-800 hover:bg-slate-700 shadow-lg')
            : (store.isYounger ? 'bg-gray-100/50 border-2 border-dashed border-gray-300' : 'bg-slate-800/30 border-2 border-dashed border-slate-600')"
        >
          <div class="flex items-center gap-4">
            <!-- 勋章图标 -->
            <div
              class="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl transition-all"
              :class="badge.unlocked
                ? 'shadow-lg'
                : 'grayscale opacity-50'"
              :style="badge.unlocked ? { backgroundColor: badge.color + '20' } : {}"
            >
              {{ badge.icon }}
            </div>

            <!-- 勋章信息 -->
            <div class="flex-1 min-w-0">
              <div class="flex items-center gap-2 mb-1">
                <h3 class="font-bold text-base"
                    :class="badge.unlocked
                      ? (store.isYounger ? 'text-slate-800' : 'text-white')
                      : 'text-gray-400'">
                  {{ badge.name }}
                </h3>
                <span v-if="badge.unlocked"
                      class="text-xs px-2 py-0.5 rounded-full text-white"
                      :style="{ backgroundColor: badge.color }">
                  已获得
                </span>
                <span v-else class="text-xs px-2 py-0.5 rounded-full bg-gray-300 text-gray-600">
                  未解锁
                </span>
              </div>
              <p class="text-xs truncate"
                 :class="badge.unlocked
                   ? (store.isYounger ? 'text-gray-600' : 'text-gray-400')
                   : 'text-gray-400'">
                {{ badge.description }}
              </p>
              <p v-if="!badge.unlocked" class="text-xs mt-1 text-blue-500">
                🔓 {{ badge.unlockCondition }}
              </p>
            </div>

            <!-- 箭头 -->
            <div class="text-gray-400 text-xl">➜</div>
          </div>
        </div>
      </div>
    </div>

    <!-- 勋章详情弹窗 -->
    <div
      v-if="showDetailModal"
      class="fixed inset-0 z-50 flex items-end sm:items-center justify-center"
      @click="showDetailModal = false"
    >
      <!-- 背景遮罩 -->
      <div class="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>

      <!-- 弹窗内容 -->
      <div
        class="relative w-full sm:w-96 max-h-[80vh] overflow-y-auto bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl"
        :class="store.isYounger ? 'bg-white' : 'bg-slate-800'"
        @click.stop
      >
        <!-- 拖动条 -->
        <div class="w-12 h-1 bg-gray-300 rounded-full mx-auto mt-3"></div>

        <!-- 勋章图标 -->
        <div class="flex flex-col items-center py-6 px-6">
          <div
            class="w-24 h-24 rounded-3xl flex items-center justify-center text-5xl mb-4 shadow-xl"
            :class="selectedBadge.unlocked ? '' : 'grayscale opacity-50'"
            :style="selectedBadge.unlocked ? { backgroundColor: selectedBadge.color + '20' } : {}"
          >
            {{ selectedBadge.icon }}
          </div>

          <h3 class="text-xl font-bold mb-2"
              :class="store.isYounger ? 'text-slate-800' : 'text-white'">
            {{ selectedBadge.name }}
          </h3>

          <p class="text-center text-sm mb-4"
             :class="store.isYounger ? 'text-gray-600' : 'text-gray-400'">
            {{ selectedBadge.description }}
          </p>

          <!-- 状态标签 -->
          <div class="px-4 py-2 rounded-full text-sm font-bold mb-6"
               :class="selectedBadge.unlocked
                 ? 'text-white'
                 : 'bg-gray-200 text-gray-600'"
               :style="selectedBadge.unlocked ? { backgroundColor: selectedBadge.color } : {}">
            {{ selectedBadge.unlocked ? '✨ 已解锁' : '🔒 未解锁' }}
          </div>

          <!-- 解锁条件 -->
          <div class="w-full p-4 rounded-2xl mb-4"
               :class="store.isYounger ? 'bg-blue-50' : 'bg-blue-900/20'">
            <h4 class="font-bold text-sm mb-2 flex items-center gap-2"
                :class="store.isYounger ? 'text-blue-700' : 'text-blue-300'">
              <span>🎯</span> 解锁条件
            </h4>
            <p class="text-sm leading-relaxed"
               :class="store.isYounger ? 'text-blue-600' : 'text-blue-400'">
              {{ selectedBadge.unlockCondition }}
            </p>
          </div>

          <!-- 获得时间 -->
          <div v-if="selectedBadge.unlocked && selectedBadge.unlockedAt"
               class="w-full p-4 rounded-2xl mb-4"
               :class="store.isYounger ? 'bg-green-50' : 'bg-green-900/20'">
            <h4 class="font-bold text-sm mb-2 flex items-center gap-2"
                :class="store.isYounger ? 'text-green-700' : 'text-green-300'">
              <span>📅</span> 获得时间
            </h4>
            <p class="text-sm"
               :class="store.isYounger ? 'text-green-600' : 'text-green-400'">
              {{ selectedBadge.unlockedAt }}
            </p>
          </div>

          <!-- 提示 -->
          <div v-if="!selectedBadge.unlocked"
               class="w-full p-4 rounded-2xl"
               :class="store.isYounger ? 'bg-amber-50' : 'bg-amber-900/20'">
            <h4 class="font-bold text-sm mb-2 flex items-center gap-2"
                :class="store.isYounger ? 'text-amber-700' : 'text-amber-300'">
              <span>💡</span> 解锁提示
            </h4>
            <p class="text-sm leading-relaxed"
               :class="store.isYounger ? 'text-amber-600' : 'text-amber-400'">
              {{ selectedBadge.hint }}
            </p>
          </div>

          <!-- 关闭按钮 -->
          <button
            @click="showDetailModal = false"
            class="w-full py-3 mt-6 rounded-2xl font-bold transition-all"
            :class="store.isYounger
              ? 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              : 'bg-slate-700 text-gray-300 hover:bg-slate-600'"
          >
            关闭
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useAgeStore } from '../store'

const store = useAgeStore()

// 当前选择的分类
const selectedCategory = ref('all')

// 显示详情弹窗
const showDetailModal = ref(false)
const selectedBadge = ref(null)

// 分类列表
const categories = [
  { id: 'all', name: '全部', icon: '📋' },
  { id: 'learning', name: '学习', icon: '📚' },
  { id: 'challenge', name: '挑战', icon: '🎯' },
  { id: 'time', name: '时间', icon: '⏰' },
  { id: 'special', name: '特殊', icon: '⭐' }
]

// 所有勋章数据
const allBadges = ref([
  // 学习类
  {
    id: 1,
    name: '初学者',
    icon: '🌱',
    description: '开始你的思维训练之旅',
    category: 'learning',
    color: '#22c55e',
    unlocked: true,
    unlockedAt: '2024-01-15',
    unlockCondition: '完成首次登录',
    hint: '你已经完成了首次登录，继续保持学习热情！'
  },
  {
    id: 2,
    name: '连续学习7天',
    icon: '🔥',
    description: '连续7天完成训练任务',
    category: 'learning',
    color: '#f59e0b',
    unlocked: true,
    unlockedAt: '2024-01-22',
    unlockCondition: '连续7天完成训练任务',
    hint: '每天坚持学习，连续打卡7天即可解锁'
  },
  {
    id: 3,
    name: '知识探索者',
    icon: '🧠',
    description: '完成100道题目',
    category: 'learning',
    color: '#3b82f6',
    unlocked: true,
    unlockedAt: '2024-02-01',
    unlockCondition: '累计完成100道题目',
    hint: '多练习题目，累计完成100题即可获得'
  },
  {
    id: 4,
    name: '逻辑大师',
    icon: '🎭',
    description: '完成500道题目',
    category: 'learning',
    color: '#8b5cf6',
    unlocked: false,
    unlockCondition: '累计完成500道题目',
    hint: '继续努力，完成更多题目向逻辑大师迈进'
  },

  // 挑战类
  {
    id: 5,
    name: '初战告捷',
    icon: '🎯',
    description: '完成第一次挑战',
    category: 'challenge',
    color: '#ec4899',
    unlocked: true,
    unlockedAt: '2024-01-20',
    unlockCondition: '完成第一次挑战任务',
    hint: '选择一个挑战关卡并完成它'
  },
  {
    id: 6,
    name: '全对王',
    icon: '💯',
    description: '单次训练全部正确',
    category: 'challenge',
    color: '#ef4444',
    unlocked: false,
    unlockCondition: '在单次训练中达到100%正确率',
    hint: '认真审题，仔细思考，争取一次性全对'
  },
  {
    id: 7,
    name: '错题克星',
    icon: '📚',
    description: '复习并纠正50道错题',
    category: 'challenge',
    color: '#14b8a6',
    unlocked: false,
    unlockCondition: '在错题本中完成50道错题的复习',
    hint: '定期查看错题本，将错题转化为知识'
  },

  // 时间类
  {
    id: 8,
    name: '时间管理者',
    icon: '⏰',
    description: '累计学习时间达到10小时',
    category: 'time',
    color: '#6366f1',
    unlocked: true,
    unlockedAt: '2024-02-10',
    unlockCondition: '累计学习时长达到10小时',
    hint: '保持学习习惯，时间会见证你的成长'
  },
  {
    id: 9,
    name: '早起鸟',
    icon: '🌅',
    description: '在早晨6-8点学习',
    category: 'time',
    color: '#f97316',
    unlocked: false,
    unlockCondition: '在6:00-8:00时间段完成至少10次学习',
    hint: '养成早起学习的习惯，效率更高哦'
  },

  // 特殊类
  {
    id: 10,
    name: '完美主义',
    icon: '⭐',
    description: '连续3次训练满分',
    category: 'special',
    color: '#eab308',
    unlocked: false,
    unlockCondition: '连续3次训练获得满分',
    hint: '保持稳定的高质量输出，连续3次满分'
  },
  {
    id: 11,
    name: '坚持者',
    icon: '💪',
    description: '连续30天学习',
    category: 'special',
    color: '#0ea5e9',
    unlocked: false,
    unlockCondition: '连续30天完成学习任务',
    hint: '持之以恒是成功的关键，坚持30天'
  },
  {
    id: 12,
    name: '全能选手',
    icon: '🏆',
    description: '解锁所有基础勋章',
    category: 'special',
    color: '#dc2626',
    unlocked: false,
    unlockCondition: '解锁前8个基础勋章',
    hint: '先完成各项基础挑战，最终解锁全能荣誉'
  }
])

// 已解锁的勋章数量
const unlockedCount = computed(() => {
  return allBadges.value.filter(badge => badge.unlocked).length
})

// 根据分类过滤勋章
const filteredBadges = computed(() => {
  if (selectedCategory.value === 'all') {
    return allBadges.value
  }
  return allBadges.value.filter(badge => badge.category === selectedCategory.value)
})
</script>

<style>
.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
