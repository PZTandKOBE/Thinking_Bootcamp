<template>
  <div class="min-h-full flex flex-col transition-colors duration-500 relative overflow-hidden"
       :class="store.isYounger ? 'bg-[#FFFAF0]' : 'bg-older-bg'">

    <!-- 背景装饰 -->
    <div v-if="store.isYounger" class="absolute -top-20 -right-20 w-60 h-60 bg-purple-300 rounded-full blur-3xl opacity-50 pointer-events-none -z-0"></div>
    <div v-else class="absolute top-20 left-0 w-full h-64 bg-purple-500/10 blur-3xl pointer-events-none -z-0"></div>

    <!-- 顶部标题 -->
    <div class="pt-4 px-6 z-10 mb-4">
      <h2 class="text-3xl font-black tracking-wider" :class="store.isYounger ? 'text-slate-800' : 'text-white'">
        设置 ⚙️
      </h2>
      <p class="text-sm" :class="store.isYounger ? 'text-slate-500' : 'text-slate-400'">
        {{ store.isYounger ? '管理你的学习偏好' : '账户设置与学习偏好' }}
      </p>
    </div>

    <!-- 设置选项列表 -->
    <div class="flex-1 overflow-y-auto px-4 pb-24 z-10 space-y-3">
      <!-- 修改密码 -->
      <div>
        <div
          @click="toggleSection('password')"
          class="p-4 rounded-2xl transition-all cursor-pointer relative overflow-hidden"
          :class="activeTab === 'password'
            ? (store.isYounger ? 'bg-purple-100 border-2 border-purple-400' : 'bg-purple-900/30 border-2 border-purple-500')
              : (store.isYounger ? 'bg-white shadow-md hover:shadow-lg' : 'bg-slate-800 hover:bg-slate-700 shadow-lg')"
        >
          <div class="flex items-center gap-4">
            <div class="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                 :class="activeTab === 'password'
                   ? 'bg-purple-500 text-white'
                   : (store.isYounger ? 'bg-red-100 text-red-500' : 'bg-red-900/50 text-red-400')">
              🔒
            </div>
            <div class="flex-1">
              <h3 class="font-bold text-base mb-1" :class="store.isYounger ? 'text-slate-800' : 'text-white'">
                修改密码
              </h3>
              <p class="text-xs" :class="store.isYounger ? 'text-slate-500' : 'text-slate-400'">
                定期更换密码，保护账户安全
              </p>
            </div>
            <div class="text-gray-400 text-xl">{{ activeTab === 'password' ? '▼' : '➜' }}</div>
          </div>
        </div>

        <!-- 修改密码表单 -->
        <transition name="slide-down">
          <div v-if="activeTab === 'password'" class="mt-3 p-5 rounded-2xl"
               :class="store.isYounger ? 'bg-white shadow-md' : 'bg-slate-800 shadow-lg'">
            <div class="space-y-4">
              <div>
                <label class="block text-sm font-bold mb-2"
                       :class="store.isYounger ? 'text-slate-700' : 'text-white'">
                  当前密码
                </label>
                <input
                  v-model="passwordForm.currentPassword"
                  type="password"
                  placeholder="请输入当前密码"
                  class="w-full px-4 py-3 rounded-xl border-2 transition-all"
                  :class="errors.currentPassword
                    ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-200'
                    : (store.isYounger
                      ? 'border-gray-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-200'
                      : 'border-slate-600 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20')"
                >
                <p v-if="errors.currentPassword" class="text-xs text-red-500 mt-1">
                  {{ errors.currentPassword }}
                </p>
              </div>

              <div>
                <label class="block text-sm font-bold mb-2"
                       :class="store.isYounger ? 'text-slate-700' : 'text-white'">
                  新密码
                </label>
                <input
                  v-model="passwordForm.newPassword"
                  type="password"
                  placeholder="请输入新密码（6-20位）"
                  class="w-full px-4 py-3 rounded-xl border-2 transition-all"
                  :class="errors.newPassword
                    ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-200'
                    : (store.isYounger
                      ? 'border-gray-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-200'
                      : 'border-slate-600 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20')"
                >
                <p v-if="errors.newPassword" class="text-xs text-red-500 mt-1">
                  {{ errors.newPassword }}
                </p>
              </div>

              <div>
                <label class="block text-sm font-bold mb-2"
                       :class="store.isYounger ? 'text-slate-700' : 'text-white'">
                  确认新密码
                </label>
                <input
                  v-model="passwordForm.confirmPassword"
                  type="password"
                  placeholder="请再次输入新密码"
                  class="w-full px-4 py-3 rounded-xl border-2 transition-all"
                  :class="errors.confirmPassword
                    ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-200'
                    : (store.isYounger
                      ? 'border-gray-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-200'
                      : 'border-slate-600 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20')"
                >
                <p v-if="errors.confirmPassword" class="text-xs text-red-500 mt-1">
                  {{ errors.confirmPassword }}
                </p>
              </div>

              <button
                @click="handlePasswordSubmit"
                :disabled="loading.password"
                class="w-full py-3 rounded-xl font-bold text-white transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                :class="loading.password ? 'bg-gray-400' : 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600'"
              >
                {{ loading.password ? '提交中...' : '确认修改' }}
              </button>
            </div>

            <!-- 成功提示 -->
            <transition name="fade">
              <div v-if="successMessage.password" class="mt-4 p-4 rounded-xl bg-green-50 border-2 border-green-300">
                <div class="flex items-center gap-2">
                  <span class="text-xl">✅</span>
                  <p class="text-sm font-bold text-green-700">{{ successMessage.password }}</p>
                </div>
              </div>
            </transition>

            <!-- 错误提示 -->
            <transition name="fade">
              <div v-if="errorMessage.password" class="mt-4 p-4 rounded-xl bg-red-50 border-2 border-red-300">
                <div class="flex items-center gap-2">
                  <span class="text-xl">❌</span>
                  <p class="text-sm font-bold text-red-700">{{ errorMessage.password }}</p>
                </div>
              </div>
            </transition>
          </div>
        </transition>
      </div>

      <!-- 重新绑定手机号 -->
      <div>
        <div
          @click="toggleSection('phone')"
          class="p-4 rounded-2xl transition-all cursor-pointer relative overflow-hidden"
          :class="activeTab === 'phone'
            ? (store.isYounger ? 'bg-purple-100 border-2 border-purple-400' : 'bg-purple-900/30 border-2 border-purple-500')
              : (store.isYounger ? 'bg-white shadow-md hover:shadow-lg' : 'bg-slate-800 hover:bg-slate-700 shadow-lg')"
        >
          <div class="flex items-center gap-4">
            <div class="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                 :class="activeTab === 'phone'
                   ? 'bg-purple-500 text-white'
                   : (store.isYounger ? 'bg-green-100 text-green-500' : 'bg-green-900/50 text-green-400')">
              📱
            </div>
            <div class="flex-1">
              <h3 class="font-bold text-base mb-1" :class="store.isYounger ? 'text-slate-800' : 'text-white'">
                重新绑定手机号
              </h3>
              <p class="text-xs" :class="store.isYounger ? 'text-slate-500' : 'text-slate-400'">
                更新绑定的手机号码
              </p>
            </div>
            <div class="text-gray-400 text-xl">{{ activeTab === 'phone' ? '▼' : '➜' }}</div>
          </div>
        </div>

        <!-- 手机号表单 -->
        <transition name="slide-down">
          <div v-if="activeTab === 'phone'" class="mt-3 p-5 rounded-2xl"
               :class="store.isYounger ? 'bg-white shadow-md' : 'bg-slate-800 shadow-lg'">
            <div class="space-y-4">
              <div>
                <label class="block text-sm font-bold mb-2"
                       :class="store.isYounger ? 'text-slate-700' : 'text-white'">
                  当前手机号
                </label>
                <div class="flex items-center gap-3 px-4 py-3 rounded-xl"
                     :class="store.isYounger ? 'bg-gray-100 text-slate-600' : 'bg-slate-700 text-slate-300'">
                  <span class="text-lg">📱</span>
                  <span class="font-medium">{{ currentUserPhone }}</span>
                </div>
              </div>

              <div>
                <label class="block text-sm font-bold mb-2"
                       :class="store.isYounger ? 'text-slate-700' : 'text-white'">
                  新手机号
                </label>
                <input
                  v-model="phoneForm.newPhone"
                  type="tel"
                  placeholder="请输入新手机号"
                  maxlength="11"
                  class="w-full px-4 py-3 rounded-xl border-2 transition-all"
                  :class="errors.newPhone
                    ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-200'
                    : (store.isYounger
                      ? 'border-gray-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-200'
                      : 'border-slate-600 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20')"
                >
                <p v-if="errors.newPhone" class="text-xs text-red-500 mt-1">
                  {{ errors.newPhone }}
                </p>
              </div>

              <div>
                <label class="block text-sm font-bold mb-2"
                       :class="store.isYounger ? 'text-slate-700' : 'text-white'">
                  验证码
                </label>
                <div class="flex gap-3">
                  <input
                    v-model="phoneForm.code"
                    type="text"
                    placeholder="请输入验证码"
                    maxlength="6"
                    class="flex-1 px-4 py-3 rounded-xl border-2 transition-all text-sm"
                    :class="errors.code
                      ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-200'
                      : (store.isYounger
                        ? 'border-gray-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-200'
                        : 'border-slate-600 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20')"
                  >
                  <button
                    @click="sendVerificationCode"
                    :disabled="codeSending || countdown > 0"
                    class="px-3 py-3 rounded-xl font-bold text-xs transition-all whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
                    :class="codeSending || countdown > 0
                      ? 'bg-gray-300 text-gray-600'
                      : 'bg-purple-500 text-white hover:bg-purple-600'"
                  >
                    {{ countdown > 0 ? `${countdown}s` : codeSending ? '发送中...' : '获取验证码' }}
                  </button>
                </div>
                <p v-if="errors.code" class="text-xs text-red-500 mt-1">
                  {{ errors.code }}
                </p>
              </div>

              <button
                @click="handlePhoneSubmit"
                :disabled="loading.phone"
                class="w-full py-3 rounded-xl font-bold text-white transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                :class="loading.phone ? 'bg-gray-400' : 'bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600'"
              >
                {{ loading.phone ? '绑定中...' : '确认绑定' }}
              </button>
            </div>

            <!-- 成功提示 -->
            <transition name="fade">
              <div v-if="successMessage.phone" class="mt-4 p-4 rounded-xl bg-green-50 border-2 border-green-300">
                <div class="flex items-center gap-2">
                  <span class="text-xl">✅</span>
                  <p class="text-sm font-bold text-green-700">{{ successMessage.phone }}</p>
                </div>
              </div>
            </transition>

            <!-- 错误提示 -->
            <transition name="fade">
              <div v-if="errorMessage.phone" class="mt-4 p-4 rounded-xl bg-red-50 border-2 border-red-300">
                <div class="flex items-center gap-2">
                  <span class="text-xl">❌</span>
                  <p class="text-sm font-bold text-red-700">{{ errorMessage.phone }}</p>
                </div>
              </div>
            </transition>
          </div>
        </transition>
      </div>

      <!-- 训练提醒 -->
      <div>
        <div
          @click="toggleSection('reminder')"
          class="p-4 rounded-2xl transition-all cursor-pointer relative overflow-hidden"
          :class="activeTab === 'reminder'
            ? (store.isYounger ? 'bg-purple-100 border-2 border-purple-400' : 'bg-purple-900/30 border-2 border-purple-500')
              : (store.isYounger ? 'bg-white shadow-md hover:shadow-lg' : 'bg-slate-800 hover:bg-slate-700 shadow-lg')"
        >
          <div class="flex items-center gap-4">
            <div class="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                 :class="activeTab === 'reminder'
                   ? 'bg-purple-500 text-white'
                   : (store.isYounger ? 'bg-yellow-100 text-yellow-500' : 'bg-yellow-900/50 text-yellow-400')">
              🔔
            </div>
            <div class="flex-1">
              <h3 class="font-bold text-base mb-1" :class="store.isYounger ? 'text-slate-800' : 'text-white'">
                训练提醒
              </h3>
              <p class="text-xs" :class="store.isYounger ? 'text-slate-500' : 'text-slate-400'">
                {{ settings.reminderEnabled ? '已开启每日训练提醒' : '每日训练提醒已关闭' }}
              </p>
            </div>
            <div class="text-gray-400 text-xl">{{ activeTab === 'reminder' ? '▼' : '➜' }}</div>
          </div>
        </div>

        <!-- 提醒设置表单 -->
        <transition name="slide-down">
          <div v-if="activeTab === 'reminder'" class="mt-3 p-5 rounded-2xl"
               :class="store.isYounger ? 'bg-white shadow-md' : 'bg-slate-800 shadow-lg'">
            <div class="space-y-4">
              <div class="flex items-center justify-between p-4 rounded-xl"
                   :class="store.isYounger ? 'bg-yellow-50' : 'bg-yellow-900/20'">
                <div>
                  <h4 class="font-bold text-base mb-1" :class="store.isYounger ? 'text-slate-800' : 'text-white'">
                    每日训练提醒
                  </h4>
                  <p class="text-xs" :class="store.isYounger ? 'text-slate-600' : 'text-slate-400'">
                    开启后将在设定时间提醒你完成每日训练
                  </p>
                </div>
                <button
                  @click="toggleReminder"
                  class="w-14 h-8 rounded-full transition-all relative"
                  :class="settings.reminderEnabled ? 'bg-green-500' : 'bg-gray-300'"
                >
                  <div
                    class="w-6 h-6 rounded-full bg-white shadow-md transition-all absolute top-1"
                    :class="settings.reminderEnabled ? 'right-1' : 'right-7'"
                  ></div>
                </button>
              </div>

              <div v-if="settings.reminderEnabled">
                <label class="block text-sm font-bold mb-2"
                       :class="store.isYounger ? 'text-slate-700' : 'text-white'">
                  提醒时间
                </label>
                <input
                  v-model="reminderForm.time"
                  type="time"
                  class="w-full px-4 py-3 rounded-xl border-2 transition-all"
                  :class="store.isYounger
                    ? 'border-gray-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-200 bg-white'
                    : 'border-slate-600 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 bg-slate-700 text-white'"
                >
              </div>

              <button
                @click="saveReminderSettings"
                :disabled="loading.reminder"
                class="w-full py-3 rounded-xl font-bold text-white transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                :class="loading.reminder ? 'bg-gray-400' : 'bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600'"
              >
                {{ loading.reminder ? '保存中...' : '保存设置' }}
              </button>
            </div>

            <!-- 成功提示 -->
            <transition name="fade">
              <div v-if="successMessage.reminder" class="mt-4 p-4 rounded-xl bg-green-50 border-2 border-green-300">
                <div class="flex items-center gap-2">
                  <span class="text-xl">✅</span>
                  <p class="text-sm font-bold text-green-700">{{ successMessage.reminder }}</p>
                </div>
              </div>
            </transition>
          </div>
        </transition>
      </div>

      <!-- 错题本设置 -->
      <div>
        <div
          @click="toggleSection('wrongbook')"
          class="p-4 rounded-2xl transition-all cursor-pointer relative overflow-hidden"
          :class="activeTab === 'wrongbook'
            ? (store.isYounger ? 'bg-purple-100 border-2 border-purple-400' : 'bg-purple-900/30 border-2 border-purple-500')
              : (store.isYounger ? 'bg-white shadow-md hover:shadow-lg' : 'bg-slate-800 hover:bg-slate-700 shadow-lg')"
        >
          <div class="flex items-center gap-4">
            <div class="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                 :class="activeTab === 'wrongbook'
                   ? 'bg-purple-500 text-white'
                   : (store.isYounger ? 'bg-blue-100 text-blue-500' : 'bg-blue-900/50 text-blue-400')">
              📚
            </div>
            <div class="flex-1">
              <h3 class="font-bold text-base mb-1" :class="store.isYounger ? 'text-slate-800' : 'text-white'">
                错题本设置
              </h3>
              <p class="text-xs" :class="store.isYounger ? 'text-slate-500' : 'text-slate-400'">
                {{ settings.autoAddWrong ? '自动加入错题' : '仅手动加入错题' }}
              </p>
            </div>
            <div class="text-gray-400 text-xl">{{ activeTab === 'wrongbook' ? '▼' : '➜' }}</div>
          </div>
        </div>

        <!-- 错题本设置表单 -->
        <transition name="slide-down">
          <div v-if="activeTab === 'wrongbook'" class="mt-3 p-5 rounded-2xl"
               :class="store.isYounger ? 'bg-white shadow-md' : 'bg-slate-800 shadow-lg'">
            <div class="space-y-4">
              <p class="text-sm mb-4" :class="store.isYounger ? 'text-slate-600' : 'text-slate-400'">
                选择错题加入方式，适配不同的学习习惯：
              </p>

              <div
                @click="settings.autoAddWrong = true"
                class="p-4 rounded-xl cursor-pointer transition-all border-2"
                :class="settings.autoAddWrong
                  ? (store.isYounger ? 'bg-blue-50 border-blue-400' : 'bg-blue-900/20 border-blue-500')
                  : (store.isYounger ? 'bg-gray-50 border-gray-200 hover:border-blue-300' : 'bg-slate-700 border-slate-600 hover:border-blue-400')"
              >
                <div class="flex items-center gap-3">
                  <div class="w-6 h-6 rounded-full border-2 flex items-center justify-center"
                       :class="settings.autoAddWrong
                         ? 'bg-blue-500 border-blue-500 text-white'
                         : (store.isYounger ? 'border-gray-300' : 'border-slate-500')">
                    <span v-if="settings.autoAddWrong">✓</span>
                  </div>
                  <div class="flex-1">
                    <h4 class="font-bold text-base mb-1" :class="store.isYounger ? 'text-slate-800' : 'text-white'">
                      自动加入错题
                    </h4>
                    <p class="text-xs" :class="store.isYounger ? 'text-slate-600' : 'text-slate-400'">
                      答错题目自动添加到错题本
                    </p>
                  </div>
                </div>
              </div>

              <div
                @click="settings.autoAddWrong = false"
                class="p-4 rounded-xl cursor-pointer transition-all border-2"
                :class="!settings.autoAddWrong
                  ? (store.isYounger ? 'bg-purple-50 border-purple-400' : 'bg-purple-900/20 border-purple-500')
                  : (store.isYounger ? 'bg-gray-50 border-gray-200 hover:border-purple-300' : 'bg-slate-700 border-slate-600 hover:border-purple-400')"
              >
                <div class="flex items-center gap-3">
                  <div class="w-6 h-6 rounded-full border-2 flex items-center justify-center"
                       :class="!settings.autoAddWrong
                         ? 'bg-purple-500 border-purple-500 text-white'
                         : (store.isYounger ? 'border-gray-300' : 'border-slate-500')">
                    <span v-if="!settings.autoAddWrong">✓</span>
                  </div>
                  <div class="flex-1">
                    <h4 class="font-bold text-base mb-1" :class="store.isYounger ? 'text-slate-800' : 'text-white'">
                      仅手动加入
                    </h4>
                    <p class="text-xs" :class="store.isYounger ? 'text-slate-600' : 'text-slate-400'">
                      需要手动选择加入错题本
                    </p>
                  </div>
                </div>
              </div>

              <button
                @click="saveWrongBookSettings"
                :disabled="loading.wrongbook"
                class="w-full py-3 rounded-xl font-bold text-white transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                :class="loading.wrongbook ? 'bg-gray-400' : 'bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600'"
              >
                {{ loading.wrongbook ? '保存中...' : '保存设置' }}
              </button>
            </div>

            <!-- 成功提示 -->
            <transition name="fade">
              <div v-if="successMessage.wrongbook" class="mt-4 p-4 rounded-xl bg-green-50 border-2 border-green-300">
                <div class="flex items-center gap-2">
                  <span class="text-xl">✅</span>
                  <p class="text-sm font-bold text-green-700">{{ successMessage.wrongbook }}</p>
                </div>
              </div>
            </transition>
          </div>
        </transition>
      </div>

      <!-- 字体大小调节 -->
      <div>
        <div
          @click="toggleSection('fontsize')"
          class="p-4 rounded-2xl transition-all cursor-pointer relative overflow-hidden"
          :class="activeTab === 'fontsize'
            ? (store.isYounger ? 'bg-purple-100 border-2 border-purple-400' : 'bg-purple-900/30 border-2 border-purple-500')
              : (store.isYounger ? 'bg-white shadow-md hover:shadow-lg' : 'bg-slate-800 hover:bg-slate-700 shadow-lg')"
        >
          <div class="flex items-center gap-4">
            <div class="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                 :class="activeTab === 'fontsize'
                   ? 'bg-purple-500 text-white'
                   : (store.isYounger ? 'bg-pink-100 text-pink-500' : 'bg-pink-900/50 text-pink-400')">
              🔤
            </div>
            <div class="flex-1">
              <h3 class="font-bold text-base mb-1" :class="store.isYounger ? 'text-slate-800' : 'text-white'">
                字体大小调节
              </h3>
              <p class="text-xs" :class="store.isYounger ? 'text-slate-500' : 'text-slate-400'">
                当前：{{ fontSizeText }}
              </p>
            </div>
            <div class="text-gray-400 text-xl">{{ activeTab === 'fontsize' ? '▼' : '➜' }}</div>
          </div>
        </div>

        <!-- 字体大小表单 -->
        <transition name="slide-down">
          <div v-if="activeTab === 'fontsize'" class="mt-3 p-5 rounded-2xl"
               :class="store.isYounger ? 'bg-white shadow-md' : 'bg-slate-800 shadow-lg'">
            <div class="space-y-4">
              <p class="text-sm mb-4" :class="store.isYounger ? 'text-slate-600' : 'text-slate-400'">
                选择适合的字体大小：
              </p>

              <div class="grid grid-cols-3 gap-3">
                <button
                  @click="setFontSize('small')"
                  class="p-4 rounded-xl transition-all border-2 flex flex-col items-center gap-2"
                  :class="fontSize === 'small'
                    ? (store.isYounger ? 'bg-pink-50 border-pink-400' : 'bg-pink-900/20 border-pink-500')
                    : (store.isYounger ? 'bg-gray-50 border-gray-200 hover:border-pink-300' : 'bg-slate-700 border-slate-600 hover:border-pink-400')"
                >
                  <span class="text-sm font-bold" :class="store.isYounger ? 'text-slate-800' : 'text-white'">
                    小
                  </span>
                  <span class="text-xs" style="font-size: 12px;">示例文字</span>
                </button>

                <button
                  @click="setFontSize('medium')"
                  class="p-4 rounded-xl transition-all border-2 flex flex-col items-center gap-2"
                  :class="fontSize === 'medium'
                    ? (store.isYounger ? 'bg-pink-50 border-pink-400' : 'bg-pink-900/20 border-pink-500')
                    : (store.isYounger ? 'bg-gray-50 border-gray-200 hover:border-pink-300' : 'bg-slate-700 border-slate-600 hover:border-pink-400')"
                >
                  <span class="text-sm font-bold" :class="store.isYounger ? 'text-slate-800' : 'text-white'">
                    中
                  </span>
                  <span class="text-xs" style="font-size: 14px;">示例文字</span>
                </button>

                <button
                  @click="setFontSize('large')"
                  class="p-4 rounded-xl transition-all border-2 flex flex-col items-center gap-2"
                  :class="fontSize === 'large'
                    ? (store.isYounger ? 'bg-pink-50 border-pink-400' : 'bg-pink-900/20 border-pink-500')
                    : (store.isYounger ? 'bg-gray-50 border-gray-200 hover:border-pink-300' : 'bg-slate-700 border-slate-600 hover:border-pink-400')"
                >
                  <span class="text-sm font-bold" :class="store.isYounger ? 'text-slate-800' : 'text-white'">
                    大
                  </span>
                  <span class="text-xs" style="font-size: 16px;">示例文字</span>
                </button>
              </div>

              <button
                @click="saveFontSizeSettings"
                :disabled="loading.fontsize"
                class="w-full py-3 rounded-xl font-bold text-white transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                :class="loading.fontsize ? 'bg-gray-400' : 'bg-gradient-to-r from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600'"
              >
                {{ loading.fontsize ? '保存中...' : '保存设置' }}
              </button>
            </div>

            <!-- 成功提示 -->
            <transition name="fade">
              <div v-if="successMessage.fontsize" class="mt-4 p-4 rounded-xl bg-green-50 border-2 border-green-300">
                <div class="flex items-center gap-2">
                  <span class="text-xl">✅</span>
                  <p class="text-sm font-bold text-green-700">{{ successMessage.fontsize }}</p>
                </div>
              </div>
            </transition>
          </div>
        </transition>
      </div>

      <!-- 家长帮助中心 -->
      <div>
        <div
          @click="toggleSection('help')"
          class="p-4 rounded-2xl transition-all cursor-pointer relative overflow-hidden"
          :class="activeTab === 'help'
            ? (store.isYounger ? 'bg-purple-100 border-2 border-purple-400' : 'bg-purple-900/30 border-2 border-purple-500')
              : (store.isYounger ? 'bg-white shadow-md hover:shadow-lg' : 'bg-slate-800 hover:bg-slate-700 shadow-lg')"
        >
          <div class="flex items-center gap-4">
            <div class="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                 :class="activeTab === 'help'
                   ? 'bg-purple-500 text-white'
                   : (store.isYounger ? 'bg-cyan-100 text-cyan-500' : 'bg-cyan-900/50 text-cyan-400')">
              💬
            </div>
            <div class="flex-1">
              <h3 class="font-bold text-base mb-1" :class="store.isYounger ? 'text-slate-800' : 'text-white'">
                家长帮助中心
              </h3>
              <p class="text-xs" :class="store.isYounger ? 'text-slate-500' : 'text-slate-400'">
                常见问题解答
              </p>
            </div>
            <div class="text-gray-400 text-xl">{{ activeTab === 'help' ? '▼' : '➜' }}</div>
          </div>
        </div>

        <!-- 帮助内容 -->
        <transition name="slide-down">
          <div v-if="activeTab === 'help'" class="mt-3 p-5 rounded-2xl"
               :class="store.isYounger ? 'bg-white shadow-md' : 'bg-slate-800 shadow-lg'">
            <div class="space-y-4">
              <div v-for="(faq, index) in faqs" :key="index"
                   class="p-4 rounded-xl"
                   :class="store.isYounger ? 'bg-gray-50' : 'bg-slate-700'">
                <h4 class="font-bold text-base mb-2" :class="store.isYounger ? 'text-slate-800' : 'text-white'">
                  Q: {{ faq.question }}
                </h4>
                <p class="text-sm leading-relaxed" :class="store.isYounger ? 'text-slate-600' : 'text-slate-400'">
                  A: {{ faq.answer }}
                </p>
              </div>
            </div>
          </div>
        </transition>
      </div>

      <!-- 意见反馈 -->
      <div>
        <div
          @click="toggleSection('feedback')"
          class="p-4 rounded-2xl transition-all cursor-pointer relative overflow-hidden"
          :class="activeTab === 'feedback'
            ? (store.isYounger ? 'bg-purple-100 border-2 border-purple-400' : 'bg-purple-900/30 border-2 border-purple-500')
              : (store.isYounger ? 'bg-white shadow-md hover:shadow-lg' : 'bg-slate-800 hover:bg-slate-700 shadow-lg')"
        >
          <div class="flex items-center gap-4">
            <div class="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
                 :class="activeTab === 'feedback'
                   ? 'bg-purple-500 text-white'
                   : (store.isYounger ? 'bg-orange-100 text-orange-500' : 'bg-orange-900/50 text-orange-400')">
              📝
            </div>
            <div class="flex-1">
              <h3 class="font-bold text-base mb-1" :class="store.isYounger ? 'text-slate-800' : 'text-white'">
                意见反馈
              </h3>
              <p class="text-xs" :class="store.isYounger ? 'text-slate-500' : 'text-slate-400'">
                我们需要您的建议
              </p>
            </div>
            <div class="text-gray-400 text-xl">{{ activeTab === 'feedback' ? '▼' : '➜' }}</div>
          </div>
        </div>

        <!-- 反馈表单 -->
        <transition name="slide-down">
          <div v-if="activeTab === 'feedback'" class="mt-3 p-5 rounded-2xl"
               :class="store.isYounger ? 'bg-white shadow-md' : 'bg-slate-800 shadow-lg'">
            <div class="space-y-4">
              <div>
                <label class="block text-sm font-bold mb-2"
                       :class="store.isYounger ? 'text-slate-700' : 'text-white'">
                  您的意见或建议
                </label>
                <textarea
                  v-model="feedbackForm.content"
                  placeholder="请输入您的宝贵意见，帮助我们改进..."
                  rows="5"
                  class="w-full px-4 py-3 rounded-xl border-2 transition-all resize-none"
                  :class="errors.feedback
                    ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-200'
                    : (store.isYounger
                      ? 'border-gray-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-200'
                      : 'border-slate-600 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20')"
                ></textarea>
                <p v-if="errors.feedback" class="text-xs text-red-500 mt-1">
                  {{ errors.feedback }}
                </p>
                <p class="text-xs mt-1" :class="store.isYounger ? 'text-slate-500' : 'text-slate-400'">
                  已输入 {{ feedbackForm.content.length }}/500 字
                </p>
              </div>

              <button
                @click="handleFeedbackSubmit"
                :disabled="loading.feedback"
                class="w-full py-3 rounded-xl font-bold text-white transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                :class="loading.feedback ? 'bg-gray-400' : 'bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600'"
              >
                {{ loading.feedback ? '提交中...' : '提交反馈' }}
              </button>
            </div>

            <!-- 成功提示 -->
            <transition name="fade">
              <div v-if="successMessage.feedback" class="mt-4 p-4 rounded-xl bg-green-50 border-2 border-green-300">
                <div class="flex items-center gap-2">
                  <span class="text-xl">✅</span>
                  <p class="text-sm font-bold text-green-700">{{ successMessage.feedback }}</p>
                </div>
              </div>
            </transition>
          </div>
        </transition>
      </div>
    </div>

    <!-- 训练提醒弹窗 -->
    <TrainingReminderModal :show="showReminderModal" @close="showReminderModal = false" />
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAgeStore } from '../store'
import TrainingReminderModal from '../components/TrainingReminderModal.vue'

const store = useAgeStore()

// 当前激活的标签
const activeTab = ref('')

// 切换板块
const toggleSection = (tab) => {
  activeTab.value = activeTab.value === tab ? '' : tab
}

// 加载状态
const loading = ref({
  password: false,
  phone: false,
  reminder: false,
  wrongbook: false,
  fontsize: false,
  feedback: false
})

// 设置数据
const settings = ref({
  reminderEnabled: true,
  autoAddWrong: true
})

// 字体大小
const fontSize = ref('medium')

const fontSizeText = computed(() => {
  const map = {
    small: '小',
    medium: '中',
    large: '大'
  }
  return map[fontSize.value]
})

// 表单数据
const passwordForm = ref({
  currentPassword: '',
  newPassword: '',
  confirmPassword: ''
})

const phoneForm = ref({
  newPhone: '',
  code: ''
})

const reminderForm = ref({
  time: '19:00'
})

const feedbackForm = ref({
  content: ''
})

// 错误信息
const errors = ref({})

// 成功/错误消息（每个模块独立）
const successMessage = ref({})
const errorMessage = ref({})

// 当前用户手机号
const currentUserPhone = ref('138****8888')

// 验证码倒计时
const countdown = ref(0)
const codeSending = ref(false)

// 常见问题
const faqs = ref([
  {
    question: '如何切换训练模块？',
    answer: '在首页点击"主题训练"即可进入训练模块选择界面，选择您想要训练的模块开始练习。'
  },
  {
    question: '错题本怎么筛选？',
    answer: '进入错题本后，顶部有筛选标签（全部、逻辑、推理、分类），点击即可按类别筛选错题。'
  },
  {
    question: '如何收藏题目？',
    answer: '在题目详情页面可以点击收藏按钮（⭐）将题目添加到我的收藏。'
  },
  {
    question: '如何查看学习报告？',
    answer: '在"我的"页面点击"学习报告"即可查看详细的学习数据分析，包括五大板块均衡度和能力分析。'
  },
  {
    question: '如何修改个人信息？',
    answer: '在"我的"页面点击头像旁边的编辑按钮（✏️）即可进入个人资料编辑页面，修改昵称、性别、年级等信息。'
  },
  {
    question: '如何设置训练提醒？',
    answer: '在"我的"页面点击"设置"，然后选择"训练提醒"，开启后设置提醒时间即可。'
  }
])

// 提醒弹窗
const showReminderModal = ref(false)

// 页面加载时获取设置
onMounted(() => {
  loadSettings()
})

// 加载设置
const loadSettings = () => {
  try {
    const savedSettings = localStorage.getItem('appSettings')
    if (savedSettings) {
      const parsed = JSON.parse(savedSettings)
      settings.value = {
        reminderEnabled: parsed.reminderEnabled ?? true,
        autoAddWrong: parsed.autoAddWrong ?? true
      }
      reminderForm.value.time = parsed.reminderTime || '19:00'
      fontSize.value = parsed.fontSize || 'medium'
    }

    // 检查训练提醒
    checkTrainingReminder()

    const currentUser = localStorage.getItem('currentUser')
    if (currentUser) {
      const user = JSON.parse(currentUser)
      currentUserPhone.value = user.phone || '138****8888'
    }
  } catch (error) {
    console.error('Load settings error:', error)
  }
}

// 检查训练提醒
const checkTrainingReminder = () => {
  if (!settings.value.reminderEnabled) return

  const lastReminderDate = localStorage.getItem('lastReminderDate')
  const today = new Date().toDateString()

  // 如果今天还没提醒过
  if (lastReminderDate !== today) {
    const reminderTime = reminderForm.value.time
    const now = new Date()
    const reminderHour = parseInt(reminderTime.split(':')[0])
    const reminderMinute = parseInt(reminderTime.split(':')[1])

    const reminderDateTime = new Date(now.getFullYear(), now.getMonth(), now.getDate(), reminderHour, reminderMinute)

    // 如果当前时间已过提醒时间
    if (now >= reminderDateTime) {
      showReminderModal.value = true
      localStorage.setItem('lastReminderDate', today)
    }
  }
}

// 切换提醒开关
const toggleReminder = () => {
  settings.value.reminderEnabled = !settings.value.reminderEnabled
}

// 设置字体大小
const setFontSize = (size) => {
  fontSize.value = size
}

// 验证密码表单
const validatePasswordForm = () => {
  errors.value = {}

  if (!passwordForm.value.currentPassword) {
    errors.value.currentPassword = '请输入当前密码'
    return false
  }

  if (!passwordForm.value.newPassword) {
    errors.value.newPassword = '请输入新密码'
    return false
  }

  if (passwordForm.value.newPassword.length < 6 || passwordForm.value.newPassword.length > 20) {
    errors.value.newPassword = '密码长度应为6-20位'
    return false
  }

  if (passwordForm.value.newPassword === passwordForm.value.currentPassword) {
    errors.value.newPassword = '新密码不能与当前密码相同'
    return false
  }

  if (!passwordForm.value.confirmPassword) {
    errors.value.confirmPassword = '请确认新密码'
    return false
  }

  if (passwordForm.value.newPassword !== passwordForm.value.confirmPassword) {
    errors.value.confirmPassword = '两次输入的密码不一致'
    return false
  }

  return true
}

// 验证手机号表单
const validatePhoneForm = () => {
  errors.value = {}

  const phoneRegex = /^1[3-9]\d{9}$/

  if (!phoneForm.value.newPhone) {
    errors.value.newPhone = '请输入新手机号'
    return false
  }

  if (!phoneRegex.test(phoneForm.value.newPhone)) {
    errors.value.newPhone = '请输入正确的手机号格式'
    return false
  }

  if (phoneForm.value.newPhone === currentUserPhone.value.replace(/\*/g, '')) {
    errors.value.newPhone = '新手机号不能与当前手机号相同'
    return false
  }

  if (!phoneForm.value.code) {
    errors.value.code = '请输入验证码'
    return false
  }

  if (phoneForm.value.code.length !== 6) {
    errors.value.code = '请输入6位验证码'
    return false
  }

  return true
}

// 验证反馈表单
const validateFeedbackForm = () => {
  errors.value = {}

  if (!feedbackForm.value.content || !feedbackForm.value.content.trim()) {
    errors.value.feedback = '请输入您的意见或建议'
    return false
  }

  if (feedbackForm.value.content.length < 10) {
    errors.value.feedback = '反馈内容至少需要10个字符'
    return false
  }

  if (feedbackForm.value.content.length > 500) {
    errors.value.feedback = '反馈内容不能超过500个字符'
    return false
  }

  return true
}

// 发送验证码
const sendVerificationCode = () => {
  const phoneRegex = /^1[3-9]\d{9}$/

  if (!phoneForm.value.newPhone) {
    errors.value.newPhone = '请输入新手机号'
    return
  }

  if (!phoneRegex.test(phoneForm.value.newPhone)) {
    errors.value.newPhone = '请输入正确的手机号格式'
    return
  }

  errors.value = {}
  codeSending.value = true

  // 模拟发送验证码
  setTimeout(() => {
    codeSending.value = false
    countdown.value = 60

    const timer = setInterval(() => {
      countdown.value--
      if (countdown.value <= 0) {
        clearInterval(timer)
      }
    }, 1000)

    successMessage.value = { phone: '验证码已发送，请注意查收' }
    setTimeout(() => successMessage.value = {}, 3000)
  }, 1000)
}

// 提交修改密码
const handlePasswordSubmit = async () => {
  if (!validatePasswordForm()) return

  loading.value.password = true
  errorMessage.value = {}
  successMessage.value = {}

  // 模拟API请求
  await new Promise(resolve => setTimeout(resolve, 1500))

  loading.value.password = false

  if (passwordForm.value.currentPassword === 'wrong') {
    errorMessage.value = { password: '当前密码错误，请重新输入' }
    return
  }

  successMessage.value = { password: '密码修改成功！下次登录请使用新密码' }
  passwordForm.value = {
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  }

  setTimeout(() => successMessage.value = {}, 3000)
}

// 提交手机号绑定
const handlePhoneSubmit = async () => {
  if (!validatePhoneForm()) return

  loading.value.phone = true
  errorMessage.value = {}
  successMessage.value = {}

  // 模拟API请求
  await new Promise(resolve => setTimeout(resolve, 1500))

  loading.value.phone = false

  if (phoneForm.value.code !== '123456') {
    errorMessage.value = { phone: '验证码错误，请重新输入' }
    return
  }

  const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}')
  currentUser.phone = phoneForm.value.newPhone
  localStorage.setItem('currentUser', JSON.stringify(currentUser))

  currentUserPhone.value = phoneForm.value.newPhone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2')

  successMessage.value = { phone: '手机号绑定成功！' }
  phoneForm.value = {
    newPhone: '',
    code: ''
  }

  setTimeout(() => successMessage.value = {}, 3000)
}

// 保存提醒设置
const saveReminderSettings = async () => {
  loading.value.reminder = true
  errorMessage.value = {}
  successMessage.value = {}

  await new Promise(resolve => setTimeout(resolve, 1000))

  const savedSettings = {
    ...JSON.parse(localStorage.getItem('appSettings') || '{}'),
    reminderEnabled: settings.value.reminderEnabled,
    reminderTime: reminderForm.value.time
  }

  localStorage.setItem('appSettings', JSON.stringify(savedSettings))

  loading.value.reminder = false
  successMessage.value = { reminder: '提醒设置已保存！' }

  setTimeout(() => successMessage.value = {}, 3000)
}

// 保存错题本设置
const saveWrongBookSettings = async () => {
  loading.value.wrongbook = true
  errorMessage.value = {}
  successMessage.value = {}

  await new Promise(resolve => setTimeout(resolve, 1000))

  const savedSettings = {
    ...JSON.parse(localStorage.getItem('appSettings') || '{}'),
    autoAddWrong: settings.value.autoAddWrong
  }

  localStorage.setItem('appSettings', JSON.stringify(savedSettings))

  loading.value.wrongbook = false
  successMessage.value = { wrongbook: '错题本设置已保存！' }

  setTimeout(() => successMessage.value = {}, 3000)
}

// 保存字体大小设置
const saveFontSizeSettings = async () => {
  loading.value.fontsize = true
  errorMessage.value = {}
  successMessage.value = {}

  await new Promise(resolve => setTimeout(resolve, 1000))

  const savedSettings = {
    ...JSON.parse(localStorage.getItem('appSettings') || '{}'),
    fontSize: fontSize.value
  }

  localStorage.setItem('appSettings', JSON.stringify(savedSettings))

  loading.value.fontsize = false
  successMessage.value = { fontsize: '字体大小已调整！' }

  setTimeout(() => successMessage.value = {}, 3000)
}

// 提交反馈
const handleFeedbackSubmit = async () => {
  if (!validateFeedbackForm()) return

  loading.value.feedback = true
  errorMessage.value = {}
  successMessage.value = {}

  await new Promise(resolve => setTimeout(resolve, 1500))

  loading.value.feedback = false

  successMessage.value = { feedback: '感谢您的反馈！我们会认真考虑您的建议。' }
  feedbackForm.value.content = ''

  setTimeout(() => successMessage.value = {}, 3000)
}
</script>

<style>
.slide-down-enter-active,
.slide-down-leave-active {
  transition: all 0.3s ease;
}

.slide-down-enter-from {
  opacity: 0;
  transform: translateY(-20px);
}

.slide-down-leave-to {
  opacity: 0;
  transform: translateY(-20px);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

input[type="time"]::-webkit-calendar-picker-indicator {
  filter: invert(0.5);
}
</style>
