<template>
  <footer class="footer">
    <div class="container">
      <div class="footer__main">
        <div class="footer__brand">
          <a href="#" class="footer__logo">
            <svg class="footer__logo-icon" viewBox="0 0 32 32" fill="none">
              <rect width="32" height="32" rx="8" fill="url(#footerLogoGrad)"/>
              <path d="M8 12h16M8 16h12M8 20h8" stroke="white" stroke-width="2" stroke-linecap="round"/>
              <defs>
                <linearGradient id="footerLogoGrad" x1="0" y1="0" x2="32" y2="32">
                  <stop stop-color="#2563EB"/>
                  <stop offset="1" stop-color="#10B981"/>
                </linearGradient>
              </defs>
            </svg>
            <span>TechFlow</span>
          </a>
          <p class="footer__tagline">
            智能化企业解决方案，助力数字化转型
          </p>
          <div class="footer__social">
            <a href="#" class="footer__social-link" aria-label="微信" @click.prevent="handleSocial('微信')">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M8.691 2.188C3.891 2.188 0 5.476 0 9.53c0 2.212 1.17 4.203 3.002 5.55a.59.59 0 01.213.665l-.39 1.48c-.019.07-.048.141-.048.213 0 .163.13.295.29.295a.326.326 0 00.167-.054l1.903-1.114a.864.864 0 01.717-.098 10.16 10.16 0 002.837.403c.276 0 .543-.027.811-.05-.857-2.578.157-4.972 1.932-6.446 1.703-1.415 3.882-1.98 5.853-1.838-.576-3.583-4.196-6.348-8.596-6.348zM5.785 5.991c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 01-1.162 1.178A1.17 1.17 0 014.623 7.17c0-.651.52-1.18 1.162-1.18zm5.813 0c.642 0 1.162.529 1.162 1.18a1.17 1.17 0 01-1.162 1.178 1.17 1.17 0 01-1.162-1.178c0-.651.52-1.18 1.162-1.18zm5.34 2.867c-1.797-.052-3.746.512-5.28 1.786-1.72 1.428-2.687 3.72-1.78 6.22.942 2.453 3.666 4.229 6.884 4.229.826 0 1.622-.12 2.361-.336a.722.722 0 01.598.082l1.584.926a.272.272 0 00.14.045c.134 0 .24-.111.24-.247 0-.06-.023-.12-.038-.177l-.327-1.233a.582.582 0 01-.023-.156.49.49 0 01.201-.398C23.024 18.48 24 16.82 24 14.98c0-3.21-2.931-5.837-7.062-6.122zm-2.036 2.96c.535 0 .969.44.969.982a.976.976 0 01-.969.983.976.976 0 01-.969-.983c0-.542.434-.982.97-.982zm4.844 0c.535 0 .969.44.969.982a.976.976 0 01-.969.983.976.976 0 01-.969-.983c0-.542.434-.982.97-.982z"/>
              </svg>
            </a>
            <a href="#" class="footer__social-link" aria-label="微博" @click.prevent="handleSocial('微博')">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M10.098 20.323c-3.977.391-7.414-1.406-7.672-4.02-.259-2.609 2.759-5.047 6.74-5.441 3.979-.394 7.413 1.404 7.671 4.018.259 2.6-2.759 5.049-6.739 5.443zM9.05 17.219c-.384.616-1.208.884-1.829.602-.612-.279-.793-.991-.406-1.593.379-.595 1.176-.861 1.793-.601.622.263.82.972.442 1.592zm1.27-1.627c-.141.237-.449.353-.689.253-.236-.09-.313-.361-.177-.586.138-.227.436-.346.672-.24.239.09.315.36.194.573zm.176-2.719c-1.893-.493-4.033.45-4.857 2.118-.836 1.704-.026 3.591 1.886 4.21 1.983.64 4.318-.341 5.132-2.179.8-1.793-.201-3.642-2.161-4.149zm7.563-1.224c-.346-.105-.579-.18-.405-.649.381-1.017.422-1.896-.001-2.52-.791-1.163-2.924-1.102-5.32-.032 0 0-.761.335-.566-.272.37-1.207.314-2.217-.262-2.8-1.306-1.319-4.786.052-7.773 3.06C1.88 10.899.5 13.483.5 15.681c0 4.212 5.408 6.768 10.699 6.768 6.936 0 11.551-4.028 11.551-7.229 0-1.929-1.628-3.024-3.691-3.571z"/>
              </svg>
            </a>
            <a href="#" class="footer__social-link" aria-label="GitHub" @click.prevent="handleSocial('GitHub')">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
              </svg>
            </a>
          </div>
        </div>

        <div class="footer__links">
          <div class="footer__column">
            <h4 class="footer__column-title">产品</h4>
            <ul class="footer__list">
              <li><a href="#features" @click="scrollTo">功能特性</a></li>
              <li><a href="#" @click.prevent="handleLink('价格方案')">价格方案</a></li>
              <li><a href="#" @click.prevent="handleLink('集成')">集成</a></li>
              <li><a href="#" @click.prevent="handleLink('更新日志')">更新日志</a></li>
            </ul>
          </div>
          <div class="footer__column">
            <h4 class="footer__column-title">解决方案</h4>
            <ul class="footer__list">
              <li><a href="#" @click.prevent="handleLink('企业版')">企业版</a></li>
              <li><a href="#" @click.prevent="handleLink('团队版')">团队版</a></li>
              <li><a href="#" @click.prevent="handleLink('个人版')">个人版</a></li>
              <li><a href="#" @click.prevent="handleLink('开发者')">开发者</a></li>
            </ul>
          </div>
          <div class="footer__column">
            <h4 class="footer__column-title">资源</h4>
            <ul class="footer__list">
              <li><a href="#" @click.prevent="handleLink('帮助中心')">帮助中心</a></li>
              <li><a href="#" @click.prevent="handleLink('API 文档')">API 文档</a></li>
              <li><a href="#" @click.prevent="handleLink('博客')">博客</a></li>
              <li><a href="#" @click.prevent="handleLink('社区')">社区</a></li>
            </ul>
          </div>
          <div class="footer__column">
            <h4 class="footer__column-title">公司</h4>
            <ul class="footer__list">
              <li><a href="#" @click.prevent="handleLink('关于我们')">关于我们</a></li>
              <li><a href="#" @click.prevent="handleLink('加入我们')">加入我们</a></li>
              <li><a href="#" @click.prevent="handleLink('联系我们')">联系我们</a></li>
              <li><a href="#" @click.prevent="handleLink('合作伙伴')">合作伙伴</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div class="footer__bottom">
        <p class="footer__copyright">
          © 2026 TechFlow. 保留所有权利。
        </p>
        <div class="footer__legal">
          <a href="#" @click.prevent="handleLink('隐私政策')">隐私政策</a>
          <a href="#" @click.prevent="handleLink('服务条款')">服务条款</a>
          <a href="#" @click.prevent="handleLink('Cookie 设置')">Cookie 设置</a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { useToast } from '../composables/useToast'

const { info } = useToast()

const handleLink = (name) => {
  info(`${name}页面正在建设中`)
}

const handleSocial = (platform) => {
  info(`${platform}主页即将上线`)
}

const scrollTo = () => {
  // 默认滚动行为
}
</script>

<style lang="scss" scoped>
.footer {
  background: $gray-50;
  border-top: 1px solid $gray-200;
  padding: 72px 0 32px;

  &__main {
    display: grid;
    grid-template-columns: 1.2fr 2fr;
    gap: 64px;
    margin-bottom: 48px;

    @media (max-width: $breakpoint-lg) {
      grid-template-columns: 1fr;
      gap: 48px;
    }
  }

  &__brand {
    @media (max-width: $breakpoint-lg) {
      text-align: center;
    }
  }

  &__logo {
    display: inline-flex;
    align-items: center;
    gap: 12px;
    font-size: 22px;
    font-weight: $font-weight-bold;
    color: $dark;
    margin-bottom: 16px;
  }

  &__logo-icon {
    width: 36px;
    height: 36px;
  }

  &__tagline {
    font-size: 15px;
    color: $gray-600;
    margin-bottom: 24px;
    max-width: 280px;
    line-height: 1.6;

    @media (max-width: $breakpoint-lg) {
      margin: 0 auto 24px;
    }
  }

  &__social {
    display: flex;
    gap: 12px;

    @media (max-width: $breakpoint-lg) {
      justify-content: center;
    }
  }

  &__social-link {
    width: 40px;
    height: 40px;
    border-radius: $radius-md;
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

    &:hover {
      background: $primary;
      border-color: $primary;

      svg {
        color: $white;
      }
    }
  }

  &__links {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 32px;

    @media (max-width: $breakpoint-md) {
      grid-template-columns: repeat(2, 1fr);
    }

    @media (max-width: $breakpoint-sm) {
      grid-template-columns: 1fr;
      text-align: center;
    }
  }

  &__column-title {
    font-size: 13px;
    font-weight: $font-weight-semibold;
    color: $dark;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    margin-bottom: 20px;
  }

  &__list {
    li {
      margin-bottom: 14px;

      &:last-child {
        margin-bottom: 0;
      }
    }

    a {
      font-size: 15px;
      color: $gray-600;
      transition: color $transition-fast;

      &:hover {
        color: $primary;
      }
    }
  }

  &__bottom {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: 32px;
    border-top: 1px solid $gray-200;

    @media (max-width: $breakpoint-md) {
      flex-direction: column;
      gap: 16px;
      text-align: center;
    }
  }

  &__copyright {
    font-size: 14px;
    color: $gray-500;
  }

  &__legal {
    display: flex;
    gap: 24px;

    a {
      font-size: 14px;
      color: $gray-500;
      transition: color $transition-fast;

      &:hover {
        color: $primary;
      }
    }
  }
}
</style>
