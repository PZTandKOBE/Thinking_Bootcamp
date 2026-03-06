<template>
  <div class="min-h-full flex flex-col transition-colors duration-500 relative overflow-hidden"
       :class="store.isYounger ? 'bg-[#FFFAF0]' : 'bg-older-bg'">

    <!-- 背景装饰 -->
    <div v-if="store.isYounger" class="absolute -top-20 -right-20 w-60 h-60 bg-red-300 rounded-full blur-3xl opacity-50 pointer-events-none -z-0"></div>
    <div v-else class="absolute top-20 left-0 w-full h-64 bg-red-500/10 blur-3xl pointer-events-none -z-0"></div>

    <!-- 顶部标题 -->
    <div class="pt-4 px-6 z-10 mb-4">
      <h2 class="text-3xl font-black tracking-wider" :class="store.isYounger ? 'text-slate-800' : 'text-white'">
        错题本 📚
      </h2>
      <p class="text-sm" :class="store.isYounger ? 'text-slate-500' : 'text-slate-400'">
        {{ store.isYounger ? '复习错题，更快进步！' : '巩固薄弱知识点' }}
      </p>
    </div>

    <!-- 筛选标签 -->
    <div class="px-6 py-4 z-10">
      <div class="flex gap-2 overflow-x-auto no-scrollbar">
        <button @click="selectedFilter = 'all'"
                class="px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all"
                :class="selectedFilter === 'all' ? (store.isYounger ? 'bg-blue-500 text-white' : 'bg-blue-600 text-white') : (store.isYounger ? 'bg-white text-slate-600' : 'bg-slate-800 text-slate-400')">
          全部 (12)
        </button>
        <button @click="selectedFilter = 'classification'"
                class="px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all"
                :class="selectedFilter === 'classification' ? (store.isYounger ? 'bg-[#FF6B6B] text-white' : 'bg-red-600 text-white') : (store.isYounger ? 'bg-white text-slate-600' : 'bg-slate-800 text-slate-400')">
          分类 (5)
        </button>
        <button @click="selectedFilter = 'reasoning'"
                class="px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all"
                :class="selectedFilter === 'reasoning' ? (store.isYounger ? 'bg-[#4D96FF] text-white' : 'bg-blue-600 text-white') : (store.isYounger ? 'bg-white text-slate-600' : 'bg-slate-800 text-slate-400')">
          推理 (4)
        </button>
        <button @click="selectedFilter = 'logic'"
                class="px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all"
                :class="selectedFilter === 'logic' ? (store.isYounger ? 'bg-[#6BCB77] text-white' : 'bg-green-600 text-white') : (store.isYounger ? 'bg-white text-slate-600' : 'bg-slate-800 text-slate-400')">
          逻辑 (3)
        </button>
      </div>
    </div>

    <!-- 错题列表 -->
    <div class="flex-1 overflow-y-auto px-6 pb-24 z-10 space-y-4">
      <!-- 错题卡片 -->
      <div v-for="(item, index) in filteredWrongAnswers" :key="index"
           @click="handleQuestionClick(item)"
           class="p-5 rounded-3xl border-b-8 active:border-b-0 active:translate-y-2 transition-all cursor-pointer relative overflow-hidden"
           :class="getCardClass(item.module)">
        <div class="relative z-10">
          <div class="flex items-center justify-between mb-3">
            <span class="text-xs px-3 py-1 rounded-full font-bold"
                  :class="getTagClass(item.module)">
              {{ item.module }}
            </span>
            <span class="text-xs" :class="store.isYounger ? 'text-slate-500' : 'text-slate-400'">
              {{ item.date }}
            </span>
          </div>
          <h3 class="font-bold mb-2" :class="store.isYounger ? 'text-slate-800' : 'text-white'">
            {{ item.question }}
          </h3>
          <p class="text-xs mb-3" :class="store.isYounger ? 'text-slate-600' : 'text-slate-300'">
            你的答案：{{ item.wrongAnswer }}
          </p>
          <div class="flex items-center gap-2">
            <div class="flex-1 h-2 rounded-full overflow-hidden"
                 :class="store.isYounger ? 'bg-black/10' : 'bg-white/10'">
              <div class="h-full transition-all"
                   :class="getProgressClass(item.module)"
                   :style="{ width: item.progress + '%' }"></div>
            </div>
            <span class="text-xs font-bold" :class="store.isYounger ? 'text-slate-600' : 'text-slate-300'">
              {{ item.progress }}%
            </span>
          </div>
        </div>
      </div>

      <!-- 空状态 -->
      <div v-if="false" class="text-center py-16">
        <div class="text-6xl mb-4">✅</div>
        <p class="text-lg font-bold mb-2" :class="store.isYounger ? 'text-slate-600' : 'text-slate-400'">
          太棒了！
        </p>
        <p class="text-sm" :class="store.isYounger ? 'text-slate-400' : 'text-slate-500'">
          你目前没有错题记录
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

// 错题数据
const wrongAnswers = ref([
  {
    id: 1,
    module: '基础逻辑思维',
    category: 'logic',
    question: '请将以下物品按用途分类：苹果、书本、香蕉、铅笔',
    wrongAnswer: '按颜色分类',
    correctAnswer: '按用途分类：食物（苹果、香蕉）、文具（书本、铅笔）',
    options: ['按颜色分类', '按用途分类：食物（苹果、香蕉）、文具（书本、铅笔）', '按大小分类', '按形状分类'],
    date: '2024-02-20',
    progress: 60
  },
  {
    id: 2,
    module: '初级推理',
    category: 'reasoning',
    question: '如果A比B大，B比C大，那么A和C哪个大？',
    wrongAnswer: 'C大',
    correctAnswer: 'A大',
    options: ['A大', 'B大', 'C大', '一样大'],
    date: '2024-02-19',
    progress: 40
  },
  {
    id: 3,
    module: '语言理解',
    category: 'classification',
    question: '"小明很高兴"中的"高兴"是什么意思？',
    wrongAnswer: '很忙',
    correctAnswer: '心情愉悦、快乐',
    options: ['很忙', '心情愉悦、快乐', '很高', '速度很快'],
    date: '2024-02-18',
    progress: 80
  },
  {
    id: 4,
    module: '基础逻辑思维',
    category: 'logic',
    question: '找出规律：1, 3, 5, 7, ?',
    wrongAnswer: '10',
    correctAnswer: '9（每次加2）',
    options: ['8', '9', '10', '11'],
    date: '2024-02-17',
    progress: 20
  },
  {
    id: 5,
    module: '初级推理',
    category: 'reasoning',
    question: '小红有5个苹果，吃掉2个，还剩几个？',
    wrongAnswer: '4个',
    correctAnswer: '3个',
    options: ['2个', '3个', '4个', '5个'],
    date: '2024-02-16',
    progress: 100
  },
  {
    id: 6,
    module: '语言理解',
    category: 'classification',
    question: '下面哪个是哺乳动物？',
    wrongAnswer: '金鱼',
    correctAnswer: '小狗',
    options: ['金鱼', '小鸟', '小狗', '蛇'],
    date: '2024-02-15',
    progress: 50
  },
  {
    id: 7,
    module: '基础逻辑思维',
    category: 'logic',
    question: '从大到小排列：5, 2, 8, 1',
    wrongAnswer: '5, 2, 8, 1',
    correctAnswer: '8, 5, 2, 1',
    options: ['5, 2, 8, 1', '8, 5, 2, 1', '1, 2, 5, 8', '2, 5, 8, 1'],
    date: '2024-02-14',
    progress: 30
  }
])

// 根据筛选条件过滤错题
const filteredWrongAnswers = computed(() => {
  if (selectedFilter.value === 'all') {
    return wrongAnswers.value
  }
  return wrongAnswers.value.filter(item => item.category === selectedFilter.value)
})

// 点击错题进入重做界面
const handleQuestionClick = (question) => {
  router.push({
    path: '/question-detail',
    query: {
      type: 'wrong',
      id: question.id
    }
  })
}

const getCardClass = (module) => {
  if (module === '基础逻辑思维') {
    return store.isYounger ? 'bg-[#FF6B6B] border-[#DE5050]' : 'bg-red-600 border-red-800'
  } else if (module === '初级推理') {
    return store.isYounger ? 'bg-[#4D96FF] border-[#3A7BD5]' : 'bg-blue-600 border-blue-800'
  } else {
    return store.isYounger ? 'bg-[#6BCB77] border-[#57A661]' : 'bg-green-600 border-green-800'
  }
}

const getTagClass = (module) => {
  if (module === '基础逻辑思维') {
    return store.isYounger ? 'bg-white/40 text-red-700' : 'bg-black/30 text-white'
  } else if (module === '初级推理') {
    return store.isYounger ? 'bg-white/40 text-blue-700' : 'bg-black/30 text-white'
  } else {
    return store.isYounger ? 'bg-white/40 text-green-700' : 'bg-black/30 text-white'
  }
}

const getProgressClass = (module) => {
  if (module === '基础逻辑思维') {
    return 'bg-red-500'
  } else if (module === '初级推理') {
    return 'bg-blue-500'
  } else {
    return 'bg-green-500'
  }
}
</script>

<style>
.no-scrollbar::-webkit-scrollbar { display: none; }
.no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
</style>
