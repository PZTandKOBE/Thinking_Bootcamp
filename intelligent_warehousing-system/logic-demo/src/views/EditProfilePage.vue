<template>
  <div class="min-h-full flex flex-col transition-colors duration-500 relative overflow-hidden"
       :class="store.isYounger ? 'bg-[#FFFAF0]' : 'bg-older-bg'">

    <!-- 背景装饰 -->
    <div v-if="store.isYounger" class="absolute -top-20 -right-20 w-60 h-60 bg-purple-300 rounded-full blur-3xl opacity-50 pointer-events-none -z-0"></div>
    <div v-else class="absolute top-20 left-0 w-full h-64 bg-blue-500/10 blur-3xl pointer-events-none -z-0"></div>

    <!-- 顶部区域（由App.vue返回按钮处理） -->
    <div class="pt-4 px-6 z-10">
      <!-- 头像 -->
      <div class="flex items-center justify-center mb-6">
        <div class="relative">
          <div class="w-24 h-24 rounded-full bg-gradient-to-br from-purple-400 to-pink-400 flex items-center justify-center text-4xl border-4 border-white shadow-lg">
            {{ store.isYounger ? '👦' : '🧑‍🎓' }}
          </div>
          <button
            @click="handleAvatarClick"
            class="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white text-sm border-2 border-white cursor-pointer hover:bg-blue-600 transition-colors active:scale-95 shadow-md"
          >
            📷
          </button>
        </div>
      </div>
    </div>

    <!-- 表单区域 -->
    <div class="flex-1 overflow-y-auto px-6 pb-24 z-10 space-y-6">
      <!-- 基本信息 -->
      <div class="space-y-4">
        <h3 class="text-sm font-bold" :class="store.isYounger ? 'text-slate-600' : 'text-slate-400'">基本信息</h3>

        <div>
          <label class="block text-xs font-bold mb-2" :class="store.isYounger ? 'text-slate-600' : 'text-slate-300'">
            昵称
          </label>
          <input
            type="text"
            v-model="form.nickname"
            placeholder="请输入昵称"
            @input="errors.nickname = ''"
            @blur="validateNickname"
            class="w-full px-4 py-3 rounded-xl border-2 focus:outline-none transition-all"
            :class="[
              store.isYounger ? 'bg-white border-slate-200 focus:border-purple-400' : 'bg-slate-800 border-slate-700 focus:border-purple-500 text-white',
              errors.nickname ? 'border-red-400' : ''
            ]"
          >
          <p v-if="errors.nickname" class="text-red-500 text-xs mt-1">{{ errors.nickname }}</p>
        </div>

        <div>
          <label class="block text-xs font-bold mb-2" :class="store.isYounger ? 'text-slate-600' : 'text-slate-300'">
            性别
          </label>
          <div class="flex gap-3">
            <button
              @click="form.gender = '男'"
              class="flex-1 py-3 rounded-xl border-2 transition-all"
              :class="form.gender === '男' ? (store.isYounger ? 'bg-blue-100 border-blue-400 text-blue-600' : 'bg-blue-900/50 border-blue-500 text-blue-400') : (store.isYounger ? 'bg-white border-slate-200 text-slate-600' : 'bg-slate-800 border-slate-700 text-slate-400')"
            >
              👦 男
            </button>
            <button
              @click="form.gender = '女'"
              class="flex-1 py-3 rounded-xl border-2 transition-all"
              :class="form.gender === '女' ? (store.isYounger ? 'bg-pink-100 border-pink-400 text-pink-600' : 'bg-pink-900/50 border-pink-500 text-pink-400') : (store.isYounger ? 'bg-white border-slate-200 text-slate-600' : 'bg-slate-800 border-slate-700 text-slate-400')"
            >
              👧 女
            </button>
          </div>
        </div>

        <div>
          <label class="block text-xs font-bold mb-2" :class="store.isYounger ? 'text-slate-600' : 'text-slate-300'">
            生日
          </label>
          <input
            type="date"
            v-model="form.birthday"
            @input="errors.birthday = ''"
            @blur="validateBirthday"
            class="w-full px-4 py-3 rounded-xl border-2 focus:outline-none transition-all"
            :class="[
              store.isYounger ? 'bg-white border-slate-200 focus:border-purple-400' : 'bg-slate-800 border-slate-700 focus:border-purple-500 text-white',
              errors.birthday ? 'border-red-400' : ''
            ]"
          >
          <p v-if="errors.birthday" class="text-red-500 text-xs mt-1">{{ errors.birthday }}</p>
        </div>
      </div>

      <!-- 学习信息 -->
      <div class="space-y-4">
        <h3 class="text-sm font-bold" :class="store.isYounger ? 'text-slate-600' : 'text-slate-400'">学习信息</h3>

        <div>
          <label class="block text-xs font-bold mb-2" :class="store.isYounger ? 'text-slate-600' : 'text-slate-300'">
            年级
          </label>
          <select
            v-model="form.grade"
            @change="errors.grade = ''"
            class="w-full px-4 py-3 rounded-xl border-2 focus:outline-none transition-all"
            :class="[
              store.isYounger ? 'bg-white border-slate-200 focus:border-purple-400' : 'bg-slate-800 border-slate-700 focus:border-purple-500 text-white',
              errors.grade ? 'border-red-400' : ''
            ]"
          >
            <option value="">请选择年级</option>
            <option value="一年级">一年级</option>
            <option value="二年级">二年级</option>
            <option value="三年级">三年级</option>
            <option value="四年级">四年级</option>
            <option value="五年级">五年级</option>
            <option value="六年级">六年级</option>
          </select>
          <p v-if="errors.grade" class="text-red-500 text-xs mt-1">{{ errors.grade }}</p>
        </div>

        <div>
          <label class="block text-xs font-bold mb-2" :class="store.isYounger ? 'text-slate-600' : 'text-slate-300'">
            学习目标
          </label>
          <textarea
            v-model="form.goal"
            placeholder="写下你的学习目标..."
            rows="3"
            @input="errors.goal = ''"
            @blur="validateGoal"
            class="w-full px-4 py-3 rounded-xl border-2 focus:outline-none transition-all resize-none"
            :class="[
              store.isYounger ? 'bg-white border-slate-200 focus:border-purple-400' : 'bg-slate-800 border-slate-700 focus:border-purple-500 text-white',
              errors.goal ? 'border-red-400' : ''
            ]"
          ></textarea>
          <p v-if="errors.goal" class="text-red-500 text-xs mt-1">{{ errors.goal }}</p>
        </div>
      </div>

      <!-- 错误提示 -->
      <div v-if="errorMessage" class="p-3 bg-red-100 border border-red-300 rounded-xl text-red-600 text-sm">
        {{ errorMessage }}
      </div>

      <!-- 成功提示 -->
      <div v-if="successMessage" class="p-3 bg-green-100 border border-green-300 rounded-xl text-green-600 text-sm">
        {{ successMessage }}
      </div>

      <!-- 保存按钮 -->
      <button
        @click="handleSave"
        :disabled="loading"
        class="w-full py-4 rounded-2xl text-white font-bold text-lg transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
        :class="store.isYounger ? 'bg-purple-500 hover:bg-purple-600' : 'bg-purple-600 hover:bg-purple-700'"
      >
        <span v-if="loading" class="inline-flex items-center gap-2">
          <svg class="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          保存中...
        </span>
        <span v-else>保存</span>
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAgeStore } from '../store'

const router = useRouter()
const store = useAgeStore()

// 表单数据
const form = ref({
  nickname: '小逻辑家',
  gender: '男',
  birthday: '',
  grade: '',
  goal: ''
})

// 状态
const loading = ref(false)
const errorMessage = ref('')
const successMessage = ref('')

// 错误状态
const errors = ref({
  nickname: '',
  gender: '',
  birthday: '',
  grade: '',
  goal: ''
})

// 验证昵称
const validateNickname = () => {
  if (!form.value.nickname.trim()) {
    errors.value.nickname = '请输入昵称'
    return false
  }
  if (form.value.nickname.length < 2) {
    errors.value.nickname = '昵称至少2个字符'
    return false
  }
  if (form.value.nickname.length > 20) {
    errors.value.nickname = '昵称不能超过20个字符'
    return false
  }
  errors.value.nickname = ''
  return true
}

// 验证生日
const validateBirthday = () => {
  if (!form.value.birthday) {
    errors.value.birthday = '请选择生日'
    return false
  }

  const birthDate = new Date(form.value.birthday)
  const today = new Date()
  const age = today.getFullYear() - birthDate.getFullYear()

  if (age < 6) {
    errors.value.birthday = '年龄不能小于6岁'
    return false
  }
  if (age > 18) {
    errors.value.birthday = '年龄不能超过18岁'
    return false
  }

  errors.value.birthday = ''
  return true
}

// 验证年级
const validateGrade = () => {
  if (!form.value.grade) {
    errors.value.grade = '请选择年级'
    return false
  }
  errors.value.grade = ''
  return true
}

// 验证学习目标
const validateGoal = () => {
  if (!form.value.goal.trim()) {
    errors.value.goal = '请输入学习目标'
    return false
  }
  if (form.value.goal.length < 5) {
    errors.value.goal = '学习目标至少5个字符'
    return false
  }
  if (form.value.goal.length > 200) {
    errors.value.goal = '学习目标不能超过200个字符'
    return false
  }
  errors.value.goal = ''
  return true
}

// 处理头像点击
const handleAvatarClick = () => {
  alert('头像上传功能开发中...')
}

// 处理保存
const handleSave = async () => {
  // 清除之前的提示信息
  errorMessage.value = ''
  successMessage.value = ''

  // 验证表单
  const isNicknameValid = validateNickname()
  const isBirthdayValid = validateBirthday()
  const isGradeValid = validateGrade()
  const isGoalValid = validateGoal()

  if (!isNicknameValid || !isBirthdayValid || !isGradeValid || !isGoalValid) {
    // 滚动到第一个错误
    if (errors.value.nickname) {
      document.querySelector('input[type="text"]')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
    return
  }

  // 显示加载状态
  loading.value = true

  try {
    // 模拟API请求延迟
    await new Promise(resolve => setTimeout(resolve, 1500))

    // 获取当前用户信息
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}')

    // 更新用户信息
    const updatedUser = {
      ...currentUser,
      ...form.value,
      updatedAt: new Date().toISOString()
    }

    // 保存到 localStorage
    localStorage.setItem('currentUser', JSON.stringify(updatedUser))
    localStorage.setItem('userProfile', JSON.stringify(updatedUser))

    // 显示成功提示
    successMessage.value = '个人信息保存成功！'

    // 3秒后返回上一页
    setTimeout(() => {
      router.back()
    }, 1500)

  } catch (error) {
    errorMessage.value = '保存失败，请稍后重试'
    console.error('Save profile error:', error)
  } finally {
    loading.value = false
  }
}

// 页面加载时获取用户信息
onMounted(() => {
  try {
    const userProfile = localStorage.getItem('userProfile')
    if (userProfile) {
      const profile = JSON.parse(userProfile)
      form.value = {
        nickname: profile.nickname || '小逻辑家',
        gender: profile.gender || '男',
        birthday: profile.birthday || '',
        grade: profile.grade || '',
        goal: profile.goal || ''
      }
    }
  } catch (error) {
    console.error('Load profile error:', error)
  }
})
</script>

