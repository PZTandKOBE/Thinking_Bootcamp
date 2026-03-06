<template>
  <div class="min-h-full flex flex-col transition-colors duration-500 relative overflow-hidden"
       :class="store.isYounger ? 'bg-[#FFFAF0]' : 'bg-older-bg'">

    <!-- 背景装饰 -->
    <div v-if="store.isYounger" class="absolute -top-20 -right-20 w-60 h-60 bg-purple-300 rounded-full blur-3xl opacity-50 pointer-events-none -z-0"></div>
    <div v-else class="absolute top-20 left-0 w-full h-64 bg-purple-500/10 blur-3xl pointer-events-none -z-0"></div>

    <div class="flex-1 overflow-y-auto pb-24 z-10 pt-2">
      <!-- 题目信息卡片 -->
      <div class="mx-4 mt-2 p-6 rounded-3xl shadow-xl"
           :class="store.isYounger ? 'bg-gradient-to-br from-purple-400 to-purple-600' : 'bg-gradient-to-br from-purple-700 to-purple-900'">
        <div class="flex items-center gap-2 mb-2">
          <span class="text-2xl">{{ questionData.icon }}</span>
          <span class="text-sm font-bold text-white/80">{{ questionData.module }}</span>
        </div>
        <h2 class="text-white text-xl font-bold leading-relaxed mb-2">
          {{ questionData.question }}
        </h2>
        <div v-if="isWrongAnswer" class="mt-4 p-3 rounded-xl bg-red-500/20 border border-red-400/30">
          <p class="text-red-200 text-sm">
            ❌ 之前的错误答案：{{ questionData.wrongAnswer }}
          </p>
        </div>
      </div>

      <!-- 选项列表 -->
      <div class="px-4 mt-6 space-y-3">
        <div
          v-for="(option, index) in questionData.options"
          :key="index"
          @click="selectOption(index)"
          class="p-4 rounded-2xl cursor-pointer transition-all relative overflow-hidden"
          :class="getOptionClass(index)"
        >
          <div class="flex items-center gap-3">
            <div
              class="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
              :class="getOptionCircleClass(index)"
            >
              {{ String.fromCharCode(65 + index) }}
            </div>
            <span class="flex-1 text-sm font-medium"
                  :class="store.isYounger ? 'text-slate-700' : 'text-white'">
              {{ option }}
            </span>
            <div v-if="selectedIndex === index" class="text-xl">✓</div>
          </div>
        </div>
      </div>

      <!-- 答案解析（提交后显示） -->
      <div v-if="showAnswer" class="px-4 mt-6">
        <div
          class="p-5 rounded-2xl"
          :class="isCorrect
            ? (store.isYounger ? 'bg-green-50 border-2 border-green-300' : 'bg-green-900/20 border-2 border-green-600')
            : (store.isYounger ? 'bg-red-50 border-2 border-red-300' : 'bg-red-900/20 border-2 border-red-600')"
        >
          <div class="flex items-center gap-2 mb-3">
            <span class="text-2xl">{{ isCorrect ? '🎉' : '💡' }}</span>
            <h3 class="font-bold text-lg"
                :class="isCorrect
                  ? (store.isYounger ? 'text-green-700' : 'text-green-400')
                  : (store.isYounger ? 'text-red-700' : 'text-red-400')">
              {{ isCorrect ? '回答正确！' : '回答错误' }}
            </h3>
          </div>
          <div class="space-y-2">
            <div>
              <p class="text-xs font-bold mb-1"
                 :class="store.isYounger ? 'text-slate-600' : 'text-slate-400'">
                正确答案：
              </p>
              <p class="text-sm font-medium"
                 :class="store.isYounger ? 'text-slate-800' : 'text-white'">
                {{ questionData.correctAnswer }}
              </p>
            </div>
            <div>
              <p class="text-xs font-bold mb-1"
                 :class="store.isYounger ? 'text-slate-600' : 'text-slate-400'">
                解析：
              </p>
              <p class="text-sm leading-relaxed"
                 :class="store.isYounger ? 'text-slate-600' : 'text-slate-300'">
                {{ questionData.explanation }}
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- 操作按钮 -->
      <div class="px-4 mt-6 space-y-3">
        <button
          v-if="!showAnswer"
          @click="submitAnswer"
          :disabled="selectedIndex === null"
          class="w-full py-4 rounded-2xl font-bold text-white transition-all active:scale-95"
          :class="selectedIndex === null
            ? 'bg-gray-300 cursor-not-allowed'
            : 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600'"
        >
          提交答案
        </button>

        <button
          v-if="showAnswer"
          @click="nextQuestion"
          class="w-full py-4 rounded-2xl font-bold text-white transition-all active:scale-95 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600"
        >
          下一题
        </button>

        <button
          @click="goBack"
          class="w-full py-3 rounded-2xl font-bold transition-all active:scale-95"
          :class="store.isYounger
            ? 'bg-gray-100 text-slate-600 hover:bg-gray-200'
            : 'bg-slate-700 text-slate-300 hover:bg-slate-600'"
        >
          返回列表
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAgeStore } from '../store'

const router = useRouter()
const route = useRoute()
const store = useAgeStore()

// 题目数据
const questionData = ref({
  id: null,
  module: '',
  category: '',
  question: '',
  options: [],
  correctAnswer: '',
  wrongAnswer: '',
  explanation: '',
  icon: '',
  isWrongAnswer: false
})

// 是否是错题重做
const isWrongAnswer = ref(false)

// 用户选择
const selectedIndex = ref(null)
const showAnswer = ref(false)
const isCorrect = ref(false)

// 错题数据
const wrongQuestions = [
  {
    id: 1,
    module: '基础逻辑思维',
    category: 'logic',
    question: '请将以下物品按用途分类：苹果、书本、香蕉、铅笔',
    options: ['按颜色分类', '按用途分类：食物（苹果、香蕉）、文具（书本、铅笔）', '按大小分类', '按形状分类'],
    correctAnswer: '按用途分类：食物（苹果、香蕉）、文具（书本、铅笔）',
    wrongAnswer: '按颜色分类',
    explanation: '这道题考查分类能力。苹果和香蕉都是食物，可以食用；书本和铅笔都是文具，用于学习。所以应该按用途分类。',
    icon: '🔴'
  },
  {
    id: 2,
    module: '初级推理',
    category: 'reasoning',
    question: '如果A比B大，B比C大，那么A和C哪个大？',
    options: ['A大', 'B大', 'C大', '一样大'],
    correctAnswer: 'A大',
    wrongAnswer: 'C大',
    explanation: '这是一个传递性的推理问题。A > B，B > C，所以 A > C。A最大，C最小。',
    icon: '🔵'
  },
  {
    id: 3,
    module: '语言理解',
    category: 'classification',
    question: '"小明很高兴"中的"高兴"是什么意思？',
    options: ['很忙', '心情愉悦、快乐', '很高', '速度很快'],
    correctAnswer: '心情愉悦、快乐',
    wrongAnswer: '很忙',
    explanation: '"高兴"是用来描述心情的词语，表示心情愉悦、快乐的状态。',
    icon: '🟢'
  },
  {
    id: 4,
    module: '基础逻辑思维',
    category: 'logic',
    question: '找出规律：1, 3, 5, 7, ?',
    options: ['8', '9', '10', '11'],
    correctAnswer: '9（每次加2）',
    wrongAnswer: '10',
    explanation: '观察数列规律：1 → 3（+2），3 → 5（+2），5 → 7（+2）。所以下一个数应该是 7 + 2 = 9。',
    icon: '🔴'
  },
  {
    id: 5,
    module: '初级推理',
    category: 'reasoning',
    question: '小红有5个苹果，吃掉2个，还剩几个？',
    options: ['2个', '3个', '4个', '5个'],
    correctAnswer: '3个',
    wrongAnswer: '4个',
    explanation: '这是一道减法题。小红原有5个苹果，吃掉2个，用减法计算：5 - 2 = 3个。',
    icon: '🔵'
  },
  {
    id: 6,
    module: '语言理解',
    category: 'classification',
    question: '下面哪个是哺乳动物？',
    options: ['金鱼', '小鸟', '小狗', '蛇'],
    correctAnswer: '小狗',
    wrongAnswer: '金鱼',
    explanation: '哺乳动物的特征是胎生、哺乳。金鱼是鱼类，小鸟是鸟类，蛇是爬行动物，只有小狗是哺乳动物。',
    icon: '🟢'
  },
  {
    id: 7,
    module: '基础逻辑思维',
    category: 'logic',
    question: '从大到小排列：5, 2, 8, 1',
    options: ['5, 2, 8, 1', '8, 5, 2, 1', '1, 2, 5, 8', '2, 5, 8, 1'],
    correctAnswer: '8, 5, 2, 1',
    wrongAnswer: '5, 2, 8, 1',
    explanation: '从大到小排序，最大的数排前面。8是最大的，其次是5，然后是2，最小的是1。',
    icon: '🔴'
  }
]

// 收藏数据
const favoriteQuestions = [
  {
    id: 101,
    module: '基础逻辑思维',
    category: 'logic',
    question: '找出规律并填空：2, 4, 8, 16, ?',
    options: ['18', '24', '32', '64'],
    correctAnswer: '32（每次翻倍）',
    explanation: '观察数列规律：2 → 4（×2），4 → 8（×2），8 → 16（×2）。所以下一个数应该是 16 × 2 = 32。',
    icon: '🔴'
  },
  {
    id: 102,
    module: '初级推理',
    category: 'reasoning',
    question: '小明比小红高，小红比小刚高，谁最高？',
    options: ['小明', '小红', '小刚', '一样高'],
    correctAnswer: '小明',
    explanation: '这是传递性推理。小明 > 小红，小红 > 小刚，所以 小明 > 小红 > 小刚。小明最高。',
    icon: '🔵'
  },
  {
    id: 103,
    module: '语言理解',
    category: 'classification',
    question: '"阳光明媚"描述的是什么？',
    options: ['天气', '心情', '颜色', '时间'],
    correctAnswer: '天气',
    explanation: '"阳光明媚"是用来形容天气的成语，表示天气晴朗，阳光充足。',
    icon: '🟢'
  },
  {
    id: 104,
    module: '基础逻辑思维',
    category: 'logic',
    question: '从快到慢排序：飞机、汽车、自行车、步行',
    options: ['飞机 > 汽车 > 自行车 > 步行', '步行 > 自行车 > 汽车 > 飞机', '汽车 > 飞机 > 自行车 > 步行', '飞机 > 步行 > 自行车 > 汽车'],
    correctAnswer: '飞机 > 汽车 > 自行车 > 步行',
    explanation: '从快到慢排序：飞机最快（约900km/h），汽车较快（约60-120km/h），自行车较慢（约15-25km/h），步行最慢（约5km/h）。',
    icon: '🔴'
  },
  {
    id: 105,
    module: '初级推理',
    category: 'reasoning',
    question: '左边有3个苹果，右边有5个苹果，一共有几个？',
    options: ['6个', '7个', '8个', '9个'],
    correctAnswer: '8个',
    explanation: '这是一道加法题。左边3个 + 右边5个 = 3 + 5 = 8个。',
    icon: '🔵'
  },
  {
    id: 106,
    module: '语言理解',
    category: 'classification',
    question: '下面哪个是交通工具？',
    options: ['桌子', '汽车', '苹果', '书本'],
    correctAnswer: '汽车',
    explanation: '交通工具是用来运输人或物品的工具。桌子是家具，苹果是食物，书本是学习用品，只有汽车是交通工具。',
    icon: '🟢'
  }
]

// 页面加载时获取题目
onMounted(() => {
  const type = route.query.type // 'wrong' 或 'favorite'
  const id = parseInt(route.query.id)

  if (type === 'wrong') {
    isWrongAnswer.value = true
    const question = wrongQuestions.find(q => q.id === id)
    if (question) {
      questionData.value = {
        ...question,
        isWrongAnswer: true
      }
    }
  } else if (type === 'favorite') {
    const question = favoriteQuestions.find(q => q.id === id)
    if (question) {
      questionData.value = {
        ...question,
        isWrongAnswer: false
      }
    }
  }
})

// 选择选项
const selectOption = (index) => {
  if (showAnswer.value) return
  selectedIndex.value = index
}

// 获取选项样式
const getOptionClass = (index) => {
  if (!showAnswer.value) {
    return selectedIndex.value === index
      ? (store.isYounger ? 'bg-purple-100 border-2 border-purple-400' : 'bg-purple-900/30 border-2 border-purple-500')
      : (store.isYounger ? 'bg-white shadow-md' : 'bg-slate-800 shadow-lg')
  } else {
    if (index === selectedIndex.value && !isCorrect.value) {
      return store.isYounger ? 'bg-red-100 border-2 border-red-400' : 'bg-red-900/30 border-2 border-red-500'
    }
    // 高亮正确答案
    const correctIndex = questionData.value.options.indexOf(questionData.value.options.find(opt => opt.includes(questionData.value.correctAnswer.split('（')[0])))
    if (index === correctIndex) {
      return store.isYounger ? 'bg-green-100 border-2 border-green-400' : 'bg-green-900/30 border-2 border-green-500'
    }
    return store.isYounger ? 'bg-white shadow-md' : 'bg-slate-800 shadow-lg'
  }
}

const getOptionCircleClass = (index) => {
  if (!showAnswer.value) {
    return selectedIndex.value === index
      ? 'bg-purple-500 text-white'
      : (store.isYounger ? 'bg-gray-200 text-gray-600' : 'bg-slate-600 text-gray-300')
  } else {
    if (index === selectedIndex.value && !isCorrect.value) {
      return 'bg-red-500 text-white'
    }
    const correctIndex = questionData.value.options.indexOf(questionData.value.options.find(opt => opt.includes(questionData.value.correctAnswer.split('（')[0])))
    if (index === correctIndex) {
      return 'bg-green-500 text-white'
    }
    return store.isYounger ? 'bg-gray-200 text-gray-600' : 'bg-slate-600 text-gray-300'
  }
}

// 提交答案
const submitAnswer = () => {
  if (selectedIndex.value === null) return

  const selectedOption = questionData.value.options[selectedIndex.value]
  isCorrect.value = selectedOption.includes(questionData.value.correctAnswer.split('（')[0])
  showAnswer.value = true
}

// 下一题
const nextQuestion = () => {
  // 这里可以实现跳转到下一题的逻辑
  // 暂时返回列表
  goBack()
}

// 返回
const goBack = () => {
  router.back()
}
</script>
