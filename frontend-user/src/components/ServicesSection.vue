<template>
  <section id="services" class="services">
    <div class="container">
      <div class="section__header">
        <span class="section__subtitle">解决方案</span>
        <h2 class="section__title">全方位企业服务</h2>
        <p class="section__description">
          针对不同行业和场景，我们提供定制化的解决方案
        </p>
      </div>

      <div class="services__list">
        <div 
          v-for="(service, index) in services" 
          :key="index" 
          class="service-item"
          :class="{ 'service-item--reverse': index % 2 === 1 }"
        >
          <div class="service-item__content">
            <span class="service-item__number">0{{ index + 1 }}</span>
            <h3 class="service-item__title">{{ service.title }}</h3>
            <p class="service-item__description">{{ service.description }}</p>
            <ul class="service-item__features">
              <li v-for="(feature, fIndex) in service.features" :key="fIndex">
                <svg viewBox="0 0 20 20" fill="currentColor">
                  <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/>
                </svg>
                {{ feature }}
              </li>
            </ul>
            <button class="btn btn--primary" @click="handleDetail(service.title)">了解详情</button>
          </div>
          <div class="service-item__visual">
            <img :src="service.image" :alt="service.title" class="service-item__image" />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { useToast } from '../composables/useToast'

const { info } = useToast()

const handleDetail = (title) => {
  info(`${title}详情页面正在建设中`)
}

const services = [
  {
    title: '流程自动化',
    description: '将繁琐的手动流程转化为智能自动化工作流，大幅提升运营效率，减少人为错误。',
    features: ['可视化流程设计器', '智能触发条件', '多系统集成', '实时监控告警'],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80'
  },
  {
    title: '数据智能平台',
    description: '整合多源数据，通过 AI 算法提供深度洞察，帮助企业发现增长机会。',
    features: ['多维度数据分析', 'AI 预测模型', '自定义报表', '数据可视化'],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80'
  },
  {
    title: '团队协作中心',
    description: '打破信息孤岛，让团队成员随时随地高效协作，加速项目交付。',
    features: ['实时文档协作', '任务管理看板', '视频会议集成', '知识库管理'],
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&q=80'
  }
]
</script>

<style lang="scss" scoped>
.services {
  padding: 100px 0;

  @media (max-width: $breakpoint-md) {
    padding: 72px 0;
  }

  &__list {
    display: flex;
    flex-direction: column;
    gap: 100px;

    @media (max-width: $breakpoint-md) {
      gap: 64px;
    }
  }
}

.service-item {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 64px;
  align-items: center;

  @media (max-width: $breakpoint-lg) {
    grid-template-columns: 1fr;
    gap: 40px;
  }

  &--reverse {
    .service-item__content {
      order: 1;

      @media (max-width: $breakpoint-lg) {
        order: 0;
      }
    }

    .service-item__visual {
      order: 0;

      @media (max-width: $breakpoint-lg) {
        order: 1;
      }
    }
  }

  &__content {
    @media (max-width: $breakpoint-lg) {
      text-align: center;
    }
  }

  &__number {
    display: inline-block;
    font-size: 13px;
    font-weight: $font-weight-bold;
    color: $primary;
    background: $primary-light;
    padding: 6px 14px;
    border-radius: $radius-full;
    margin-bottom: 20px;
  }

  &__title {
    font-size: 32px;
    font-weight: $font-weight-bold;
    color: $dark;
    margin-bottom: 16px;
    line-height: 1.25;

    @media (max-width: $breakpoint-md) {
      font-size: 26px;
    }
  }

  &__description {
    font-size: 17px;
    color: $gray-600;
    line-height: 1.7;
    margin-bottom: 24px;

    @media (max-width: $breakpoint-md) {
      font-size: 15px;
    }
  }

  &__features {
    margin-bottom: 32px;

    @media (max-width: $breakpoint-lg) {
      display: flex;
      flex-direction: column;
      align-items: center;
    }

    li {
      display: flex;
      align-items: center;
      gap: 12px;
      font-size: 15px;
      color: $gray-700;
      margin-bottom: 12px;

      &:last-child {
        margin-bottom: 0;
      }

      svg {
        width: 20px;
        height: 20px;
        color: $secondary;
        flex-shrink: 0;
      }
    }
  }

  &__visual {
    display: flex;
    justify-content: center;
  }

  &__image {
    width: 100%;
    max-width: 520px;
    border-radius: $radius-xl;
    box-shadow: $shadow-lg;
    object-fit: cover;
    aspect-ratio: 4 / 3;
  }
}

.section__header {
  text-align: center;
  margin-bottom: 72px;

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
