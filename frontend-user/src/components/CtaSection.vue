<template>
  <section class="cta">
    <div class="cta__bg">
      <div class="cta__pattern"></div>
    </div>
    <div class="container cta__container">
      <div class="cta__content">
        <h2 class="cta__title">准备好开始数字化转型了吗？</h2>
        <p class="cta__description">
          立即注册，获得 14 天免费试用。无需信用卡，随时可取消。
        </p>
        <div class="cta__actions">
          <div class="cta__input-group">
            <input 
              type="email" 
              class="cta__input" 
              placeholder="输入您的工作邮箱"
              v-model="email"
              @keyup.enter="handleSubmit"
            />
            <button class="btn btn--primary cta__btn" @click="handleSubmit" :disabled="isLoading">
              <span v-if="isLoading" class="cta__loading"></span>
              <template v-else>
                免费开始
                <svg viewBox="0 0 20 20" fill="currentColor">
                  <path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd"/>
                </svg>
              </template>
            </button>
          </div>
          <p class="cta__hint">
            <svg viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clip-rule="evenodd"/>
            </svg>
            您的数据安全受到保护
          </p>
        </div>
      </div>
      <div class="cta__features">
        <div class="cta__feature">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
          </svg>
          <span>14 天免费试用</span>
        </div>
        <div class="cta__feature">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
          </svg>
          <span>无需信用卡</span>
        </div>
        <div class="cta__feature">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
          </svg>
          <span>随时可取消</span>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import { useToast } from '../composables/useToast'

const { success, error } = useToast()

const email = ref('')
const isLoading = ref(false)

const validateEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

const handleSubmit = async () => {
  if (!email.value.trim()) {
    error('请输入您的邮箱地址')
    return
  }
  
  if (!validateEmail(email.value)) {
    error('请输入有效的邮箱地址')
    return
  }

  isLoading.value = true
  
  // 模拟提交
  await new Promise(resolve => setTimeout(resolve, 1500))
  
  isLoading.value = false
  success('注册成功！我们将尽快与您联系')
  email.value = ''
}
</script>

<style lang="scss" scoped>
.cta {
  position: relative;
  padding: 100px 0;
  overflow: hidden;

  @media (max-width: $breakpoint-md) {
    padding: 72px 0;
  }

  &__bg {
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, $dark 0%, $gray-700 100%);
    z-index: -1;
  }

  &__pattern {
    position: absolute;
    inset: 0;
    background-image: radial-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px);
    background-size: 32px 32px;
  }

  &__container {
    text-align: center;
  }

  &__content {
    max-width: 600px;
    margin: 0 auto 48px;
  }

  &__title {
    font-size: 40px;
    font-weight: $font-weight-bold;
    color: $white;
    margin-bottom: 16px;
    line-height: 1.2;

    @media (max-width: $breakpoint-md) {
      font-size: 30px;
    }
  }

  &__description {
    font-size: 18px;
    color: $gray-300;
    margin-bottom: 32px;
    line-height: 1.6;

    @media (max-width: $breakpoint-md) {
      font-size: 16px;
    }
  }

  &__actions {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16px;
  }

  &__input-group {
    display: flex;
    gap: 12px;
    width: 100%;
    max-width: 480px;

    @media (max-width: $breakpoint-sm) {
      flex-direction: column;
    }
  }

  &__input {
    flex: 1;
    padding: 16px 20px;
    font-size: 16px;
    border: 2px solid transparent;
    border-radius: $radius-md;
    background: rgba(255, 255, 255, 0.1);
    color: $white;
    transition: all $transition-fast;

    &::placeholder {
      color: $gray-400;
    }

    &:focus {
      outline: none;
      background: rgba(255, 255, 255, 0.15);
      border-color: $primary;
    }
  }

  &__btn {
    white-space: nowrap;
    padding: 16px 24px;
    min-width: 140px;

    svg {
      width: 18px;
      height: 18px;
    }

    &:disabled {
      opacity: 0.7;
      cursor: not-allowed;
    }
  }

  &__loading {
    width: 20px;
    height: 20px;
    border: 2px solid rgba(255, 255, 255, 0.3);
    border-top-color: $white;
    border-radius: 50%;
    animation: spin 0.8s linear infinite;
  }

  &__hint {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 14px;
    color: $gray-400;

    svg {
      width: 16px;
      height: 16px;
    }
  }

  &__features {
    display: flex;
    justify-content: center;
    gap: 40px;
    flex-wrap: wrap;

    @media (max-width: $breakpoint-sm) {
      gap: 20px;
    }
  }

  &__feature {
    display: flex;
    align-items: center;
    gap: 10px;
    color: $gray-300;
    font-size: 15px;

    svg {
      width: 22px;
      height: 22px;
      color: $secondary;
    }
  }
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
