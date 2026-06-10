<template>
  <section id="features" class="features">
    <div class="container">
      <div class="section__header">
        <span class="section__subtitle">核心功能</span>
        <h2 class="section__title">为什么选择 TechFlow</h2>
        <p class="section__description">
          我们提供全方位的企业数字化解决方案，助力您的业务快速增长
        </p>
      </div>

      <div class="features__grid">
        <div 
          v-for="(feature, index) in features" 
          :key="index" 
          class="feature-card"
        >
          <div class="feature-card__icon" :style="{ background: feature.bgColor }">
            <component :is="feature.icon" />
          </div>
          <h3 class="feature-card__title">{{ feature.title }}</h3>
          <p class="feature-card__description">{{ feature.description }}</p>
          <a href="#" class="feature-card__link" @click.prevent="handleLearnMore(feature.title)">
            了解更多
            <svg viewBox="0 0 20 20" fill="currentColor">
              <path fill-rule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clip-rule="evenodd"/>
            </svg>
          </a>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { h } from 'vue'
import { useToast } from '../composables/useToast'

const { info } = useToast()

const handleLearnMore = (title) => {
  info(`${title}详情页面正在建设中`)
}

const IconAutomation = () => h('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '2' }, [
  h('path', { d: 'M13 10V3L4 14h7v7l9-11h-7z' })
])

const IconAnalytics = () => h('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '2' }, [
  h('path', { d: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z' })
])

const IconCloud = () => h('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '2' }, [
  h('path', { d: 'M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z' })
])

const IconSecurity = () => h('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '2' }, [
  h('path', { d: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z' })
])

const features = [
  {
    icon: IconAutomation,
    title: '智能自动化',
    description: '通过 AI 驱动的自动化流程，减少重复性工作，让团队专注于更有价值的任务。',
    bgColor: 'linear-gradient(135deg, #DBEAFE, #BFDBFE)'
  },
  {
    icon: IconAnalytics,
    title: '数据分析',
    description: '实时数据仪表盘和深度分析报告，帮助您做出更明智的业务决策。',
    bgColor: 'linear-gradient(135deg, #D1FAE5, #A7F3D0)'
  },
  {
    icon: IconCloud,
    title: '云端协作',
    description: '随时随地访问您的工作空间，团队成员可以无缝协作，提高工作效率。',
    bgColor: 'linear-gradient(135deg, #FEF3C7, #FDE68A)'
  },
  {
    icon: IconSecurity,
    title: '企业级安全',
    description: '银行级别的数据加密和安全措施，确保您的业务数据始终安全可靠。',
    bgColor: 'linear-gradient(135deg, #FCE7F3, #FBCFE8)'
  }
]
</script>

<style lang="scss" scoped>
.features {
  background: $gray-50;
  padding: 100px 0;

  @media (max-width: $breakpoint-md) {
    padding: 72px 0;
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 24px;

    @media (max-width: $breakpoint-lg) {
      grid-template-columns: repeat(2, 1fr);
    }

    @media (max-width: $breakpoint-sm) {
      grid-template-columns: 1fr;
      gap: 20px;
    }
  }
}

.feature-card {
  background: $white;
  border-radius: $radius-xl;
  padding: 32px 28px;
  transition: all $transition-base;
  border: 1px solid $gray-200;

  &:hover {
    transform: translateY(-6px);
    box-shadow: $shadow-xl;
    border-color: transparent;
  }

  &__icon {
    width: 56px;
    height: 56px;
    border-radius: $radius-lg;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 20px;

    svg {
      width: 28px;
      height: 28px;
      color: $primary;
    }
  }

  &__title {
    font-size: 20px;
    font-weight: $font-weight-semibold;
    color: $dark;
    margin-bottom: 12px;
  }

  &__description {
    font-size: 15px;
    color: $gray-600;
    line-height: 1.65;
    margin-bottom: 20px;
  }

  &__link {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-size: 14px;
    font-weight: $font-weight-medium;
    color: $primary;
    transition: gap $transition-fast;

    svg {
      width: 16px;
      height: 16px;
    }

    &:hover {
      gap: 8px;
    }
  }
}

.section__header {
  text-align: center;
  margin-bottom: 64px;

  @media (max-width: $breakpoint-md) {
    margin-bottom: 48px;
  }
}

.section__subtitle {
  display: inline-block;
  padding: 8px 16px;
  background: $primary-light;
  color: $primary;
  font-size: 13px;
  font-weight: $font-weight-semibold;
  border-radius: $radius-full;
  margin-bottom: 16px;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.section__title {
  font-size: 36px;
  font-weight: $font-weight-bold;
  color: $dark;
  margin-bottom: 16px;
  line-height: 1.25;

  @media (max-width: $breakpoint-md) {
    font-size: 28px;
  }
}

.section__description {
  font-size: 17px;
  color: $gray-600;
  max-width: 560px;
  margin: 0 auto;
  line-height: 1.6;

  @media (max-width: $breakpoint-md) {
    font-size: 15px;
  }
}
</style>
