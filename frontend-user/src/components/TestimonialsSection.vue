<template>
  <section id="testimonials" class="testimonials">
    <div class="container">
      <div class="section__header">
        <span class="section__subtitle">客户评价</span>
        <h2 class="section__title">他们都在使用 TechFlow</h2>
        <p class="section__description">
          来自各行业领先企业的真实反馈
        </p>
      </div>

      <div class="testimonials__slider">
        <div class="testimonials__track" :style="{ transform: `translateX(-${currentSlide * 100}%)` }">
          <div 
            v-for="(testimonial, index) in testimonials" 
            :key="index" 
            class="testimonial-card"
          >
            <div class="testimonial-card__rating">
              <svg v-for="n in 5" :key="n" viewBox="0 0 20 20" fill="currentColor">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
              </svg>
            </div>
            <p class="testimonial-card__content">"{{ testimonial.content }}"</p>
            <div class="testimonial-card__author">
              <img :src="testimonial.avatar" :alt="testimonial.name" class="testimonial-card__avatar" />
              <div class="testimonial-card__info">
                <span class="testimonial-card__name">{{ testimonial.name }}</span>
                <span class="testimonial-card__role">{{ testimonial.role }}</span>
              </div>
              <div class="testimonial-card__company">
                <span>{{ testimonial.company }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="testimonials__controls">
        <button 
          class="testimonials__btn" 
          @click="prevSlide" 
          :disabled="currentSlide === 0"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M15 19l-7-7 7-7"/>
          </svg>
        </button>
        <div class="testimonials__dots">
          <button 
            v-for="(_, index) in testimonials" 
            :key="index"
            class="testimonials__dot"
            :class="{ 'is-active': currentSlide === index }"
            @click="goToSlide(index)"
          ></button>
        </div>
        <button 
          class="testimonials__btn" 
          @click="nextSlide"
          :disabled="currentSlide === testimonials.length - 1"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M9 5l7 7-7 7"/>
          </svg>
        </button>
      </div>

      <div class="testimonials__logos">
        <div class="testimonials__logos-title">受到行业领先企业的信赖</div>
        <div class="testimonials__logos-grid">
          <div v-for="logo in logos" :key="logo.name" class="testimonials__logo">
            <span>{{ logo.name }}</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const currentSlide = ref(0)

const testimonials = [
  {
    content: 'TechFlow 帮助我们将运营效率提升了 40%，自动化流程让团队可以专注于更有价值的工作。这是我们数字化转型中最重要的一步。',
    name: '张明',
    role: 'CTO',
    company: '科技创新集团',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&q=80'
  },
  {
    content: '数据分析平台让我们能够实时了解业务状况，做出更快更准确的决策。客户满意度提升了 25%，这是实实在在的成果。',
    name: '李华',
    role: '运营总监',
    company: '电商平台',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&q=80'
  },
  {
    content: '团队协作功能彻底改变了我们的工作方式，远程办公效率不降反升。项目交付周期缩短了 30%，团队士气也更高了。',
    name: '王芳',
    role: '项目经理',
    company: '咨询公司',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&q=80'
  }
]

const logos = [
  { name: '阿里云' },
  { name: '腾讯' },
  { name: '华为' },
  { name: '字节跳动' },
  { name: '美团' },
  { name: '京东' }
]

const prevSlide = () => {
  if (currentSlide.value > 0) {
    currentSlide.value--
  }
}

const nextSlide = () => {
  if (currentSlide.value < testimonials.length - 1) {
    currentSlide.value++
  }
}

const goToSlide = (index) => {
  currentSlide.value = index
}
</script>

<style lang="scss" scoped>
.testimonials {
  background: $gray-50;
  padding: 100px 0;

  @media (max-width: $breakpoint-md) {
    padding: 72px 0;
  }

  &__slider {
    overflow: hidden;
    margin-bottom: 40px;
  }

  &__track {
    display: flex;
    transition: transform $transition-slow;
  }

  &__controls {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 24px;
    margin-bottom: 72px;
  }

  &__btn {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    background: $white;
    border: 1px solid $gray-200;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all $transition-fast;

    svg {
      width: 20px;
      height: 20px;
      color: $gray-600;
    }

    &:hover:not(:disabled) {
      background: $primary;
      border-color: $primary;

      svg {
        color: $white;
      }
    }

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  }

  &__dots {
    display: flex;
    gap: 8px;
  }

  &__dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: $gray-300;
    transition: all $transition-fast;

    &.is-active {
      background: $primary;
      width: 32px;
      border-radius: $radius-full;
    }
  }

  &__logos {
    text-align: center;
  }

  &__logos-title {
    font-size: 13px;
    color: $gray-500;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    margin-bottom: 32px;
  }

  &__logos-grid {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 24px;
  }

  &__logo {
    padding: 16px 32px;
    background: $white;
    border-radius: $radius-md;
    border: 1px solid $gray-200;

    span {
      color: $gray-500;
      font-size: 15px;
      font-weight: $font-weight-semibold;
    }
  }
}

.testimonial-card {
  flex: 0 0 100%;
  padding: 0 16px;

  @media (min-width: $breakpoint-md) {
    padding: 0 80px;
  }

  &__rating {
    display: flex;
    justify-content: center;
    gap: 4px;
    margin-bottom: 24px;

    svg {
      width: 24px;
      height: 24px;
      color: #F59E0B;
    }
  }

  &__content {
    font-size: 22px;
    color: $dark;
    text-align: center;
    line-height: 1.7;
    margin-bottom: 32px;
    max-width: 800px;
    margin-left: auto;
    margin-right: auto;

    @media (max-width: $breakpoint-md) {
      font-size: 18px;
    }
  }

  &__author {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 16px;
    flex-wrap: wrap;
  }

  &__avatar {
    width: 56px;
    height: 56px;
    border-radius: 50%;
    object-fit: cover;
  }

  &__info {
    text-align: left;
  }

  &__name {
    display: block;
    font-size: 16px;
    font-weight: $font-weight-semibold;
    color: $dark;
  }

  &__role {
    font-size: 14px;
    color: $gray-500;
  }

  &__company {
    padding-left: 16px;
    border-left: 1px solid $gray-300;

    span {
      font-size: 14px;
      color: $gray-600;
      font-weight: $font-weight-medium;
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
