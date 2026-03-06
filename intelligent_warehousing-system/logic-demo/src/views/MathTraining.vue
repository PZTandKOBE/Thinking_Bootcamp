<template>
  <div class="h-full flex flex-col transition-colors duration-500 relative overflow-hidden"
       :class="isYounger ? 'bg-[#FFFAF0]' : 'bg-slate-900'">
    
    <div v-if="isYounger" class="absolute -top-20 -right-20 w-60 h-60 bg-yellow-300 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
    <div v-else class="absolute top-20 left-0 w-full h-64 bg-blue-500/10 blur-3xl pointer-events-none"></div>

    <div class="pt-4 px-6 z-10">
      <h2 class="text-3xl font-black tracking-wider mb-2" :class="isYounger ? 'text-slate-800' : 'text-white'">
        数理与空间思维启蒙
      </h2>
      <p class="text-sm mb-4" :class="isYounger ? 'text-slate-500' : 'text-slate-400'">
        题目 {{ currentQuestionIndex + 1 }} / {{ questions.length }}
      </p>
      <div class="w-full h-2 rounded-full overflow-hidden" :class="isYounger ? 'bg-slate-200' : 'bg-slate-700'">
        <div class="h-full transition-all duration-300" :class="isYounger ? 'bg-yellow-400' : 'bg-yellow-500'"
             :style="{ width: ((currentQuestionIndex + 1) / questions.length * 100) + '%' }"></div>
      </div>
    </div>

    <div class="flex-1 overflow-y-auto px-6 py-6 z-10">
      <div class="p-6 rounded-3xl shadow-lg" :class="isYounger ? 'bg-white' : 'bg-slate-800'">
        <h3 class="text-xl font-bold mb-6" :class="isYounger ? 'text-slate-800' : 'text-white'">
          {{ currentQuestion.question }}
        </h3>

        <div v-if="currentQuestion.type === 'single'" class="space-y-3">
          <button v-for="(option, index) in currentQuestion.options" :key="index"
                  @click="selectOption(index)"
                  class="w-full p-4 rounded-xl text-left font-bold transition-all active:scale-95"
                  :class="getOptionClass(index)">
            {{ option }}
          </button>
        </div>

        <div v-else-if="currentQuestion.type === 'input'" class="space-y-3">
          <input type="text" v-model="userAnswer" placeholder="请输入答案"
                 class="w-full px-4 py-4 rounded-xl border-2 focus:outline-none text-lg font-bold"
                 :class="isYounger ? 'bg-slate-50 border-slate-200 focus:border-yellow-400' : 'bg-slate-700 border-slate-600 focus:border-yellow-500 text-white'">
        </div>

        <div v-else-if="currentQuestion.type === 'true-false'" class="flex gap-4">
          <button @click="selectOption(true)" class="flex-1 p-6 rounded-xl text-3xl font-black transition-all active:scale-95"
                  :class="getOptionClass(true)">✓ 对</button>
          <button @click="selectOption(false)" class="flex-1 p-6 rounded-xl text-3xl font-black transition-all active:scale-95"
                  :class="getOptionClass(false)">✗ 错</button>
        </div>

        <div v-else-if="currentQuestion.type === 'drag-match'" class="space-y-3">
          <p class="text-sm mb-3" :class="isYounger ? 'text-slate-500' : 'text-slate-400'">点击正确的选项</p>
          <div class="grid grid-cols-2 gap-4">
            <div v-for="(item, index) in currentQuestion.dragItems" :key="index"
                 class="p-4 rounded-xl text-center font-bold cursor-pointer transition-all active:scale-95"
                 :class="getDragClass(index)" @click="dragItem(index)">
              {{ item }}
            </div>
          </div>
        </div>

        <div v-else-if="currentQuestion.type === 'multi-select'" class="space-y-3">
          <p class="text-sm mb-3" :class="isYounger ? 'text-slate-500' : 'text-slate-400'">选择所有正确的答案</p>
          <button v-for="(option, index) in currentQuestion.options" :key="index"
                  @click="toggleMultiSelect(index)"
                  class="w-full p-4 rounded-xl text-left font-bold transition-all active:scale-95"
                  :class="getMultiSelectClass(index)">
            {{ option }}
          </button>
        </div>
      </div>
    </div>

    <div class="px-6 pb-8 z-10">
      <button @click="checkAnswer" class="w-full py-4 rounded-2xl text-white font-black text-xl transition-all active:scale-95"
              :class="answered ? (isYounger ? 'bg-green-500' : 'bg-green-600') : (isYounger ? 'bg-yellow-400' : 'bg-yellow-500')">
        {{ answered ? '下一题' : '提交答案' }}
      </button>
    </div>

    <div v-if="showFeedback" class="absolute inset-0 z-50 flex items-center justify-center p-6"
         :class="showCorrect ? 'bg-green-500/90' : 'bg-red-500/90'">
      <div class="text-center">
        <div class="text-8xl mb-4">{{ showCorrect ? '🎉' : '😅' }}</div>
        <h3 class="text-3xl font-black text-white mb-2">{{ showCorrect ? '太棒了！' : '再想想' }}</h3>
        <p class="text-lg text-white/80 mb-4">{{ showCorrect ? '答对了！' : '正确答案是：' + currentQuestion.correctAnswer }}</p>
        <button @click="closeFeedback" class="px-8 py-3 rounded-xl bg-white text-gray-800 font-black text-lg">继续</button>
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

const currentQuestionIndex = ref(0)
const score = ref(0)
const userAnswer = ref('')
const answered = ref(false)
const selectedOption = ref(null)
const showFeedback = ref(false)
const showCorrect = ref(false)
const multiSelectedOptions = ref([])

const isYounger = computed(() => store.isYounger)

const questions = ref([
  { category: '数感认知', type: 'single', question: '5 ○ 9，应该填什么符号？', options: ['＞', '＜', '＝'], correctAnswer: '＜', answerIndex: 1 },
  { category: '数感认知', type: 'input', question: '12、14、□、18，方框里应该填什么数？', correctAnswer: '16' },
  { category: '数感认知', type: 'single', question: '15 的相邻数是？', options: ['13 和 14', '14 和 16', '16 和 17'], correctAnswer: '14 和 16', answerIndex: 1 },
  { category: '数感认知', type: 'single', question: '左边4个苹果，右边6个苹果，谁多？', options: ['左边多', '右边多', '一样多'], correctAnswer: '右边多', answerIndex: 1 },
  { category: '符号认知', type: 'single', question: '6 ○ 6，应该填什么符号？', options: ['＋', '−', '＝'], correctAnswer: '＝', answerIndex: 2 },
  { category: '符号认知', type: 'true-false', question: '符号"−"的意思是变少，对吗？', correctAnswer: true },
  { category: '简单计算', type: 'single', question: '8 + 5 = ？', options: ['12', '13', '14'], correctAnswer: '13', answerIndex: 1 },
  { category: '简单计算', type: 'true-false', question: '7 + 5 = 13，这个算式对吗？', correctAnswer: false },
  { category: '图形认知', type: 'drag-match', question: '把图形分类，点击圆形', dragItems: ['🔴', '🔺', '🟢', '🔵'], correctAnswer: ['🔴', '🟢', '🔵'] },
  { category: '图形认知', type: 'multi-select', question: '选出所有圆形', options: ['🔴', '🔺', '🟢', '🔵'], correctAnswer: [0, 2, 3], answerIndices: [0, 2, 3] },
  { category: '图形认知', type: 'single', question: '找出图形规律：□ ○ □ ○ □ ？', options: ['□', '○', '△'], correctAnswer: '○', answerIndex: 1 },
  { category: '空间想象', type: 'true-false', question: '小兔在小狗的左边，对吗？', correctAnswer: true },
  { category: '空间想象', type: 'single', question: '从上面看正方体，看到的是什么形状？', options: ['圆形', '正方形', '三角形'], correctAnswer: '正方形', answerIndex: 1 },
  { category: '数字规律', type: 'input', question: '找出规律：2、4、6、□', correctAnswer: '8' },
  { category: '数字规律', type: 'single', question: '如果 ○=2，△=3，那么 ○+△=？', options: ['4', '5', '6'], correctAnswer: '5', answerIndex: 1 },
  { category: '生活数学', type: 'input', question: '1支笔3元，买4支笔需要多少元？', correctAnswer: '12' },
  { category: '生活数学', type: 'single', question: '看钟表，现在是几点？', options: ['12:00', '1:00', '2:00'], correctAnswer: '1:00', answerIndex: 1 },
  { category: '生活数学', type: 'input', question: '10个糖平均分给5个人，每人分几个？', correctAnswer: '2' }
])

const currentQuestion = computed(() => questions.value[currentQuestionIndex.value])

const selectOption = (index) => {
  if (answered.value) return
  selectedOption.value = index
}

const dragItem = (index) => {
  if (answered.value) return
}

const toggleMultiSelect = (index) => {
  if (answered.value) return
  const pos = multiSelectedOptions.value.indexOf(index)
  if (pos > -1) multiSelectedOptions.value.splice(pos, 1)
  else multiSelectedOptions.value.push(index)
}

const checkAnswer = () => {
  if (answered.value) {
    if (currentQuestionIndex.value < questions.value.length - 1) {
      currentQuestionIndex.value++
      resetQuestion()
    } else {
      alert('恭喜你完成所有题目！得分：' + score.value + '⭐')
      router.back()
    }
    return
  }

  let isCorrect = false
  const q = currentQuestion.value

  if (q.type === 'single') {
    isCorrect = selectedOption.value === q.answerIndex
  } else if (q.type === 'input') {
    isCorrect = userAnswer.value === q.correctAnswer
  } else if (q.type === 'true-false') {
    isCorrect = selectedOption.value === q.correctAnswer
  } else if (q.type === 'multi-select') {
    isCorrect = multiSelectedOptions.value.length === q.correctAnswer.length &&
                 q.correctAnswer.every(idx => multiSelectedOptions.value.includes(idx))
  }

  answered.value = true
  showCorrect.value = isCorrect
  if (isCorrect) score.value++
  showFeedback.value = true
}

const resetQuestion = () => {
  userAnswer.value = ''
  selectedOption.value = null
  answered.value = false
  multiSelectedOptions.value = []
  showFeedback.value = false
}

const closeFeedback = () => {
  showFeedback.value = false
}

const getOptionClass = (index) => {
  if (answered.value) {
    const q = currentQuestion.value
    const isCorrect = index === q.answerIndex
    const isSelected = index === selectedOption.value
    if (isCorrect) return isYounger.value ? 'bg-green-100 border-2 border-green-500 text-green-700' : 'bg-green-900/50 border-2 border-green-500 text-green-400'
    if (isSelected && !isCorrect) return isYounger.value ? 'bg-red-100 border-2 border-red-500 text-red-700' : 'bg-red-900/50 border-2 border-red-500 text-red-400'
    return isYounger.value ? 'bg-slate-50 text-slate-400' : 'bg-slate-700 text-slate-500'
  }
  const isSelected = index === selectedOption.value
  return isSelected ? (isYounger.value ? 'bg-yellow-100 border-2 border-yellow-400' : 'bg-yellow-900/50 border-2 border-yellow-500') : (isYounger.value ? 'bg-slate-50' : 'bg-slate-700')
}

const getDragClass = () => isYounger.value ? 'bg-yellow-100 hover:bg-yellow-200 border-2 border-yellow-400' : 'bg-yellow-900/50 hover:bg-yellow-800 border-2 border-yellow-500'

const getMultiSelectClass = (index) => {
  const isSelected = multiSelectedOptions.value.includes(index)
  return isSelected ? (isYounger.value ? 'bg-green-100 border-2 border-green-500' : 'bg-green-900/50 border-2 border-green-500') : (isYounger.value ? 'bg-slate-50' : 'bg-slate-700')
}
</script>

<style>
.no-scrollbar::-webkit-scrollbar { display: none; }
.no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
</style>
