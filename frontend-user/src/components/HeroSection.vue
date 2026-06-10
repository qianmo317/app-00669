<template>
  <section class="hero">
    <div class="hero__bg">
      <div class="hero__gradient"></div>
      <div class="hero__pattern"></div>
    </div>
    
    <div class="container hero__container">
      <div class="hero__content">
        <span class="hero__badge animate-fade-in">
          <svg class="hero__badge-icon" viewBox="0 0 20 20" fill="currentColor">
            <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
          </svg>
          全新 2.0 版本已发布
        </span>
        
        <h1 class="hero__title animate-fade-in-up">
          智能化企业解决方案
          <span class="hero__title-highlight">助力数字化转型</span>
        </h1>
        
        <p class="hero__description animate-fade-in-up" style="animation-delay: 0.1s">
          TechFlow 提供一站式企业数字化解决方案，通过智能自动化、数据分析和云端协作，帮助企业提升效率、降低成本、加速创新。
        </p>
        
        <div class="hero__actions animate-fade-in-up" style="animation-delay: 0.2s">
          <button class="btn btn--primary btn--large" @click="handleStart">
            免费开始使用
            <svg class="btn__icon" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z" clip-rule="evenodd"/>
            </svg>
          </button>
          <button class="btn btn--secondary btn--large" @click="handleDemo">
            <svg class="btn__icon" viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clip-rule="evenodd"/>
            </svg>
            观看演示视频
          </button>
        </div>
        
        <div class="hero__stats animate-fade-in-up" style="animation-delay: 0.3s">
          <div class="hero__stat">
            <span class="hero__stat-value">10K+</span>
            <span class="hero__stat-label">企业客户</span>
          </div>
          <div class="hero__stat-divider"></div>
          <div class="hero__stat">
            <span class="hero__stat-value">99.9%</span>
            <span class="hero__stat-label">服务可用性</span>
          </div>
          <div class="hero__stat-divider"></div>
          <div class="hero__stat">
            <span class="hero__stat-value">50M+</span>
            <span class="hero__stat-label">数据处理量/天</span>
          </div>
        </div>
      </div>
      
      <div class="hero__visual animate-fade-in" style="animation-delay: 0.4s">
        <div class="hero__image-wrapper">
          <img 
            src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80" 
            alt="数据分析仪表盘"
            class="hero__image"
          />
          <div class="hero__float-card hero__float-card--1 animate-float">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
            </svg>
            <span>实时同步</span>
          </div>
          <div class="hero__float-card hero__float-card--2 animate-float" style="animation-delay: 0.5s">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
            <span>安全可靠</span>
          </div>
        </div>
      </div>
    </div>
    
    <div class="hero__scroll">
      <span>向下滚动</span>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M19 14l-7 7m0 0l-7-7m7 7V3"/>
      </svg>
    </div>
  </section>
</template>

<script setup>
import { useToast } from '../composables/useToast'

const { success, info } = useToast()

const handleStart = () => {
  success('感谢您的关注！我们将尽快与您联系')
}

const handleDemo = () => {
  info('演示视频即将上线，敬请期待')
}
</script>

<style lang="scss" scoped>
.hero {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding-top: 72px;
  overflow: hidden;

  &__bg {
    position: absolute;
    inset: 0;
    z-index: -1;
  }

  &__gradient {
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, $primary-light 0%, $white 50%, rgba($secondary, 0.1) 100%);
  }

  &__pattern {
    position: absolute;
    inset: 0;
    background-image: radial-gradient($gray-200 1px, transparent 1px);
    background-size: 24px 24px;
    opacity: 0.5;
  }

  &__container {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 64px;
    align-items: center;
    padding: 80px 0;

    @media (max-width: $breakpoint-lg) {
      grid-template-columns: 1fr;
      text-align: center;
      gap: 48px;
      padding: 60px 0;
    }
  }

  &__content {
    @media (max-width: $breakpoint-lg) {
      order: 1;
    }
  }

  &__badge {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 8px 16px;
    background: $white;
    border: 1px solid $gray-200;
    border-radius: $radius-full;
    font-size: 14px;
    font-weight: $font-weight-medium;
    color: $primary;
    margin-bottom: 24px;
    box-shadow: $shadow-sm;
  }

  &__badge-icon {
    width: 16px;
    height: 16px;
    color: $secondary;
  }

  &__title {
    font-size: 52px;
    font-weight: $font-weight-bold;
    line-height: 1.15;
    color: $dark;
    margin-bottom: 24px;

    @media (max-width: $breakpoint-lg) {
      font-size: 40px;
    }

    @media (max-width: $breakpoint-sm) {
      font-size: 32px;
    }
  }

  &__title-highlight {
    display: block;
    background: linear-gradient(135deg, $primary, $secondary);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  &__description {
    font-size: 18px;
    color: $gray-600;
    line-height: 1.75;
    margin-bottom: 32px;
    max-width: 520px;

    @media (max-width: $breakpoint-lg) {
      margin: 0 auto 32px;
    }

    @media (max-width: $breakpoint-sm) {
      font-size: 16px;
    }
  }

  &__actions {
    display: flex;
    gap: 16px;
    margin-bottom: 48px;

    @media (max-width: $breakpoint-lg) {
      justify-content: center;
    }

    @media (max-width: $breakpoint-sm) {
      flex-direction: column;
      align-items: center;
    }
  }

  &__stats {
    display: flex;
    align-items: center;
    gap: 32px;

    @media (max-width: $breakpoint-lg) {
      justify-content: center;
    }

    @media (max-width: $breakpoint-sm) {
      flex-direction: column;
      gap: 20px;
    }
  }

  &__stat {
    text-align: left;

    @media (max-width: $breakpoint-lg) {
      text-align: center;
    }
  }

  &__stat-value {
    display: block;
    font-size: 28px;
    font-weight: $font-weight-bold;
    color: $dark;
    line-height: 1.2;
  }

  &__stat-label {
    font-size: 14px;
    color: $gray-500;
    margin-top: 4px;
    display: block;
  }

  &__stat-divider {
    width: 1px;
    height: 48px;
    background: $gray-300;

    @media (max-width: $breakpoint-sm) {
      width: 48px;
      height: 1px;
    }
  }

  &__visual {
    position: relative;

    @media (max-width: $breakpoint-lg) {
      order: 0;
    }
  }

  &__image-wrapper {
    position: relative;
  }

  &__image {
    width: 100%;
    border-radius: $radius-xl;
    box-shadow: $shadow-xl;
    object-fit: cover;
    aspect-ratio: 4 / 3;
  }

  &__float-card {
    position: absolute;
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 14px 18px;
    background: $white;
    border-radius: $radius-lg;
    box-shadow: $shadow-lg;
    font-size: 14px;
    font-weight: $font-weight-medium;
    color: $dark;

    svg {
      width: 20px;
      height: 20px;
      color: $primary;
    }

    &--1 {
      top: 15%;
      left: -24px;

      @media (max-width: $breakpoint-lg) {
        left: 8px;
        top: 10%;
      }
    }

    &--2 {
      bottom: 15%;
      right: -24px;

      @media (max-width: $breakpoint-lg) {
        right: 8px;
        bottom: 10%;
      }
    }
  }

  &__scroll {
    position: absolute;
    bottom: 32px;
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    color: $gray-500;
    font-size: 13px;
    animation: bounce 2s infinite;

    svg {
      width: 20px;
      height: 20px;
    }

    @media (max-width: $breakpoint-md) {
      display: none;
    }
  }
}

@keyframes bounce {
  0%, 100% {
    transform: translateX(-50%) translateY(0);
  }
  50% {
    transform: translateX(-50%) translateY(8px);
  }
}

.btn__icon {
  width: 18px;
  height: 18px;
}
</style>
