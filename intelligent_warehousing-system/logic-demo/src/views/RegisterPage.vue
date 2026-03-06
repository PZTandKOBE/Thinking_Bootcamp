<template>
  <div class="min-h-full flex flex-col transition-colors duration-500 relative overflow-hidden"
       :class="store.isYounger ? 'bg-[#FFFAF0]' : 'bg-older-bg'">

    <!-- 背景装饰 -->
    <div v-if="store.isYounger" class="absolute -top-20 -right-20 w-60 h-60 bg-green-300 rounded-full blur-3xl opacity-50 pointer-events-none -z-0"></div>
    <div v-else class="absolute top-20 left-0 w-full h-64 bg-purple-500/10 blur-3xl pointer-events-none -z-0"></div>

    <div class="px-6 z-10 flex-1 flex flex-col">
      <div class="text-center mb-6 pt-4">
        <div class="text-6xl mb-4">{{ store.isYounger ? '🎉' : '✨' }}</div>
        <h2 class="text-3xl font-black mb-2" :class="store.isYounger ? 'text-slate-800' : 'text-white'">
          创建账号
        </h2>
        <p class="text-sm" :class="store.isYounger ? 'text-slate-500' : 'text-slate-400'">
          开始你的思维训练之旅
        </p>
      </div>

      <!-- 注册表单 -->
      <div class="space-y-4 mb-6">
        <div>
          <label class="block text-xs font-bold mb-2" :class="store.isYounger ? 'text-slate-600' : 'text-slate-300'">
            用户名
          </label>
          <input
            type="text"
            v-model="username"
            placeholder="请输入用户名（3-20字符）"
            @blur="validateUsername"
            @input="errors.username = ''"
            class="w-full px-4 py-3 rounded-xl border-2 focus:outline-none transition-all"
            :class="[
              store.isYounger ? 'bg-white border-slate-200 focus:border-green-400' : 'bg-slate-800 border-slate-700 focus:border-green-500 text-white',
              errors.username ? 'border-red-400' : ''
            ]"
          >
          <p v-if="errors.username" class="text-red-500 text-xs mt-1">{{ errors.username }}</p>
        </div>

        <div>
          <label class="block text-xs font-bold mb-2" :class="store.isYounger ? 'text-slate-600' : 'text-slate-300'">
            手机号
          </label>
          <input
            type="tel"
            v-model="phone"
            placeholder="请输入手机号"
            @blur="validatePhone"
            @input="errors.phone = ''"
            class="w-full px-4 py-3 rounded-xl border-2 focus:outline-none transition-all"
            :class="[
              store.isYounger ? 'bg-white border-slate-200 focus:border-green-400' : 'bg-slate-800 border-slate-700 focus:border-green-500 text-white',
              errors.phone ? 'border-red-400' : ''
            ]"
          >
          <p v-if="errors.phone" class="text-red-500 text-xs mt-1">{{ errors.phone }}</p>
        </div>

        <div>
          <label class="block text-xs font-bold mb-2" :class="store.isYounger ? 'text-slate-600' : 'text-slate-300'">
            密码
          </label>
          <input
            type="password"
            v-model="password"
            placeholder="请设置密码（6-20字符）"
            @blur="validatePassword"
            @input="errors.password = ''; checkPasswordStrength()"
            class="w-full px-4 py-3 rounded-xl border-2 focus:outline-none transition-all"
            :class="[
              store.isYounger ? 'bg-white border-slate-200 focus:border-green-400' : 'bg-slate-800 border-slate-700 focus:border-green-500 text-white',
              errors.password ? 'border-red-400' : ''
            ]"
          >
          <p v-if="errors.password" class="text-red-500 text-xs mt-1">{{ errors.password }}</p>
          <p v-if="passwordStrength && !errors.password" class="text-xs mt-1" :class="{
            'text-red-500': passwordStrength === '弱',
            'text-yellow-500': passwordStrength === '中',
            'text-green-500': passwordStrength === '强',
            'text-blue-500': passwordStrength === '很强'
          }">密码强度: {{ passwordStrength }}</p>
        </div>

        <div>
          <label class="block text-xs font-bold mb-2" :class="store.isYounger ? 'text-slate-600' : 'text-slate-300'">
            确认密码
          </label>
          <input
            type="password"
            v-model="confirmPassword"
            placeholder="请再次输入密码"
            @blur="validateConfirmPassword"
            @input="errors.confirmPassword = ''"
            @keyup.enter="handleRegister"
            class="w-full px-4 py-3 rounded-xl border-2 focus:outline-none transition-all"
            :class="[
              store.isYounger ? 'bg-white border-slate-200 focus:border-green-400' : 'bg-slate-800 border-slate-700 focus:border-green-500 text-white',
              errors.confirmPassword ? 'border-red-400' : ''
            ]"
          >
          <p v-if="errors.confirmPassword" class="text-red-500 text-xs mt-1">{{ errors.confirmPassword }}</p>
        </div>
      </div>

      <!-- 错误提示 -->
      <div v-if="errorMessage" class="mb-4 p-3 bg-red-100 border border-red-300 rounded-xl text-red-600 text-sm">
        {{ errorMessage }}
      </div>

      <!-- 注册按钮 -->
      <button
        @click="handleRegister"
        :disabled="loading"
        class="w-full py-4 rounded-2xl text-white font-black text-lg mb-4 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
        :class="store.isYounger ? 'bg-[#6BCB77] hover:bg-green-500' : 'bg-green-600 hover:bg-green-700'"
      >
        <span v-if="loading" class="inline-flex items-center gap-2">
          <svg class="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          注册中...
        </span>
        <span v-else>注册</span>
      </button>

      <!-- 登录链接 -->
      <div class="text-center mb-8">
        <span class="text-sm" :class="store.isYounger ? 'text-slate-500' : 'text-slate-400'">
          已有账号？
        </span>
        <button @click="$router.push('/login')" class="text-sm font-bold ml-1"
                :class="store.isYounger ? 'text-[#6BCB77]' : 'text-green-400'">
          立即登录
        </button>
      </div>

      <!-- 用户协议 -->
      <div class="mt-auto pb-4 text-center">
        <div class="flex items-center justify-center gap-2 text-xs relative z-20 mb-4"
             :class="store.isYounger ? 'text-slate-500' : 'text-slate-400'">
          <input
            type="checkbox"
            v-model="agreed"
            id="agreement-checkbox"
            class="rounded w-4 h-4 cursor-pointer accent-green-500 flex-shrink-0"
            :class="store.isYounger ? 'accent-green-500' : 'accent-green-600'"
          >
          <label for="agreement-checkbox" class="cursor-pointer select-none text-left leading-relaxed">
            我已阅读并同意
            <span
              @click.stop="showUserAgreement"
              class="cursor-pointer hover:underline font-medium"
              :class="store.isYounger ? 'text-green-500' : 'text-green-400'"
            >《用户协议》</span>
            和
            <span
              @click.stop="showPrivacyPolicy"
              class="cursor-pointer hover:underline font-medium"
              :class="store.isYounger ? 'text-green-500' : 'text-green-400'"
            >《隐私政策》</span>
          </label>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAgeStore } from '../store'

const router = useRouter()
const store = useAgeStore()

const username = ref('')
const phone = ref('')
const password = ref('')
const confirmPassword = ref('')
const agreed = ref(false)
const loading = ref(false)
const errorMessage = ref('')

// 错误提示状态
const errors = ref({
  username: '',
  phone: '',
  password: '',
  confirmPassword: ''
})

// 验证用户名
const validateUsername = () => {
  if (!username.value) {
    errors.value.username = '请输入用户名'
    return false
  }
  if (username.value.length < 3) {
    errors.value.username = '用户名至少3个字符'
    return false
  }
  if (!/^[a-zA-Z0-9_\u4e00-\u9fa5]+$/.test(username.value)) {
    errors.value.username = '用户名只能包含字母、数字、下划线和中文'
    return false
  }
  errors.value.username = ''
  return true
}

// 验证手机号
const validatePhone = () => {
  if (!phone.value) {
    errors.value.phone = '请输入手机号'
    return false
  }
  if (!/^1[3-9]\d{9}$/.test(phone.value)) {
    errors.value.phone = '请输入正确的手机号'
    return false
  }
  errors.value.phone = ''
  return true
}

// 验证密码
const validatePassword = () => {
  if (!password.value) {
    errors.value.password = '请输入密码'
    return false
  }
  if (password.value.length < 6) {
    errors.value.password = '密码至少6个字符'
    return false
  }
  if (password.value.length > 20) {
    errors.value.password = '密码不能超过20个字符'
    return false
  }
  errors.value.password = ''
  return true
}

// 验证确认密码
const validateConfirmPassword = () => {
  if (!confirmPassword.value) {
    errors.value.confirmPassword = '请再次输入密码'
    return false
  }
  if (confirmPassword.value !== password.value) {
    errors.value.confirmPassword = '两次输入的密码不一致'
    return false
  }
  errors.value.confirmPassword = ''
  return true
}

// 处理注册
const handleRegister = async () => {
  // 清除之前的错误信息
  errorMessage.value = ''

  // 验证表单
  const isUsernameValid = validateUsername()
  const isPhoneValid = validatePhone()
  const isPasswordValid = validatePassword()
  const isConfirmPasswordValid = validateConfirmPassword()

  if (!isUsernameValid || !isPhoneValid || !isPasswordValid || !isConfirmPasswordValid) {
    // 滚动到第一个错误字段
    if (errors.value.username) {
      document.querySelector('input[type="text"]')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
    return
  }

  // 检查是否同意协议
  if (!agreed.value) {
    errorMessage.value = '请阅读并同意用户协议和隐私政策'
    return
  }

  // 显示加载状态
  loading.value = true

  try {
    // 模拟API请求延迟
    await new Promise(resolve => setTimeout(resolve, 1500))

    // 模拟注册验证（实际项目中这里应该调用后端API）
    try {
      const existingUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]')
      const userExists = existingUsers.some(u => u.username === username.value || u.phone === phone.value)

      if (userExists) {
        errorMessage.value = '用户名或手机号已被注册'
        loading.value = false
        return
      }

      // 注册成功，保存用户信息
      const newUser = {
        username: username.value,
        phone: phone.value,
        password: password.value,
        registerTime: new Date().toISOString()
      }
      existingUsers.push(newUser)
      localStorage.setItem('registeredUsers', JSON.stringify(existingUsers))

      // 保存当前用户
      localStorage.setItem('currentUser', JSON.stringify({
        username: username.value,
        phone: phone.value,
        registerTime: newUser.registerTime
      }))

      // 跳转到首页
      router.push('/home')
    } catch (storageError) {
      errorMessage.value = '保存用户信息失败，请检查存储权限'
      loading.value = false
      console.error('Storage error:', storageError)
    }
  } catch (error) {
    errorMessage.value = '注册失败，请稍后重试'
    loading.value = false
    console.error('Register error:', error)
  }
}

// 密码强度提示
const passwordStrength = ref('')
const checkPasswordStrength = () => {
  const pwd = password.value
  if (!pwd) {
    passwordStrength.value = ''
    return
  }

  let strength = 0
  if (pwd.length >= 6) strength++
  if (pwd.length >= 10) strength++
  if (/[a-z]/.test(pwd) && /[A-Z]/.test(pwd)) strength++
  if (/\d/.test(pwd)) strength++
  if (/[!@#$%^&*]/.test(pwd)) strength++

  const levels = ['', '弱', '中', '强', '很强']
  passwordStrength.value = levels[Math.min(strength, 4)]
}

// 显示用户协议
const showUserAgreement = () => {
  alert('用户协议内容：\n\n1. 用户须年满6周岁\n2. 用户承诺提供真实信息\n3. 禁止恶意使用\n\n（完整协议开发中...）')
}

// 显示隐私政策
const showPrivacyPolicy = () => {
  alert('隐私政策内容：\n\n1. 我们重视用户隐私\n2. 个人信息仅用于学习记录\n3. 不会泄露给第三方\n\n（完整政策开发中...）')
}
</script>
