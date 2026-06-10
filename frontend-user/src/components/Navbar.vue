<template>
  <header class="navbar" :class="{ 'navbar--scrolled': isScrolled }">
    <div class="container navbar__container">
      <!-- Logo -->
      <a href="#" class="navbar__logo">
        <svg class="navbar__logo-icon" viewBox="0 0 32 32" fill="none">
          <rect width="32" height="32" rx="8" fill="url(#logoGrad)"/>
          <path d="M8 12h16M8 16h12M8 20h8" stroke="white" stroke-width="2" stroke-linecap="round"/>
          <defs>
            <linearGradient id="logoGrad" x1="0" y1="0" x2="32" y2="32">
              <stop stop-color="#2563EB"/>
              <stop offset="1" stop-color="#10B981"/>
            </linearGradient>
          </defs>
        </svg>
        <span class="navbar__logo-text">TechFlow</span>
      </a>

      <!-- Desktop Navigation -->
      <nav class="navbar__nav">
        <a href="#features" class="navbar__link">功能特性</a>
        <a href="#services" class="navbar__link">解决方案</a>
        <a href="#testimonials" class="navbar__link">客户评价</a>
        <a href="#" class="navbar__link" @click.prevent="handlePricing">价格方案</a>
      </nav>

      <!-- CTA Buttons -->
      <div class="navbar__actions">
        <button class="btn btn--ghost" @click="handleLogin">登录</button>
        <button class="btn btn--primary" @click="handleTrial">免费试用</button>
      </div>

      <!-- Mobile Menu Button -->
      <button class="navbar__mobile-btn" @click="toggleMenu" aria-label="菜单">
        <span class="navbar__mobile-icon" :class="{ 'is-open': isMenuOpen }">
          <span></span>
          <span></span>
          <span></span>
        </span>
      </button>
    </div>

    <!-- Mobile Menu -->
    <div class="navbar__mobile-menu" :class="{ 'is-open': isMenuOpen }">
      <nav class="navbar__mobile-nav">
        <a href="#features" class="navbar__mobile-link" @click="closeMenu">功能特性</a>
        <a href="#services" class="navbar__mobile-link" @click="closeMenu">解决方案</a>
        <a href="#testimonials" class="navbar__mobile-link" @click="closeMenu">客户评价</a>
        <a href="#" class="navbar__mobile-link" @click.prevent="handlePricing(); closeMenu()">价格方案</a>
      </nav>
      <div class="navbar__mobile-actions">
        <button class="btn btn--ghost" style="width: 100%" @click="handleLogin(); closeMenu()">登录</button>
        <button class="btn btn--primary" style="width: 100%" @click="handleTrial(); closeMenu()">免费试用</button>
      </div>
    </div>
  </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useToast } from '../composables/useToast'

const { success, info } = useToast()

const isScrolled = ref(false)
const isMenuOpen = ref(false)

const handleScroll = () => {
  isScrolled.value = window.scrollY > 20
}

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
  document.body.style.overflow = isMenuOpen.value ? 'hidden' : ''
}

const closeMenu = () => {
  isMenuOpen.value = false
  document.body.style.overflow = ''
}

const handleLogin = () => {
  info('登录功能即将上线，敬请期待')
}

const handleTrial = () => {
  success('感谢您的关注！我们将尽快与您联系')
}

const handlePricing = () => {
  info('价格方案页面正在建设中')
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style lang="scss" scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  background: transparent;
  transition: all $transition-base;

  &--scrolled {
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(10px);
    box-shadow: $shadow-sm;
  }

  &__container {
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 72px;
  }

  &__logo {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 20px;
    font-weight: $font-weight-bold;
    color: $dark;
  }

  &__logo-icon {
    width: 36px;
    height: 36px;
  }

  &__nav {
    display: flex;
    align-items: center;
    gap: 32px;

    @media (max-width: $breakpoint-lg) {
      display: none;
    }
  }

  &__link {
    font-size: 15px;
    font-weight: $font-weight-medium;
    color: $gray-700;
    transition: color $transition-fast;

    &:hover {
      color: $primary;
    }
  }

  &__actions {
    display: flex;
    align-items: center;
    gap: 12px;

    @media (max-width: $breakpoint-lg) {
      display: none;
    }
  }

  &__mobile-btn {
    display: none;
    padding: 8px;

    @media (max-width: $breakpoint-lg) {
      display: block;
    }
  }

  &__mobile-icon {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    width: 24px;
    height: 24px;
    position: relative;

    span {
      display: block;
      width: 20px;
      height: 2px;
      background: $dark;
      border-radius: 2px;
      transition: all $transition-base;
      position: absolute;

      &:nth-child(1) { top: 6px; }
      &:nth-child(2) { top: 11px; }
      &:nth-child(3) { top: 16px; }
    }

    &.is-open {
      span:nth-child(1) {
        top: 11px;
        transform: rotate(45deg);
      }
      span:nth-child(2) { opacity: 0; }
      span:nth-child(3) {
        top: 11px;
        transform: rotate(-45deg);
      }
    }
  }

  &__mobile-menu {
    display: none;
    position: fixed;
    top: 72px;
    left: 0;
    right: 0;
    bottom: 0;
    background: $white;
    padding: 24px;
    transform: translateX(100%);
    transition: transform $transition-slow;

    @media (max-width: $breakpoint-lg) {
      display: block;
    }

    &.is-open {
      transform: translateX(0);
    }
  }

  &__mobile-nav {
    display: flex;
    flex-direction: column;
    gap: 8px;
    margin-bottom: 24px;
  }

  &__mobile-link {
    display: block;
    padding: 16px;
    font-size: 17px;
    font-weight: $font-weight-medium;
    color: $dark;
    border-radius: $radius-md;
    transition: background $transition-fast;

    &:hover {
      background: $gray-100;
    }
  }

  &__mobile-actions {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
}
</style>
