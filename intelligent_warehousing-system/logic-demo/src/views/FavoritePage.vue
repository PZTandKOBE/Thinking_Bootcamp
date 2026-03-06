<template>
  <div class="min-h-full flex flex-col transition-colors duration-500 relative overflow-hidden"
       :class="store.isYounger ? 'bg-[#FFFAF0]' : 'bg-older-bg'">

    <!-- 背景装饰 -->
    <div v-if="store.isYounger" class="absolute -top-20 -right-20 w-60 h-60 bg-yellow-300 rounded-full blur-3xl opacity-50 pointer-events-none -z-0"></div>
    <div v-else class="absolute top-20 left-0 w-full h-64 bg-yellow-500/10 blur-3xl pointer-events-none -z-0"></div>

    <!-- 顶部标题 -->
    <div class="pt-4 px-6 z-10 mb-4">
      <h2 class="text-3xl font-black tracking-wider" :class="store.isYounger ? 'text-slate-800' : 'text-white'">
        我的收藏 ⭐
      </h2>
      <p class="text-sm" :class="store.isYounger ? 'text-slate-500' : 'text-slate-400'">
        {{ store.isYounger ? '收藏的题目和课程' : '查看收藏的学习内容' }}
      </p>
    </div>

    <!-- 筛选标签 -->
    <div class="px-6 py-4 z-10">
      <div class="flex gap-2 overflow-x-auto no-scrollbar">
        <button @click="selectedFilter = 'all'"
                class="px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all"
                :class="selectedFilter === 'all' ? (store.isYounger ? 'bg-yellow-500 text-white' : 'bg-amber-600 text-white') : (store.isYounger ? 'bg-white text-slate-600' : 'bg-slate-800 text-slate-400')">
          全部 ({{ favorites.length }})
        </button>
        <button @click="selectedFilter = 'logic'"
                class="px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all"
                :class="selectedFilter === 'logic' ? (store.isYounger ? 'bg-[#FF6B6B] text-white' : 'bg-red-600 text-white') : (store.isYounger ? 'bg-white text-slate-600' : 'bg-slate-800 text-slate-400')">
          逻辑 ({{ favorites.filter(f => f.category === 'logic').length }})
        </button>
        <button @click="selectedFilter = 'reasoning'"
                class="px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all"
                :class="selectedFilter === 'reasoning' ? (store.isYounger ? 'bg-[#4D96FF] text-white' : 'bg-blue-600 text-white') : (store.isYounger ? 'bg-white text-slate-600' : 'bg-slate-800 text-slate-400')">
          推理 ({{ favorites.filter(f => f.category === 'reasoning').length }})
        </button>
        <button @click="selectedFilter = 'classification'"
                class="px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all"
                :class="selectedFilter === 'classification' ? (store.isYounger ? 'bg-[#6BCB77] text-white' : 'bg-green-600 text-white') : (store.isYounger ? 'bg-white text-slate-600' : 'bg-slate-800 text-slate-400')">
          分类 ({{ favorites.filter(f => f.category === 'classification').length }})
        </button>
      </div>
    </div>

    <!-- 收藏列表 -->
    <div class="flex-1 overflow-y-auto px-6 pb-24 z-10 space-y-4">
      <!-- 收藏卡片 -->
      <div v-for="(item, index) in filteredFavorites" :key="index"
           @click="handleQuestionClick(item)"
           class="p-5 rounded-3xl border-b-8 active:border-b-0 active:translate-y-2 transition-all cursor-pointer relative overflow-hidden"
           :class="getCardClass(item.category)">
        <div class="relative z-10">
          <div class="flex items-center justify-between mb-3">
            <div class="flex items-center gap-2">
              <span class="text-xl">⭐</span>
              <span class="text-xs px-3 py-1 rounded-full font-bold"
                    :class="getTagClass(item.category)">
                {{ item.module }}
              </span>
            </div>
            <span class="text-xs" :class="store.isYounger ? 'text-slate-500' : 'text-slate-400'">
              {{ item.date }}
            </span>
          </div>
          <h3 class="font-bold mb-2" :class="store.isYounger ? 'text-slate-800' : 'text-white'">
            {{ item.question }}
          </h3>
          <div class="flex items-center gap-2 mt-3">
            <button
              @click.stop="toggleFavorite(item)"
              class="text-lg transition-transform active:scale-125"
            >
              {{ item.isFavorited ? '⭐' : '☆' }}
            </button>
            <span class="text-xs" :class="store.isYounger ? 'text-slate-500' : 'text-slate-400'">
              点击查看详情
            </span>
          </div>
        </div>
      </div>

      <!-- 空状态 -->
      <div v-if="filteredFavorites.length === 0" class="text-center py-16">
        <div class="text-6xl mb-4">📭</div>
        <p class="text-lg font-bold mb-2" :class="store.isYounger ? 'text-slate-600' : 'text-slate-400'">
          暂无收藏
        </p>
        <p class="text-sm" :class="store.isYounger ? 'text-slate-400' : 'text-slate-500'">
          去练习题目，收藏喜欢的题目吧！
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAgeStore } from '../store'

const router = useRouter()
const store = useAgeStore()
const selectedFilter = ref('all')

// 收藏数据
const favorites = ref([
  {
    id: 101,
    module: '基础逻辑思维',
    category: 'logic',
    question: '找出规律并填空：2, 4, 8, 16, ?',
    options: ['18', '24', '32', '64'],
    correctAnswer: '32（每次翻倍）',
    date: '2024-02-15',
    isFavorited: true
  },
  {
    id: 102,
    module: '初级推理',
    category: 'reasoning',
    question: '小明比小红高，小红比小刚高，谁最高？',
    options: ['小明', '小红', '小刚', '一样高'],
    correctAnswer: '小明',
    date: '2024-02-14',
    isFavorited: true
  },
  {
    id: 103,
    module: '语言理解',
    category: 'classification',
    question: '"阳光明媚"描述的是什么？',
    options: ['天气', '心情', '颜色', '时间'],
    correctAnswer: '天气',
    date: '2024-02-13',
    isFavorited: true
  },
  {
    id: 104,
    module: '基础逻辑思维',
    category: 'logic',
    question: '从快到慢排序：飞机、汽车、自行车、步行',
    options: ['飞机 > 汽车 > 自行车 > 步行', '步行 > 自行车 > 汽车 > 飞机', '汽车 > 飞机 > 自行车 > 步行', '飞机 > 步行 > 自行车 > 汽车'],
    correctAnswer: '飞机 > 汽车 > 自行车 > 步行',
    date: '2024-02-12',
    isFavorited: true
  },
  {
    id: 105,
    module: '初级推理',
    category: 'reasoning',
    question: '左边有3个苹果，右边有5个苹果，一共有几个？',
    options: ['6个', '7个', '8个', '9个'],
    correctAnswer: '8个',
    date: '2024-02-11',
    isFavorited: true
  },
  {
    id: 106,
    module: '语言理解',
    category: 'classification',
    question: '下面哪个是交通工具？',
    options: ['桌子', '汽车', '苹果', '书本'],
    correctAnswer: '汽车',
    date: '2024-02-10',
    isFavorited: true
  }
])

// 根据筛选条件过滤收藏
const filteredFavorites = computed(() => {
  if (selectedFilter.value === 'all') {
    return favorites.value
  }
  return favorites.value.filter(item => item.category === selectedFilter.value)
})

// 点击题目进入详情
const handleQuestionClick = (question) => {
  router.push({
    path: '/question-detail',
    query: {
      type: 'favorite',
      id: question.id
    }
  })
}

// 切换收藏状态
const toggleFavorite = (item) => {
  item.isFavorited = !item.isFavorited
  // 这里可以添加保存到 localStorage 的逻辑
}

const getCardClass = (category) => {
  if (category === 'logic') {
    return store.isYounger ? 'bg-[#FF6B6B] border-[#DE5050]' : 'bg-red-600 border-red-800'
  } else if (category === 'reasoning') {
    return store.isYounger ? 'bg-[#4D96FF] border-[#3A7BD5]' : 'bg-blue-600 border-blue-800'
  } else {
    return store.isYounger ? 'bg-[#6BCB77] border-[#57A661]' : 'bg-green-600 border-green-800'
  }
}

const getTagClass = (category) => {
  if (category === 'logic') {
    return store.isYounger ? 'bg-white/40 text-red-700' : 'bg-black/30 text-white'
  } else if (category === 'reasoning') {
    return store.isYounger ? 'bg-white/40 text-blue-700' : 'bg-black/30 text-white'
  } else {
    return store.isYounger ? 'bg-white/40 text-green-700' : 'bg-black/30 text-white'
  }
}
</script>

<style>
.no-scrollbar::-webkit-scrollbar { display: none; }
.no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
</style>
